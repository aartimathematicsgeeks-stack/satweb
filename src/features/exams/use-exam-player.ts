'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ExamAttemptState } from '@/shared/types';
import type { QuestionResponse } from '@/shared/validation';
import { studentApi } from '@/lib/api';
import { newId } from '@/lib/ids';
import { classifyError, friendlyError } from '@/features/student/errors';
import { reportStudentError } from '@/features/student/session-expiry';
import {
  forgetAttempt,
  invalidateExamLists,
  isFinal,
  submitAttempt,
  timed,
  type TimedAttempt,
} from './hooks';
import { anchorFrom, useCountdown, warningLevel, type TimerAnchor } from './timer';
import { useExamAutosave } from './use-autosave';

export type PlayerPhase =
  'active' | 'paused' | 'pausing' | 'resuming' | 'submitting' | 'submit-error' | 'leaving';

const sleep = (ms: number) => new Promise<boolean>((r) => setTimeout(() => r(false), ms));

/** Question statistics for the palette and the submit summary (never correctness). */
export function answerCounts(
  state: ExamAttemptState,
  answers: Record<string, { response: QuestionResponse | null; markedForReview: boolean }>,
) {
  let answered = 0;
  let marked = 0;
  for (const q of state.questions) {
    const a = answers[q.attemptQuestionId];
    if (a?.response) answered += 1;
    if (a?.markedForReview) marked += 1;
  }
  return {
    total: state.questions.length,
    answered,
    unanswered: state.questions.length - answered,
    marked,
  };
}

/**
 * Orchestrates one exam attempt: server-anchored countdown, autosave, pause/resume, time-up
 * auto-submit and the final submit. UI components only render what this returns.
 */
export function useExamPlayer(initial: TimedAttempt) {
  const router = useRouter();
  const qc = useQueryClient();
  const attemptId = initial.state.id;
  const [state, setState] = useState<ExamAttemptState>(initial.state);
  const [anchor, setAnchor] = useState<TimerAnchor>(() =>
    anchorFrom(initial.state.remainingMs, initial.receivedAt, initial.state.status === 'PAUSED'),
  );
  const [phase, setPhase] = useState<PlayerPhase>(
    initial.state.status === 'PAUSED' ? 'paused' : 'active',
  );
  const [error, setError] = useState<string | null>(null);
  const finishing = useRef(false);

  const applyState = useCallback((t: TimedAttempt) => {
    setState(t.state);
    setAnchor(anchorFrom(t.state.remainingMs, t.receivedAt, t.state.status === 'PAUSED'));
  }, []);

  /** Leaves for the results page once the attempt is final (submitted or auto-submitted). */
  const goToResults = useCallback(async () => {
    if (finishing.current) return;
    finishing.current = true;
    setPhase('leaving');
    await forgetAttempt(attemptId);
    invalidateExamLists(qc);
    router.replace(`/student/results/${attemptId}`);
  }, [attemptId, qc, router]);

  const engineRef = useRef<{ unblock: () => Promise<boolean>; block: () => void } | null>(null);

  /** The server refused answers (EXAM_CLOSED): find out whether the attempt is paused or finished. */
  const checkAttempt = useCallback(async () => {
    try {
      const t = timed(await studentApi.exams.attempt(attemptId));
      if (isFinal(t.state.status)) return void goToResults();
      applyState(t);
      if (t.state.status === 'PAUSED') setPhase('paused');
      else void engineRef.current?.unblock();
    } catch (e) {
      if (!reportStudentError(e)) setError(friendlyError(e));
    }
  }, [attemptId, applyState, goToResults]);

  const autosave = useExamAutosave({
    attemptId,
    serverAnswers: initial.state.answers,
    active: state.status === 'IN_PROGRESS' && (phase === 'active' || phase === 'submit-error'),
    send: (id, body) => studentApi.exams.saveAnswers(id, body),
    newId,
    onSync: useCallback(
      (s: { remainingMs: number; receivedAt: number }) =>
        setAnchor(anchorFrom(s.remainingMs, s.receivedAt, false)),
      [],
    ),
    onClosed: useCallback(() => void goToResults(), [goToResults]),
    onBlocked: useCallback(() => void checkAttempt(), [checkAttempt]),
    onError: useCallback((e: unknown) => void reportStudentError(e), []),
  });
  const { engine } = autosave;
  useEffect(() => {
    engineRef.current = engine;
  }, [engine]);

  // A paused attempt must not send answers until resumed.
  useEffect(() => {
    if (state.status === 'PAUSED') engine.block();
  }, [engine, state.status]);

  // Opening an attempt that has already finished goes straight to its results.
  useEffect(() => {
    if (isFinal(initial.state.status)) void goToResults();
  }, [initial.state.status, goToResults]);

  const remainingMs = useCountdown(anchor);
  const warning = warningLevel(remainingMs);

  // ------------------------------------------------------------ submit
  const submit = useCallback(
    async (reason: 'student' | 'timeout') => {
      if (finishing.current) return;
      finishing.current = true;
      setPhase('submitting');
      setError(null);
      // Give pending answers a chance to reach the server first (they also stay on the device).
      await Promise.race([engine.flush(), sleep(reason === 'timeout' ? 6000 : 10_000)]);
      try {
        await submitAttempt(attemptId);
        engine.stop();
        finishing.current = false;
        await goToResults();
      } catch (e) {
        finishing.current = false;
        const kind = classifyError(e);
        if (kind === 'exam-closed') return void goToResults();
        if (reportStudentError(e)) return;
        setError(friendlyError(e));
        setPhase('submit-error');
      }
    },
    [attemptId, engine, goToResults],
  );

  // Time is up: flush and submit (the server also auto-submits at the deadline).
  const autoSubmitted = useRef(false);
  useEffect(() => {
    if (remainingMs > 0 || anchor.frozen || state.status !== 'IN_PROGRESS' || autoSubmitted.current)
      return;
    autoSubmitted.current = true;
    void submit('timeout');
  }, [remainingMs, anchor.frozen, state.status, submit]);

  // ------------------------------------------------------------ pause / resume
  const canPause =
    state.pausePolicy === 'ALLOW_PAUSE' &&
    state.pausesRemaining > 0 &&
    state.status === 'IN_PROGRESS';

  const pause = useCallback(async () => {
    setPhase('pausing');
    setError(null);
    await Promise.race([engine.flush(), sleep(8000)]);
    try {
      const t = timed(await studentApi.exams.pause(attemptId));
      engine.block();
      applyState(t);
      setPhase(t.state.status === 'PAUSED' ? 'paused' : 'active');
    } catch (e) {
      if (classifyError(e) === 'exam-closed') return void checkAttempt();
      if (!reportStudentError(e)) setError(friendlyError(e));
      setPhase('active');
    }
  }, [attemptId, engine, applyState, checkAttempt]);

  const resume = useCallback(async () => {
    setPhase('resuming');
    setError(null);
    try {
      const t = timed(await studentApi.exams.resume(attemptId));
      if (isFinal(t.state.status)) return void goToResults();
      applyState(t);
      setPhase('active');
      void engine.unblock();
    } catch (e) {
      if (classifyError(e) === 'exam-closed') return void checkAttempt();
      if (!reportStudentError(e)) setError(friendlyError(e));
      setPhase('paused');
    }
  }, [attemptId, engine, applyState, checkAttempt, goToResults]);

  // ------------------------------------------------------------ leave warning
  const examRunning = state.status === 'IN_PROGRESS' && phase !== 'leaving';
  useEffect(() => {
    if (!examRunning) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      // Legacy browsers need returnValue set to show the prompt.
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [examRunning]);

  const counts = useMemo(() => answerCounts(state, autosave.answers), [state, autosave.answers]);

  return {
    state,
    phase,
    error,
    clearError: () => setError(null),
    remainingMs,
    frozen: anchor.frozen,
    warning,
    autosave,
    counts,
    canPause,
    pause,
    resume,
    submit,
    retrySubmit: () => submit('student'),
  };
}

export type ExamPlayerModel = ReturnType<typeof useExamPlayer>;
