'use client';

import { useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import type { ExamAttemptState } from '@/shared/types';
import { studentApi } from '@/lib/api';
import { classifyError, isTransient } from '@/features/student/errors';
import { studentKeys } from '@/features/student/query-keys';
import { AutosaveEngine, browserStorage } from './autosave';
import { forgetKey, getOrCreateKey, startKeyName, submitKeyName } from './keys';
import { monotonicNow } from './timer';

export const FINAL_STATUSES = new Set(['SUBMITTED', 'AUTO_SUBMITTED']);
export const isFinal = (status: string) => FINAL_STATUSES.has(status);

export function useExamList() {
  return useQuery({ queryKey: studentKeys.exams(), queryFn: () => studentApi.exams.list() });
}

export function useExamTemplate(templateId: string) {
  return useQuery({
    queryKey: studentKeys.exam(templateId),
    queryFn: () => studentApi.exams.get(templateId),
    enabled: !!templateId,
  });
}

export function useExamAttempts() {
  return useQuery({
    queryKey: studentKeys.examAttempts(),
    queryFn: () => studentApi.exams.attempts(),
  });
}

export function useExamResult(attemptId: string) {
  return useQuery({
    queryKey: studentKeys.result(attemptId),
    queryFn: () => studentApi.exams.result(attemptId),
    enabled: !!attemptId,
    staleTime: Infinity,
    // Scoring finishes moments after submit; a 409 "not ready yet" is worth a few retries.
    retry: (count, e) => (classifyError(e) === 'conflict' || isTransient(e)) && count < 4,
    retryDelay: (n) => Math.min(4000, 800 * 2 ** n),
  });
}

/** Attempt state plus the local monotonic time the response arrived (anchor for the countdown). */
export interface TimedAttempt {
  state: ExamAttemptState;
  receivedAt: number;
}

export function timed(state: ExamAttemptState): TimedAttempt {
  return { state, receivedAt: monotonicNow() };
}

export function useExamAttempt(attemptId: string) {
  return useQuery<TimedAttempt>({
    queryKey: studentKeys.attempt(attemptId),
    queryFn: async () => timed(await studentApi.exams.attempt(attemptId)),
    enabled: !!attemptId,
    // The player owns the state after load; never refetch it underneath the student.
    staleTime: Infinity,
    gcTime: 0,
    retry: (count, e) => isTransient(e) && count < 3,
  });
}

export function invalidateExamLists(qc: QueryClient) {
  for (const key of [
    studentKeys.exams(),
    studentKeys.examAttempts(),
    studentKeys.dashboard(),
    studentKeys.progress(),
    studentKeys.performance(),
    studentKeys.achievements(),
  ])
    void qc.invalidateQueries({ queryKey: key });
}

/**
 * Starts (or resumes) an attempt. The idempotency key is persisted per student+template until the
 * server confirms, so a double click, retry or refresh mid-request returns the same attempt.
 */
export async function startAttempt(studentId: string, templateId: string): Promise<TimedAttempt> {
  const name = startKeyName(studentId, templateId);
  for (let i = 0; i < 2; i++) {
    const idempotencyKey = getOrCreateKey(name);
    let state: ExamAttemptState;
    try {
      state = await studentApi.exams.start(templateId, { idempotencyKey });
    } catch (e) {
      // Keep the key only when the request may have reached the server (so a retry is de-duplicated).
      if (!isTransient(e)) forgetKey(name);
      throw e;
    }
    forgetKey(name);
    // A stale key from an earlier, finished attempt: start a fresh one instead.
    if (isFinal(state.status) && i === 0) continue;
    return timed(state);
  }
  throw new Error('We couldn’t start this test. Please try again.');
}

export function useStartExam(studentId: string | undefined, templateId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => {
      if (!studentId) throw new Error('No learning profile is open.');
      return startAttempt(studentId, templateId);
    },
    onSuccess: (t) => {
      qc.setQueryData(studentKeys.attempt(t.state.id), t);
      void qc.invalidateQueries({ queryKey: studentKeys.exams() });
      void qc.invalidateQueries({ queryKey: studentKeys.exam(templateId) });
      void qc.invalidateQueries({ queryKey: studentKeys.examAttempts() });
    },
  });
}

/** Removes everything this device stored for an attempt. */
export async function forgetAttempt(attemptId: string) {
  await AutosaveEngine.discard(browserStorage, attemptId);
  forgetKey(submitKeyName(attemptId));
}

/** Submits with a persisted idempotency key; local autosave state is discarded once confirmed. */
export async function submitAttempt(attemptId: string) {
  const name = submitKeyName(attemptId);
  const idempotencyKey = getOrCreateKey(name);
  const res = await studentApi.exams.submit(attemptId, { idempotencyKey });
  await forgetAttempt(attemptId);
  return res;
}
