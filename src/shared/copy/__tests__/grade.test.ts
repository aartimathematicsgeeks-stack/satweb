import { describe, expect, it } from 'vitest';
import { gradeName } from '../grade';

describe('gradeName', () => {
  it('uses the country label', () => {
    expect(gradeName(5, 'Year')).toBe('Year 5');
    expect(gradeName(5, 'Grade')).toBe('Grade 5');
  });
  it('falls back to the launch market label when none is known', () => {
    expect(gradeName(3, null)).toBe('Grade 3');
    expect(gradeName(3, '  ')).toBe('Grade 3');
  });
  it('names a program level instead of a grade', () => {
    expect(gradeName(1, 'Year')).toBe('Digital SAT');
    expect(gradeName(1, null)).toBe('Digital SAT');
  });
});
