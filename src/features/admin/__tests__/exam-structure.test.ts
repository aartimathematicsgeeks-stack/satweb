import { describe, expect, it } from 'vitest';
import {
  describeRule,
  newRule,
  newSection,
  structureToPayload,
  structureTotals,
  validateStructure,
} from '../lib/exam-structure';

const QID = '2b1f8a43-6c7e-4d3a-9f51-0c2e7d9a1b44';
const CH = '8c0d6e2a-1f3b-4a5c-9d7e-6b8a0c2e4f16';

describe('exam structure helpers', () => {
  it('totals questions and marks across sections and flags negative marking', () => {
    const a = {
      ...newSection('A'),
      rules: [
        newRule({ count: 10, marksPerQuestion: 1 }),
        newRule({ count: 5, marksPerQuestion: 2.5 }),
      ],
    };
    const b = {
      ...newSection('B'),
      rules: [newRule({ count: 4, marksPerQuestion: 3, negativeMarksPerQuestion: 1 })],
    };
    expect(structureTotals([a])).toEqual({ questions: 15, marks: 22.5, negative: false });
    expect(structureTotals([a, b])).toEqual({ questions: 19, marks: 34.5, negative: true });
  });

  it('describes rules in plain language', () => {
    expect(
      describeRule(
        newRule({
          count: 5,
          marksPerQuestion: 2,
          negativeMarksPerQuestion: 0.5,
          difficulty: 'MEDIUM',
          questionType: 'SINGLE_CHOICE',
          chapterId: CH,
        }),
        { chapter: () => 'Fractions' },
      ),
    ).toBe('5 × Medium single choice questions from Fractions: 2 marks each, −0.5 for wrong');
    expect(describeRule(newRule({ count: 1, marksPerQuestion: 1 }))).toBe(
      '1 × Question from the section subject: 1 mark each',
    );
    expect(describeRule(newRule({ questionId: QID, marksPerQuestion: 4 }))).toContain(
      'Fixed question 2b1f8a43',
    );
  });

  it('forces count 1 and clears pool filters for fixed questions', () => {
    const s = {
      ...newSection('A'),
      rules: [newRule({ questionId: QID, count: 7, chapterId: CH, difficulty: 'HARD' })],
    };
    const payload = structureToPayload([s]) as { sections: { rules: Record<string, unknown>[] }[] };
    expect(payload.sections[0]?.rules[0]).toMatchObject({
      questionId: QID,
      count: 1,
      chapterId: null,
      difficulty: null,
    });
  });

  it('validates sections and rules with friendly, uid-keyed problems', () => {
    const ok = validateStructure([newSection('Mathematics')]);
    expect(ok.data?.sections).toHaveLength(1);
    expect(ok.problems).toEqual([]);

    const badRule = newRule({ count: null, marksPerQuestion: 1 });
    const s = { ...newSection(''), rules: [badRule] };
    const v = validateStructure([s]);
    expect(v.data).toBeNull();
    expect(v.byUid[s.uid]).toContain('Title is required');
    expect(v.byUid[badRule.uid]?.[0]).toMatch(/count/);

    const empty = validateStructure([]);
    expect(empty.problems).toEqual(['Structure: Add at least one section']);
  });
});
