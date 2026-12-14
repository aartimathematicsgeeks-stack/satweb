import { describe, expect, it } from 'vitest';
import { seededRng } from '@/server/modules/exams/domain/random';
import {
  bandOf,
  breakdownOf,
  focusOf,
  normaliseEmail,
  percentOf,
  selectAssessment,
  strengthsOf,
} from '@/server/modules/leads/domain/assessment';
import type { PracticeCandidate } from '@/server/modules/practice/domain/selection';

const cand = (i: number, subjectId: string, difficulty: PracticeCandidate['difficulty']) => ({
  questionId: `q${i}`,
  versionId: `v${i}`,
  topicId: `t${i % 3}`,
  chapterId: 'c',
  subjectId,
  difficulty,
  lastAttemptAt: null,
});

describe('free assessment domain', () => {
  it('spreads a mixed assessment across subjects and serves easiest first', () => {
    const pool = [
      ...Array.from({ length: 10 }, (_, i) => cand(i, 'math', i % 2 ? 'HARD' : 'EASY')),
      ...Array.from({ length: 10 }, (_, i) => cand(i + 10, 'sci', 'MEDIUM')),
    ];
    const picked = selectAssessment(pool, 10, true, seededRng('x'));
    expect(picked).toHaveLength(10);
    expect(picked.filter((p) => p.subjectId === 'sci')).toHaveLength(5);
    const ranks = picked.map((p) => ({ EASY: 0, MEDIUM: 1, HARD: 2 })[p.difficulty as 'EASY']);
    expect([...ranks].sort()).toEqual(ranks);
  });

  it('returns what exists when the pool is small', () => {
    expect(selectAssessment([cand(1, 'm', 'EASY')], 15, false, seededRng('y'))).toHaveLength(1);
  });

  it('summarises topics into strengths and focus', () => {
    const b = breakdownOf([
      {
        topicId: 'a',
        topicTitle: 'Fractions',
        subjectCode: 'M',
        subjectName: 'Maths',
        isCorrect: true,
      },
      {
        topicId: 'a',
        topicTitle: 'Fractions',
        subjectCode: 'M',
        subjectName: 'Maths',
        isCorrect: true,
      },
      {
        topicId: 'b',
        topicTitle: 'Clocks',
        subjectCode: 'M',
        subjectName: 'Maths',
        isCorrect: false,
      },
      {
        topicId: 'c',
        topicTitle: 'Plants',
        subjectCode: 'S',
        subjectName: 'Science',
        isCorrect: true,
      },
      {
        topicId: 'c',
        topicTitle: 'Plants',
        subjectCode: 'S',
        subjectName: 'Science',
        isCorrect: false,
      },
    ]);
    expect(b.subjects).toEqual([
      { code: 'M', name: 'Maths', total: 3, correct: 2 },
      { code: 'S', name: 'Science', total: 2, correct: 1 },
    ]);
    expect(strengthsOf(b).map((t) => t.title)).toEqual(['Fractions']);
    expect(focusOf(b).map((t) => t.title)).toEqual(['Clocks', 'Plants']);
  });

  it('bands, percentages and emails', () => {
    expect([bandOf(80), bandOf(79), bandOf(50), bandOf(49)]).toEqual([
      'strong',
      'developing',
      'developing',
      'needs_practice',
    ]);
    expect(percentOf(2, 3)).toBe(67);
    expect(percentOf(0, 0)).toBe(0);
    expect(normaliseEmail('  Mixed@Case.COM ')).toBe('mixed@case.com');
  });
});
