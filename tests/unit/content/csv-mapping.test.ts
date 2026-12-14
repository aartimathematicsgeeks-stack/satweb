import { describe, expect, it } from 'vitest';
import { checkQuestionConsistency, importedQuestionSchema } from '@/shared/validation';
import Papa from 'papaparse';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { mapCsvRow } from '@/server/modules/content/import/csv-mapping';

const base = { difficulty: 'easy', stem: 'Q?', explanation: 'Because.' };
const valid = (row: Record<string, string>) => {
  const r = mapCsvRow({ ...base, chapterSlug: 'c', topicSlug: 't', ...row });
  expect(r.errors).toEqual([]);
  const parsed = importedQuestionSchema.parse(r.record);
  expect(checkQuestionConsistency(parsed)).toEqual([]);
  return parsed;
};

describe('mapCsvRow', () => {
  it('maps single choice with options and defaults', () => {
    const q = valid({
      type: 'single_choice',
      optionA: '2',
      optionB: '4',
      correct: 'b',
      tags: 'a|b',
      marks: '2',
    });
    expect(q.answerKey).toEqual({ type: 'SINGLE_CHOICE', correct: 'B' });
    expect(q.options.map((o) => o.key)).toEqual(['A', 'B']);
    expect(q.difficulty).toBe('EASY');
    expect(q.format).toBe('TEXT');
    expect(q.marks).toBe(2);
    expect(q.tags).toEqual(['a', 'b']);
  });

  it('maps multiple select', () => {
    const q = valid({
      type: 'MULTIPLE_SELECT',
      optionA: 'x',
      optionB: 'y',
      optionC: 'z',
      correct: 'A|C',
    });
    expect(q.answerKey).toEqual({
      type: 'MULTIPLE_SELECT',
      correct: ['A', 'C'],
      partialCredit: false,
    });
  });

  it('maps true/false', () => {
    expect(valid({ type: 'TRUE_FALSE', correct: 'False' }).answerKey).toEqual({
      type: 'TRUE_FALSE',
      correct: false,
    });
    expect(mapCsvRow({ ...base, type: 'TRUE_FALSE', correct: 'maybe' }).errors[0]).toMatch(
      /true or false/,
    );
  });

  it('maps fill-in-the-blank with alternatives (fractions are safe)', () => {
    const q = valid({ type: 'FILL_BLANK', correct: 'sun;the sun|1/2;0.5' });
    expect(q.answerKey).toEqual({
      type: 'FILL_BLANK',
      blanks: [
        { accepted: ['sun', 'the sun'], caseSensitive: false },
        { accepted: ['1/2', '0.5'], caseSensitive: false },
      ],
    });
  });

  it('maps numeric with tolerance and unit', () => {
    expect(valid({ type: 'NUMERIC', correct: '3.5±0.1', unit: 'cm' }).answerKey).toEqual({
      type: 'NUMERIC',
      value: 3.5,
      tolerance: 0.1,
      unit: 'cm',
    });
    expect(valid({ type: 'NUMERIC', correct: '42' }).answerKey).toEqual({
      type: 'NUMERIC',
      value: 42,
      tolerance: 0,
    });
    expect(mapCsvRow({ ...base, type: 'NUMERIC', correct: 'forty' }).errors[0]).toMatch(/number/);
  });

  it('maps match the following', () => {
    const q = valid({
      type: 'MATCH',
      optionA: 'L: Cow',
      optionB: 'L: Hen',
      optionC: 'R: Egg',
      optionD: 'R: Milk',
      correct: 'A=D|B=C',
    });
    expect(q.options.map((o) => o.side)).toEqual(['LEFT', 'LEFT', 'RIGHT', 'RIGHT']);
    expect(q.answerKey).toEqual({ type: 'MATCH', pairs: { A: 'D', B: 'C' } });
    expect(mapCsvRow({ ...base, type: 'MATCH', optionA: 'Cow', correct: 'A=B' }).errors[0]).toMatch(
      /L: label/,
    );
  });

  it('reports unknown types and missing answers', () => {
    expect(mapCsvRow({ ...base, type: 'ESSAY', correct: 'x' }).errors[0]).toMatch(
      /unknown question type/,
    );
    expect(mapCsvRow({ ...base, type: 'SINGLE_CHOICE' }).errors).toContain('correct: required');
    expect(mapCsvRow({ ...base, type: 'NUMERIC', correct: '1', marks: 'lots' }).errors[0]).toMatch(
      /marks/,
    );
  });

  it('every row of the bundled sample file is valid', () => {
    const file = readFileSync(
      path.join(process.cwd(), 'prisma/seed/samples/questions-import-sample.csv'),
      'utf8',
    );
    const rows = Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: 'greedy',
    });
    expect(rows.errors).toEqual([]);
    expect(rows.data.length).toBeGreaterThanOrEqual(6);
    const types = new Set<string>();
    for (const row of rows.data) types.add(valid(row).type);
    expect(types.size).toBe(6);
  });
});
