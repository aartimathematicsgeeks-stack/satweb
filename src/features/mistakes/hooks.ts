'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { MistakeDiagnosisDto } from '@/shared/types';
import type { SelfReportType } from '@/shared/mistakes';
import { api, studentApi } from '@/lib/api';
import { useStudentScope } from '@/features/parent/student-scope';

/** Student-scoped keys start with 'student' so the session gate clears them with the rest. */
export const mistakeKeys = {
  all: ['student', 'mistakes'] as const,
  summary: () => ['student', 'mistakes', 'summary'] as const,
  list: (status: string, page: number) => ['student', 'mistakes', 'list', status, page] as const,
  one: (id: string) => ['student', 'mistakes', 'one', id] as const,
  child: (studentId: string) => ['parent', 'mistakes', studentId] as const,
  childList: (studentId: string, status: string, page: number) =>
    ['parent', 'mistakes', studentId, 'list', status, page] as const,
};

export function useMistakeSummary() {
  return useQuery({
    queryKey: mistakeKeys.summary(),
    queryFn: () => studentApi.mistakes.summary(),
  });
}

export function useMistakeList(status: 'OPEN' | 'FIXED', page = 1, pageSize = 20) {
  return useQuery({
    queryKey: mistakeKeys.list(status, page),
    queryFn: () => studentApi.mistakes.list({ status, page, pageSize }),
    placeholderData: (prev) => prev,
  });
}

export function useMistake(id: string) {
  return useQuery({
    queryKey: mistakeKeys.one(id),
    queryFn: () => studentApi.mistakes.get(id),
    enabled: !!id,
  });
}

/** "What went wrong?": the student's own reason. */
export function useReportMistake() {
  const qc = useQueryClient();
  return useMutation<MistakeDiagnosisDto, Error, { id: string; type: SelfReportType }>({
    mutationFn: ({ id, type }) => studentApi.mistakes.report(id, type),
    onSuccess: () => void qc.invalidateQueries({ queryKey: mistakeKeys.all }),
  });
}

// ---------------------------------------------------------------- parent view of a child

export function useChildMistakeSummary(studentId: string | undefined) {
  const { reads } = useStudentScope();
  return useQuery({
    queryKey: mistakeKeys.child(studentId ?? ''),
    queryFn: () => reads.mistakeSummary(studentId!),
    enabled: !!studentId,
  });
}

export function useChildMistakes(
  studentId: string | undefined,
  status: 'OPEN' | 'FIXED',
  page = 1,
) {
  return useQuery({
    queryKey: mistakeKeys.childList(studentId ?? '', status, page),
    queryFn: () => api.students.mistakes(studentId!, { status, page, pageSize: 10 }),
    enabled: !!studentId,
    placeholderData: (prev) => prev,
  });
}
