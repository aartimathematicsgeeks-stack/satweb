import { describe, expect, it } from 'vitest';
import { summariseSettlements } from '@/server/modules/billing/revenue.service';
import type { StripeSettlement } from '@/server/modules/billing/providers/stripe-billing.provider';

const now = new Date('2026-11-20T10:00:00Z');
const keys = ['2026-10', '2026-11'];
const row = (o: Partial<StripeSettlement>): StripeSettlement => ({
  created: new Date('2026-11-10T00:00:00Z'),
  type: 'charge',
  amount: 0,
  fee: 0,
  net: 0,
  currency: 'USD',
  chargedAmount: null,
  chargedCurrency: null,
  ...o,
});

describe('summariseSettlements', () => {
  it('totals payouts in USD, learns rates from charges and converts MRR', () => {
    const rows = [
      // CA$31.99 charged → $23.40 settled, $1.20 fee
      row({ amount: 2340, fee: 120, net: 2220, chargedAmount: 3199, chargedCurrency: 'CAD' }),
      // October USD charge
      row({
        created: new Date('2026-10-05T00:00:00Z'),
        amount: 5900,
        fee: 200,
        net: 5700,
        chargedAmount: 5900,
        chargedCurrency: 'USD',
      }),
      // refund this month
      row({
        type: 'refund',
        amount: -1000,
        fee: 0,
        net: -1000,
        chargedAmount: 1000,
        chargedCurrency: 'USD',
      }),
    ];
    const s = summariseSettlements(rows, keys, now, [
      { currency: 'CAD', mrrMinor: 3999 }, // CA$39.99
      { currency: 'USD', mrrMinor: 799 },
      { currency: 'AED', mrrMinor: 2499 }, // no AED payment yet
    ]);
    expect(s.currency).toBe('USD');
    expect(s.period).toEqual({
      grossMinor: 8240,
      feeMinor: 320,
      netMinor: 6920,
      refundsMinor: 1000,
      payments: 2,
    });
    expect(s.thisMonth).toMatchObject({ grossMinor: 2340, netMinor: 1220, refundsMinor: 1000 });
    expect(s.monthly.map((m) => m.netMinor)).toEqual([5700, 1220]);
    expect(s.rates).toEqual([{ currency: 'CAD', rate: 2340 / 3199, payments: 1 }]);
    // $7.99 + CA$39.99 at the learned rate (≈ $29.25)
    expect(s.mrrMinor).toBe(799 + Math.round(3999 * (2340 / 3199)));
    expect(s.unconverted).toEqual([{ currency: 'AED', mrrMinor: 2499 }]);
  });

  it('defaults to USD with zeros when there is nothing yet', () => {
    const s = summariseSettlements([], keys, now, []);
    expect(s.currency).toBe('USD');
    expect(s.period.payments).toBe(0);
    expect(s.monthly).toHaveLength(2);
  });
});
