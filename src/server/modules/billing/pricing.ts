import type { BillingInterval } from '@/shared/constants';

export interface PriceRow {
  id: string;
  countryId: string | null;
  currency: string;
  amountMinor: number;
  interval: BillingInterval;
  isActive: boolean;
}

/**
 * Picks the price list shown to a buyer in `countryId`:
 * per interval, a country-specific active price wins; otherwise the default (countryId = null) price.
 * Pure function so the fallback rule is unit-testable.
 */
export function resolvePrices<P extends PriceRow>(prices: P[], countryId: string | null): P[] {
  const byInterval = new Map<BillingInterval, P>();
  for (const p of prices) {
    if (!p.isActive) continue;
    const current = byInterval.get(p.interval);
    if (countryId && p.countryId === countryId) {
      if (!current || current.countryId !== countryId) byInterval.set(p.interval, p);
    } else if (p.countryId === null && !current) {
      byInterval.set(p.interval, p);
    }
  }
  const order: BillingInterval[] = ['MONTH', 'YEAR'];
  return order.flatMap((i) => {
    const p = byInterval.get(i);
    return p ? [p] : [];
  });
}

/** Single price for (country, interval) using the same fallback rule. */
export function resolvePrice<P extends PriceRow>(
  prices: P[],
  countryId: string | null,
  interval: BillingInterval,
): P | null {
  return resolvePrices(prices, countryId).find((p) => p.interval === interval) ?? null;
}

/** Adds one billing interval to a date (used for mock periods and provisional Stripe periods). */
export function addInterval(from: Date, interval: BillingInterval): Date {
  const d = new Date(from);
  if (interval === 'YEAR') d.setUTCFullYear(d.getUTCFullYear() + 1);
  else d.setUTCMonth(d.getUTCMonth() + 1);
  return d;
}
