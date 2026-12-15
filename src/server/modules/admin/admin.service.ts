import { createLogger } from '@/server/lib/logger';
import {
  ContentStatus,
  ExamAttemptStatus,
  RoleCode,
  SubscriptionStatus,
  UserStatus,
} from '@/shared/constants';
import type {
  AdminStats,
  AdminUserDto,
  AppSettingDto,
  AuditLogDto,
  FeatureFlagDto,
  Paginated,
} from '@/shared/types';
import type {
  AdminInviteStaffInput,
  AdminUserUpdateInput,
  PaginationQuery,
} from '@/shared/validation';
import { randomUUID } from 'node:crypto';
import { AuditService } from '@/server/audit/audit.service';
import { PermissionService } from '@/server/auth/permission.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { FeatureFlagsService, FLAG_DEFAULTS } from '@/server/flags/feature-flags.service';
import { Errors } from '@/server/http/errors';
import { orderBy, pageArgs, paginated } from '@/server/http/pagination';
import { Prisma, PrismaService } from '@/server/db/prisma';
import { SupabaseAdminService } from '../auth/supabase-admin.service';
import { settingProblem, type AppSettingsService } from '@/server/settings/app-settings.service';

const USER_INCLUDE = {
  roles: { include: { role: { select: { code: true } } } },
  parentProfile: {
    select: { _count: { select: { students: { where: { student: { deletedAt: null } } } } } },
  },
} as const satisfies Prisma.UserInclude;
type UserRow = Prisma.UserGetPayload<{ include: typeof USER_INCLUDE }>;

function toAdminUser(u: UserRow): AdminUserDto {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    phone: u.phone,
    roles: u.roles.map((r) => r.role.code as RoleCode).sort(),
    status: u.status as UserStatus,
    studentCount: u.parentProfile?._count.students ?? 0,
    createdAt: u.createdAt.toISOString(),
    lastSeenAt: u.lastSeenAt?.toISOString() ?? null,
  };
}

export interface UserListQuery extends PaginationQuery {
  role?: RoleCode;
}
export interface AuditListQuery extends PaginationQuery {
  entityType?: string;
  entityId?: string;
  action?: string;
  actorUserId?: string;
}

/** Unique roles; a Super Admin always holds the Teacher role too. */
function withTeacher(roles: RoleCode[]): RoleCode[] {
  const set = new Set(roles);
  if (set.has(RoleCode.SUPER_ADMIN)) set.add(RoleCode.TEACHER);
  return [...set];
}

export class AdminService {
  private readonly logger = createLogger(AdminService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly permissions: PermissionService,
    private readonly flags: FeatureFlagsService,
    private readonly supabase: SupabaseAdminService,
    private readonly settings: AppSettingsService,
  ) {}

  // ---------------------------------------------------------------- stats
  async stats(): Promise<AdminStats> {
    const since = new Date(Date.now() - 7 * 86_400_000);
    const [parents, students, staff, qPub, qPending, lPub, ePub, answers, exams, active, subs] =
      await Promise.all([
        this.prisma.user.count({
          where: {
            status: { not: UserStatus.DELETED },
            roles: { some: { role: { code: RoleCode.PARENT } } },
          },
        }),
        this.prisma.studentProfile.count({ where: { deletedAt: null } }),
        this.prisma.user.count({
          where: {
            status: { not: UserStatus.DELETED },
            roles: { some: { role: { code: { not: RoleCode.PARENT } } } },
          },
        }),
        this.prisma.question.count({
          where: { publishedVersionId: { not: null }, archivedAt: null },
        }),
        this.prisma.question.count({ where: { status: ContentStatus.PENDING_REVIEW } }),
        this.prisma.lesson.count({
          where: { publishedAt: { not: null }, status: { not: ContentStatus.ARCHIVED } },
        }),
        this.prisma.examTemplate.count({ where: { status: ContentStatus.PUBLISHED } }),
        this.prisma.questionAttempt.count({
          where: { createdAt: { gte: since }, sessionId: { not: null } },
        }),
        this.prisma.examAttempt.count({
          where: {
            submittedAt: { gte: since },
            status: { in: [ExamAttemptStatus.SUBMITTED, ExamAttemptStatus.AUTO_SUBMITTED] },
          },
        }),
        this.prisma.learningActivity.groupBy({
          by: ['studentId'],
          where: { occurredAt: { gte: since } },
        }),
        this.prisma.subscription.count({
          where: { status: { in: [SubscriptionStatus.ACTIVE, SubscriptionStatus.TRIALING] } },
        }),
      ]);
    return {
      users: { parents, students, staff },
      content: {
        questionsPublished: qPub,
        questionsPendingReview: qPending,
        lessonsPublished: lPub,
        examTemplatesPublished: ePub,
      },
      activity: {
        practiceAnswers7d: answers,
        examsSubmitted7d: exams,
        activeStudents7d: active.length,
      },
      subscriptions: { active: subs },
    };
  }

  // ---------------------------------------------------------------- users
  async listUsers(q: UserListQuery): Promise<Paginated<AdminUserDto>> {
    const where: Prisma.UserWhereInput = {
      ...(q.role ? { roles: { some: { role: { code: q.role } } } } : {}),
      ...(q.q
        ? {
            OR: [
              { email: { contains: q.q, mode: Prisma.QueryMode.insensitive } },
              { name: { contains: q.q, mode: Prisma.QueryMode.insensitive } },
              ...(q.q.replace(/\D/g, '').length >= 3
                ? [{ phone: { contains: q.q.replace(/\D/g, '') } }]
                : []),
            ],
          }
        : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        include: USER_INCLUDE,
        orderBy: [
          orderBy(q.sort, ['createdAt', 'email', 'name', 'lastSeenAt'] as const, {
            createdAt: 'desc',
          }),
          { id: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.user.count({ where }),
    ]);
    return paginated(rows.map(toAdminUser), total, q);
  }

  async updateUser(
    principal: UserPrincipal,
    id: string,
    input: AdminUserUpdateInput,
  ): Promise<AdminUserDto> {
    const user = await this.prisma.user.findUnique({ where: { id }, include: USER_INCLUDE });
    if (!user || user.status === UserStatus.DELETED) throw Errors.notFound('User');
    const currentRoles = user.roles.map((r) => r.role.code as RoleCode);
    const isSelf = id === principal.userId;

    if (input.status && isSelf && input.status !== user.status)
      throw Errors.validation('You cannot change the status of your own account');
    if (input.status && user.status === UserStatus.PENDING_DELETION)
      throw Errors.conflict('This account is scheduled for deletion');

    let nextRoles: RoleCode[] | undefined;
    if (input.roles) {
      nextRoles = withTeacher(input.roles);
      if (
        isSelf &&
        currentRoles.includes(RoleCode.SUPER_ADMIN) &&
        !nextRoles.includes(RoleCode.SUPER_ADMIN)
      )
        throw Errors.validation('You cannot remove your own Super Admin role');
      if (currentRoles.includes(RoleCode.PARENT) !== nextRoles.includes(RoleCode.PARENT))
        throw Errors.validation(
          'The Parent role is managed through parent onboarding and cannot be changed here',
        );
      if (
        currentRoles.includes(RoleCode.SUPER_ADMIN) &&
        !nextRoles.includes(RoleCode.SUPER_ADMIN)
      ) {
        const admins = await this.prisma.userRole.count({
          where: { role: { code: RoleCode.SUPER_ADMIN }, user: { status: UserStatus.ACTIVE } },
        });
        if (admins <= 1) throw Errors.conflict('At least one active Super Admin is required');
      }
    }

    await this.prisma.$transaction(async (tx) => {
      if (nextRoles) {
        const roleRows = await tx.role.findMany({ where: { code: { in: nextRoles } } });
        await tx.userRole.deleteMany({ where: { userId: id } });
        await tx.userRole.createMany({ data: roleRows.map((r) => ({ userId: id, roleId: r.id })) });
      }
      if (input.status) await tx.user.update({ where: { id }, data: { status: input.status } });
      await this.audit.record(
        principal,
        {
          action: 'admin.user_update',
          entityType: 'USER',
          entityId: id,
          metadata: {
            ...(nextRoles ? { rolesBefore: currentRoles, rolesAfter: nextRoles } : {}),
            ...(input.status ? { statusBefore: user.status, statusAfter: input.status } : {}),
          },
        },
        tx,
      );
    });
    this.permissions.invalidate();
    return toAdminUser(
      await this.prisma.user.findUniqueOrThrow({ where: { id }, include: USER_INCLUDE }),
    );
  }

  async inviteStaff(principal: UserPrincipal, input: AdminInviteStaffInput): Promise<AdminUserDto> {
    const roles = withTeacher(input.roles);
    if (roles.includes(RoleCode.PARENT))
      throw Errors.validation('Staff invitations cannot grant the Parent role');
    const email = input.email.toLowerCase();
    if (await this.prisma.user.findUnique({ where: { email } }))
      throw Errors.conflict('A user with this email already exists. Edit their roles instead.');

    let id: string;
    let invited = false;
    if (this.supabase.enabled) {
      try {
        id = await this.supabase.inviteUser(email, input.name);
        invited = true;
      } catch (e) {
        throw Errors.conflict(`Could not send the invitation: ${(e as Error).message}`);
      }
    } else {
      id = randomUUID();
      this.logger.warn(
        `Supabase admin API not configured: created a database user for ${email} WITHOUT sending an invitation. ` +
          'They cannot sign in until a Supabase account with the same id exists.',
      );
    }
    const roleRows = await this.prisma.role.findMany({ where: { code: { in: roles } } });
    await this.prisma.$transaction(async (tx) => {
      await tx.user.create({
        data: {
          id,
          email,
          name: input.name,
          roles: { create: roleRows.map((r) => ({ roleId: r.id })) },
        },
      });
      await this.audit.record(
        principal,
        {
          action: 'admin.staff_invite',
          entityType: 'USER',
          entityId: id,
          metadata: { roles, invited },
        },
        tx,
      );
    });
    this.permissions.invalidate();
    return toAdminUser(
      await this.prisma.user.findUniqueOrThrow({ where: { id }, include: USER_INCLUDE }),
    );
  }

  // ---------------------------------------------------------------- feature flags
  async listFlags(): Promise<FeatureFlagDto[]> {
    // Materialise known defaults so every flag is visible and editable.
    await this.prisma.featureFlag.createMany({
      data: Object.entries(FLAG_DEFAULTS).map(([key, enabled]) => ({ key, enabled })),
      skipDuplicates: true,
    });
    const rows = await this.prisma.featureFlag.findMany({ orderBy: { key: 'asc' } });
    return rows.map((f) => ({
      key: f.key,
      enabled: f.enabled,
      description: f.description,
      updatedAt: f.updatedAt.toISOString(),
    }));
  }

  async updateFlag(
    principal: UserPrincipal,
    key: string,
    input: { enabled: boolean; description?: string },
  ): Promise<FeatureFlagDto> {
    if (!/^[a-z0-9_.-]{1,80}$/.test(key)) throw Errors.notFound('Feature flag');
    const known =
      key in FLAG_DEFAULTS || (await this.prisma.featureFlag.findUnique({ where: { key } }));
    if (!known) throw Errors.notFound('Feature flag');
    const f = await this.prisma.featureFlag.upsert({
      where: { key },
      create: { key, enabled: input.enabled, description: input.description },
      update: {
        enabled: input.enabled,
        ...(input.description !== undefined ? { description: input.description } : {}),
      },
    });
    this.flags.invalidate();
    await this.audit.record(principal, {
      action: 'admin.feature_flag_update',
      entityType: 'FEATURE_FLAG',
      entityId: key,
      metadata: { enabled: input.enabled },
    });
    return {
      key: f.key,
      enabled: f.enabled,
      description: f.description,
      updatedAt: f.updatedAt.toISOString(),
    };
  }

  // ---------------------------------------------------------------- settings
  async listSettings(): Promise<AppSettingDto[]> {
    const rows = await this.prisma.appSetting.findMany({ orderBy: { key: 'asc' } });
    return rows.map((s) => ({ key: s.key, value: s.value, updatedAt: s.updatedAt.toISOString() }));
  }

  async updateSetting(
    principal: UserPrincipal,
    key: string,
    value: unknown,
  ): Promise<AppSettingDto> {
    if (!/^[a-z0-9][a-z0-9._-]{0,99}$/i.test(key)) throw Errors.validation('Invalid setting key');
    if (value === undefined) throw Errors.validation('A value is required');
    const problem = settingProblem(key, value);
    if (problem) throw Errors.validation(problem);
    const json = value === null ? Prisma.JsonNull : (value as Prisma.InputJsonValue);
    const s = await this.prisma.appSetting.upsert({
      where: { key },
      create: { key, value: json },
      update: { value: json },
    });
    this.settings.invalidate();
    await this.audit.record(principal, {
      action: 'admin.setting_update',
      entityType: 'APP_SETTING',
      entityId: key,
    });
    return { key: s.key, value: s.value, updatedAt: s.updatedAt.toISOString() };
  }

  // ---------------------------------------------------------------- audit logs
  async auditLogs(q: AuditListQuery): Promise<Paginated<AuditLogDto>> {
    const where: Prisma.AuditLogWhereInput = {
      entityType: q.entityType,
      entityId: q.entityId,
      actorUserId: q.actorUserId,
      ...(q.action ? { action: { startsWith: q.action } } : {}),
      ...(q.q ? { action: { contains: q.q, mode: Prisma.QueryMode.insensitive } } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.auditLog.findMany({
        where,
        include: { actor: { select: { id: true, name: true, email: true } } },
        orderBy: [
          orderBy(q.sort, ['createdAt', 'action'] as const, { createdAt: 'desc' }),
          { id: 'desc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.auditLog.count({ where }),
    ]);
    return paginated(
      rows.map((r) => ({
        id: r.id,
        action: r.action,
        entityType: r.entityType,
        entityId: r.entityId,
        actor: r.actor ? { id: r.actor.id, name: r.actor.name, email: r.actor.email } : null,
        metadata: r.metadata,
        createdAt: r.createdAt.toISOString(),
      })),
      total,
      q,
    );
  }
}
