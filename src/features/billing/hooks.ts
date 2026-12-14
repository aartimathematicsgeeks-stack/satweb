'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CheckoutInput } from '@/shared/validation';
import { api } from '@/lib/api';

export const billingKeys = {
  overview: ['parent', 'billing'] as const,
  plans: (countryCode: string | null) =>
    ['parent', 'billing', 'plans', countryCode ?? 'all'] as const,
};

export function useBillingOverview() {
  return useQuery({ queryKey: billingKeys.overview, queryFn: () => api.billing.overview() });
}

/** Plans priced for the parent's country (falls back to all prices when none). */
export function useBillingPlans(countryCode: string | null) {
  return useQuery({
    queryKey: billingKeys.plans(countryCode),
    queryFn: () => api.public.plans(countryCode ?? undefined),
    staleTime: 10 * 60_000,
  });
}

/** Starts checkout and hands the browser to the provider (or the dev simulator in mock mode). */
export function useCheckout() {
  return useMutation({
    mutationFn: (input: CheckoutInput) => api.billing.checkout(input),
    onSuccess: (r) => window.location.assign(r.checkoutUrl),
  });
}

export function useBillingPortal() {
  return useMutation({
    mutationFn: () => api.billing.portal(),
    onSuccess: (r) => window.location.assign(r.url),
  });
}

export function useCancelSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => api.billing.cancel(),
    onSuccess: (overview) => qc.setQueryData(billingKeys.overview, overview),
  });
}

export function useCompleteMockCheckout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (checkoutId: string) => api.billing.completeMockCheckout(checkoutId),
    onSuccess: (overview) => {
      qc.setQueryData(billingKeys.overview, overview);
      // New entitlements change what each child can access.
      void qc.invalidateQueries({ queryKey: ['parent', 'children'] });
    },
  });
}
