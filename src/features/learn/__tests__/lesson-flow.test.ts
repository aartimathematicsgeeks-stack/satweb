import { describe, expect, it } from 'vitest';
import type { LessonSectionDto } from '@/shared/types';
import { clampSectionSeconds, firstIncompleteIndex, sortedSections } from '../lesson-flow';

const s = (id: string, order: number): LessonSectionDto => ({
  id,
  kind: 'CONCEPT',
  title: id,
  order,
  blocks: [],
});

describe('lesson flow', () => {
  it('starts at the first incomplete section, or the beginning when all are done', () => {
    const list = [s('a', 1), s('b', 2), s('c', 3)];
    expect(firstIncompleteIndex(list, [])).toBe(0);
    expect(firstIncompleteIndex(list, ['a'])).toBe(1);
    expect(firstIncompleteIndex(list, ['a', 'b', 'c'])).toBe(0);
  });
  it('sorts by order and clamps time spent', () => {
    expect(sortedSections([s('b', 2), s('a', 1)]).map((x) => x.id)).toEqual(['a', 'b']);
    expect(clampSectionSeconds(-5)).toBe(0);
    expect(clampSectionSeconds(65_400)).toBe(65);
    expect(clampSectionSeconds(10 * 3600 * 1000)).toBe(4 * 3600);
  });
});
