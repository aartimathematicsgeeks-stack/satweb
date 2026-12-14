import { describe, expect, it } from 'vitest';
import { seededRng } from '@/server/modules/exams/domain/random';
import {
  levelQuotas,
  selectPractice,
  type PracticeCandidate,
} from '@/server/modules/practice/domain/selection';
import { suggestLevel } from '@/server/modules/practice/domain/level';
import type { Difficulty } from '@/shared/constants';

const pool = (counts: Partial<Record<Difficulty, number>>, topics = 3): PracticeCandidate[] =>
  Object.entries(counts).flatMap(([d, n]) =>
    Array.from({ length: n }, (_, i) => ({
      questionId: `${d}-${i}`,
      versionId: `v-${d}-${i}`,
      topicId: `t${i % topics}`,
      chapterId: 'c1',
      subjectId: 's1',
      difficulty: d as Difficulty,
      lastAttemptAt: null,
    })),
  );

const tally = (picked: PracticeCandidate[]) => {
  const t = { EASY: 0, MEDIUM: 0, HARD: 0 };
  for (const p of picked) t[p.difficulty === 'CHALLENGE' ? 'HARD' : (p.difficulty as 'EASY')]++;
  return t;
};

const plenty = { EASY: 50, MEDIUM: 50, HARD: 50 };

describe('practice level quotas', () => {
  it('follows each level’s mix when every tier has enough questions', () => {
    expect(levelQuotas('FOUNDATION', 10, plenty)).toEqual({ EASY: 5, MEDIUM: 4, HARD: 1 });
    expect(levelQuotas('STANDARD', 20, plenty)).toEqual({ EASY: 6, MEDIUM: 9, HARD: 5 });
    expect(levelQuotas('ADVANCED', 20, plenty)).toEqual({ EASY: 2, MEDIUM: 7, HARD: 11 });
  });

  it('always adds up to the session size', () => {
    for (const level of ['FOUNDATION', 'STANDARD', 'ADVANCED'] as const) {
      for (let n = 1; n <= 30; n++) {
        const q = levelQuotas(level, n, plenty);
        expect(q.EASY + q.MEDIUM + q.HARD).toBe(n);
      }
    }
  });

  it('fills a short tier from its nearest tier, never making a short session', () => {
    expect(levelQuotas('ADVANCED', 10, { EASY: 20, MEDIUM: 20, HARD: 2 })).toEqual({
      EASY: 1,
      MEDIUM: 7,
      HARD: 2,
    });
    expect(levelQuotas('FOUNDATION', 10, { EASY: 0, MEDIUM: 3, HARD: 20 })).toEqual({
      EASY: 0,
      MEDIUM: 3,
      HARD: 7,
    });
  });

  it('caps at the pool size', () => {
    const q = levelQuotas('STANDARD', 10, { EASY: 1, MEDIUM: 2, HARD: 1 });
    expect(q).toEqual({ EASY: 1, MEDIUM: 2, HARD: 1 });
  });
});

describe('practice selection with a level', () => {
  it('Advanced picks mostly hard questions; Foundation mostly easy', () => {
    const p = pool({ EASY: 30, MEDIUM: 30, HARD: 20, CHALLENGE: 10 });
    expect(tally(selectPractice(p, 20, 'topic', seededRng(1), 'ADVANCED'))).toEqual({
      EASY: 2,
      MEDIUM: 7,
      HARD: 11,
    });
    expect(tally(selectPractice(p, 20, 'topic', seededRng(1), 'FOUNDATION'))).toEqual({
      EASY: 10,
      MEDIUM: 8,
      HARD: 2,
    });
  });

  it('orders the session easiest first and still spreads across topics', () => {
    const picked = selectPractice(pool(plenty), 10, 'topic', seededRng(2), 'STANDARD');
    const ranks = picked.map((p) => ({ EASY: 1, MEDIUM: 2, HARD: 3 })[p.difficulty as 'EASY']);
    expect([...ranks].sort()).toEqual(ranks);
    expect(new Set(picked.map((p) => p.topicId)).size).toBe(3);
  });

  it('without a level behaves as before', () => {
    const p = pool({ EASY: 5, HARD: 5 });
    expect(selectPractice(p, 6, 'topic', seededRng(3))).toEqual(
      selectPractice(p, 6, 'topic', seededRng(3), null),
    );
  });
});

describe('practice level suggestion', () => {
  const answers = (right: number, total: number) =>
    Array.from({ length: total }, (_, i) => i < right);

  it('waits for enough answers', () => {
    expect(suggestLevel('STANDARD', answers(29, 29))).toBeNull();
  });

  it('suggests moving up at 85% or more, down below 50%', () => {
    expect(suggestLevel('STANDARD', answers(43, 50))).toEqual({
      direction: 'UP',
      to: 'ADVANCED',
      accuracyPercent: 86,
      answers: 50,
    });
    expect(suggestLevel('STANDARD', answers(20, 50))).toMatchObject({
      direction: 'DOWN',
      to: 'FOUNDATION',
    });
    expect(suggestLevel('STANDARD', answers(35, 50))).toBeNull();
  });

  it('never suggests past the ends', () => {
    expect(suggestLevel('ADVANCED', answers(50, 50))).toBeNull();
    expect(suggestLevel('FOUNDATION', answers(0, 50))).toBeNull();
  });

  it('looks only at the most recent window', () => {
    expect(suggestLevel('STANDARD', [...answers(50, 50), ...answers(0, 50)])).toMatchObject({
      to: 'ADVANCED',
    });
  });
});

describe('CHALLENGE questions inside the hard tier', () => {
  const p = pool({ EASY: 20, MEDIUM: 20, HARD: 20, CHALLENGE: 20 });
  const challenge = (level: 'FOUNDATION' | 'ADVANCED') =>
    selectPractice(p, 20, 'topic', seededRng(5), level).filter((q) => q.difficulty === 'CHALLENGE')
      .length;
  it('Advanced fills its hard share with CHALLENGE questions first; Foundation avoids them', () => {
    expect(challenge('ADVANCED')).toBe(11);
    expect(challenge('FOUNDATION')).toBe(0);
  });
});
