import {
  FEATURE_KEYS,
  FREE_TIER,
  paymentsEnabled,
  SubscriptionStatus,
  type FeatureKey,
} from '@/shared/constants';
import { PrismaService, type Tx } from '@/server/db/prisma';

/** Subscription statuses that grant the plan's features (PAST_DUE = grace period while Stripe retries). */
export const ACTIVE_STATUSES: SubscriptionStatus[] = [
  SubscriptionStatus.ACTIVE,
  SubscriptionStatus.TRIALING,
  SubscriptionStatus.PAST_DUE,
];

/**
 * Answers "may this parent account use feature X?". Entitlements are derived from
 * subscriptions (any provider) or granted manually; free-tier limits apply otherwise.
 * Student-facing checks resolve the student's parent first (see forStudent()).
 *
 * While payments are switched off (paymentsEnabled()), every account holds every feature and the
 * largest plan's student allowance: nobody can buy an upgrade, so nobody meets a paid limit.
 */
export class EntitlementsService {
  constructor(private readonly prisma: PrismaService) {}

  async activeFeatures(userId: string, at = new Date()): Promise<Set<FeatureKey>> {
    if (!paymentsEnabled()) return new Set(FEATURE_KEYS);
    const rows = await this.prisma.entitlement.findMany({
      where: {
        userId,
        revokedAt: null,
        validFrom: { lte: at },
        OR: [{ validUntil: null }, { validUntil: { gt: at } }],
      },
      select: { featureKey: true },
    });
    return new Set(rows.map((r) => r.featureKey as FeatureKey));
  }

  async hasFeature(userId: string, key: FeatureKey): Promise<boolean> {
    return (await this.activeFeatures(userId)).has(key);
  }

  /** Student-facing feature check: true if ANY parent linked to the student holds the feature. */
  async studentHasFeature(studentId: string, key: FeatureKey): Promise<boolean> {
    const parents = await this.parentUserIds(studentId);
    for (const userId of parents) if (await this.hasFeature(userId, key)) return true;
    return false;
  }

  /**
   * Child profiles allowed: the running subscription's plan, or a plan given by hand (ADMIN) or
   * as a gift (GIFT), whichever allows most.
   */
  async maxStudents(userId: string, at = new Date()): Promise<number> {
    if (!paymentsEnabled()) {
      const largest = await this.prisma.subscriptionPlan.aggregate({
        where: { isActive: true },
        _max: { maxStudents: true },
      });
      return Math.max(largest._max.maxStudents ?? 0, FREE_TIER.maxStudents);
    }
    const [sub, grants] = await Promise.all([
      this.prisma.subscription.findFirst({
        where: { userId, status: { in: ACTIVE_STATUSES } },
        include: { plan: { select: { maxStudents: true } } },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.entitlement.findMany({
        where: {
          userId,
          source: { in: ['ADMIN', 'GIFT'] },
          planId: { not: null },
          revokedAt: null,
          validFrom: { lte: at },
          OR: [{ validUntil: null }, { validUntil: { gt: at } }],
        },
        select: { plan: { select: { maxStudents: true } } },
      }),
    ]);
    return Math.max(
      sub?.plan.maxStudents ?? FREE_TIER.maxStudents,
      ...grants.map((g) => g.plan?.maxStudents ?? 0),
    );
  }

  private async parentUserIds(studentId: string): Promise<string[]> {
    const links = await this.prisma.parentStudentRelationship.findMany({
      where: { studentProfileId: studentId },
      select: { parent: { select: { userId: true } } },
    });
    return links.map((l) => l.parent.userId);
  }

  /**
   * (Re)derives the PLAN entitlements of one subscription. Call inside the same transaction that changed
   * the subscription. Active statuses grant every plan feature with validUntil = currentPeriodEnd
   * (so a cancelled-at-period-end subscription keeps access until the period ends); any other status
   * revokes this subscription's entitlements immediately. Provider-agnostic (Stripe, mock, future IAP).
   */
  async syncFromSubscription(tx: Tx, subscriptionId: string, now = new Date()): Promise<void> {
    const sub = await tx.subscription.findUnique({
      where: { id: subscriptionId },
      include: { plan: { select: { featureKeys: true } } },
    });
    if (!sub) return;
    const current = await tx.entitlement.findMany({ where: { subscriptionId, revokedAt: null } });
    const grants = ACTIVE_STATUSES.includes(sub.status as SubscriptionStatus)
      ? new Set(sub.plan.featureKeys)
      : new Set<string>();

    const stale = current.filter((e) => !grants.has(e.featureKey)).map((e) => e.id);
    if (stale.length)
      await tx.entitlement.updateMany({ where: { id: { in: stale } }, data: { revokedAt: now } });

    for (const featureKey of grants) {
      const existing = current.find((e) => e.featureKey === featureKey);
      if (existing) {
        await tx.entitlement.update({
          where: { id: existing.id },
          data: { validUntil: sub.currentPeriodEnd },
        });
      } else {
        await tx.entitlement.create({
          data: {
            userId: sub.userId,
            featureKey,
            source: 'PLAN',
            subscriptionId,
            validFrom:
              sub.currentPeriodStart && sub.currentPeriodStart < now ? sub.currentPeriodStart : now,
            validUntil: sub.currentPeriodEnd,
          },
        });
      }
    }
  }
}
