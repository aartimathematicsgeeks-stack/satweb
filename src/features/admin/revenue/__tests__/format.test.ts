import { describe, expect, it } from 'vitest';
import { arcPath, compactMoney, monthLabel, niceScale, percent } from '../format';

describe('revenue format helpers', () => {
  it('builds nice axis scales that cover the maximum', () => {
    expect(niceScale(0)).toEqual({ max: 1, ticks: [0, 1] });
    const s = niceScale(1234);
    expect(s.max).toBeGreaterThanOrEqual(1234);
    expect(s.ticks[0]).toBe(0);
    expect(s.ticks.at(-1)).toBe(s.max);
    expect(niceScale(7).ticks).toEqual([0, 2, 4, 6, 8]);
  });

  it('formats percentages, months and compact money', () => {
    expect(percent(0, 0)).toBe('0%');
    expect(percent(1, 3)).toBe('33%');
    expect(percent(1, 40)).toBe('2.5%');
    expect(monthLabel('2026-11')).toBe('Nov');
    expect(monthLabel('2026-01', true)).toBe('Jan 26');
    expect(compactMoney(1_234_500, 'USD')).toBe('$12.3k');
    expect(compactMoney(50_000, 'USD')).toBe('$500');
    expect(compactMoney(250_000_000, 'EUR')).toBe('€2.5M');
  });

  it('draws donut arcs', () => {
    expect(arcPath(80, 80, 70, 46, 0, Math.PI / 2)).toMatch(/^M80 10A70 70 0 0 1 150 80/);
  });
});
