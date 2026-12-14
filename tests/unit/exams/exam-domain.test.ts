import { describe, expect, it } from 'vitest';
import {
  aggregate,
  percentageOf,
  scoreItem,
  type ItemInput,
} from '@/server/modules/exams/domain/exam-scoring';
import {
  arrangeQuestions,
  optionOrderFor,
  selectExamQuestions,
  type Candidate,
  type RuleSpec,
} from '@/server/modules/exams/domain/exam-selection';
import { hashSeed, seededRng, shuffle } from '@/server/modules/exams/domain/random';
import {
  acceptsAnswers,
  GRACE_MS,
  isOverdue,
  remainingMs,
  timeSpentSec,
} from '@/server/modules/exams/domain/timing';

const cand = (id: string, over: Partial<Candidate> = {}): Candidate => ({
  questionId: id,
  versionId: `v-${id}`,
  topicId: 't1',
  subjectId: 's1',
  difficulty: 'EASY',
  type: 'SINGLE_CHOICE',
  optionKeys: ['A', 'B', 'C', 'D'],
  ...over,
});
const rule = (ruleId: string, count: number, over: Partial<RuleSpec> = {}): RuleSpec => ({
  ruleId,
  sectionId: 'sec1',
  order: 0,
  questionId: null,
  count,
  marks: 1,
  negativeMarks: 0,
  ...over,
});

describe('seeded randomness', () => {
  it('is deterministic per seed and differs across seeds', () => {
    const a = Array.from({ length: 5 }, seededRng('2026-11-13:g'));
    const b = Array.from({ length: 5 }, seededRng('2026-11-13:g'));
    const c = Array.from({ length: 5 }, seededRng('2026-11-14:g'));
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
    expect(a.every((x) => x >= 0 && x < 1)).toBe(true);
    expect(hashSeed('x')).toBe(hashSeed('x'));
  });
  it('shuffles without losing or duplicating items', () => {
    const items = Array.from({ length: 50 }, (_, i) => i);
    const s = shuffle(items, seededRng(1));
    expect([...s].sort((x, y) => x - y)).toEqual(items);
    expect(s).not.toEqual(items);
    expect(items[0]).toBe(0); // input untouched
  });
});

describe('exam question selection', () => {
  const pool = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'].map((id) => cand(id));

  it('picks without replacement and never duplicates across rules', () => {
    const pools = new Map([
      ['r1', pool],
      ['r2', pool],
    ]);
    const { picks, shortages } = selectExamQuestions(
      [rule('r1', 3), rule('r2', 3)],
      pools,
      seededRng(7),
    );
    expect(shortages).toEqual([]);
    expect(new Set(picks.map((p) => p.candidate.questionId)).size).toBe(6);
  });

  it('reserves pinned questions before random rules and reports every shortage', () => {
    const pools = new Map([
      ['pin', [cand('q1')]],
      ['r1', pool],
      ['r2', pool],
    ]);
    const { picks, shortages } = selectExamQuestions(
      [rule('r1', 5), rule('pin', 1, { questionId: 'q1' }), rule('r2', 2)],
      pools,
      seededRng(3),
    );
    expect(picks.find((p) => p.rule.ruleId === 'pin')?.candidate.questionId).toBe('q1');
    expect(
      picks.filter((p) => p.rule.ruleId === 'r1').map((p) => p.candidate.questionId),
    ).not.toContain('q1');
    expect(shortages).toEqual([{ ruleId: 'r2', sectionId: 'sec1', requested: 2, available: 0 }]);

    const missingPin = selectExamQuestions(
      [rule('pin', 1, { questionId: 'gone' })],
      new Map([['pin', []]]),
      seededRng(1),
    );
    expect(missingPin.shortages).toEqual([
      { ruleId: 'pin', sectionId: 'sec1', requested: 1, available: 0 },
    ]);
  });

  it('is deterministic for a given RNG regardless of pool order', () => {
    const run = (p: Candidate[]) =>
      selectExamQuestions([rule('r', 3)], new Map([['r', p]]), seededRng('seed')).picks.map(
        (x) => x.candidate.questionId,
      );
    expect(run(pool)).toEqual(run([...pool].reverse()));
  });

  it('keeps sections contiguous and shuffles only within a section', () => {
    const picks = selectExamQuestions(
      [rule('a', 3, { sectionId: 'S1' }), rule('b', 3, { sectionId: 'S2', order: 0 })],
      new Map([
        ['a', pool.slice(0, 3)],
        ['b', pool.slice(3)],
      ]),
      seededRng(9),
    ).picks;
    const ordered = arrangeQuestions(picks, ['S2', 'S1'], true, seededRng(9));
    expect(ordered.map((p) => p.rule.sectionId)).toEqual(['S2', 'S2', 'S2', 'S1', 'S1', 'S1']);
    const unshuffled = arrangeQuestions(picks, ['S1', 'S2'], false, seededRng(9));
    expect(unshuffled.map((p) => p.rule.ruleId)).toEqual(['a', 'a', 'a', 'b', 'b', 'b']);
  });

  it('shuffles option keys only for choice questions when enabled', () => {
    const order = optionOrderFor('SINGLE_CHOICE', ['A', 'B', 'C', 'D'], true, seededRng(2));
    expect([...order].sort()).toEqual(['A', 'B', 'C', 'D']);
    expect(optionOrderFor('SINGLE_CHOICE', ['A', 'B'], false, seededRng(2))).toEqual([]);
    expect(optionOrderFor('MATCH', ['A', 'B'], true, seededRng(2))).toEqual([]);
  });
});

describe('exam scoring aggregation', () => {
  const item = (id: string, over: Partial<ItemInput>): ItemInput => ({
    attemptQuestionId: id,
    sectionId: 'S1',
    subjectId: 'math',
    topicId: 'fr',
    marks: 4,
    negativeMarks: 1,
    answerKey: { type: 'SINGLE_CHOICE', correct: 'B' },
    response: null,
    ...over,
  });

  it('applies marks, negative marking and partial credit per question', () => {
    const scored = [
      scoreItem(item('1', { response: { type: 'SINGLE_CHOICE', optionKey: 'B' } })),
      scoreItem(item('2', { response: { type: 'SINGLE_CHOICE', optionKey: 'C' } })),
      scoreItem(item('3', {})),
      scoreItem(
        item('4', {
          sectionId: 'S2',
          topicId: 'dec',
          marks: 2,
          negativeMarks: 0.5,
          answerKey: { type: 'MULTIPLE_SELECT', correct: ['A', 'C'], partialCredit: true },
          response: { type: 'MULTIPLE_SELECT', optionKeys: ['A'] },
        }),
      ),
    ];
    expect(scored.map((s) => s.marksAwarded)).toEqual([4, -1, 0, 1]);
    const b = aggregate(
      scored,
      [
        { id: 'S1', title: 'One' },
        { id: 'S2', title: 'Two' },
      ],
      new Map([['math', 'Maths']]),
      new Map([
        ['fr', 'Fractions'],
        ['dec', 'Decimals'],
      ]),
    );
    expect(b).toMatchObject({
      score: 4,
      maxScore: 14,
      percentage: 28.57,
      correct: 1,
      incorrect: 2,
      unanswered: 1,
    });
    expect(b.sections).toEqual([
      {
        sectionId: 'S1',
        title: 'One',
        score: 3,
        maxScore: 12,
        correct: 1,
        incorrect: 1,
        unanswered: 1,
      },
      {
        sectionId: 'S2',
        title: 'Two',
        score: 1,
        maxScore: 2,
        correct: 0,
        incorrect: 1,
        unanswered: 0,
      },
    ]);
    expect(b.subjects).toEqual([
      { subjectId: 'math', name: 'Maths', score: 4, maxScore: 14, accuracy: 0.25 },
    ]);
    expect(b.topics).toEqual([
      { topicId: 'fr', title: 'Fractions', correct: 1, total: 3, accuracy: 0.3333 },
      { topicId: 'dec', title: 'Decimals', correct: 0, total: 1, accuracy: 0 },
    ]);
  });

  it('never reports a negative or >100 percentage', () => {
    expect(percentageOf(-3, 10)).toBe(0);
    expect(percentageOf(10, 10)).toBe(100);
    expect(percentageOf(1, 0)).toBe(0);
  });
});

describe('exam timing', () => {
  const now = new Date('2026-11-13T10:00:00Z');
  const at = (ms: number) => new Date(now.getTime() + ms);
  it('computes remaining time, grace and pause behaviour', () => {
    const live = {
      status: 'IN_PROGRESS' as const,
      deadlineAt: at(60_000),
      remainingMsAtPause: null,
    };
    expect(remainingMs(live, now)).toBe(60_000);
    expect(acceptsAnswers(live, now)).toBe(true);
    const inGrace = { ...live, deadlineAt: at(-GRACE_MS + 1) };
    expect(remainingMs(inGrace, now)).toBe(0);
    expect(acceptsAnswers(inGrace, now)).toBe(true);
    expect(isOverdue(inGrace, now)).toBe(false);
    const late = { ...live, deadlineAt: at(-GRACE_MS - 1) };
    expect(isOverdue(late, now)).toBe(true);
    expect(acceptsAnswers(late, now)).toBe(false);
    const paused = {
      status: 'PAUSED' as const,
      deadlineAt: at(-3_600_000),
      remainingMsAtPause: 42_000,
    };
    expect(remainingMs(paused, now)).toBe(42_000);
    expect(isOverdue(paused, now)).toBe(false);
    expect(acceptsAnswers(paused, now)).toBe(false);
  });
  it('derives active time spent from remaining time', () => {
    expect(timeSpentSec(600, 120_000)).toBe(480);
    expect(timeSpentSec(600, 0)).toBe(600);
    expect(timeSpentSec(600, 900_000)).toBe(0);
  });
});
