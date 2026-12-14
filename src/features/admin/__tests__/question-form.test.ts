import { describe, expect, it } from 'vitest';
import type { AdminQuestionDetail, QuestionOptionDto, QuestionVersionDto } from '@/shared/types';
import type { AnswerKey } from '@/shared/validation';
import {
  answerKeyToForm,
  buildAnswerKey,
  buildQuestionPayload,
  defaultQuestionForm,
  keyedOptions,
  newOption,
  normalizeOptionsForType,
  optionsToForm,
  questionFormFromDetail,
  validateQuestionForm,
  type QuestionFormValues,
} from '../lib/question-form';
import { moveItem } from '../lib/list-ops';

const opt = (
  key: string,
  label: string,
  side: 'LEFT' | 'RIGHT' | null = null,
): QuestionOptionDto => ({ key, label, imageUrl: null, side });
const TOPIC = '3f1c2a4e-5b6d-4c7e-8f90-1a2b3c4d5e6f';

/** API options + key → form → API key again. */
function roundTrip(type: AnswerKey['type'], options: QuestionOptionDto[], key: AnswerKey) {
  const { options: formOptions, keyToUid } = optionsToForm(options);
  const answer = answerKeyToForm(key, keyToUid);
  return { formOptions, answer, rebuilt: buildAnswerKey(type, answer, formOptions) };
}

describe('answer key ↔ form state', () => {
  it('SINGLE_CHOICE round-trips', () => {
    const r = roundTrip('SINGLE_CHOICE', [opt('A', '1'), opt('B', '2'), opt('C', '3')], {
      type: 'SINGLE_CHOICE',
      correct: 'B',
    });
    expect(r.answer.single).toBe(r.formOptions[1]?.uid);
    expect(r.rebuilt).toEqual({ answerKey: { type: 'SINGLE_CHOICE', correct: 'B' }, errors: [] });
  });

  it('MULTIPLE_SELECT round-trips with partial credit', () => {
    const r = roundTrip(
      'MULTIPLE_SELECT',
      [opt('A', 'a'), opt('B', 'b'), opt('C', 'c'), opt('D', 'd')],
      { type: 'MULTIPLE_SELECT', correct: ['A', 'C'], partialCredit: true },
    );
    expect(r.answer.multiple).toHaveLength(2);
    expect(r.answer.partialCredit).toBe(true);
    expect(r.rebuilt.answerKey).toEqual({
      type: 'MULTIPLE_SELECT',
      correct: ['A', 'C'],
      partialCredit: true,
    });
  });

  it('TRUE_FALSE round-trips both values', () => {
    for (const correct of [true, false]) {
      const r = roundTrip('TRUE_FALSE', [], { type: 'TRUE_FALSE', correct });
      expect(r.answer.trueFalse).toBe(correct);
      expect(r.rebuilt.answerKey).toEqual({ type: 'TRUE_FALSE', correct });
    }
  });

  it('FILL_BLANK round-trips accepted answers per blank and case sensitivity', () => {
    const key: AnswerKey = {
      type: 'FILL_BLANK',
      blanks: [
        { accepted: ['sun', 'the sun'], caseSensitive: false },
        { accepted: ['H2O'], caseSensitive: true },
      ],
    };
    const r = roundTrip('FILL_BLANK', [], key);
    expect(r.answer.blanks.map((b) => b.accepted)).toEqual([['sun', 'the sun'], ['H2O']]);
    expect(r.rebuilt.answerKey).toEqual(key);
  });

  it('NUMERIC round-trips value, tolerance and unit (unit omitted when blank)', () => {
    const r = roundTrip('NUMERIC', [], { type: 'NUMERIC', value: 3.5, tolerance: 0.1, unit: 'cm' });
    expect(r.answer).toMatchObject({
      numericValue: '3.5',
      numericTolerance: '0.1',
      numericUnit: 'cm',
    });
    expect(r.rebuilt.answerKey).toEqual({
      type: 'NUMERIC',
      value: 3.5,
      tolerance: 0.1,
      unit: 'cm',
    });
    const noUnit = roundTrip('NUMERIC', [], { type: 'NUMERIC', value: -2, tolerance: 0 });
    expect(noUnit.rebuilt.answerKey).toEqual({ type: 'NUMERIC', value: -2, tolerance: 0 });
  });

  it('MATCH round-trips pairs between LEFT and RIGHT options', () => {
    const options = [
      opt('A', '½', 'LEFT'),
      opt('B', '⅓', 'LEFT'),
      opt('C', '2/6', 'RIGHT'),
      opt('D', '3/6', 'RIGHT'),
    ];
    const r = roundTrip('MATCH', options, { type: 'MATCH', pairs: { A: 'D', B: 'C' } });
    expect(Object.keys(r.answer.pairs)).toHaveLength(2);
    expect(r.rebuilt.answerKey).toEqual({ type: 'MATCH', pairs: { A: 'D', B: 'C' } });
  });

  it('keeps the correct answer attached to the option when options are reordered', () => {
    const r = roundTrip('SINGLE_CHOICE', [opt('A', 'x'), opt('B', 'y'), opt('C', 'z')], {
      type: 'SINGLE_CHOICE',
      correct: 'C',
    });
    const reordered = moveItem(r.formOptions, 2, 0);
    expect(buildAnswerKey('SINGLE_CHOICE', r.answer, reordered).answerKey).toEqual({
      type: 'SINGLE_CHOICE',
      correct: 'A',
    });
  });

  it('MATCH keys are derived LEFT first, then RIGHT', () => {
    const options = [
      newOption('RIGHT', 'r1'),
      newOption('LEFT', 'l1'),
      newOption('RIGHT', 'r2'),
      newOption('LEFT', 'l2'),
    ];
    const keyed = keyedOptions(options, 'MATCH');
    expect(keyed.map((o) => `${o.key}:${o.side}:${o.label}`)).toEqual([
      'A:LEFT:l1',
      'B:LEFT:l2',
      'C:RIGHT:r1',
      'D:RIGHT:r2',
    ]);
  });

  it('reports friendly problems for incomplete answers', () => {
    const f = defaultQuestionForm();
    expect(buildAnswerKey('SINGLE_CHOICE', f.answer, f.options).errors).toEqual([
      'Choose the correct option',
    ]);
    expect(buildAnswerKey('TRUE_FALSE', f.answer, []).errors).toHaveLength(1);
    expect(buildAnswerKey('FILL_BLANK', f.answer, []).errors).toEqual([
      'Blank 1 needs at least one accepted answer',
    ]);
    expect(buildAnswerKey('NUMERIC', { ...f.answer, numericValue: 'abc' }, []).errors).toContain(
      'Enter the correct numeric value',
    );
  });

  it('normalizes options when switching to MATCH (sides assigned, at least 4)', () => {
    const next = normalizeOptionsForType([newOption(), newOption()], 'MATCH');
    expect(next).toHaveLength(4);
    expect(next.filter((o) => o.side === 'LEFT')).toHaveLength(2);
  });
});

describe('question form validation & payload', () => {
  const valid = (): QuestionFormValues => {
    const f = defaultQuestionForm({
      topicId: TOPIC,
      stem: 'What is $1+1$?',
      explanation: 'Add one and one.',
    });
    f.options = f.options.map((o, i) => ({ ...o, label: String(i + 1) }));
    f.answer.single = f.options[1]?.uid ?? null;
    return f;
  };

  it('accepts a complete single-choice question', () => {
    const v = validateQuestionForm(valid());
    expect(v.problems).toEqual([]);
    expect(v.data?.answerKey).toEqual({ type: 'SINGLE_CHOICE', correct: 'B' });
    expect(v.data?.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D']);
  });

  it('flags missing topic, stem and answer with field errors', () => {
    const v = validateQuestionForm(defaultQuestionForm());
    expect(v.data).toBeNull();
    expect(v.errors.topicId).toBe('Choose a topic');
    expect(v.errors.stem).toBeDefined();
    expect(v.errors.answer).toBe('Choose the correct option');
  });

  it('sends no options for non-option types and runs checkQuestionConsistency', () => {
    const f = { ...valid(), type: 'NUMERIC' as const };
    f.answer = { ...f.answer, numericValue: '2' };
    expect(buildQuestionPayload(f).payload.options).toEqual([]);
    expect(validateQuestionForm(f).data?.answerKey).toEqual({
      type: 'NUMERIC',
      value: 2,
      tolerance: 0,
    });
    const bad = { ...valid(), type: 'MULTIPLE_SELECT' as const };
    expect(validateQuestionForm(bad).errors.answer).toBe('Select at least one correct option');
  });

  it('builds the form from an admin detail', () => {
    const current: QuestionVersionDto = {
      id: 'v1',
      version: 2,
      status: 'PUBLISHED',
      type: 'MATCH',
      format: 'TEXT',
      difficulty: 'HARD',
      stem: 'Match',
      options: [
        opt('A', 'a', 'LEFT'),
        opt('B', 'b', 'LEFT'),
        opt('C', 'c', 'RIGHT'),
        opt('D', 'd', 'RIGHT'),
      ],
      answerKey: { type: 'MATCH', pairs: { A: 'C', B: 'D' } },
      explanation: 'Because',
      hint: null,
      marks: 2,
      expectedTimeSec: 90,
      learningObjective: null,
      assets: [{ url: 'https://cdn.test/a.png', alt: 'A', role: 'STEM' }],
      changeNote: null,
      createdAt: '2026-01-01T00:00:00Z',
      createdBy: null,
    };
    const detail = {
      id: 'q1',
      status: 'PUBLISHED',
      type: 'MATCH',
      difficulty: 'HARD',
      source: 'ORIGINAL',
      stemPreview: 'Match',
      topic: { id: TOPIC, title: 'T' },
      chapter: { id: 'c', title: 'C' },
      subject: { id: 's', name: 'S' },
      grade: { id: 'g', level: 4 },
      currentVersion: 2,
      publishedVersion: 2,
      tags: ['x'],
      updatedAt: '2026-01-01T00:00:00Z',
      topicId: TOPIC,
      conceptId: null,
      sourceReference: null,
      examinationIds: [],
      current,
      allowedTransitions: ['ARCHIVED'],
    } satisfies AdminQuestionDetail;
    const f = questionFormFromDetail(detail);
    expect(f).toMatchObject({
      gradeId: 'g',
      subjectId: 's',
      chapterId: 'c',
      topicId: TOPIC,
      type: 'MATCH',
      marks: 2,
      tags: ['x'],
    });
    expect(f.assets[0]).toMatchObject({ role: 'STEM', alt: 'A' });
    expect(validateQuestionForm(f).data?.answerKey).toEqual({
      type: 'MATCH',
      pairs: { A: 'C', B: 'D' },
    });
  });
});
