import { describe, expect, it } from 'vitest';
import { weekKeyOf } from '@/server/modules/billing/upgrade-nudge.service';

describe('weekKeyOf', () => {
  it('returns the Monday of the week (the email dedupe window)', () => {
    expect(weekKeyOf('2026-12-01')).toBe('2026-11-30'); // Tuesday
    expect(weekKeyOf('2026-11-30')).toBe('2026-11-30'); // Monday
    expect(weekKeyOf('2026-12-06')).toBe('2026-11-30'); // Sunday
    expect(weekKeyOf('2027-01-01')).toBe('2026-12-28'); // across a year end
  });
});
