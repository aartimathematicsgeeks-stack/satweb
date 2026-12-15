import {
  ConsentType,
  CURRENT_CONSENT_VERSION,
  RoleCode,
  UserStatus,
  type Permission,
} from '@/shared/constants';
import type { MeResponse, ParentOnboardingResponse, PublicConfig } from '@/shared/types';
import type { ParentOnboardingInput, UpdateMeInput } from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import { PermissionService } from '@/server/auth/permission.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { FeatureFlagsService } from '@/server/flags/feature-flags.service';
import { Errors } from '@/server/http/errors';
import { AppConfig } from '@/server/config/app-config';
import { PrismaService } from '@/server/db/prisma';
import { EmailService } from '@/server/email/email.service';
import { createLogger } from '@/server/lib/logger';
import type { ParentInvitesService } from '../admin/parent-invites.service';
import { ConsentService, type RequestMeta } from './consent.service';

const LAST_SEEN_RESOLUTION_MS = 5 * 60_000;

export class AccountService {
  private readonly logger = createLogger(AccountService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: AppConfig,
    private readonly flags: FeatureFlagsService,
    private readonly permissions: PermissionService,
    private readonly consents: ConsentService,
    private readonly audit: AuditService,
    private readonly email: EmailService,
    private readonly parentInvites: ParentInvitesService,
  ) {}

  async publicConfig(): Promise<PublicConfig> {
    const { SUPABASE_URL, SUPABASE_ANON_KEY } = this.config.env;
    return {
      brand: this.config.brand,
      features: await this.flags.all(),
      supabase: SUPABASE_ANON_KEY ? { url: SUPABASE_URL, anonKey: SUPABASE_ANON_KEY } : null,
    };
  }

  /** Current account state. Works for Supabase users that are not yet provisioned. */
  async me(principal: UserPrincipal): Promise<MeResponse> {
    const user = await this.prisma.user.findUnique({
      where: { id: principal.userId },
      include: {
        country: { select: { code: true } },
        roles: { include: { role: { select: { code: true } } } },
        parentProfile: {
          select: {
            id: true,
            preferredLanguage: true,
            emailAchievements: true,
            emailWeeklySummary: true,
            _count: { select: { students: { where: { student: { deletedAt: null } } } } },
          },
        },
      },
    });
    if (!user) {
      return {
        user: {
          id: principal.userId,
          email: principal.email,
          name: null,
          roles: [],
          permissions: [],
          status: UserStatus.ACTIVE,
          countryCode: null,
          phone: null,
        },
        parent: null,
        onboardingRequired: true,
        consentRenewalRequired: false,
      };
    }
    if (!user.lastSeenAt || Date.now() - user.lastSeenAt.getTime() > LAST_SEEN_RESOLUTION_MS) {
      await this.prisma.user.update({ where: { id: user.id }, data: { lastSeenAt: new Date() } });
    }
    const roles = user.roles.map((r) => r.role.code as RoleCode);
    const permissions: Permission[] = [...(await this.permissions.permissionsFor(roles))].sort();
    const isStaff = roles.some((r) => r !== RoleCode.PARENT);
    const parent = user.parentProfile;
    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        roles,
        permissions,
        status: user.status as UserStatus,
        countryCode: user.country?.code ?? null,
        phone: user.phone,
      },
      parent: parent
        ? {
            id: parent.id,
            preferredLanguage: parent.preferredLanguage,
            emailAchievements: parent.emailAchievements,
            emailWeeklySummary: parent.emailWeeklySummary,
            studentCount: parent._count.students,
          }
        : null,
      onboardingRequired: !isStaff && !parent,
      consentRenewalRequired: parent ? await this.consents.renewalRequired(user.id) : false,
    };
  }

  async updateMe(principal: UserPrincipal, input: UpdateMeInput): Promise<MeResponse> {
    if (input.preferredLanguage !== undefined && !principal.parentProfileId)
      throw Errors.validation('Only parent accounts have a preferred language');
    const emailPrefs = {
      emailAchievements: input.emailAchievements,
      emailWeeklySummary: input.emailWeeklySummary,
    };
    const changesEmailPrefs =
      emailPrefs.emailAchievements !== undefined || emailPrefs.emailWeeklySummary !== undefined;
    if (changesEmailPrefs && !principal.parentProfileId)
      throw Errors.validation('Only parent accounts have email preferences');
    await this.prisma.$transaction(async (tx) => {
      if (input.name !== undefined || input.phone !== undefined)
        await tx.user.update({
          where: { id: principal.userId },
          data: {
            ...(input.name !== undefined ? { name: input.name } : {}),
            // null removes the number.
            ...(input.phone !== undefined ? { phone: input.phone } : {}),
          },
        });
      if (input.preferredLanguage !== undefined && principal.parentProfileId)
        await tx.parentProfile.update({
          where: { id: principal.parentProfileId },
          data: { preferredLanguage: input.preferredLanguage },
        });
      if (changesEmailPrefs && principal.parentProfileId)
        await tx.parentProfile.update({
          where: { id: principal.parentProfileId },
          data: emailPrefs,
        });
    });
    return this.me(principal);
  }

  /**
   * Completes parent registration after Supabase sign-up. Idempotent: calling it again
   * updates the name/country and only appends consent rows whose state changed. Then accepts
   * an admin invitation for this address, if any (see ParentInvitesService).
   */
  async onboardParent(
    principal: UserPrincipal,
    input: ParentOnboardingInput,
    meta: RequestMeta,
  ): Promise<ParentOnboardingResponse> {
    if (!principal.email)
      throw Errors.validation('Your sign-in token does not include an email address');
    if (input.consentVersion !== CURRENT_CONSENT_VERSION)
      throw Errors.validation(
        'The terms have been updated. Please review and accept the latest version.',
        {
          currentVersion: CURRENT_CONSENT_VERSION,
        },
      );
    const country = await this.prisma.country.findUnique({ where: { code: input.countryCode } });
    if (!country || !country.isActive)
      throw Errors.validation('This country is not supported yet', [
        { path: 'countryCode', message: 'Unsupported country' },
      ]);

    const emailOwner = await this.prisma.user.findUnique({
      where: { email: principal.email },
      select: { id: true },
    });
    if (emailOwner && emailOwner.id !== principal.userId)
      throw Errors.conflict('An account with this email address already exists');

    const parentRole = await this.prisma.role.findUnique({ where: { code: RoleCode.PARENT } });
    if (!parentRole) throw new Error('PARENT role is missing; run the reference seed');

    await this.prisma.$transaction(async (tx) => {
      const existing = await tx.user.findUnique({
        where: { id: principal.userId },
        include: { parentProfile: { select: { id: true } } },
      });
      if (existing && existing.status !== UserStatus.ACTIVE)
        throw Errors.forbidden('This account is not active');
      await tx.user.upsert({
        where: { id: principal.userId },
        create: {
          id: principal.userId,
          email: principal.email,
          name: input.name,
          countryId: country.id,
          phone: input.phone ?? null,
        },
        // A re-run without a number keeps the one already saved.
        update: {
          name: input.name,
          countryId: country.id,
          ...(input.phone ? { phone: input.phone } : {}),
        },
      });
      await tx.parentProfile.upsert({
        where: { userId: principal.userId },
        create: { userId: principal.userId },
        update: {},
      });
      await tx.userRole.upsert({
        where: { userId_roleId: { userId: principal.userId, roleId: parentRole.id } },
        create: { userId: principal.userId, roleId: parentRole.id },
        update: {},
      });
      const v = input.consentVersion;
      await this.consents.record(tx, principal.userId, ConsentType.TERMS, true, meta, v);
      await this.consents.record(tx, principal.userId, ConsentType.PRIVACY, true, meta, v);
      await this.consents.record(
        tx,
        principal.userId,
        ConsentType.CHILD_DATA_PROCESSING,
        true,
        meta,
        v,
      );
      const currentEmails = (await this.consents.current(principal.userId, tx)).get(
        ConsentType.PRODUCT_EMAILS,
      );
      if (input.productEmails || currentEmails)
        await this.consents.record(
          tx,
          principal.userId,
          ConsentType.PRODUCT_EMAILS,
          input.productEmails,
          meta,
          v,
        );
      if (!existing?.parentProfile) {
        await this.audit.record(
          principal,
          {
            action: 'account.parent_onboarded',
            entityType: 'USER',
            entityId: principal.userId,
            metadata: { countryCode: country.code, consentVersion: v },
            ipAddress: meta.ip,
          },
          tx,
        );
        await this.email.welcome(tx, principal.userId);
      }
    });
    // The account is ready whatever happens to the invitation (it can be retried or handled by staff).
    let invite: ParentOnboardingResponse['invite'] = null;
    try {
      invite = await this.parentInvites.acceptOnOnboarding(principal, input.inviteToken);
    } catch (e) {
      this.logger.error('Accepting a parent invitation failed', { err: e });
    }
    return { ...(await this.me(principal)), invite };
  }
}
