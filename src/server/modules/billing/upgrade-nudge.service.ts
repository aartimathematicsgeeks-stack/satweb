import type { StudentPrincipal } from '@/server/auth/principal';
import { PrismaService } from '@/server/db/prisma';
import type { EmailService } from '@/server/email/email.service';
import type { LimitKind } from '@/server/email/templates/upgrade';
import { localDate } from '@/server/lib/dates';
import { createLogger } from '@/server/lib/logger';
import type { NotificationsService } from '@/server/modules/notifications/notifications.service';
import { FeatureKey, FREE_TIER, NotificationType, paymentsEnabled } from '@/shared/constants';

const LIMITS: Partial<Record<string, LimitKind>> = {
  [FeatureKey.UNLIMITED_PRACTICE]: 'practice',
  [FeatureKey.MOCK_EXAMS]: 'mock',
  [FeatureKey.AI_TUTOR]: 'tutor',
};

const NOTICE: Record<LimitKind, (child: string) => { title: string; body: string }> = {
  practice: (child) => ({
    title: `${child} finished today’s free practice`,
    body: `${child} answered all ${FREE_TIER.practiceQuestionsPerDay} free questions for today. Premium gives unlimited practice; open Plan to compare.`,
  }),
  mock: (child) => ({
    title: `${child} wanted to take a Premium mock test`,
    body: 'The full library of timed mock tests is part of Premium. Open Plan to compare plans.',
  }),
  tutor: (child) => ({
    title: `${child} wanted help from the AI tutor`,
    body: 'The AI tutor is part of Premium. Open Plan to compare plans.',
  }),
};

const FALLBACK_TZ = 'America/New_York';

/** Monday (YYYY-MM-DD) of the week containing `day` (YYYY-MM-DD): the email dedupe window. */
export function weekKeyOf(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

/**
 * When a student on the free plan reaches a limit (402 ENTITLEMENT_REQUIRED), the student sees
 * "Ask your parent" and no prices. This tells the parent, who can act on it: an in-app
 * notification (once a day per student and limit) and, for parents who opted in to product
 * emails, an email (once a week per student).
 */
export class UpgradeNudgeService {
  private readonly logger = createLogger(UpgradeNudgeService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
    private readonly email: EmailService,
  ) {}

  async limitReached(principal: StudentPrincipal, feature: string): Promise<void> {
    if (!paymentsEnabled()) return; // nothing to upgrade to
    const limit = LIMITS[feature];
    if (!limit) return;
    const student = await this.prisma.studentProfile.findFirst({
      where: { id: principal.studentId, deletedAt: null },
      select: {
        displayName: true,
        timezone: true,
        parents: { select: { parent: { select: { userId: true } } } },
      },
    });
    if (!student) return;
    const day = localDate(new Date(), student.timezone || FALLBACK_TZ);
    await this.notifications.notifyParentsOfStudent(principal.studentId, {
      type: NotificationType.SUBSCRIPTION,
      ...NOTICE[limit](student.displayName),
      dedupeKey: `limit:${limit}:${principal.studentId}:${day}`,
    });
    for (const { parent } of student.parents) {
      try {
        await this.email.upgradeNudge(this.prisma, {
          parentUserId: parent.userId,
          studentId: principal.studentId,
          childName: student.displayName,
          limit,
          dailyQuestions: FREE_TIER.practiceQuestionsPerDay,
          weekKey: weekKeyOf(day),
        });
      } catch (e) {
        this.logger.warn(`Upgrade nudge email failed: ${(e as Error).message}`);
      }
    }
  }
}
