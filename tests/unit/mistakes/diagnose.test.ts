import { describe, expect, it } from 'vitest';
import {
  diagnose,
  matchTrap,
  paceOf,
  retestsOriginal,
  scheduleAfterMiss,
  scheduleAfterReview,
  trapsOf,
} from '@/server/modules/mistakes/domain/diagnose';
import { previewOf } from '@/server/modules/mistakes/mistakes.service';
import type { QuestionTrap } from '@/shared/mistakes';

const traps: QuestionTrap[] = [
  { key: 'A', type: 'CALCULATION', why: 'You subtracted 7 instead of adding it.' },
  { key: 'C', type: 'MISREAD', why: '18 is the value of 3x, not x.' },
  { value: 18, type: 'MISREAD', why: '18 is 3x; the question asks for x.' },
];
const mc = { type: 'SINGLE_CHOICE', correct: 'B' } as const;
const num = { type: 'NUMERIC', value: 6, tolerance: 0 } as const;
const DAY = 86_400_000;
const now = new Date('2026-12-15T12:00:00Z');

describe('Mistake Detective diagnosis', () => {
  it('names the trap behind the chosen option', () => {
    const d = diagnose({
      traps,
      answerKey: mc,
      response: { type: 'SINGLE_CHOICE', optionKey: 'C' },
      timeTakenMs: 60_000,
      expectedTimeSec: 95,
    });
    expect(d).toEqual({ type: 'MISREAD', trap: traps[1], pace: null });
  });

  it('matches a known wrong number in any equivalent form', () => {
    expect(matchTrap(traps, num, { type: 'NUMERIC', value: '18.0' })?.why).toContain('3x');
    expect(matchTrap(traps, num, { type: 'NUMERIC', value: '36/2' })?.type).toBe('MISREAD');
    expect(matchTrap(traps, num, { type: 'NUMERIC', value: '7' })).toBeNull();
  });

  it('falls back to timing, then unknown', () => {
    const base = {
      traps: [],
      answerKey: mc,
      response: { type: 'SINGLE_CHOICE', optionKey: 'D' } as const,
      expectedTimeSec: 80,
    };
    expect(diagnose({ ...base, timeTakenMs: 5_000 }).type).toBe('RUSHED');
    expect(diagnose({ ...base, timeTakenMs: 200_000 }).type).toBe('TIME_PRESSURE');
    expect(diagnose({ ...base, timeTakenMs: 60_000 }).type).toBe('UNKNOWN');
    expect(diagnose({ ...base, timeTakenMs: null }).type).toBe('UNKNOWN');
  });

  it('keeps the trap as the reason and timing as a side note', () => {
    const d = diagnose({
      traps,
      answerKey: mc,
      response: { type: 'SINGLE_CHOICE', optionKey: 'A' },
      timeTakenMs: 3_000,
      expectedTimeSec: 95,
    });
    expect(d.type).toBe('CALCULATION');
    expect(d.pace).toBe('RUSHED');
  });

  it('ignores malformed stored traps', () => {
    expect(trapsOf(null)).toEqual([]);
    expect(trapsOf([{ key: 'A' }, traps[0]])).toEqual([traps[0]]);
    expect(paceOf(0, 60)).toBeNull();
  });
});

describe('Review Lab schedule', () => {
  it('retests right away, then 3 days, then a week, and fixes after three in a row', () => {
    expect(scheduleAfterMiss(now)).toEqual({ reviewStep: 0, nextReviewAt: now });
    const r1 = scheduleAfterReview(0, true, now);
    expect(r1).toMatchObject({ reviewStep: 1, fixed: false });
    expect(r1.nextReviewAt.getTime() - now.getTime()).toBe(3 * DAY);
    const r2 = scheduleAfterReview(1, true, now);
    expect(r2.nextReviewAt.getTime() - now.getTime()).toBe(7 * DAY);
    expect(scheduleAfterReview(2, true, now)).toMatchObject({ reviewStep: 3, fixed: true });
  });

  it('starts over after a wrong retest, a day later', () => {
    const r = scheduleAfterReview(2, false, now);
    expect(r).toMatchObject({ reviewStep: 0, fixed: false });
    expect(r.nextReviewAt.getTime() - now.getTime()).toBe(DAY);
  });

  it('uses a fresh question first and the original last', () => {
    expect([0, 1, 2].map(retestsOriginal)).toEqual([false, false, true]);
  });
});

describe('previewOf', () => {
  it('drops the passage and never cuts inside math', () => {
    expect(previewOf('A long passage.\n\n---\n\nWhich choice fits?')).toBe('Which choice fits?');
    const long = `What is ${'word '.repeat(30)}$\\frac{1}{2} + \\frac{3}{4}$ equal to?`;
    const p = previewOf(long, 160);
    expect((p.match(/\$/g) ?? []).length % 2).toBe(0);
    expect(p.endsWith('…')).toBe(true);
  });
});
