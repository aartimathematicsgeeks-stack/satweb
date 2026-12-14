import { describe, expect, it } from 'vitest';
import {
  canonicalJson,
  normaliseForHash,
  questionContentHash,
} from '@/server/modules/questions/domain/content-hash';

describe('questionContentHash', () => {
  const base = {
    stem: 'What is $7 \\times 8$?',
    options: [
      { key: 'A', label: '54' },
      { key: 'B', label: '56' },
    ],
    answerKey: { type: 'SINGLE_CHOICE' as const, correct: 'B' },
  };

  it('is a stable sha256 hex digest', () => {
    expect(questionContentHash(base)).toMatch(/^[0-9a-f]{64}$/);
    expect(questionContentHash(base)).toBe(questionContentHash({ ...base }));
  });

  it('ignores case, whitespace, punctuation spacing and option order', () => {
    const variant = {
      stem: '  what IS   $7 \\times 8$ ? ',
      options: [
        { key: 'B', label: ' 56 ' },
        { key: 'A', label: '54' },
      ],
      answerKey: { type: 'SINGLE_CHOICE' as const, correct: 'B' },
    };
    expect(questionContentHash(variant)).toBe(questionContentHash(base));
  });

  it('changes when the stem, an option or the answer changes', () => {
    const h = questionContentHash(base);
    expect(questionContentHash({ ...base, stem: 'What is $7 \\times 9$?' })).not.toBe(h);
    expect(
      questionContentHash({ ...base, options: [{ key: 'A', label: '55' }, base.options[1]!] }),
    ).not.toBe(h);
    expect(
      questionContentHash({ ...base, answerKey: { type: 'SINGLE_CHOICE', correct: 'A' } }),
    ).not.toBe(h);
  });

  it('normalises answer keys (multiple-select order, fill-blank alternatives)', () => {
    const ms = (correct: string[]) =>
      questionContentHash({
        ...base,
        answerKey: { type: 'MULTIPLE_SELECT', correct, partialCredit: false },
      });
    expect(ms(['B', 'A'])).toBe(ms(['A', 'B']));
    const fb = (accepted: string[]) =>
      questionContentHash({
        stem: 'Plants make food by ____.',
        options: [],
        answerKey: { type: 'FILL_BLANK', blanks: [{ accepted, caseSensitive: false }] },
      });
    expect(fb(['Photosynthesis', 'photo-synthesis'])).toBe(
      fb(['photo-synthesis', 'photosynthesis']),
    );
  });
});

describe('helpers', () => {
  it('canonicalJson sorts keys recursively and drops undefined', () => {
    expect(canonicalJson({ b: 1, a: { d: [2, { y: 1, x: 0 }], c: undefined } })).toBe(
      '{"a":{"d":[2,{"x":0,"y":1}]},"b":1}',
    );
  });
  it('normaliseForHash collapses whitespace and case', () => {
    expect(normaliseForHash('  Hello ,  World ! ')).toBe('hello,world!');
  });
});
