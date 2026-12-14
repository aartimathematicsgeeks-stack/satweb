import { describe, expect, it } from 'vitest';
import { newSeed, readWorksheetQuery, worksheetSearch } from '../params';

const p = (s: string) => new URLSearchParams(s);

describe('printable params', () => {
  it('reads worksheet queries with clamped count and validated difficulty/seed', () => {
    expect(readWorksheetQuery(p(''))).toBeNull();
    expect(readWorksheetQuery(p('chapterId=c1'))).toEqual({
      chapterId: 'c1',
      count: 15,
      difficulty: undefined,
      seed: undefined,
    });
    expect(readWorksheetQuery(p('topicId=t1&count=99&difficulty=HARD&seed=ab-1'))).toEqual({
      topicId: 't1',
      count: 40,
      difficulty: 'HARD',
      seed: 'ab-1',
    });
    expect(readWorksheetQuery(p('chapterId=c1&count=1&difficulty=NOPE&seed=bad seed'))).toEqual({
      chapterId: 'c1',
      count: 5,
      difficulty: undefined,
      seed: undefined,
    });
  });

  it('builds worksheet links with only non-default values', () => {
    expect(worksheetSearch({ chapterId: 'c1' })).toBe('?chapterId=c1');
    expect(worksheetSearch({ topicId: 't1', count: 20, from: 'c1' })).toBe(
      '?topicId=t1&count=20&from=c1',
    );
  });

  it('creates 8-character hex seeds', () => {
    expect(newSeed()).toMatch(/^[0-9a-f]{8}$/);
  });
});
