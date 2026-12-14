import {
  REVIEW_INTERVAL_DAYS,
  REVIEW_STEPS_TO_FIX,
  RUSHED_FRACTION,
  TIME_PRESSURE_FACTOR,
  type MistakeType,
  type QuestionTrap,
} from '@/shared/mistakes';
import type { AnswerKey, QuestionResponse } from '@/shared/validation';
import { parseNumeric } from '../../questions/domain/answer-evaluator';

export interface Diagnosis {
  /** The engine's best reason for the miss. */
  type: MistakeType;
  /** The authored trap behind the chosen answer, when there is one. */
  trap: QuestionTrap | null;
  /** RUSHED / TIME_PRESSURE when the timing stood out. */
  pace: 'RUSHED' | 'TIME_PRESSURE' | null;
}

/** Parses stored traps, dropping anything malformed. */
export function trapsOf(raw: unknown): QuestionTrap[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (t): t is QuestionTrap =>
      !!t &&
      typeof t === 'object' &&
      typeof (t as QuestionTrap).type === 'string' &&
      typeof (t as QuestionTrap).why === 'string',
  );
}

/** The trap that matches a wrong response: the chosen option, or a known wrong number. */
export function matchTrap(
  traps: QuestionTrap[],
  key: AnswerKey,
  response: QuestionResponse | null,
): QuestionTrap | null {
  if (!response) return null;
  if (response.type === 'SINGLE_CHOICE')
    return traps.find((t) => t.key !== undefined && t.key === response.optionKey) ?? null;
  if (response.type === 'NUMERIC' && key.type === 'NUMERIC') {
    const value = parseNumeric(response.value);
    if (value === null) return null;
    const tol = Math.max(key.tolerance ?? 0, 1e-9);
    return traps.find((t) => t.value !== undefined && Math.abs(t.value - value) <= tol) ?? null;
  }
  return null;
}

/** Timing signal: much faster than expected = rushed; much slower = a time sink. */
export function paceOf(
  timeTakenMs: number | null | undefined,
  expectedTimeSec: number,
): Diagnosis['pace'] {
  if (!timeTakenMs || timeTakenMs <= 0 || expectedTimeSec <= 0) return null;
  const expectedMs = expectedTimeSec * 1000;
  if (timeTakenMs < expectedMs * RUSHED_FRACTION) return 'RUSHED';
  if (timeTakenMs > expectedMs * TIME_PRESSURE_FACTOR) return 'TIME_PRESSURE';
  return null;
}

/**
 * Why a wrong answer happened: the authored trap of the chosen answer comes first (it names the
 * specific misconception); otherwise the timing; otherwise unknown until the student says.
 */
export function diagnose(input: {
  traps: unknown;
  answerKey: AnswerKey;
  response: QuestionResponse | null;
  timeTakenMs?: number | null;
  expectedTimeSec: number;
}): Diagnosis {
  const trap = matchTrap(trapsOf(input.traps), input.answerKey, input.response);
  const pace = paceOf(input.timeTakenMs, input.expectedTimeSec);
  return { type: trap?.type ?? pace ?? 'UNKNOWN', trap, pace };
}

// ------------------------------------------------------------------------------------- schedule

const DAY_MS = 86_400_000;

/** A new (or repeated) miss: first retest is due right away. */
export function scheduleAfterMiss(now: Date): { reviewStep: number; nextReviewAt: Date } {
  return {
    reviewStep: 0,
    nextReviewAt: new Date(now.getTime() + REVIEW_INTERVAL_DAYS[0] * DAY_MS),
  };
}

/**
 * After a retest. Correct: one step closer (fixed after REVIEW_STEPS_TO_FIX); the next retest waits
 * the next interval. Wrong: back to the start, and the next try waits a day.
 */
export function scheduleAfterReview(
  step: number,
  correct: boolean,
  now: Date,
): { reviewStep: number; nextReviewAt: Date; fixed: boolean } {
  if (!correct)
    return { reviewStep: 0, nextReviewAt: new Date(now.getTime() + DAY_MS), fixed: false };
  const next = step + 1;
  if (next >= REVIEW_STEPS_TO_FIX) return { reviewStep: next, nextReviewAt: now, fixed: true };
  const wait = REVIEW_INTERVAL_DAYS[next] ?? REVIEW_INTERVAL_DAYS[REVIEW_INTERVAL_DAYS.length - 1]!;
  return { reviewStep: next, nextReviewAt: new Date(now.getTime() + wait * DAY_MS), fixed: false };
}

/** The last retest uses the original question; earlier ones use a fresh question on the skill. */
export function retestsOriginal(step: number): boolean {
  return step >= REVIEW_STEPS_TO_FIX - 1;
}
