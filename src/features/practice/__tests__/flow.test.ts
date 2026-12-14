import { describe, expect, it } from 'vitest';
import { ApiError } from '@/shared/api-client';
import {
  allAnswered,
  applyAnswer,
  attemptFor,
  clampTimeTaken,
  resumeIndex,
  startProblem,
} from '../flow';
import { Q1, Q2, feedback, session } from './fixtures';

describe('practice flow', () => {
  it('resumes at the first unanswered question, or the last one when all are answered', () => {
    const s = session();
    expect(resumeIndex(s.questions)).toBe(0);
    const one = applyAnswer(s, feedback({ questionId: Q1 }), {
      response: { type: 'SINGLE_CHOICE', optionKey: 'A' },
      hintUsed: false,
      timeTakenMs: 1000,
    });
    expect(resumeIndex(one.questions)).toBe(1);
    const both = applyAnswer(one, feedback({ questionId: Q2, isCorrect: true, scoreFraction: 1 }), {
      response: { type: 'SINGLE_CHOICE', optionKey: 'B' },
      hintUsed: false,
      timeTakenMs: 1000,
    });
    expect(resumeIndex(both.questions)).toBe(1);
    expect(allAnswered(both.questions)).toBe(true);
    expect(resumeIndex([])).toBe(0);
  });

  it('applies server feedback once and updates counters from the server reveal', () => {
    const s = session();
    const input = {
      response: { type: 'SINGLE_CHOICE' as const, optionKey: 'B' },
      hintUsed: true,
      timeTakenMs: 1200,
    };
    const next = applyAnswer(
      s,
      feedback({ isCorrect: true, scoreFraction: 1, xpAwarded: 5 }),
      input,
    );
    expect(next.answeredCount).toBe(1);
    expect(next.correctCount).toBe(1);
    expect(next.xpEarned).toBe(5);
    expect(next.questions[0]!.answer?.reveal.isCorrect).toBe(true);
    expect(next.questions[0]!.answer?.hintUsed).toBe(true);
    // Replaying the same feedback does not double count.
    expect(applyAnswer(next, feedback({ isCorrect: true, xpAwarded: 5 }), input)).toBe(next);
  });

  it('reuses the idempotency key for the same question and makes a new one for another', () => {
    let n = 0;
    const gen = () => `key-${++n}`;
    const a = attemptFor(null, Q1, gen);
    expect(attemptFor(a, Q1, gen)).toBe(a);
    const b = attemptFor(a, Q2, gen);
    expect(b.idempotencyKey).not.toBe(a.idempotencyKey);
    expect(n).toBe(2);
  });

  it('classifies start problems and clamps time', () => {
    expect(startProblem(new ApiError(409, 'CONFLICT', 'none'))).toBe('no-questions');
    expect(startProblem(new ApiError(404, 'NOT_FOUND', 'none'))).toBe('no-questions');
    expect(startProblem(new ApiError(402, 'ENTITLEMENT_REQUIRED', 'plan'))).toBe('entitlement');
    expect(startProblem(new ApiError(0, 'NETWORK_ERROR', 'offline'))).toBe('other');
    expect(clampTimeTaken(-5)).toBe(0);
    expect(clampTimeTaken(10 * 3600_000)).toBe(3600_000);
  });
});
