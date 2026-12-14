import { describe, expect, it } from 'vitest';
import type { AnswerKey, QuestionResponse } from '@/shared/validation';
import {
  evaluateAnswer,
  isAnswered,
  parseNumeric,
  scoreExamQuestion,
} from '@/server/modules/questions/domain/answer-evaluator';

describe('evaluateAnswer', () => {
  it('single choice', () => {
    const key: AnswerKey = { type: 'SINGLE_CHOICE', correct: 'B' };
    expect(evaluateAnswer(key, { type: 'SINGLE_CHOICE', optionKey: 'B' })).toEqual({
      isCorrect: true,
      scoreFraction: 1,
    });
    expect(evaluateAnswer(key, { type: 'SINGLE_CHOICE', optionKey: 'A' }).isCorrect).toBe(false);
  });

  it('rejects mismatched response types and missing responses', () => {
    const key: AnswerKey = { type: 'SINGLE_CHOICE', correct: 'B' };
    expect(evaluateAnswer(key, { type: 'TRUE_FALSE', value: true }).isCorrect).toBe(false);
    expect(evaluateAnswer(key, null).isCorrect).toBe(false);
  });

  it('multiple select — exact match, order independent', () => {
    const key: AnswerKey = { type: 'MULTIPLE_SELECT', correct: ['A', 'C'], partialCredit: false };
    expect(evaluateAnswer(key, { type: 'MULTIPLE_SELECT', optionKeys: ['C', 'A'] }).isCorrect).toBe(
      true,
    );
    expect(evaluateAnswer(key, { type: 'MULTIPLE_SELECT', optionKeys: ['A'] }).scoreFraction).toBe(
      0,
    );
  });

  it('multiple select — partial credit only without wrong picks', () => {
    const key: AnswerKey = {
      type: 'MULTIPLE_SELECT',
      correct: ['A', 'B', 'C', 'D'],
      partialCredit: true,
    };
    expect(evaluateAnswer(key, { type: 'MULTIPLE_SELECT', optionKeys: ['A', 'B'] })).toEqual({
      isCorrect: false,
      scoreFraction: 0.5,
    });
    expect(
      evaluateAnswer(key, { type: 'MULTIPLE_SELECT', optionKeys: ['A', 'E'] }).scoreFraction,
    ).toBe(0);
  });

  it('true/false', () => {
    const key: AnswerKey = { type: 'TRUE_FALSE', correct: false };
    expect(evaluateAnswer(key, { type: 'TRUE_FALSE', value: false }).isCorrect).toBe(true);
    expect(evaluateAnswer(key, { type: 'TRUE_FALSE', value: true }).isCorrect).toBe(false);
  });

  it('fill in the blanks — normalises case/whitespace and accepts numeric equivalents', () => {
    const key: AnswerKey = {
      type: 'FILL_BLANK',
      blanks: [
        { accepted: ['Photosynthesis'], caseSensitive: false },
        { accepted: ['1/2'], caseSensitive: false },
      ],
    };
    expect(
      evaluateAnswer(key, { type: 'FILL_BLANK', values: ['  photosynthesis ', '0.5'] }).isCorrect,
    ).toBe(true);
    expect(evaluateAnswer(key, { type: 'FILL_BLANK', values: ['photosynthesis'] }).isCorrect).toBe(
      false,
    );
    expect(
      evaluateAnswer(key, { type: 'FILL_BLANK', values: ['respiration', '1/2'] }).isCorrect,
    ).toBe(false);
  });

  it('fill in the blanks — case sensitive when configured', () => {
    const key: AnswerKey = {
      type: 'FILL_BLANK',
      blanks: [{ accepted: ['NaCl'], caseSensitive: true }],
    };
    expect(evaluateAnswer(key, { type: 'FILL_BLANK', values: ['nacl'] }).isCorrect).toBe(false);
    expect(evaluateAnswer(key, { type: 'FILL_BLANK', values: ['NaCl'] }).isCorrect).toBe(true);
  });

  it('numeric with tolerance, fractions and mixed numbers', () => {
    const key: AnswerKey = { type: 'NUMERIC', value: 3.5, tolerance: 0 };
    for (const v of ['3.5', '7/2', '3 1/2', ' 3.50 '])
      expect(evaluateAnswer(key, { type: 'NUMERIC', value: v }).isCorrect).toBe(true);
    expect(evaluateAnswer(key, { type: 'NUMERIC', value: '3.6' }).isCorrect).toBe(false);
    expect(evaluateAnswer(key, { type: 'NUMERIC', value: 'abc' }).isCorrect).toBe(false);
    const tol: AnswerKey = { type: 'NUMERIC', value: 3.14, tolerance: 0.01 };
    expect(evaluateAnswer(tol, { type: 'NUMERIC', value: '3.15' }).isCorrect).toBe(true);
  });

  it('match the following requires every pair', () => {
    const key: AnswerKey = { type: 'MATCH', pairs: { L1: 'R2', L2: 'R1' } };
    expect(evaluateAnswer(key, { type: 'MATCH', pairs: { L1: 'R2', L2: 'R1' } }).isCorrect).toBe(
      true,
    );
    expect(evaluateAnswer(key, { type: 'MATCH', pairs: { L1: 'R2' } }).isCorrect).toBe(false);
    expect(evaluateAnswer(key, { type: 'MATCH', pairs: { L1: 'R1', L2: 'R2' } }).isCorrect).toBe(
      false,
    );
  });
});

describe('parseNumeric', () => {
  it.each([
    ['42', 42],
    ['-3.25', -3.25],
    ['1,000', 1000],
    ['.5', 0.5],
    ['-1/4', -0.25],
    ['2 3/4', 2.75],
    ['1/0', null],
    ['', null],
    ['1e5', null],
  ])('%s → %s', (input, expected) => expect(parseNumeric(input)).toBe(expected));
});

describe('scoreExamQuestion', () => {
  const right = { isCorrect: true, scoreFraction: 1 };
  const wrong = { isCorrect: false, scoreFraction: 0 };
  const r: QuestionResponse = { type: 'SINGLE_CHOICE', optionKey: 'A' };

  it('awards marks, applies negative marking, ignores unanswered', () => {
    expect(scoreExamQuestion(4, 1, r, right)).toBe(4);
    expect(scoreExamQuestion(4, 1, r, wrong)).toBe(-1);
    expect(scoreExamQuestion(4, 1, null, wrong)).toBe(0);
    expect(scoreExamQuestion(4, 0, r, wrong)).toBe(-0);
  });

  it('partial credit is never negative', () => {
    expect(
      scoreExamQuestion(
        4,
        1,
        { type: 'MULTIPLE_SELECT', optionKeys: ['A'] },
        { isCorrect: false, scoreFraction: 0.5 },
      ),
    ).toBe(2);
  });

  it('treats empty responses as unanswered', () => {
    expect(isAnswered({ type: 'MULTIPLE_SELECT', optionKeys: [] })).toBe(false);
    expect(isAnswered({ type: 'NUMERIC', value: '  ' })).toBe(false);
    expect(scoreExamQuestion(4, 1, { type: 'FILL_BLANK', values: [''] }, wrong)).toBe(0);
  });
});
