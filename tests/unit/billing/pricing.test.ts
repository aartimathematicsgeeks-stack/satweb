import { describe, expect, it } from 'vitest';
import {
  addInterval,
  resolvePrice,
  resolvePrices,
  type PriceRow,
} from '@/server/modules/billing/pricing';
import { mapStripeStatus } from '@/server/modules/billing/stripe-webhook.service';

const row = (
  id: string,
  countryId: string | null,
  interval: 'MONTH' | 'YEAR',
  isActive = true,
): PriceRow => ({
  id,
  countryId,
  currency: countryId ? 'CAD' : 'USD',
  amountMinor: 100,
  interval,
  isActive,
});

describe('price resolution', () => {
  const prices = [
    row('usd-m', null, 'MONTH'),
    row('usd-y', null, 'YEAR'),
    row('cad-m', 'CA', 'MONTH'),
  ];

  it('uses default prices when no country is given', () => {
    expect(resolvePrices(prices, null).map((p) => p.id)).toEqual(['usd-m', 'usd-y']);
  });

  it('prefers country prices per interval and falls back to default for the rest', () => {
    expect(resolvePrices(prices, 'CA').map((p) => p.id)).toEqual(['cad-m', 'usd-y']);
    expect(resolvePrice(prices, 'CA', 'YEAR')?.id).toBe('usd-y');
  });

  it('is independent of row order and ignores inactive rows', () => {
    const reversed = [...prices].reverse();
    expect(resolvePrices(reversed, 'CA').map((p) => p.id)).toEqual(['cad-m', 'usd-y']);
    expect(
      resolvePrices([row('x', 'CA', 'MONTH', false), row('d', null, 'MONTH')], 'CA').map(
        (p) => p.id,
      ),
    ).toEqual(['d']);
  });

  it('returns null when no price exists for the interval', () => {
    expect(resolvePrice([row('m', null, 'MONTH')], 'US', 'YEAR')).toBeNull();
  });

  it('adds billing intervals', () => {
    expect(addInterval(new Date('2026-01-15T00:00:00Z'), 'MONTH').toISOString()).toBe(
      '2026-02-15T00:00:00.000Z',
    );
    expect(addInterval(new Date('2026-01-15T00:00:00Z'), 'YEAR').toISOString()).toBe(
      '2027-01-15T00:00:00.000Z',
    );
  });

  it('maps Stripe statuses conservatively', () => {
    expect(mapStripeStatus('active')).toBe('ACTIVE');
    expect(mapStripeStatus('past_due')).toBe('PAST_DUE');
    expect(mapStripeStatus('canceled')).toBe('CANCELED');
    expect(mapStripeStatus('incomplete')).toBe('PENDING');
  });
});
