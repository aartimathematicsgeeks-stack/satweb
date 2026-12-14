import { SubscriptionStatus, type BillingInterval } from '@/shared/constants';
import type {
  CountSlice,
  CurrencyRevenueDto,
  GrowthMonthDto,
  RecentPaymentDto,
  RevenueDashboardDto,
  RevenueMonthDto,
  SettlementDto,
  SettlementTotalsDto,
} from '@/shared/types';
import { AppConfig } from '@/server/config/app-config';
import { PrismaService } from '@/server/db/prisma';
import { createLogger } from '@/server/lib/logger';
import type { StripeBillingProvider, StripeSettlement } from './providers/stripe-billing.provider';
import { ACTIVE_STATUSES } from './entitlements.service';
import { resolvePrice } from './pricing';

const DAY_MS = 86_400_000;
/** Real money only: development/test-mode (MOCK) payments are counted separately. */
const REAL = ['STRIPE', 'MANUAL', 'INVOICE'] as const;

const monthKey = (d: Date) => d.toISOString().slice(0, 7);
function lastMonths(n: number, now = new Date()): string[] {
  const out: string[] = [];
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  for (let i = n - 1; i >= 0; i--)
    out.push(monthKey(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - i, 1))));
  return out;
}

/**
 * Admin → Revenue: parents, free vs paid, plan mix, money per currency (never converted), monthly
 * revenue and growth. Money = paid Stripe invoices (payments table) and paid gifts.
 */
export class RevenueService {
  private readonly logger = createLogger(RevenueService.name);
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: AppConfig,
    private readonly stripe: StripeBillingProvider,
  ) {}

  async dashboard(months: number): Promise<RevenueDashboardDto> {
    const now = new Date();
    const keys = lastMonths(months, now);
    const since = new Date(`${keys[0]}-01T00:00:00.000Z`);
    const [parents, money, growth, recent, testPayments] = await Promise.all([
      this.parents(),
      this.money(keys, now),
      this.growth(keys, since),
      this.recent(),
      this.prisma.payment.count({ where: { provider: 'MOCK' } }),
    ]);
    const settlement = await this.settlement(since, now, keys, money.revenue);
    return {
      generatedAt: now.toISOString(),
      months,
      settlement,
      parents,
      revenue: money.revenue,
      monthly: money.monthly,
      growth,
      recent,
      testPaymentsExcluded: testPayments,
    };
  }

  /** Null when Stripe isn't configured; an `error` (and zeros) when Stripe can't be read. */
  private async settlement(
    since: Date,
    now: Date,
    keys: string[],
    revenue: CurrencyRevenueDto[],
  ): Promise<SettlementDto | null> {
    if (!this.config.stripeEnabled) return null;
    const mrr = revenue.map((r) => ({ currency: r.currency, mrrMinor: r.mrrMinor }));
    try {
      const rows = await this.stripe.balanceTransactions(since);
      return { ...summariseSettlements(rows, keys, now, mrr), error: null };
    } catch (e) {
      this.logger.error('Could not read Stripe balance transactions', { err: e });
      return {
        ...summariseSettlements([], keys, now, mrr),
        error: `Stripe couldn’t be read: ${e instanceof Error ? e.message : 'unknown error'}`,
      };
    }
  }

  // ------------------------------------------------------------------ parents

  private async parents(): Promise<RevenueDashboardDto['parents']> {
    const [total, subs] = await Promise.all([
      this.prisma.parentProfile.count({ where: { user: { deletedAt: null } } }),
      this.prisma.subscription.findMany({
        where: { status: { in: ACTIVE_STATUSES }, plan: { isFree: false } },
        select: {
          userId: true,
          status: true,
          interval: true,
          cancelAtPeriodEnd: true,
          plan: { select: { code: true, name: true } },
        },
      }),
    ]);
    // One running subscription per parent (the latest wins if there are several).
    const byUser = new Map(subs.map((s) => [s.userId, s]));
    const paid = [...byUser.values()];
    const count = (f: (s: (typeof paid)[number]) => boolean) => paid.filter(f).length;
    return {
      total,
      paid: paid.length,
      free: Math.max(0, total - paid.length),
      trialing: count((s) => s.status === SubscriptionStatus.TRIALING),
      pastDue: count((s) => s.status === SubscriptionStatus.PAST_DUE),
      cancelling: count((s) => s.cancelAtPeriodEnd),
      byPlan: slices(paid.map((s) => [s.plan.code, s.plan.name])),
      byInterval: slices(
        paid.map((s) => [s.interval, s.interval === 'YEAR' ? 'Yearly' : 'Monthly']),
      ),
    };
  }

  // ------------------------------------------------------------------ money

  private async money(keys: string[], now: Date) {
    const month0 = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const d30 = new Date(now.getTime() - 30 * DAY_MS);
    const [payments, gifts, parentSubs] = await Promise.all([
      this.prisma.payment.findMany({
        where: { status: 'SUCCEEDED', provider: { in: [...REAL] } },
        select: { amountMinor: true, currency: true, createdAt: true },
      }),
      // Gifts are one-time payments (often by guests), so they aren't Payment rows.
      this.prisma.gift.findMany({
        where: { status: { in: ['PAID', 'REDEEMED'] }, provider: 'STRIPE', paidAt: { not: null } },
        select: { amountMinor: true, currency: true, paidAt: true },
      }),
      this.prisma.subscription.findMany({
        where: {
          status: { in: ACTIVE_STATUSES },
          provider: { in: [...REAL] },
          plan: { isFree: false },
        },
        select: {
          interval: true,
          user: { select: { countryId: true } },
          plan: { select: { prices: { where: { isActive: true } } } },
        },
      }),
    ]);

    const cur = new Map<string, CurrencyRevenueDto>();
    const get = (c: string) => {
      const k = c.toUpperCase();
      if (!cur.has(k))
        cur.set(k, {
          currency: k,
          thisMonthMinor: 0,
          last30DaysMinor: 0,
          allTimeMinor: 0,
          mrrMinor: 0,
          mrrParentsMinor: 0,
        });
      return cur.get(k)!;
    };
    const monthly = new Map<string, RevenueMonthDto>();
    const bucket = (month: string, currency: string) => {
      const k = `${month}|${currency.toUpperCase()}`;
      if (!monthly.has(k))
        monthly.set(k, {
          month,
          currency: currency.toUpperCase(),
          parentsMinor: 0,
        });
      return monthly.get(k)!;
    };
    const add = (at: Date, amount: number, currency: string) => {
      const c = get(currency);
      c.allTimeMinor += amount;
      if (at >= month0) c.thisMonthMinor += amount;
      if (at >= d30) c.last30DaysMinor += amount;
      if (keys.includes(monthKey(at))) {
        bucket(monthKey(at), currency).parentsMinor += amount;
      }
    };

    for (const p of payments) add(p.createdAt, p.amountMinor, p.currency);
    for (const g of gifts) add(g.paidAt!, g.amountMinor, g.currency);
    for (const s of parentSubs) {
      const price = resolvePrice(s.plan.prices, s.user.countryId, s.interval as BillingInterval);
      if (!price) continue;
      const m = s.interval === 'YEAR' ? Math.round(price.amountMinor / 12) : price.amountMinor;
      const c = get(price.currency);
      c.mrrMinor += m;
      c.mrrParentsMinor += m;
    }
    // Every month present for every currency, so timelines have no gaps.
    for (const c of cur.keys()) for (const k of keys) bucket(k, c);
    return {
      revenue: [...cur.values()].sort(
        (a, b) => b.allTimeMinor - a.allTimeMinor || a.currency.localeCompare(b.currency),
      ),
      monthly: [...monthly.values()].sort(
        (a, b) => a.month.localeCompare(b.month) || a.currency.localeCompare(b.currency),
      ),
    };
  }

  // ------------------------------------------------------------------ growth

  private async growth(keys: string[], since: Date): Promise<GrowthMonthDto[]> {
    const [parents, paidParents, cancelled] = await Promise.all([
      this.prisma.parentProfile.findMany({
        where: { createdAt: { gte: since } },
        select: { createdAt: true },
      }),
      this.prisma.subscription.findMany({
        where: {
          provider: { in: [...REAL] },
          plan: { isFree: false },
          status: { not: 'PENDING' },
          createdAt: { gte: since },
        },
        select: { createdAt: true },
      }),
      Promise.all([
        this.prisma.subscription.findMany({
          where: { provider: { in: [...REAL] }, canceledAt: { gte: since } },
          select: { canceledAt: true },
        }),
      ]),
    ]);
    const tally = (dates: Date[]) => {
      const m = new Map<string, number>();
      for (const d of dates) m.set(monthKey(d), (m.get(monthKey(d)) ?? 0) + 1);
      return m;
    };
    const a = tally(parents.map((r) => r.createdAt));
    const b = tally(paidParents.map((r) => r.createdAt));
    const e = tally(cancelled[0].map((r) => r.canceledAt!));
    return keys.map((month) => ({
      month,
      newParents: a.get(month) ?? 0,
      newPaidParents: b.get(month) ?? 0,
      cancellations: e.get(month) ?? 0,
    }));
  }

  private async recent(): Promise<RecentPaymentDto[]> {
    const [payments] = await Promise.all([
      this.prisma.payment.findMany({
        where: { provider: { in: [...REAL] } },
        orderBy: { createdAt: 'desc' },
        take: 15,
        select: {
          createdAt: true,
          amountMinor: true,
          currency: true,
          status: true,
          user: { select: { email: true } },
          subscription: { select: { plan: { select: { name: true } } } },
        },
      }),
    ]);
    return [
      ...payments.map((p) => ({
        at: p.createdAt.toISOString(),
        kind: 'PARENT' as const,
        who: p.user.email,
        plan: p.subscription?.plan.name ?? '–',
        amountMinor: p.amountMinor,
        currency: p.currency,
        status: p.status,
      })),
    ]
      .sort((x, y) => y.at.localeCompare(x.at))
      .slice(0, 15);
  }
}

const emptyTotals = (): SettlementTotalsDto => ({
  grossMinor: 0,
  feeMinor: 0,
  netMinor: 0,
  refundsMinor: 0,
  payments: 0,
});

function addTo(t: SettlementTotalsDto, x: StripeSettlement) {
  t.feeMinor += x.fee;
  t.netMinor += x.net;
  if (x.amount < 0) t.refundsMinor += -x.amount;
  else {
    t.grossMinor += x.amount;
    t.payments++;
  }
}

/**
 * Payout-currency totals from Stripe balance transactions, the average rate Stripe used per
 * charged currency, and running plans' monthly value converted at those rates.
 */
export function summariseSettlements(
  rows: StripeSettlement[],
  keys: string[],
  now: Date,
  mrrByCurrency: { currency: string; mrrMinor: number }[],
): Omit<SettlementDto, 'error'> {
  const counts = new Map<string, number>();
  for (const r of rows) counts.set(r.currency, (counts.get(r.currency) ?? 0) + 1);
  const payout = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'USD';
  const month0 = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const d30 = new Date(now.getTime() - 30 * DAY_MS);
  const thisMonth = emptyTotals();
  const last30Days = emptyTotals();
  const period = emptyTotals();
  const monthly = new Map(keys.map((k) => [k, { month: k, ...emptyTotals() }]));
  const rateSum = new Map<string, { settled: number; charged: number; payments: number }>();
  for (const r of rows) {
    if (r.currency !== payout) continue;
    addTo(period, r);
    if (r.created >= month0) addTo(thisMonth, r);
    if (r.created >= d30) addTo(last30Days, r);
    const m = monthly.get(monthKey(r.created));
    if (m) addTo(m, r);
    if (r.amount > 0 && r.chargedCurrency && r.chargedAmount && r.chargedCurrency !== payout) {
      const x = rateSum.get(r.chargedCurrency) ?? { settled: 0, charged: 0, payments: 0 };
      x.settled += r.amount;
      x.charged += r.chargedAmount;
      x.payments++;
      rateSum.set(r.chargedCurrency, x);
    }
  }
  const rates = [...rateSum.entries()]
    .map(([currency, x]) => ({ currency, rate: x.settled / x.charged, payments: x.payments }))
    .sort((a, b) => b.payments - a.payments);
  let mrrMinor = 0;
  const unconverted: SettlementDto['unconverted'] = [];
  for (const c of mrrByCurrency) {
    if (!c.mrrMinor) continue;
    if (c.currency === payout) mrrMinor += c.mrrMinor;
    else {
      const rate = rates.find((r) => r.currency === c.currency)?.rate;
      if (rate) mrrMinor += Math.round(c.mrrMinor * rate);
      else unconverted.push({ currency: c.currency, mrrMinor: c.mrrMinor });
    }
  }
  return {
    currency: payout,
    thisMonth,
    last30Days,
    period,
    monthly: [...monthly.values()],
    rates,
    mrrMinor,
    unconverted,
  };
}

function slices(pairs: [string, string][]): CountSlice[] {
  const m = new Map<string, CountSlice>();
  for (const [key, label] of pairs) {
    const s = m.get(key) ?? { key, label, count: 0 };
    s.count++;
    m.set(key, s);
  }
  return [...m.values()].sort((a, b) => b.count - a.count);
}
