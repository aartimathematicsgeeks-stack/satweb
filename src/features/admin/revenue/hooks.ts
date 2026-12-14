'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export const revenueKeys = {
  dashboard: (months: number) => ['admin', 'revenue', months] as const,
};

/** Admin → Revenue data (real payments only; USD figures come from Stripe payouts). */
export function useRevenue(months: number) {
  return useQuery({
    queryKey: revenueKeys.dashboard(months),
    queryFn: () => api.admin.revenue(months),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
}
