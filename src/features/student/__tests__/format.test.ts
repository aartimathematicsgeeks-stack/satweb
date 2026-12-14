import { describe, expect, it } from 'vitest';
import {
  byBand,
  duration,
  gradeBand,
  percent,
  percentValue,
  score,
  tint,
  weekday,
} from '../format';

describe('student format helpers', () => {
  it('treats every SAT student as the senior band', () => {
    expect([1, 3, 10].map(gradeBand)).toEqual(['senior', 'senior', 'senior']);
    expect(gradeBand(null)).toBe('senior');
    expect(byBand('young', { middle: 'm', young: 'y' })).toBe('y');
    expect(byBand('senior', { middle: 'm' })).toBe('m');
  });
  it('tints subject colours with a safe fallback', () => {
    expect(tint('#4F6BED', 0.1)).toBe('rgb(79 107 237 / 0.1)');
    expect(tint('ff0000', 0.5)).toBe('rgb(255 0 0 / 0.5)');
    expect(tint('not-a-colour')).toBe('rgb(79 107 237 / 0.12)');
  });
  it('formats numbers null-safely', () => {
    expect(percent(0.725)).toBe('73%');
    expect(percent(null)).toBe('–');
    expect(percentValue(66.666)).toBe('66.7%');
    expect(score(2.5)).toBe('2.5');
    expect(score(3)).toBe('3');
    expect(duration(45)).toBe('45 s');
    expect(duration(3900)).toBe('1 h 5 min');
    expect(weekday('2026-11-13')).toBe('Fri');
  });
});
