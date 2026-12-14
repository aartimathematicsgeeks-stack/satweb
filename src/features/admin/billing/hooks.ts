'use client';

/** Admin: payment requests (links / invoices) and one parent's plan. */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { AdminUserBillingDto, PaymentRequestsDto } from '@/shared/types';
import type * as V from '@/shared/validation';
import { api } from '@/lib/api';

export type PaymentTarget =
  | { kind: 'INSTITUTION'; id: string; countryCode: string | undefined }
  | { kind: 'PARENT'; id: string; countryCode: string | undefined };

export const paymentKeys = {
  requests: (t: { kind: string; id: string }) =>
    ['admin', 'payment-requests', t.kind, t.id] as const,
  userBilling: (id: string) => ['admin', 'users', id, 'billing'] as const,
  promoCodes: ['admin', 'promo-codes'] as const,
};

export function usePaymentRequests(target: PaymentTarget) {
  return useQuery({
    queryKey: paymentKeys.requests(target),
    queryFn: () => api.admin.users.paymentRequests(target.id),
  });
}

/** Plans the target can buy, priced for its country. */
export function useTargetPlans(target: PaymentTarget) {
  return useQuery({
    queryKey: ['admin', 'payment-plans', target.kind, target.countryCode ?? ''],
    queryFn: () => api.public.plans(target.countryCode),
    staleTime: 5 * 60_000,
  });
}

export function usePromoCodes(enabled = true) {
  return useQuery({
    queryKey: paymentKeys.promoCodes,
    queryFn: () => api.admin.promoCodes.list(),
    staleTime: 60_000,
    enabled,
  });
}

/** Every change returns the fresh list; the target's plan may change too. */
function useSetRequests(target: PaymentTarget) {
  const qc = useQueryClient();
  return (dto: PaymentRequestsDto) => {
    qc.setQueryData(paymentKeys.requests(target), dto);
    void qc.invalidateQueries({ queryKey: paymentKeys.userBilling(target.id) });
  };
}

export function useSendPaymentRequest(target: PaymentTarget) {
  const set = useSetRequests(target);
  return useMutation({
    mutationFn: (body: V.AdminPaymentRequestInput) =>
      api.admin.users.sendPaymentRequest(target.id, body),
    onSuccess: set,
  });
}

export function usePaymentRequestAction(target: PaymentTarget) {
  const set = useSetRequests(target);
  return useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'resend' | 'cancel' }) =>
      action === 'resend'
        ? api.admin.paymentRequests.resend(id)
        : api.admin.paymentRequests.cancel(id),
    onSuccess: set,
  });
}

export function useUserBilling(id: string) {
  return useQuery({
    queryKey: paymentKeys.userBilling(id),
    queryFn: () => api.admin.users.billing(id),
  });
}

export function useUserBillingActions(id: string) {
  const qc = useQueryClient();
  const set = (dto: AdminUserBillingDto) => {
    qc.setQueryData(paymentKeys.userBilling(id), dto);
    void qc.invalidateQueries({ queryKey: ['admin', 'payment-requests', 'PARENT', id] });
  };
  return {
    grant: useMutation({
      mutationFn: (body: V.AdminManualPlanInput) => api.admin.users.grantPlan(id, body),
      onSuccess: set,
    }),
    revoke: useMutation({ mutationFn: () => api.admin.users.revokePlan(id), onSuccess: set }),
    cancel: useMutation({
      mutationFn: () => api.admin.users.cancelSubscription(id),
      onSuccess: set,
    }),
  };
}
