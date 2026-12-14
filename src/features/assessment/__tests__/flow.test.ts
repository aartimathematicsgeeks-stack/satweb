import { describe, expect, it } from 'vitest';
import type { AssessmentOptionsDto } from '@/shared/types';
import {
  diagnosticEstimate,
  durationLabel,
  isAnswered,
  loadSaved,
  onlyGrade,
  save,
  subjectChoices,
  type SavedAssessment,
} from '../flow';

const options: AssessmentOptionsDto = {
  gradeLabel: 'Grade',
  grades: [{ level: 1, name: 'Digital SAT' }],
  subjects: [
    { code: 'RW', name: 'Reading and Writing' },
    { code: 'MATH', name: 'Math' },
    { code: 'OTHER', name: 'Other' },
  ],
  available: { 1: { RW: 40, MATH: 12 } },
  questionCounts: [5, 10, 15],
};

describe('diagnostic flow helpers', () => {
  it('offers both sections plus each section that has questions', () => {
    expect(subjectChoices(options, 1)).toEqual([
      { value: 'MIXED', label: 'Both sections', available: 52 },
      { value: 'RW', label: 'Reading and Writing', available: 40 },
      { value: 'MATH', label: 'Math', available: 12 },
    ]);
    expect(subjectChoices(options, 2)).toEqual([]);
    expect(subjectChoices(options, null)).toEqual([]);
  });

  it('auto-selects the level only when there is exactly one', () => {
    expect(onlyGrade(options)).toBe(1);
    expect(
      onlyGrade({
        grades: [
          { level: 1, name: 'Digital SAT' },
          { level: 2, name: 'Other' },
        ],
      }),
    ).toBeNull();
    expect(onlyGrade({ grades: [] })).toBeNull();
  });

  it('estimates a section score for a single-section diagnostic only', () => {
    const one = { subjectCode: 'MATH', subjects: [], correct: 8, total: 10 };
    expect(diagnosticEstimate(one)).toEqual({
      sectionName: 'Math',
      estimate: { score: 670, low: 640, high: 700 },
    });
    // A mixed diagnostic whose questions all came from one section still counts as that section.
    expect(
      diagnosticEstimate({
        subjectCode: null,
        subjects: [{ code: 'RW', name: 'Reading and Writing', total: 5, correct: 5 }],
        correct: 5,
        total: 5,
      })?.estimate,
    ).toEqual({ score: 800, low: 770, high: 800 });
    expect(
      diagnosticEstimate({
        subjectCode: null,
        subjects: [
          { code: 'RW', name: 'Reading and Writing', total: 5, correct: 3 },
          { code: 'MATH', name: 'Math', total: 5, correct: 3 },
        ],
        correct: 6,
        total: 10,
      }),
    ).toBeNull();
    expect(diagnosticEstimate({ ...one, subjectCode: 'OTHER' })).toBeNull();
    expect(diagnosticEstimate({ ...one, total: 0, correct: 0 })).toBeNull();
  });

  it('labels the expected time', () => {
    expect(durationLabel(10)).toBe('about 15 minutes');
  });

  it('only counts real answers', () => {
    expect(isAnswered(null)).toBe(false);
    expect(isAnswered({ type: 'MULTIPLE_SELECT', optionKeys: [] })).toBe(false);
    expect(isAnswered({ type: 'NUMERIC', value: ' ' })).toBe(false);
    expect(isAnswered({ type: 'FILL_BLANK', values: ['', 'x'] })).toBe(true);
    expect(isAnswered({ type: 'TRUE_FALSE', value: false })).toBe(true);
  });

  it('keeps progress across a refresh and survives broken storage', () => {
    const store = new Map<string, string>();
    const storage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
    };
    const saved = {
      start: {
        assessmentId: 'a',
        token: 't',
        gradeName: 'Digital SAT',
        subjectName: null,
        questions: [],
      },
      email: 'p@example.test',
      answers: {},
      index: 2,
    } satisfies SavedAssessment;
    save(storage, saved);
    expect(loadSaved(storage)).toEqual(saved);
    store.set('satprep.assessment', '{not json');
    expect(loadSaved(storage)).toBeNull();
    expect(loadSaved(null)).toBeNull();
    const throwing = {
      setItem: () => {
        throw new Error('quota');
      },
    };
    expect(() => save(throwing, saved)).not.toThrow();
  });
});
