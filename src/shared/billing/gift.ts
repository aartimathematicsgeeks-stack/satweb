/**
 * Gift rules shared by the server (checkout, redemption) and the gift pages, so the price a buyer
 * sees is the price they are charged. Pure: no I/O.
 */
import type { BillingInterval } from '@/shared/constants';

/** Gift lengths on sale. 12 months uses the yearly price (the best value). */
export const GIFT_MONTHS = [1, 3, 6, 12] as const;
export type GiftMonths = (typeof GIFT_MONTHS)[number];

/** Card designs a buyer can choose. */
export const GIFT_THEMES = ['medal', 'rocket', 'stars', 'books'] as const;
export type GiftTheme = (typeof GIFT_THEMES)[number];

/**
 * Each card design's look, shared by the web gift card and the gift emails so they match:
 * gradient (from → to), text color, ribbon color and the emoji in the corner.
 */
export const GIFT_THEME_STYLE: Record<
  GiftTheme,
  { label: string; emoji: string; from: string; to: string; ink: string; ribbon: string }
> = {
  medal: {
    label: 'Gold medal',
    emoji: '🏅',
    from: '#0E7490',
    to: '#14917C',
    ink: '#ffffff',
    ribbon: '#FFC857',
  },
  rocket: {
    label: 'Rocket',
    emoji: '🚀',
    from: '#D97706',
    to: '#FF8A5C',
    ink: '#ffffff',
    ribbon: '#FFF1EC',
  },
  stars: {
    label: 'Shining star',
    emoji: '🌟',
    from: '#ffc53d',
    to: '#ff8a4c',
    ink: '#3a2300',
    ribbon: '#ffffff',
  },
  books: {
    label: 'Bookworm',
    emoji: '📚',
    from: '#111827',
    to: '#2A3550',
    ink: '#ffffff',
    ribbon: '#D97706',
  },
};

/** A stored theme's style (unknown values fall back to the first design). */
export function giftThemeStyle(theme: string) {
  return GIFT_THEME_STYLE[theme as GiftTheme] ?? GIFT_THEME_STYLE.medal;
}

export const GIFT = {
  /** A paid gift can be claimed for this many days. */
  claimDays: 365,
  /** Latest delivery date a buyer can pick, in days from today. */
  maxDeliveryDays: 180,
  messageMax: 400,
} as const;

export interface GiftPriceInput {
  interval: BillingInterval;
  amountMinor: number;
  currency: string;
}

export interface GiftPrice {
  amountMinor: number;
  currency: string;
  /** What the same months cost at the monthly price (for "you save"), or null. */
  fullMinor: number | null;
}

/**
 * Price of a gift of `months` from one country's prices (one per interval, as resolved for the
 * buyer): 12 months = the yearly price (12 × monthly without one), otherwise months × monthly.
 * Null when the plan has no price that works.
 */
export function giftPrice(prices: GiftPriceInput[], months: number): GiftPrice | null {
  const monthly = prices.find((p) => p.interval === 'MONTH');
  const yearly = prices.find((p) => p.interval === 'YEAR');
  const fullMinor = monthly ? monthly.amountMinor * months : null;
  if (months === 12 && yearly)
    return { amountMinor: yearly.amountMinor, currency: yearly.currency.toUpperCase(), fullMinor };
  if (!monthly) return null;
  return {
    amountMinor: monthly.amountMinor * months,
    currency: monthly.currency.toUpperCase(),
    fullMinor,
  };
}

/** Whole percent saved against the monthly price (null when nothing is saved). */
export function giftSavingPercent(price: GiftPrice): number | null {
  if (!price.fullMinor || price.fullMinor <= price.amountMinor) return null;
  const pct = Math.floor(((price.fullMinor - price.amountMinor) / price.fullMinor) * 100);
  return pct > 0 ? pct : null;
}

/** "1 month", "6 months", "1 year". */
export function giftLengthLabel(months: number): string {
  if (months === 12) return '1 year';
  return months === 1 ? '1 month' : `${months} months`;
}

/**
 * Characters used in gift codes: no 0/O and 1/I/L, so codes are easy to read and type.
 * 32 symbols × 16 characters = 80 random bits.
 */
export const GIFT_CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

/**
 * A typed or pasted code in its canonical form (XXXX-XXXX-XXXX-XXXX), or null when it can't be
 * one. Lenient about case, spaces and dashes.
 */
export function normalizeGiftCode(input: string): string | null {
  const raw = input.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (raw.length !== 16 || [...raw].some((ch) => !GIFT_CODE_ALPHABET.includes(ch))) return null;
  return raw.match(/.{4}/g)!.join('-');
}
