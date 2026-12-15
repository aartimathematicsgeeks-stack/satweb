'use client';

/**
 * Data hooks for the parent area. Components stay presentational; all server state lives
 * in TanStack Query under stable keys rooted at ['parent', …].
 */
import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type { ConsentType } from '@/shared/constants';
import type { NotificationDto, StudentSummary } from '@/shared/types';
import type {
  AccountDeletionInput,
  CreateStudentInput,
  UpdateMeInput,
  UpdateStudentInput,
} from '@/shared/validation';
import { api } from '@/lib/api';
import { useSession } from '@/store/session';
import { useStudentScope } from './student-scope';

export const parentKeys = {
  all: ['parent'] as const,
  children: ['parent', 'children'] as const,
  child: (id: string) => ['parent', 'children', id] as const,
  progress: (id: string) => ['parent', 'children', id, 'progress'] as const,
  /** `grade`: an earlier class being looked back at ('' = the current class). */
  classes: (id: string) => ['parent', 'children', id, 'classes'] as const,
  overview: (id: string, grade = '') => ['parent', 'children', id, 'overview', grade] as const,
  performance: (id: string, grade = '') =>
    ['parent', 'children', id, 'performance', grade] as const,
  activity: (id: string, days: number, grade = '') =>
    ['parent', 'children', id, 'activity', days, grade] as const,
  achievements: (id: string, grade = '') =>
    ['parent', 'children', id, 'achievements', grade] as const,
  examAttempts: (id: string, grade = '') =>
    ['parent', 'children', id, 'exam-attempts', grade] as const,
  examResult: (id: string, attemptId: string) =>
    ['parent', 'children', id, 'exam-attempts', attemptId] as const,
  consents: ['parent', 'consents'] as const,
  /** Shared with the parent layout's unread badge. */
  notifications: ['parent', 'notifications'] as const,
};

// ------------------------------------------------------------------ children
export function useChildren() {
  return useQuery({ queryKey: parentKeys.children, queryFn: () => api.students.list() });
}

export function useChild(id: string | undefined) {
  const qc = useQueryClient();
  const { staff } = useStudentScope();
  return useQuery({
    queryKey: staff ? ['staff', 'students', id ?? '', 'summary'] : parentKeys.child(id ?? ''),
    queryFn: () =>
      staff ? api.staffStudents.get(id!).then((d) => d.student) : api.students.get(id!),
    enabled: !!id,
    initialData: () =>
      staff
        ? undefined
        : qc.getQueryData<StudentSummary[]>(parentKeys.children)?.find((c) => c.id === id),
  });
}

/** Progress reports for each child card on the overview (one request per child, in parallel). */
export function useChildrenProgress(ids: string[]) {
  return useQueries({
    queries: ids.map((id) => ({
      queryKey: parentKeys.progress(id),
      queryFn: () => api.students.progress(id),
    })),
  });
}

/** The classes a child has learnt in, newest first (the current class is always there). */
export function useChildClasses(id: string | undefined) {
  const { reads } = useStudentScope();
  return useQuery({
    queryKey: parentKeys.classes(id ?? ''),
    queryFn: () => reads.classes(id!),
    enabled: !!id,
  });
}
// `grade` (optional): an earlier class to look back at; omitted = the current class.
export function useChildOverview(id: string | undefined, grade?: string) {
  const { reads } = useStudentScope();
  return useQuery({
    queryKey: parentKeys.overview(id ?? '', grade),
    queryFn: () => reads.overview(id!, grade),
    enabled: !!id,
  });
}
export function useChildPerformance(id: string | undefined, grade?: string) {
  const { reads } = useStudentScope();
  return useQuery({
    queryKey: parentKeys.performance(id ?? '', grade),
    queryFn: () => reads.performance(id!, grade),
    enabled: !!id,
  });
}
export function useChildActivity(id: string | undefined, days: number, grade?: string) {
  const { reads } = useStudentScope();
  return useQuery({
    queryKey: parentKeys.activity(id ?? '', days, grade),
    queryFn: () => reads.activity(id!, days, grade),
    enabled: !!id,
  });
}
export function useChildAchievements(id: string | undefined, grade?: string) {
  const { reads } = useStudentScope();
  return useQuery({
    queryKey: parentKeys.achievements(id ?? '', grade),
    queryFn: () => reads.achievements(id!, grade),
    enabled: !!id,
  });
}
export function useChildExamAttempts(id: string | undefined, grade?: string) {
  const { reads } = useStudentScope();
  return useQuery({
    queryKey: parentKeys.examAttempts(id ?? '', grade),
    queryFn: () => reads.examAttempts(id!, grade),
    enabled: !!id,
  });
}
export function useExamResult(id: string | undefined, attemptId: string | undefined) {
  const { reads } = useStudentScope();
  return useQuery({
    queryKey: parentKeys.examResult(id ?? '', attemptId ?? ''),
    queryFn: () => reads.examResult(id!, attemptId!),
    enabled: !!id && !!attemptId,
  });
}

export function useCreateChild() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateStudentInput) => api.students.create(input),
    onSuccess: (child) => {
      qc.setQueryData<StudentSummary[]>(parentKeys.children, (prev) =>
        prev ? [...prev.filter((c) => c.id !== child.id), child] : prev,
      );
      qc.setQueryData(parentKeys.child(child.id), child);
      void qc.invalidateQueries({ queryKey: parentKeys.children });
      void refreshMeQuietly();
    },
  });
}

export function useUpdateChild(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateStudentInput) => api.students.update(id, input),
    onSuccess: (child) => {
      qc.setQueryData(parentKeys.child(id), child);
      void qc.invalidateQueries({ queryKey: parentKeys.children });
      void qc.invalidateQueries({ queryKey: parentKeys.overview(id) });
    },
  });
}

export function useDeleteChild(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => api.students.remove(id),
    onSuccess: () => {
      qc.setQueryData<StudentSummary[]>(parentKeys.children, (prev) =>
        prev?.filter((c) => c.id !== id),
      );
      qc.removeQueries({ queryKey: parentKeys.child(id) });
      void qc.invalidateQueries({ queryKey: parentKeys.children });
      void refreshMeQuietly();
    },
  });
}

/**
 * "Open learning profile": exchanges the parent session for a child-scoped token and
 * switches the app into student mode.
 */
export function useOpenLearningProfile() {
  const qc = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: async (studentId: string) => {
      const r = await api.account.startStudentSession({ studentId });
      qc.removeQueries({ queryKey: ['student'] });
      useSession.getState().enterStudent({
        token: r.accessToken,
        expiresAt: r.expiresAt,
        student: r.student,
      });
      return r;
    },
    onSuccess: () => router.replace('/student'),
  });
}

// ------------------------------------------------------------------ notifications
export function useNotifications() {
  return useQuery({ queryKey: parentKeys.notifications, queryFn: () => api.notifications.list() });
}
export function useMarkNotificationRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.notifications.markRead(id),
    onMutate: (id) => {
      qc.setQueryData<NotificationDto[]>(parentKeys.notifications, (prev) =>
        prev?.map((n) =>
          n.id === id && !n.readAt ? { ...n, readAt: new Date().toISOString() } : n,
        ),
      );
    },
    onSettled: () => qc.invalidateQueries({ queryKey: parentKeys.notifications }),
  });
}
export function useMarkAllNotificationsRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => api.notifications.markAllRead(),
    onSettled: () => qc.invalidateQueries({ queryKey: parentKeys.notifications }),
  });
}

// ------------------------------------------------------------------ account & privacy
export function useConsents() {
  return useQuery({ queryKey: parentKeys.consents, queryFn: () => api.account.consents() });
}

export function useUpdateConsent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: { type: ConsentType; granted: boolean }) =>
      api.account.updateConsent(input),
    onSuccess: (records) => {
      qc.setQueryData(parentKeys.consents, records);
      // Withdrawing AI consent switches the AI tutor off for children.
      void qc.invalidateQueries({ queryKey: parentKeys.children });
    },
  });
}

/** Whether the parent currently grants a consent (false while unknown). */
export function useHasConsent(type: ConsentType): { granted: boolean; loading: boolean } {
  const q = useConsents();
  return { granted: !!q.data?.find((c) => c.type === type)?.granted, loading: q.isLoading };
}

export function useUpdateMe() {
  return useMutation({
    mutationFn: (input: UpdateMeInput) => api.account.updateMe(input),
    onSuccess: (me) => useSession.getState().setMe(me),
  });
}

export function useExportData() {
  return useMutation({ mutationFn: () => api.account.exportData() });
}

export function useRequestDeletion() {
  return useMutation({
    mutationFn: (input: AccountDeletionInput) => api.account.requestDeletion(input),
  });
}

async function refreshMeQuietly() {
  try {
    useSession.getState().setMe(await api.account.me());
  } catch {
    // The next navigation refreshes it; nothing user-facing depends on this.
  }
}
