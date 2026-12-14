import { describe, expect, it } from 'vitest';
import { countdown, shortLeft } from '@/components/marketing/offer-bar';
import {
  offerClaimHref,
  offerDiscountText,
  offerHeadline,
  offerShortText,
} from '@/features/billing/offer';

const base = {
  description: null,
  discountType: 'PERCENT' as const,
  percentOff: 25,
  amountOffMinor: null,
  currency: null,
  duration: 'ONCE' as const,
  durationMonths: null,
  planCodes: [] as string[],
};

describe('website offer', () => {
  it('describes the discount the way checkout applies it', () => {
    expect(offerDiscountText(base)).toBe('25% off Premium, first payment');
    expect(offerDiscountText({ ...base, duration: 'REPEATING', durationMonths: 3 })).toBe(
      '25% off Premium for the first 3 months',
    );
    expect(offerDiscountText({ ...base, duration: 'FOREVER', planCodes: ['PREMIUM'] })).toBe(
      '25% off selected Premium plans, every payment',
    );
    expect(
      offerDiscountText({ ...base, discountType: 'FIXED', amountOffMinor: 2000, currency: 'USD' }),
    ).toBe('$20 off Premium, first payment');
  });

  it('uses a short admin description as the headline', () => {
    expect(offerHeadline(base)).toBe('Special offer on Premium');
    expect(offerHeadline({ description: 'Exam Season Sprint' })).toBe('Exam Season Sprint');
    expect(offerHeadline({ description: 'x'.repeat(61) })).toBe('Special offer on Premium');
  });

  it('sends visitors to sign up and parents to billing, carrying the code', () => {
    expect(offerClaimHref('EXAM25', false)).toBe('/register/parent?promo=EXAM25');
    expect(offerClaimHref('EXAM25', true)).toBe('/parent/billing?promo=EXAM25');
  });

  it('counts down and stops at the end time', () => {
    const end = Date.UTC(2026, 11, 31, 18, 29, 59);
    expect(countdown(end, end - (3 * 86_400 + 4 * 3600 + 5 * 60 + 9) * 1000)).toBe('3d 04h 05m');
    expect(countdown(end, end - (2 * 3600 + 9) * 1000)).toBe('02h 00m 09s');
    expect(shortLeft('3d 04h 05m')).toBe('3d left');
    expect(shortLeft('02h 00m 09s')).toBe('02h 00m left');
    expect(offerShortText(base)).toBe('25% off Premium');
    expect(countdown(end, end)).toBeNull();
    expect(countdown(end, end + 1)).toBeNull();
  });
});
