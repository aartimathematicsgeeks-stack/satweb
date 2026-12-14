import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import type {
  CatalogResponse,
  PlanDto,
  PublicOfferDto,
  PublicTestimonialDto,
} from '@/shared/types';
import { appConfig } from '@/lib/config';
import { serverApi } from '@/lib/server-api';
import { c } from '@/server/container';
import {
  PUBLIC_OFFER_TAG,
  PUBLIC_PLANS_TAG,
  PUBLIC_TESTIMONIALS_TAG,
} from '@/server/lib/public-cache';
import { activeCatalog } from './catalog';

/**
 * Live data for the public site. Cached for hours; when the API is unreachable (e.g. during
 * `next build` or an outage) these return null — cached only briefly — and pages render their
 * static copy without the live section.
 */
export async function getPublicCatalog(): Promise<CatalogResponse | null> {
  'use cache';
  try {
    const catalog = activeCatalog(await serverApi.public.catalog());
    cacheLife('hours');
    return catalog;
  } catch {
    cacheLife('minutes');
    return null;
  }
}

export async function getPublicPlans(): Promise<PlanDto[] | null> {
  'use cache';
  cacheTag(PUBLIC_PLANS_TAG);
  try {
    const plans = await serverApi.public.plans(appConfig.defaultCountry);
    cacheLife('hours');
    return plans;
  } catch {
    cacheLife('minutes');
    return null;
  }
}

export interface CountryPlans {
  countries: { code: string; name: string }[];
  /** Plans with the prices a buyer in each country pays (by country code). */
  plans: Record<string, PlanDto[]>;
  /** Default prices (USD) for a country without its own prices. */
  other?: PlanDto[];
}

/** Plans priced for every active country, for the pricing page's country picker. */
export async function getPublicPlansByCountry(): Promise<CountryPlans | null> {
  'use cache';
  cacheTag(PUBLIC_PLANS_TAG);
  try {
    const catalog = activeCatalog(await serverApi.public.catalog());
    const countries = catalog.countries
      .map((c) => ({ code: c.code, name: c.name }))
      .sort((a, b) => a.name.localeCompare(b.name));
    const [other, ...entries] = await Promise.all([
      serverApi.public.plans(),
      ...countries.map(async (c) => [c.code, await serverApi.public.plans(c.code)] as const),
    ]);
    cacheLife('hours');
    return {
      countries,
      plans: Object.fromEntries(entries as (readonly [string, PlanDto[]])[]),
      other: other as PlanDto[],
    };
  } catch {
    cacheLife('minutes');
    return null;
  }
}

/**
 * The promo code advertised on the public site (admin: Promo codes, "Show on website"), or null.
 * Cached for minutes and refreshed when an admin changes a code; the top bar also hides itself
 * when the offer's end time passes, so a stale cache never shows an expired code for long.
 */
export async function getFeaturedOffer(): Promise<PublicOfferDto | null> {
  'use cache';
  cacheTag(PUBLIC_OFFER_TAG);
  cacheLife('minutes');
  try {
    return await c().promos.featuredOffer();
  } catch {
    return null;
  }
}

/**
 * Published testimonials for the homepage (featured first). Empty when there are none or the
 * database is unreachable, and the homepage then leaves the section out.
 */
export async function getPublicTestimonials(): Promise<PublicTestimonialDto[]> {
  'use cache';
  cacheTag(PUBLIC_TESTIMONIALS_TAG);
  try {
    const list = await c().testimonials.published();
    cacheLife('hours');
    return list;
  } catch {
    cacheLife('minutes');
    return [];
  }
}
