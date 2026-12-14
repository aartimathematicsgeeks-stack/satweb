'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type { PracticeSessionDetail, PracticeSummary } from '@/shared/types';
import type { CreatePracticeSessionInput, PracticeAnswerInput } from '@/shared/validation';
import { studentApi } from '@/lib/api';
import { studentKeys } from '@/features/student/query-keys';
import { applyAnswer, startProblem, type StartProblem } from './flow';

export function useDailyChallenge() {
  return useQuery({
    queryKey: studentKeys.dailyChallenge(),
    queryFn: () => studentApi.practice.dailyChallenge(),
  });
}

export function usePracticeHistory(page = 1, pageSize = 10) {
  return useQuery({
    queryKey: studentKeys.practiceHistory(page),
    queryFn: () => studentApi.practice.list({ page, pageSize }),
    placeholderData: (prev) => prev,
  });
}

export function usePracticeSession(sessionId: string) {
  return useQuery({
    queryKey: studentKeys.practiceSession(sessionId),
    queryFn: () => studentApi.practice.get(sessionId),
    enabled: !!sessionId,
    staleTime: Infinity,
  });
}

/** Populated by `useCompletePractice`; the API returns the summary from /complete (idempotent). */
export function usePracticeSummary(sessionId: string) {
  return useQuery<PracticeSummary | null>({
    queryKey: studentKeys.practiceSummary(sessionId),
    queryFn: () => null,
    enabled: false,
    staleTime: Infinity,
  });
}

/**
 * Starts a practice session and opens the player. Exposes a classified problem so screens can
 * show "no questions yet" or the ask-your-parent card instead of a raw error.
 */
export function useStartPractice() {
  const qc = useQueryClient();
  const router = useRouter();
  const m = useMutation({
    mutationFn: (input: CreatePracticeSessionInput) => studentApi.practice.create(input),
    onSuccess: (session) => {
      qc.setQueryData(studentKeys.practiceSession(session.id), session);
      void qc.invalidateQueries({ queryKey: studentKeys.dailyChallenge() });
      void qc.invalidateQueries({ queryKey: studentKeys.dashboard() });
      router.push(`/student/practice/${session.id}`);
    },
  });
  const problem: StartProblem | null = m.error ? startProblem(m.error) : null;
  return {
    start: m.mutate,
    isPending: m.isPending,
    variables: m.variables,
    error: m.error,
    problem,
    reset: m.reset,
  };
}

export function usePracticeAnswer(sessionId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: PracticeAnswerInput) => studentApi.practice.answer(sessionId, input),
    onSuccess: (fb, input) => {
      qc.setQueryData<PracticeSessionDetail>(studentKeys.practiceSession(sessionId), (old) =>
        old ? applyAnswer(old, fb, input) : old,
      );
      // Misses and retests change the Review Lab.
      if (fb.mistake || fb.review) void qc.invalidateQueries({ queryKey: ['student', 'mistakes'] });
      if (fb.newAchievements.length)
        void qc.invalidateQueries({ queryKey: studentKeys.achievements() });
    },
  });
}

export function usePracticeHint(sessionId: string) {
  return useMutation({
    mutationFn: (questionId: string) => studentApi.practice.hint(sessionId, questionId),
  });
}

export function useCompletePractice(sessionId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => studentApi.practice.complete(sessionId),
    onSuccess: (summary) => {
      qc.setQueryData(studentKeys.practiceSummary(sessionId), summary);
      qc.setQueryData<PracticeSessionDetail>(studentKeys.practiceSession(sessionId), (old) =>
        old
          ? {
              ...old,
              status: 'COMPLETED',
              completedAt: old.completedAt ?? new Date().toISOString(),
            }
          : old,
      );
      void qc.invalidateQueries({
        queryKey: studentKeys.practice(),
        predicate: (q) => q.queryKey[2] !== 'session' && q.queryKey[2] !== 'summary',
      });
      void qc.invalidateQueries({ queryKey: studentKeys.dashboard() });
      void qc.invalidateQueries({ queryKey: studentKeys.progress() });
      void qc.invalidateQueries({ queryKey: studentKeys.performance() });
      void qc.invalidateQueries({ queryKey: studentKeys.achievements() });
      void qc.invalidateQueries({ queryKey: studentKeys.learn() });
    },
  });
}
