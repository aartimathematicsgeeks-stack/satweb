import { revalidateTag } from 'next/cache';
import { sharedCache } from './shared-cache';

/** Cache tag of the public site's plan and price data (`'use cache'` in features/public/data). */
export const PUBLIC_PLANS_TAG = 'public-plans';

/** Shared (Redis) cache group of the public plan prices (src/lib/server-api). */
export const PUBLIC_PLANS_CACHE_GROUP = 'public-plans';

/**
 * Refreshes cached public prices after an admin change: the shared cache, then this instance's
 * `'use cache'` entries (a no-op outside a Next.js request: tests, scripts).
 */
export async function revalidatePublicPlans(): Promise<void> {
  await sharedCache().invalidate(PUBLIC_PLANS_CACHE_GROUP);
  try {
    revalidateTag(PUBLIC_PLANS_TAG, { expire: 0 });
  } catch {
    // Not running inside Next.js: there is no cache to refresh.
  }
}

/** Cache tag of the promo code advertised on the public site. */
export const PUBLIC_OFFER_TAG = 'public-offer';

/** Refreshes the cached public offer after an admin change. No-op outside a Next.js request. */
export function revalidatePublicOffer(): void {
  try {
    revalidateTag(PUBLIC_OFFER_TAG, { expire: 0 });
  } catch {
    // Not running inside Next.js: there is no cache to refresh.
  }
}

/** Cache tag of the testimonials shown on the public site. */
export const PUBLIC_TESTIMONIALS_TAG = 'public-testimonials';

/** Refreshes cached public testimonials after an admin change. No-op outside a Next.js request. */
export function revalidatePublicTestimonials(): void {
  try {
    revalidateTag(PUBLIC_TESTIMONIALS_TAG, { expire: 0 });
  } catch {
    // Not running inside Next.js: there is no cache to refresh.
  }
}
