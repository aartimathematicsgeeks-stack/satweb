/** Pure practice-player helpers (unit-testable, no React). */
import type {
  PracticeAnswerFeedback,
  PracticeQuestionState,
  PracticeSessionDetail,
} from '@/shared/types';
import type { QuestionResponse } from '@/shared/validation';
import { classifyError } from '@/features/student/errors';

/** Where to resume: the first unanswered question, or the last one if all are answered. */
export function resumeIndex(questions: PracticeQuestionState[]): number {
  const i = questions.findIndex((q) => !q.answer);
  return i === -1 ? Math.max(0, questions.length - 1) : i;
}

export function allAnswered(questions: PracticeQuestionState[]): boolean {
  return questions.length > 0 && questions.every((q) => !!q.answer);
}

/** Writes a server answer into the cached session so revisiting the question shows its reveal. */
export function applyAnswer(
  session: PracticeSessionDetail,
  fb: PracticeAnswerFeedback,
  input: { response: QuestionResponse; hintUsed: boolean; timeTakenMs: number },
): PracticeSessionDetail {
  let changed = false;
  const questions = session.questions.map((q) => {
    if (q.question.questionId !== fb.questionId || q.answer) return q;
    changed = true;
    const { isCorrect, scoreFraction, correctAnswer, explanation, explanationAssets } = fb;
    return {
      ...q,
      answer: {
        ...input,
        reveal: { isCorrect, scoreFraction, correctAnswer, explanation, explanationAssets },
      },
    };
  });
  if (!changed) return session;
  return {
    ...session,
    questions,
    answeredCount: session.answeredCount + 1,
    correctCount: session.correctCount + (fb.isCorrect ? 1 : 0),
    xpEarned: session.xpEarned + fb.xpAwarded,
  };
}

/** Clamp to the API's accepted range (0 – 1 h). */
export function clampTimeTaken(ms: number): number {
  return Math.max(0, Math.min(60 * 60 * 1000, Math.round(ms)));
}

export type StartProblem = 'no-questions' | 'entitlement' | 'other';

/** 409 → not enough published questions for that choice; 402 → plan limit. */
export function startProblem(e: unknown): StartProblem {
  const k = classifyError(e);
  if (k === 'entitlement') return 'entitlement';
  if (k === 'conflict' || k === 'not-found') return 'no-questions';
  return 'other';
}

/**
 * One answer attempt for the current question. The idempotency key is created once when the
 * attempt starts and reused for every retry (network errors), so the server scores it once.
 */
export interface AnswerAttempt {
  questionId: string;
  idempotencyKey: string;
}

export function attemptFor(
  current: AnswerAttempt | null,
  questionId: string,
  newId: () => string,
): AnswerAttempt {
  return current && current.questionId === questionId
    ? current
    : { questionId, idempotencyKey: newId() };
}
