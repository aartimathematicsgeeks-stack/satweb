/**
 * Promo-code rules shared by the server (checkout) and the parent billing page (preview), so the
 * price a parent sees is the price they are charged. Pure: no I/O.
 */
import type { BillingInterval } from '@/shared/constants';

export const PromoDiscountType = { PERCENT: 'PERCENT', FIXED: 'FIXED' } as const;
export type PromoDiscountType = (typeof PromoDiscountType)[keyof typeof PromoDiscountType];

export const PromoDuration = { ONCE: 'ONCE', REPEATING: 'REPEATING', FOREVER: 'FOREVER' } as const;
export type PromoDuration = (typeof PromoDuration)[keyof typeof PromoDuration];

/** The discount terms and restrictions of a code (what a parent may see). */
export interface PromoTerms {
  code: string;
  description: string | null;
  discountType: PromoDiscountType;
  percentOff: number | null;
  amountOffMinor: number | null;
  currency: string | null;
  duration: PromoDuration;
  durationMonths: number | null;
  /** Empty = every paid plan. */
  planCodes: string[];
  /** Empty = monthly and yearly. */
  intervals: BillingInterval[];
}

/** Currencies the app prices in with 3 decimal places; not supported (formatting assumes ≤ 2). */
export const THREE_DECIMAL_CURRENCIES = new Set(['BHD', 'JOD', 'KWD', 'OMR', 'TND']);
/** Currencies whose minor unit is the major unit (no decimals). */
export const ZERO_DECIMAL_CURRENCIES = new Set(['JPY', 'KRW', 'VND', 'CLP', 'UGX', 'XAF', 'XOF']);

/** Number of decimal places in `currency`'s minor unit (0 or 2). */
export function currencyDecimals(currency: string): 0 | 2 {
  return ZERO_DECIMAL_CURRENCIES.has(currency.toUpperCase()) ? 0 : 2;
}

/** Major units (e.g. 7.99) → minor units (799), rounded to the currency's precision. */
export function toMinor(major: number, currency: string): number {
  return Math.round(major * 10 ** currencyDecimals(currency));
}

/** Minor units → major units. */
export function toMajor(minor: number, currency: string): number {
  return minor / 10 ** currencyDecimals(currency);
}

/** Why the code can't be used for this plan and price, or null when it applies. */
export function promoMismatch(
  promo: Pick<PromoTerms, 'planCodes' | 'intervals' | 'discountType' | 'currency'>,
  target: { planCode: string; interval: BillingInterval; currency: string },
): string | null {
  if (promo.planCodes.length && !promo.planCodes.includes(target.planCode.toUpperCase()))
    return 'This code isn’t valid for this plan.';
  if (promo.intervals.length && !promo.intervals.includes(target.interval))
    return target.interval === 'YEAR'
      ? 'This code is only valid for monthly billing.'
      : 'This code is only valid for yearly billing.';
  if (
    promo.discountType === PromoDiscountType.FIXED &&
    promo.currency?.toUpperCase() !== target.currency.toUpperCase()
  )
    return `This code is only valid for prices in ${promo.currency}.`;
  return null;
}

/** Discount on one payment of `amountMinor`, never more than the payment itself. */
export function promoDiscountMinor(
  promo: Pick<PromoTerms, 'discountType' | 'percentOff' | 'amountOffMinor'>,
  amountMinor: number,
): number {
  const off =
    promo.discountType === PromoDiscountType.PERCENT
      ? Math.round((amountMinor * (promo.percentOff ?? 0)) / 100)
      : (promo.amountOffMinor ?? 0);
  return Math.max(0, Math.min(amountMinor, off));
}

/** "for the first payment" / "for the first 3 months" / "for as long as you subscribe". */
export function promoDurationLabel(promo: Pick<PromoTerms, 'duration' | 'durationMonths'>): string {
  switch (promo.duration) {
    case PromoDuration.ONCE:
      return 'on the first payment';
    case PromoDuration.REPEATING:
      return promo.durationMonths === 1
        ? 'for the first month'
        : `for the first ${promo.durationMonths ?? 0} months`;
    default:
      return 'for as long as you stay subscribed';
  }
}
