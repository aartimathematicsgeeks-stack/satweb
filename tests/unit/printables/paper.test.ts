import { describe, expect, it } from 'vitest';
import {
  examPaperSeedKey,
  newPrintableSeed,
  numberSections,
  roundMarks,
  suggestedMinutes,
  worksheetSeedKey,
} from '@/server/modules/printables/domain/paper';

describe('printable paper helpers', () => {
  it('numbers questions continuously across sections and drops empty sections', () => {
    const out = numberSections([
      { title: 'A', instructions: null, items: ['a1', 'a2'] },
      { title: 'Empty', instructions: null, items: [] },
      { title: 'B', instructions: 'Read carefully', items: ['b1'] },
    ]);
    expect(out.map((s) => s.title)).toEqual(['A', 'B']);
    expect(out.flatMap((s) => s.items.map((i) => [i.number, i.item]))).toEqual([
      [1, 'a1'],
      [2, 'a2'],
      [3, 'b1'],
    ]);
    expect(out[1].instructions).toBe('Read carefully');
  });

  it('generates short URL-safe seeds', () => {
    const a = newPrintableSeed();
    expect(a).toMatch(/^[0-9a-f]{8}$/);
    expect(newPrintableSeed()).not.toBe(a);
  });

  it('builds seed keys that change with every selection option', () => {
    expect(examPaperSeedKey('t1', 'abc')).not.toBe(examPaperSeedKey('t2', 'abc'));
    const base = { scope: 'chapter' as const, id: 'c1', count: 10, seed: 's' };
    const k = worksheetSeedKey(base);
    expect(worksheetSeedKey(base)).toBe(k);
    expect(worksheetSeedKey({ ...base, count: 11 })).not.toBe(k);
    expect(worksheetSeedKey({ ...base, difficulty: 'HARD' })).not.toBe(k);
    expect(worksheetSeedKey({ ...base, scope: 'topic' })).not.toBe(k);
  });

  it('suggests a worksheet time in 5-minute steps', () => {
    expect(suggestedMinutes([])).toBe(5);
    expect(suggestedMinutes([60, 60, 60])).toBe(5);
    expect(suggestedMinutes([60, 60, 60, 60, 61])).toBe(10);
    expect(suggestedMinutes([-10, 600])).toBe(10);
  });

  it('rounds marks to two decimals', () => {
    expect(roundMarks(0.1 + 0.2)).toBe(0.3);
    expect(roundMarks(12)).toBe(12);
  });
});
