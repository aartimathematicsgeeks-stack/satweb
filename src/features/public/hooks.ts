'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { homeFor, useMode, useSession } from '@/store/session';
import { activeCatalog } from './catalog';
import { hasDialCode } from '@/shared/phone';

export const publicKeys = {
  catalog: ['public', 'catalog'] as const,
  plans: (countryCode?: string | null) => ['public', 'plans', countryCode ?? 'all'] as const,
};

/** Academic catalog (countries, grades, sections and the rest), active entries only. */
export function useCatalog() {
  return useQuery({
    queryKey: publicKeys.catalog,
    queryFn: async () => activeCatalog(await api.public.catalog()),
    staleTime: 10 * 60_000,
  });
}

export function usePublicPlans(countryCode?: string | null) {
  return useQuery({
    queryKey: publicKeys.plans(countryCode),
    queryFn: () => api.public.plans(countryCode ?? undefined),
    staleTime: 10 * 60_000,
  });
}

/** Published parent testimonials (empty on error: social proof is never essential). */
export function usePublicTestimonials() {
  const q = useQuery({
    queryKey: ['public', 'testimonials'],
    queryFn: () => api.public.testimonials(),
    staleTime: 30 * 60_000,
    retry: false,
  });
  return q.data ?? [];
}

/**
 * The visitor's country code from the CDN (null when unknown, e.g. local development).
 * `undefined` while loading.
 */
export function useVisitorCountry(): string | null | undefined {
  const q = useQuery({
    queryKey: ['public', 'geo'],
    queryFn: async () => (await api.public.geo()).countryCode,
    staleTime: Infinity,
    retry: false,
  });
  if (q.isError) return null;
  return q.data;
}

/**
 * The country whose prices a visitor should see first: their own when it has prices, otherwise
 * `fallback` when the country is unknown, otherwise `other` (the default USD prices).
 */
export function pickPriceCountry(
  visitor: string | null,
  priced: (code: string) => boolean,
  fallback: string,
  other: string,
): string {
  if (!visitor) return priced(fallback) ? fallback : other;
  return priced(visitor) ? visitor : other;
}

/**
 * The country to preselect on sign-up forms: the visitor's own when it is in the list, the United
 * States when the country can't be detected (the launch market), none when the visitor's country
 * isn't listed (they choose). `undefined` while the country or the list is loading.
 */
export function useSignupCountry(countries: { value: string }[]): string | undefined {
  const visitor = useVisitorCountry();
  if (visitor === undefined || countries.length === 0) return undefined;
  if (countries.length === 1) return countries[0]!.value;
  const listed = (code: string) => countries.some((c) => c.value === code);
  if (visitor) return listed(visitor) ? visitor : undefined;
  return listed('US') ? 'US' : undefined;
}

/**
 * The dial-code country to preselect on a phone field: the visitor's (from their IP) when known,
 * else the United States, the launch market. `undefined` while the visitor's country loads.
 */
export function usePhoneCountry(): string | undefined {
  const visitor = useVisitorCountry();
  if (visitor === undefined) return undefined;
  return hasDialCode(visitor) ? visitor.toUpperCase() : 'US';
}

/** Where the public site's primary CTA should go for the current visitor. */
export function useCtaTarget() {
  const ready = useSession((s) => s.ready);
  const mode = useMode();
  return { ready, signedIn: mode !== 'guest', dashboardHref: homeFor(mode) };
}
