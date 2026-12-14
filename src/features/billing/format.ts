/**
 * Pure billing/pricing formatting helpers (no React, no services) shared by the public
 * pricing page and the parent billing area.
 */
import { BillingInterval, FeatureKey, type SubscriptionStatus } from '@/shared/constants';
import type { PlanDto, PlanPriceDto } from '@/shared/types';
import { toMajor } from '@/shared/billing/promo';

/** Formats money stored in minor units (cents) for display. */
export function formatMoney(amountMinor: number, currency: string, locale?: string): string {
  const code = currency.toUpperCase();
  const major = toMajor(amountMinor, code);
  const whole = Number.isInteger(major);
  try {
    return new Intl.NumberFormat(locale ?? 'en-US', {
      style: 'currency',
      currency: code,
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: whole ? 0 : 2,
    }).format(major);
  } catch {
    return `${code} ${whole ? major.toFixed(0) : major.toFixed(2)}`;
  }
}

/** All currencies a list of plans is priced in, in a stable order. */
export function planCurrencies(plans: PlanDto[]): string[] {
  const set = new Set<string>();
  for (const p of plans) for (const price of p.prices) set.add(price.currency.toUpperCase());
  return [...set].sort();
}

/** Picks the preferred currency: the requested one when any plan is priced in it, else the first available. */
export function pickCurrency(plans: PlanDto[], preferred?: string | null): string | null {
  const all = planCurrencies(plans);
  if (preferred && all.includes(preferred.toUpperCase())) return preferred.toUpperCase();
  return all[0] ?? null;
}

export function findPrice(
  plan: PlanDto,
  interval: BillingInterval,
  currency: string | null,
): PlanPriceDto | null {
  if (!currency) return null;
  return (
    plan.prices.find(
      (p) => p.interval === interval && p.currency.toUpperCase() === currency.toUpperCase(),
    ) ?? null
  );
}

/**
 * Percentage saved by paying yearly instead of 12× monthly (rounded down), or null when
 * either price is missing or there is no saving.
 */
export function yearlySavingPercent(plan: PlanDto, currency: string | null): number | null {
  const monthly = findPrice(plan, BillingInterval.MONTH, currency);
  const yearly = findPrice(plan, BillingInterval.YEAR, currency);
  if (!monthly || !yearly || monthly.amountMinor <= 0) return null;
  const full = monthly.amountMinor * 12;
  const pct = Math.floor(((full - yearly.amountMinor) / full) * 100);
  return pct > 0 ? pct : null;
}

export function intervalLabel(
  interval: BillingInterval,
  style: 'short' | 'long' = 'short',
): string {
  if (style === 'long')
    return interval === BillingInterval.YEAR ? 'Billed yearly' : 'Billed monthly';
  return interval === BillingInterval.YEAR ? '/year' : '/month';
}

export const FEATURE_LABELS: Record<FeatureKey, { label: string; description: string }> = {
  [FeatureKey.UNLIMITED_PRACTICE]: {
    label: 'Unlimited practice and worksheets',
    description: 'No daily cap on practice questions or printable worksheets.',
  },
  [FeatureKey.MOCK_EXAMS]: {
    label: 'Full mock tests',
    description:
      'Full-length, timed Digital SAT practice tests with a score estimate and detailed review.',
  },
  [FeatureKey.AI_TUTOR]: {
    label: 'AI tutor',
    description: 'Step-by-step guidance, only when you switch it on for your student.',
  },
  [FeatureKey.DETAILED_ANALYTICS]: {
    label: 'Detailed progress reports',
    description: 'Domain and skill-level insight for parents.',
  },
  [FeatureKey.MULTI_CHILD]: {
    label: 'Multiple students',
    description: 'A separate study profile for each student.',
  },
};

export function featureLabel(key: string): string {
  return (FEATURE_LABELS as Record<string, { label: string } | undefined>)[key]?.label ?? key;
}

export const SUBSCRIPTION_STATUS: Record<
  SubscriptionStatus,
  { label: string; tone: 'success' | 'warning' | 'danger' | 'neutral' | 'info' }
> = {
  PENDING: { label: 'Pending payment', tone: 'warning' },
  TRIALING: { label: 'Trial', tone: 'info' },
  ACTIVE: { label: 'Active', tone: 'success' },
  PAST_DUE: { label: 'Payment overdue', tone: 'danger' },
  CANCELED: { label: 'Canceled', tone: 'neutral' },
  EXPIRED: { label: 'Expired', tone: 'neutral' },
};

export function paymentStatusTone(status: string): 'success' | 'warning' | 'danger' | 'neutral' {
  const s = status.toUpperCase();
  if (s === 'SUCCEEDED' || s === 'PAID' || s === 'COMPLETED') return 'success';
  if (s === 'PENDING' || s === 'PROCESSING') return 'warning';
  if (s === 'FAILED' || s === 'REFUNDED' || s === 'CANCELED' || s === 'CANCELLED') return 'danger';
  return 'neutral';
}

export function titleCase(s: string): string {
  return s
    .toLowerCase()
    .split(/[_\s]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/** Short human description of a plan's student limit. */
export function studentLimitLabel(maxStudents: number): string {
  return maxStudents === 1 ? '1 student profile' : `Up to ${maxStudents} student profiles`;
}

/** Best yearly saving across plans, for the interval toggle label. */
export function bestSaving(plans: PlanDto[], currency: string | null): number | null {
  const all = plans
    .map((p) => yearlySavingPercent(p, currency))
    .filter((x): x is number => x !== null);
  return all.length ? Math.max(...all) : null;
}

/** Plans in display order: free first, then by the lowest monthly price. */
export function sortPlans(plans: PlanDto[], currency: string | null): PlanDto[] {
  const monthly = (p: PlanDto) =>
    p.isFree
      ? -1
      : (findPrice(p, BillingInterval.MONTH, currency)?.amountMinor ?? Number.MAX_SAFE_INTEGER);
  return [...plans].sort((a, b) => monthly(a) - monthly(b));
}

/** Monthly-equivalent of a yearly price ("$33.25/month"), or null. */
export function monthlyEquivalent(plan: PlanDto, currency: string | null): string | null {
  const yearly = findPrice(plan, BillingInterval.YEAR, currency);
  if (!yearly || !currency) return null;
  return `${formatMoney(Math.round(yearly.amountMinor / 12), currency)}/month`;
}
