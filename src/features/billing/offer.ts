/**
 * The promo code advertised on the public site: wording shared by the top bar and the pricing page,
 * and a small "remembered code" so a code a visitor copied or claimed is applied on their billing
 * page after they sign up (browser storage, best effort only: the code can always be typed in).
 */
import type { PromoTerms } from '@/shared/billing/promo';
import { formatMoney } from './format';

const STORE_KEY = 'satprep.offer.code';

/** "Special offer on Premium" unless the admin wrote a short description to use as the headline. */
export function offerHeadline(offer: Pick<PromoTerms, 'description'>): string {
  const d = offer.description?.trim();
  return d && d.length <= 60 ? d : 'Special offer on Premium';
}

/** "25% off your first payment" / "$20 off for the first 3 months" / "10% off every payment". */
export function offerDiscountText(
  offer: Pick<
    PromoTerms,
    | 'discountType'
    | 'percentOff'
    | 'amountOffMinor'
    | 'currency'
    | 'duration'
    | 'durationMonths'
    | 'planCodes'
  >,
): string {
  const off =
    offer.discountType === 'PERCENT'
      ? `${offer.percentOff}% off`
      : `${formatMoney(offer.amountOffMinor ?? 0, offer.currency ?? 'USD')} off`;
  const what = offer.planCodes.length ? 'selected Premium plans' : 'Premium';
  switch (offer.duration) {
    case 'ONCE':
      return `${off} ${what}, first payment`;
    case 'REPEATING':
      return `${off} ${what} for ${
        offer.durationMonths === 1
          ? 'the first month'
          : `the first ${offer.durationMonths ?? 0} months`
      }`;
    default:
      return `${off} ${what}, every payment`;
  }
}

/** Short form for small screens: "25% off" / "$20 off". */
export function offerShortText(
  offer: Pick<PromoTerms, 'discountType' | 'percentOff' | 'amountOffMinor' | 'currency'>,
): string {
  return offer.discountType === 'PERCENT'
    ? `${offer.percentOff}% off Premium`
    : `${formatMoney(offer.amountOffMinor ?? 0, offer.currency ?? 'USD')} off Premium`;
}

/** Where "Claim" goes: sign up first, or straight to billing for a signed-in parent. */
export function offerClaimHref(code: string, signedIn: boolean): string {
  const q = `promo=${encodeURIComponent(code)}`;
  return signedIn ? `/parent/billing?${q}` : `/register/parent?${q}`;
}

export function rememberOffer(code: string): void {
  try {
    localStorage.setItem(STORE_KEY, code);
  } catch {
    // Storage blocked: the visitor can still type the code at checkout.
  }
}

export function rememberedOffer(): string | null {
  try {
    return localStorage.getItem(STORE_KEY);
  } catch {
    return null;
  }
}

export function forgetOffer(): void {
  try {
    localStorage.removeItem(STORE_KEY);
  } catch {
    // Nothing to forget.
  }
}
