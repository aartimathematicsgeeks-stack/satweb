import { describe, expect, it } from 'vitest';
import {
  arrangeQuestions,
  passageGroups,
  selectExamQuestions,
  type Candidate,
  type RuleSpec,
} from '@/server/modules/exams/domain/exam-selection';
import { seededRng } from '@/server/modules/exams/domain/random';
import { keepPassagesTogether } from '@/server/modules/questions/domain/passage';
import { examRuleInputSchema } from '@/shared/validation';

const cand = (id: string, passageId: string | null = null, passageOrder: number | null = null) =>
  ({
    questionId: id,
    versionId: `v-${id}`,
    topicId: 't',
    subjectId: 's',
    difficulty: 'MEDIUM',
    type: 'SINGLE_CHOICE',
    optionKeys: ['A', 'B', 'C', 'D'],
    passageId,
    passageOrder,
  }) satisfies Candidate;

/** Passage `p` with `n` questions p-1 … p-n (positions 1 … n). */
const passage = (p: string, n: number) =>
  Array.from({ length: n }, (_, i) => cand(`${p}-${i + 1}`, p, i + 1));

const setRule = (over: Partial<RuleSpec> = {}): RuleSpec => ({
  ruleId: 'reading',
  sectionId: 's1',
  order: 0,
  questionId: null,
  count: 6,
  marks: 1,
  negativeMarks: 0,
  passageSets: 2,
  questionsPerPassage: 3,
  ...over,
});

const pool = [...passage('pa', 5), ...passage('pb', 3), ...passage('pc', 4), ...passage('pd', 2)];

describe('passage-set exam rules', () => {
  it('draws N whole passages with K questions each, kept together in passage order', () => {
    for (let seed = 0; seed < 20; seed++) {
      const { picks, shortages } = selectExamQuestions(
        [setRule()],
        new Map([['reading', pool]]),
        seededRng(seed),
      );
      expect(shortages).toEqual([]);
      expect(picks).toHaveLength(6);
      const ids = picks.map((p) => p.candidate.passageId);
      // Two distinct passages, each contiguous, never the 2-question passage pd.
      expect(new Set(ids).size).toBe(2);
      expect(ids.slice(0, 3).every((x) => x === ids[0])).toBe(true);
      expect(ids.slice(3).every((x) => x === ids[3])).toBe(true);
      expect(ids).not.toContain('pd');
      for (const block of [picks.slice(0, 3), picks.slice(3)]) {
        const order = block.map((p) => p.candidate.passageOrder as number);
        expect(order).toEqual([...order].sort((a, b) => a - b));
      }
    }
  });

  it('is deterministic for the same seed and varies across seeds', () => {
    const run = (seed: number) =>
      selectExamQuestions([setRule()], new Map([['reading', pool]]), seededRng(seed)).picks.map(
        (p) => p.candidate.questionId,
      );
    expect(run(7)).toEqual(run(7));
    const distinct = new Set(Array.from({ length: 20 }, (_, s) => run(s).join(',')));
    expect(distinct.size).toBeGreaterThan(1);
  });

  it('reports a shortage in passages when too few passages have K questions', () => {
    const { picks, shortages } = selectExamQuestions(
      [setRule({ passageSets: 3, questionsPerPassage: 4, count: 12 })],
      new Map([['reading', pool]]),
      seededRng(1),
    );
    expect(picks).toEqual([]);
    expect(shortages).toEqual([
      {
        ruleId: 'reading',
        sectionId: 's1',
        requested: 12,
        available: 8,
        passages: { requested: 3, available: 2 },
      },
    ]);
  });

  it('never reuses a question a pinned rule already took', () => {
    const pinned: RuleSpec = {
      ...setRule({ ruleId: 'pin', passageSets: null, questionsPerPassage: null }),
      questionId: 'pb-1',
      count: 1,
    };
    const { picks, shortages } = selectExamQuestions(
      [setRule({ passageSets: 3, questionsPerPassage: 3, count: 9 }), pinned],
      new Map([
        ['reading', pool],
        ['pin', [pool.find((c) => c.questionId === 'pb-1')!]],
      ]),
      seededRng(3),
    );
    // pb now has only 2 free questions, so only pa and pc qualify: a shortage of one passage.
    expect(picks.map((p) => p.candidate.questionId)).toEqual(['pb-1']);
    expect(shortages[0]?.passages).toEqual({ requested: 3, available: 2 });
  });

  it('passageGroups counts only passages with enough questions', () => {
    expect(passageGroups(pool, 3).map((g) => g[0]!.passageId)).toEqual(['pa', 'pb', 'pc']);
    expect(passageGroups(pool, 5).map((g) => g[0]!.passageId)).toEqual(['pa']);
    expect(passageGroups([cand('x'), cand('y')], 1)).toEqual([]);
  });
});

describe('arranging questions with passage sets', () => {
  const single: RuleSpec = { ...setRule({ ruleId: 'single', order: 1 }), passageSets: null };
  const picks = [
    ...passage('pa', 3).map((candidate) => ({ rule: setRule(), candidate })),
    ...passage('pb', 3).map((candidate) => ({ rule: setRule(), candidate })),
    ...['x1', 'x2', 'x3', 'x4'].map((id) => ({ rule: single, candidate: cand(id) })),
  ];

  it('shuffling moves whole sets and never splits or reorders them', () => {
    for (let seed = 0; seed < 30; seed++) {
      const out = arrangeQuestions(picks, ['s1'], true, seededRng(seed));
      expect(out).toHaveLength(picks.length);
      for (const p of ['pa', 'pb']) {
        const at = out.flatMap((x, i) => (x.candidate.passageId === p ? [i] : []));
        expect(at).toEqual([at[0], at[0]! + 1, at[0]! + 2]);
        expect(at.map((i) => out[i]!.candidate.passageOrder)).toEqual([1, 2, 3]);
      }
    }
  });

  it('without shuffling keeps rule order, and still groups a passage drawn by two rules', () => {
    const mixed = [
      { rule: setRule(), candidate: cand('pa-2', 'pa', 2) },
      { rule: single, candidate: cand('x1') },
      { rule: { ...single, order: 2 }, candidate: cand('pa-1', 'pa', 1) },
    ];
    const out = arrangeQuestions(mixed, ['s1'], false, seededRng(1));
    expect(out.map((p) => p.candidate.questionId)).toEqual(['pa-1', 'pa-2', 'x1']);
  });
});

describe('keepPassagesTogether', () => {
  it('moves later questions of a passage up next to the first, in passage order', () => {
    const items = [
      { id: 'a', passageId: null, passageOrder: null },
      { id: 'p3', passageId: 'p', passageOrder: 3 },
      { id: 'b', passageId: null, passageOrder: null },
      { id: 'p1', passageId: 'p', passageOrder: 1 },
      { id: 'c', passageId: null, passageOrder: null },
    ];
    expect(keepPassagesTogether(items, (x) => x).map((x) => x.id)).toEqual([
      'a',
      'p1',
      'p3',
      'b',
      'c',
    ]);
  });
});

describe('a passage is drawn at most once per paper', () => {
  const big = [...passage('pa', 6), ...passage('pb', 3)];

  it('two passage rules never draw the same passage, even when it has 2K questions', () => {
    for (let seed = 0; seed < 20; seed++) {
      const { picks, shortages } = selectExamQuestions(
        [
          setRule({ ruleId: 'r1', passageSets: 1, questionsPerPassage: 3, count: 3 }),
          setRule({ ruleId: 'r2', order: 1, passageSets: 1, questionsPerPassage: 3, count: 3 }),
        ],
        new Map([
          ['r1', big],
          ['r2', big],
        ]),
        seededRng(seed),
      );
      expect(shortages).toEqual([]);
      const passages = picks.map((p) => p.candidate.passageId);
      expect(new Set(passages.slice(0, 3)).size).toBe(1);
      expect(new Set(passages.slice(3)).size).toBe(1);
      expect(passages[0]).not.toBe(passages[3]);
    }
  });

  it('reports a passage shortage when the rules together need more passages than exist', () => {
    const { shortages } = selectExamQuestions(
      [
        setRule({ ruleId: 'r1', passageSets: 2, questionsPerPassage: 3, count: 6 }),
        setRule({ ruleId: 'r2', order: 1, passageSets: 1, questionsPerPassage: 3, count: 3 }),
      ],
      new Map([
        ['r1', big],
        ['r2', big],
      ]),
      seededRng(1),
    );
    expect(shortages).toEqual([
      expect.objectContaining({ ruleId: 'r2', passages: { requested: 1, available: 0 } }),
    ]);
  });

  it("a pinned question's passage is not drawn again by a passage rule", () => {
    const pinned: RuleSpec = {
      ...setRule({ ruleId: 'pin', passageSets: null, questionsPerPassage: null }),
      questionId: 'pa-1',
      count: 1,
    };
    const { picks, shortages } = selectExamQuestions(
      [setRule({ passageSets: 1, questionsPerPassage: 3, count: 3 }), pinned],
      new Map([
        ['reading', big],
        ['pin', [big[0]!]],
      ]),
      seededRng(2),
    );
    expect(shortages).toEqual([]);
    expect(
      picks.filter((p) => p.rule.ruleId === 'reading').map((p) => p.candidate.passageId),
    ).toEqual(['pb', 'pb', 'pb']);
  });
});

describe('examRuleInputSchema passage-set validation', () => {
  const base = { chapterId: null, marksPerQuestion: 1 };
  const issues = (rule: Record<string, unknown>) => {
    const r = examRuleInputSchema.safeParse({ ...base, ...rule });
    return r.success ? [] : r.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`);
  };

  it('accepts a matching passage-set rule and an ordinary rule', () => {
    expect(issues({ count: 10, passageSets: 2, questionsPerPassage: 5 })).toEqual([]);
    expect(issues({ count: 10 })).toEqual([]);
  });

  it('explains a count that is not passages × questions per passage', () => {
    expect(issues({ count: 9, passageSets: 2, questionsPerPassage: 5 })).toEqual([
      'count: Questions must equal passages × questions per passage (2 × 5 = 10)',
    ]);
  });

  it('needs both numbers, and caps them so the product fits the 200-question limit', () => {
    expect(issues({ count: 4, passageSets: 2 })[0]).toMatch(/^questionsPerPassage: .*needs both/);
    expect(issues({ count: 200, passageSets: 10, questionsPerPassage: 20 })).toEqual([]);
    expect(issues({ count: 200, passageSets: 11, questionsPerPassage: 18 })[0]).toMatch(
      /^passageSets:/,
    );
  });
});
