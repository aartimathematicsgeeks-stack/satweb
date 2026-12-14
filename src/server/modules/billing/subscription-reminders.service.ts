import { SubscriptionStatus, UserStatus } from '@/shared/constants';
import { PrismaService } from '@/server/db/prisma';
import { EmailService } from '@/server/email/email.service';
import { createLogger } from '@/server/lib/logger';
import { resolvePrice } from './pricing';

const DAY_MS = 86_400_000;
const REMINDER_STATUSES: SubscriptionStatus[] = [
  SubscriptionStatus.ACTIVE,
  SubscriptionStatus.TRIALING,
  SubscriptionStatus.PAST_DUE,
];

/** The 24-hour window a daily run covers: period ends between 6.5 and 7.5 days from `now`. */
export function reminderWindow(now: Date): { gte: Date; lt: Date } {
  return {
    gte: new Date(now.getTime() + 6.5 * DAY_MS),
    lt: new Date(now.getTime() + 7.5 * DAY_MS),
  };
}

/**
 * #8 — daily `subscription-reminders` cron: one email 7 days before a paid subscription renews
 * ("renews on …") or ends ("ends on …" when cancelAtPeriodEnd). Consecutive daily runs cover
 * back-to-back 24-hour windows; the dedupe key (subscription + period end date) makes reruns and
 * overlapping windows harmless.
 */
export class SubscriptionRemindersService {
  private readonly logger = createLogger(SubscriptionRemindersService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly email: EmailService,
  ) {}

  async run(now = new Date()): Promise<{ checked: number; enqueued: number }> {
    const subs = await this.prisma.subscription.findMany({
      where: {
        status: { in: REMINDER_STATUSES },
        currentPeriodEnd: reminderWindow(now),
        plan: { isFree: false },
        user: { status: UserStatus.ACTIVE },
        // Invoice-paid plans never renew; the "turn renewal back on" reminder doesn't apply.
        provider: { not: 'INVOICE' },
      },
      include: {
        plan: { include: { prices: { where: { isActive: true } } } },
        user: { select: { id: true, email: true, name: true, countryId: true } },
      },
      orderBy: { currentPeriodEnd: 'asc' },
    });
    let enqueued = 0;
    for (const sub of subs) {
      const end = sub.currentPeriodEnd!;
      const price = resolvePrice(sub.plan.prices, sub.user.countryId, sub.interval);
      const id = await this.email.enqueue(this.prisma, {
        userId: sub.user.id,
        to: sub.user.email,
        template: 'plan-reminder',
        data: {
          parentName: sub.user.name,
          planName: sub.plan.name,
          interval: sub.interval,
          price: price ? { amountMinor: price.amountMinor, currency: price.currency } : null,
          periodEnd: end.toISOString(),
          ending: sub.cancelAtPeriodEnd,
          featureKeys: sub.plan.featureKeys,
        },
        dedupeKey: `plan-reminder:${sub.id}:${end.toISOString().slice(0, 10)}`,
      });
      if (id) enqueued++;
    }
    this.logger.log('subscription reminders', { checked: subs.length, enqueued });
    return { checked: subs.length, enqueued };
  }
}
