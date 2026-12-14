import { toMinor } from '@/shared/billing/promo';
import { FeatureKey } from '@/shared/constants';
import type { BillingInterval, PrismaClient } from '../../src/server/db/generated/client';

export interface PlanSeed {
  code: string;
  name: string;
  description: string;
  featureKeys: string[];
  maxStudents: number;
  isFree: boolean;
  highlighted: boolean;
  order: number;
  /** Major units (e.g. 24.99). `USD` is the default price (the US and every country without its own price); every other key is a country code. */
  prices: Partial<Record<'USD' | LocalCountry, Partial<Record<BillingInterval, number>>>>;
}

/** Countries with a local-currency price, and that currency (everyone else pays the USD default). */
export const LOCAL_CURRENCY = {
  CA: 'CAD',
  GB: 'GBP',
  IN: 'INR',
  AE: 'AED',
  SG: 'SGD',
  HK: 'HKD',
  KR: 'KRW',
  AU: 'AUD',
} as const;
export type LocalCountry = keyof typeof LOCAL_CURRENCY;

/** Monthly and yearly price in major units. */
const m = (month: number, year: number): Record<BillingInterval, number> => ({
  MONTH: month,
  YEAR: year,
});

// Launch prices (owner to confirm). Yearly is about 7 months of the monthly price.
export const PLANS: PlanSeed[] = [
  {
    code: 'FREE',
    name: 'Free',
    description:
      'Every skill lesson, 30 practice questions a day and one full-length practice test each month.',
    featureKeys: [],
    maxStudents: 1,
    isFree: true,
    highlighted: false,
    order: 0,
    prices: {},
  },
  {
    code: 'PREMIUM',
    name: 'Premium',
    description:
      'Unlimited practice, every full-length test, section tests and module drills, the AI tutor and detailed score reports.',
    featureKeys: [
      FeatureKey.UNLIMITED_PRACTICE,
      FeatureKey.MOCK_EXAMS,
      FeatureKey.AI_TUTOR,
      FeatureKey.DETAILED_ANALYTICS,
    ],
    maxStudents: 1,
    isFree: false,
    highlighted: true,
    order: 1,
    prices: {
      USD: m(24.99, 179),
      CA: m(32.99, 239),
      GB: m(19.99, 145),
      IN: m(999, 6999),
      AE: m(89, 649),
      SG: m(32.99, 239),
      HK: m(189, 1390),
      KR: m(32900, 239000),
      AU: m(37.99, 275),
    },
  },
  {
    code: 'FAMILY',
    name: 'Family',
    description:
      'Everything in Premium for up to 3 students (siblings or twins), each with their own study profile and reports.',
    featureKeys: [
      FeatureKey.UNLIMITED_PRACTICE,
      FeatureKey.MOCK_EXAMS,
      FeatureKey.AI_TUTOR,
      FeatureKey.DETAILED_ANALYTICS,
      FeatureKey.MULTI_CHILD,
    ],
    maxStudents: 3,
    isFree: false,
    highlighted: false,
    order: 2,
    prices: {
      USD: m(34.99, 249),
      CA: m(45.99, 329),
      GB: m(27.99, 199),
      IN: m(1399, 9999),
      AE: m(125, 899),
      SG: m(45.99, 329),
      HK: m(269, 1890),
      KR: m(45900, 329000),
      AU: m(52.99, 379),
    },
  },
];

/** Every plan the seed and the deploy-time reference sync create. */
export const ALL_PLANS: PlanSeed[] = PLANS;

/**
 * Idempotent: plans are upserted by code; prices by (plan, country|default, interval, currency) using
 * findFirst + update/create (a compound unique containing a NULL column cannot be used with upsert).
 * Stripe price ids are left untouched so ones configured in the admin survive re-seeding.
 */
export async function seedCommerce(prisma: PrismaClient, log: (s: string) => void) {
  const countryRows = await prisma.country.findMany({
    where: { code: { in: Object.keys(LOCAL_CURRENCY) } },
    select: { id: true, code: true },
  });
  const countryIds = new Map(countryRows.map((c) => [c.code, c.id]));
  const missing = Object.keys(LOCAL_CURRENCY).filter((c) => !countryIds.has(c));
  if (missing.length)
    log(
      `commerce: countries ${missing.join(', ')} not seeded yet. Skipping their prices (re-run the seed after academics)`,
    );
  let priceCount = 0;

  for (const p of ALL_PLANS) {
    const data = {
      name: p.name,
      description: p.description,
      featureKeys: p.featureKeys,
      maxStudents: p.maxStudents,
      isFree: p.isFree,
      highlighted: p.highlighted,
      order: p.order,
      audience: 'PARENT' as const,
      isActive: true,
    };
    const plan = await prisma.subscriptionPlan.upsert({
      where: { code: p.code },
      update: data,
      create: { code: p.code, ...data },
    });

    const rows: {
      countryId: string | null;
      currency: string;
      interval: BillingInterval;
      amountMinor: number;
    }[] = [];
    for (const interval of ['MONTH', 'YEAR'] as const) {
      const usd = p.prices.USD?.[interval];
      if (usd !== undefined)
        rows.push({ countryId: null, currency: 'USD', interval, amountMinor: toMinor(usd, 'USD') });
      for (const [code, currency] of Object.entries(LOCAL_CURRENCY) as [LocalCountry, string][]) {
        const local = p.prices[code]?.[interval];
        const countryId = countryIds.get(code);
        if (local !== undefined && countryId)
          rows.push({ countryId, currency, interval, amountMinor: toMinor(local, currency) });
      }
    }
    for (const r of rows) {
      const existing = await prisma.planPrice.findFirst({
        where: {
          planId: plan.id,
          countryId: r.countryId,
          interval: r.interval,
          currency: r.currency,
        },
        select: { id: true },
      });
      if (existing)
        await prisma.planPrice.update({
          where: { id: existing.id },
          data: { amountMinor: r.amountMinor, isActive: true },
        });
      else await prisma.planPrice.create({ data: { planId: plan.id, ...r } });
      priceCount++;
    }
  }
  log(`commerce: ${ALL_PLANS.length} plans, ${priceCount} prices`);
}
