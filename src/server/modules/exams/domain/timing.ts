/** Server-authoritative exam timing rules. */
import { EXAM_SUBMISSION_GRACE_SECONDS, ExamAttemptStatus } from '@/shared/constants';

export const GRACE_MS = EXAM_SUBMISSION_GRACE_SECONDS * 1000;

export interface TimedAttempt {
  status: ExamAttemptStatus;
  deadlineAt: Date;
  remainingMsAtPause: number | null;
}

/** Milliseconds left for the student. Paused attempts do not lose time. */
export function remainingMs(a: TimedAttempt, now: Date): number {
  if (a.status === ExamAttemptStatus.PAUSED) return Math.max(0, a.remainingMsAtPause ?? 0);
  if (a.status !== ExamAttemptStatus.IN_PROGRESS) return 0;
  return Math.max(0, a.deadlineAt.getTime() - now.getTime());
}

/** True once an in-progress attempt is past deadline + grace: it must be auto-submitted. */
export function isOverdue(a: TimedAttempt, now: Date): boolean {
  return (
    a.status === ExamAttemptStatus.IN_PROGRESS && now.getTime() > a.deadlineAt.getTime() + GRACE_MS
  );
}

/** Answers are accepted while in progress and before deadline + grace. */
export function acceptsAnswers(a: TimedAttempt, now: Date): boolean {
  return a.status === ExamAttemptStatus.IN_PROGRESS && !isOverdue(a, now);
}

/** Active (unpaused) time spent, in whole seconds, given remaining time at submission. */
export function timeSpentSec(durationSec: number, remainingAtSubmitMs: number): number {
  return Math.max(
    0,
    Math.min(durationSec, Math.round((durationSec * 1000 - remainingAtSubmitMs) / 1000)),
  );
}
