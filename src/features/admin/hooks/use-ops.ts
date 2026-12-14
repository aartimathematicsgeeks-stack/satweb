/** Queries and mutations for imports, media, AI, users, plans, flags, settings and audit. */
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type * as V from '@/shared/validation';
import { api } from '@/lib/api';
import { adminKeys } from './keys';

// ---------------------------------------------------------------------------- imports
export function useImportHistory() {
  return useQuery({ queryKey: adminKeys.imports(), queryFn: () => api.admin.imports.list() });
}
export function useImportQuestions() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: V.QuestionImportInput) => api.admin.imports.questions(body),
    onSuccess: (r) => {
      if (r.dryRun) return;
      return Promise.all([
        qc.invalidateQueries({ queryKey: adminKeys.imports() }),
        qc.invalidateQueries({ queryKey: adminKeys.questions() }),
        qc.invalidateQueries({ queryKey: adminKeys.stats() }),
      ]);
    },
  });
}

// ---------------------------------------------------------------------------- assets
export function useAssets(query: { page: number; pageSize: number }, enabled = true) {
  return useQuery({
    queryKey: adminKeys.assets(query),
    queryFn: () => api.admin.assets.list(query),
    placeholderData: keepPreviousData,
    enabled,
  });
}
export function useUploadAsset() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (fd: FormData) => api.admin.assets.upload(fd),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.assetsAll() }),
  });
}

// ---------------------------------------------------------------------------- AI
export function useGenerateQuestions() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: V.AiGenerateQuestionsInput) => api.admin.ai.generateQuestions(body),
    onSuccess: () =>
      Promise.all([
        qc.invalidateQueries({ queryKey: adminKeys.questions() }),
        qc.invalidateQueries({ queryKey: adminKeys.stats() }),
      ]),
  });
}

// ---------------------------------------------------------------------------- users
export type UserListQuery = Partial<V.PaginationQuery> & { role?: string };
export function useUsers(query: UserListQuery) {
  return useQuery({
    queryKey: adminKeys.users(query),
    queryFn: () => api.admin.users.list(query),
    placeholderData: keepPreviousData,
  });
}
export function useUserMutations() {
  const qc = useQueryClient();
  const invalidate = () => qc.invalidateQueries({ queryKey: adminKeys.usersAll() });
  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: V.AdminUserUpdateInput }) =>
      api.admin.users.update(id, body),
    onSuccess: invalidate,
  });
  const invite = useMutation({
    mutationFn: (body: V.AdminInviteStaffInput) => api.admin.users.inviteStaff(body),
    onSuccess: invalidate,
  });
  return { update, invite };
}

// ---------------------------------------------------------------------------- plans
export function usePlans() {
  return useQuery({ queryKey: adminKeys.plans(), queryFn: () => api.admin.plans.list() });
}
export function useUpdatePlan() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      body,
    }: {
      id: string;
      body: Parameters<typeof api.admin.plans.update>[1];
    }) => api.admin.plans.update(id, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.plans() }),
  });
}

/** Saves one country's (or the default) prices; the response is the refreshed plan list. */
export function useSetPrices() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Parameters<typeof api.admin.plans.setPrices>[0]) =>
      api.admin.plans.setPrices(body),
    onSuccess: (plans) => qc.setQueryData(adminKeys.plans(), plans),
  });
}

// ---------------------------------------------------------------------------- promo codes
export function usePromoCodes() {
  return useQuery({ queryKey: adminKeys.promoCodes(), queryFn: () => api.admin.promoCodes.list() });
}
export function useCreatePromoCode() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Parameters<typeof api.admin.promoCodes.create>[0]) =>
      api.admin.promoCodes.create(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.promoCodes() }),
  });
}
export function useUpdatePromoCode() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      body,
    }: {
      id: string;
      body: Parameters<typeof api.admin.promoCodes.update>[1];
    }) => api.admin.promoCodes.update(id, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.promoCodes() }),
  });
}

// ---------------------------------------------------------------------------- testimonials
export function useTestimonials() {
  return useQuery({
    queryKey: adminKeys.testimonials(),
    queryFn: () => api.admin.testimonials.list(),
  });
}
export function useCreateTestimonial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: V.TestimonialCreateInput) => api.admin.testimonials.create(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.testimonials() }),
  });
}
export function useUpdateTestimonial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: V.TestimonialUpdateInput }) =>
      api.admin.testimonials.update(id, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.testimonials() }),
  });
}
export function useTestimonialCandidates(q: string, enabled: boolean) {
  return useQuery({
    queryKey: [...adminKeys.testimonials(), 'candidates', q],
    queryFn: () => api.admin.testimonials.candidates(q || undefined),
    enabled,
    placeholderData: keepPreviousData,
  });
}
export function useRequestTestimonials() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: V.TestimonialRequestInput) => api.admin.testimonials.request(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.testimonials() }),
  });
}
export function useResendTestimonialRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.admin.testimonials.resend(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.testimonials() }),
  });
}
export function useDeleteTestimonial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.admin.testimonials.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.testimonials() }),
  });
}

// ---------------------------------------------------------------------------- flags & settings
export function useFeatureFlags() {
  return useQuery({
    queryKey: adminKeys.featureFlags(),
    queryFn: () => api.admin.featureFlags.list(),
  });
}
export function useUpdateFeatureFlag() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      key,
      body,
    }: {
      key: string;
      body: { enabled: boolean; description?: string };
    }) => api.admin.featureFlags.update(key, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.featureFlags() }),
  });
}
export function useAppSettings() {
  return useQuery({ queryKey: adminKeys.settings(), queryFn: () => api.admin.settings.list() });
}
export function useUpdateAppSetting() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ key, value }: { key: string; value: unknown }) =>
      api.admin.settings.update(key, value),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.settings() }),
  });
}

// ---------------------------------------------------------------------------- audit
export type AuditQuery = Partial<V.PaginationQuery> & { entityType?: string; entityId?: string };
export function useAuditLogs(query: AuditQuery) {
  return useQuery({
    queryKey: adminKeys.audit(query),
    queryFn: () => api.admin.auditLogs(query),
    placeholderData: keepPreviousData,
  });
}

// ---------------------------------------------------------------------------- leads
export function useLeads(query: Partial<V.LeadListQuery>) {
  return useQuery({
    queryKey: adminKeys.leadList(query),
    queryFn: () => api.admin.leads.list(query),
    placeholderData: keepPreviousData,
  });
}
export function useLeadStats() {
  return useQuery({ queryKey: adminKeys.leadStats(), queryFn: () => api.admin.leads.stats() });
}
export function useLead(id: string | null) {
  return useQuery({
    queryKey: adminKeys.lead(id ?? ''),
    queryFn: () => api.admin.leads.get(id!),
    enabled: !!id,
  });
}
export function useLeadCampaigns() {
  return useQuery({
    queryKey: adminKeys.leadCampaigns(),
    queryFn: () => api.admin.leads.campaigns(),
  });
}
export function useDeleteLead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.admin.leads.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.leads() }),
  });
}
export function useLeadEmailPreview() {
  return useMutation({ mutationFn: (body: V.LeadEmailSendInput) => api.admin.leads.preview(body) });
}
export function useLeadEmailTest() {
  return useMutation({
    mutationFn: (body: V.LeadEmailTestInput) => api.admin.leads.sendTest(body),
  });
}
export function useSendLeadEmail() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: V.LeadEmailSendInput) => api.admin.leads.send(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.leads() }),
  });
}
