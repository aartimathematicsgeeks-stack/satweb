import { describe, expect, it } from 'vitest';
import { selectExamQuestions, type Candidate } from '@/server/modules/exams/domain/exam-selection';
import { seededRng } from '@/server/modules/exams/domain/random';

const cand = (id: string, difficulty: Candidate['difficulty']): Candidate => ({
  questionId: id,
  versionId: `v${id}`,
  topicId: 't',
  subjectId: 's',
  difficulty,
  type: 'SINGLE_CHOICE',
  optionKeys: ['A', 'B', 'C', 'D'],
});

describe('exam rules that prefer a difficulty', () => {
  const pool = [
    ...Array.from({ length: 10 }, (_, i) => cand(`h${i}`, 'HARD')),
    ...Array.from({ length: 3 }, (_, i) => cand(`c${i}`, 'CHALLENGE')),
  ];
  const rule = {
    ruleId: 'r',
    sectionId: 's',
    order: 0,
    questionId: null,
    count: 5,
    marks: 2,
    negativeMarks: 0,
  };

  it('takes every preferred question first, then tops up from the rest', () => {
    const { picks } = selectExamQuestions(
      [{ ...rule, prefer: 'CHALLENGE' }],
      new Map([['r', pool]]),
      seededRng(1),
    );
    const d = picks.map((p) => p.candidate.difficulty);
    expect(d.filter((x) => x === 'CHALLENGE')).toHaveLength(3);
    expect(d).toHaveLength(5);
  });

  it('without a preference picks at random as before', () => {
    const a = selectExamQuestions([rule], new Map([['r', pool]]), seededRng(2)).picks;
    const b = selectExamQuestions(
      [{ ...rule, prefer: null }],
      new Map([['r', pool]]),
      seededRng(2),
    ).picks;
    expect(a.map((p) => p.candidate.questionId)).toEqual(b.map((p) => p.candidate.questionId));
  });
});
