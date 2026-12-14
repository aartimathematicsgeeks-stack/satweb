import { describe, expect, it } from 'vitest';
import { seededRng } from '@/server/modules/exams/domain/random';
import {
  dailyChallengeSeed,
  interleaveBy,
  rankByFreshness,
  roundRobin,
  selectPractice,
  type PracticeCandidate,
} from '@/server/modules/practice/domain/selection';

const c = (id: string, over: Partial<PracticeCandidate> = {}): PracticeCandidate => ({
  questionId: id,
  versionId: `v${id}`,
  topicId: 't1',
  chapterId: 'c1',
  subjectId: 's1',
  difficulty: 'EASY',
  lastAttemptAt: null,
  ...over,
});

describe('practice selection', () => {
  it('prefers unseen questions, then the least recently attempted', () => {
    const ranked = rankByFreshness(
      [c('old', { lastAttemptAt: 1000 }), c('new'), c('older', { lastAttemptAt: 10 }), c('new2')],
      seededRng(1),
    );
    expect(
      ranked
        .slice(0, 2)
        .map((x) => x.questionId)
        .sort(),
    ).toEqual(['new', 'new2']);
    expect(ranked.slice(2).map((x) => x.questionId)).toEqual(['older', 'old']);
  });

  it('balances across subjects / topics with round-robin', () => {
    const pool = [
      c('a1', { subjectId: 'A' }),
      c('a2', { subjectId: 'A' }),
      c('a3', { subjectId: 'A' }),
      c('b1', { subjectId: 'B' }),
    ];
    const picked = selectPractice(pool, 3, 'subject', seededRng(4));
    expect(picked.filter((x) => x.subjectId === 'B')).toHaveLength(1);
    expect(picked).toHaveLength(3);
    expect(roundRobin([[1, 2, 3], [4], [5, 6]], 5)).toEqual([1, 4, 5, 2, 6]);
    expect(interleaveBy(['a1', 'a2', 'b1', 'b2'], (s) => s[0])).toEqual(['a1', 'b1', 'a2', 'b2']);
  });

  it('builds balanced, easiest-first chapter assessments', () => {
    const pool = (['EASY', 'MEDIUM', 'HARD', 'CHALLENGE'] as const).flatMap((d) => [
      c(`${d}-1`, { difficulty: d, topicId: 'x' }),
      c(`${d}-2`, { difficulty: d, topicId: 'y' }),
    ]);
    const picked = selectPractice(pool, 4, 'difficulty', seededRng(5));
    expect(picked.map((x) => x.difficulty)).toEqual(['EASY', 'MEDIUM', 'HARD', 'CHALLENGE']);
  });

  it('is deterministic for the daily challenge seed and independent of pool order', () => {
    const pool = Array.from({ length: 20 }, (_, i) =>
      c(`q${String(i).padStart(2, '0')}`, { subjectId: i % 2 ? 'A' : 'B' }),
    );
    const seed = dailyChallengeSeed('2026-11-13', 'grade-5');
    const a = selectPractice(pool, 5, 'subject', seededRng(seed)).map((x) => x.questionId);
    const b = selectPractice([...pool].reverse(), 5, 'subject', seededRng(seed)).map(
      (x) => x.questionId,
    );
    const tomorrow = selectPractice(
      pool,
      5,
      'subject',
      seededRng(dailyChallengeSeed('2026-11-14', 'grade-5')),
    ).map((x) => x.questionId);
    expect(a).toEqual(b);
    expect(a).not.toEqual(tomorrow);
    expect(new Set(a).size).toBe(5);
  });
});
