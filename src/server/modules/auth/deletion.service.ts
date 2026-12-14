import { createLogger } from '@/server/lib/logger';
import { UserStatus } from '@/shared/constants';
import type { AccountDeletionInput } from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { PrismaService, type Tx } from '@/server/db/prisma';
import { SupabaseAdminService } from './supabase-admin.service';

/** Grace period before personal data is permanently erased. */
export const DELETION_GRACE_DAYS = 30;

export function deletionDate(from = new Date()): Date {
  return new Date(from.getTime() + DELETION_GRACE_DAYS * 86_400_000);
}

/**
 * Right to erasure. Requests are recorded immediately (children are hidden at once via soft delete);
 * `processDue()` hard-deletes the data once the grace period has passed. It runs hourly via Vercel Cron
 * (`/api/cron/process-deletions`) and can also be invoked directly (ops scripts, tests).
 */
export class DeletionService {
  private readonly logger = createLogger(DeletionService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly supabase: SupabaseAdminService,
  ) {}

  /** POST /account/deletion — schedules erasure of the whole account (idempotent). */
  async requestAccountDeletion(
    principal: UserPrincipal,
    input: AccountDeletionInput,
  ): Promise<{ scheduledFor: string }> {
    const result = await this.prisma.$transaction(async (tx) => {
      const existing = await tx.dataDeletionRequest.findFirst({
        where: { userId: principal.userId, studentId: null, status: 'PENDING' },
      });
      if (existing) return existing.scheduledFor;
      const scheduledFor = deletionDate();
      await tx.dataDeletionRequest.create({
        data: {
          userId: principal.userId,
          studentId: null,
          reason: input.reason ?? null,
          scheduledFor,
        },
      });
      await tx.user.update({
        where: { id: principal.userId },
        data: { status: UserStatus.PENDING_DELETION },
      });
      let children = 0;
      if (principal.parentProfileId) {
        const r = await tx.studentProfile.updateMany({
          where: {
            deletedAt: null,
            parents: { some: { parentProfileId: principal.parentProfileId } },
          },
          data: { deletedAt: new Date(), aiTutorEnabled: false },
        });
        children = r.count;
      }
      await this.audit.record(
        principal,
        {
          action: 'account.deletion_requested',
          entityType: 'USER',
          entityId: principal.userId,
          metadata: { scheduledFor: scheduledFor.toISOString(), children },
        },
        tx,
      );
      return scheduledFor;
    });
    return { scheduledFor: result.toISOString() };
  }

  /** Records a deletion request for a single child (the profile is soft-deleted by the caller). */
  async scheduleStudentDeletion(tx: Tx, parentUserId: string, studentId: string): Promise<Date> {
    const scheduledFor = deletionDate();
    await tx.dataDeletionRequest.create({
      data: { userId: parentUserId, studentId, scheduledFor },
    });
    return scheduledFor;
  }

  /** Hard-deletes data for every request whose grace period has passed. Returns the number processed. */
  async processDue(now = new Date()): Promise<number> {
    const due = await this.prisma.dataDeletionRequest.findMany({
      where: { status: 'PENDING', scheduledFor: { lte: now } },
      orderBy: { scheduledFor: 'asc' },
      take: 100,
    });
    let processed = 0;
    for (const req of due) {
      try {
        if (req.studentId) await this.eraseStudent(req.id, req.studentId);
        else if (!(await this.eraseUser(req.userId))) continue;
        processed++;
      } catch (e) {
        this.logger.error(`Deletion request ${req.id} failed: ${(e as Error).message}`);
      }
    }
    return processed;
  }

  private async eraseStudent(requestId: string, studentId: string) {
    await this.prisma.$transaction(async (tx) => {
      await tx.aiRequestLog.deleteMany({ where: { studentId } });
      // Cascades remove progress, attempts, sessions, exam attempts, achievements, activity, notifications.
      await tx.studentProfile.deleteMany({ where: { id: studentId } });
      await tx.dataDeletionRequest.update({
        where: { id: requestId },
        data: { status: 'COMPLETED', processedAt: new Date() },
      });
      await this.audit.record(
        'SYSTEM',
        { action: 'student.erased', entityType: 'STUDENT', entityId: studentId },
        tx,
      );
    });
  }

  /** Returns false when the Supabase account could not be removed (retried on the next run). */
  private async eraseUser(userId: string): Promise<boolean> {
    if (!(await this.supabase.deleteUser(userId))) return false;
    await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({
        where: { id: userId },
        include: {
          parentProfile: { select: { id: true } },
          _count: { select: { contentReviews: true } },
        },
      });
      if (!user) return;
      if (user.parentProfile) {
        // Children linked only to this parent are erased with the account.
        const links = await tx.parentStudentRelationship.findMany({
          where: { parentProfileId: user.parentProfile.id },
          select: {
            studentProfileId: true,
            student: { select: { _count: { select: { parents: true } } } },
          },
        });
        const ids = links
          .filter((l) => l.student._count.parents <= 1)
          .map((l) => l.studentProfileId);
        await tx.aiRequestLog.deleteMany({ where: { studentId: { in: ids } } });
        await tx.studentProfile.deleteMany({ where: { id: { in: ids } } });
      }
      await tx.aiRequestLog.deleteMany({ where: { userId } });
      // Queued/sent emails hold the address; erase them with the account.
      await tx.emailOutbox.deleteMany({ where: { userId } });
      if (user._count.contentReviews > 0) {
        // Staff editorial history must stay attributable: anonymise instead of deleting the row.
        await tx.consentRecord.deleteMany({ where: { userId } });
        await tx.userRole.deleteMany({ where: { userId } });
        await tx.dataDeletionRequest.updateMany({
          where: { userId, status: 'PENDING' },
          data: { status: 'COMPLETED', processedAt: new Date() },
        });
        await tx.user.update({
          where: { id: userId },
          data: {
            email: `deleted-${userId}@deleted.invalid`,
            name: null,
            status: UserStatus.DELETED,
            deletedAt: new Date(),
          },
        });
      } else {
        // Cascades remove profile, consents, subscriptions, payments, entitlements, notifications, requests.
        await tx.user.delete({ where: { id: userId } });
      }
      await this.audit.record(
        'SYSTEM',
        { action: 'account.erased', entityType: 'USER', entityId: userId },
        tx,
      );
    });
    return true;
  }
}
