import { describe, expect, it } from 'vitest';
import type { ActivationStep } from '@/server/email/templates/lifecycle';
import {
  DAY_MS,
  activationKey,
  leadFollowUpKey,
  nextActivationStep,
  nextLeadStep,
  stepOfKey,
} from '@/server/modules/lifecycle/domain/sequences';

const now = new Date('2026-12-01T04:30:00Z');
const ago = (days: number) => new Date(now.getTime() - days * DAY_MS);

describe('lead follow-up steps', () => {
  const at = (days: number, sent: (1 | 2 | 3)[] = [], last: Date | null = null) =>
    nextLeadStep({ completedAt: ago(days), now, sent, lastEmailAt: last });

  it('goes out on days 1, 3 and 7, in order, once each', () => {
    expect(at(0.5)).toBeNull();
    expect(at(1)).toBe(1);
    expect(at(2, [1])).toBeNull();
    expect(at(3, [1])).toBe(2);
    expect(at(5, [1, 2])).toBeNull();
    expect(at(7, [1, 2])).toBe(3);
    expect(at(8, [1, 2, 3])).toBeNull();
  });

  it('never two within a day, and nothing after the window', () => {
    expect(at(3, [1], ago(0.5))).toBeNull();
    expect(at(3, [1], ago(1))).toBe(2);
    // A late start sends the first step first, not a jump to the last.
    expect(at(8)).toBe(1);
    expect(at(10)).toBeNull();
  });
});

describe('activation steps', () => {
  const base = {
    signedUpAt: ago(1),
    now,
    hasChild: false,
    hasPracticed: false,
    freeFamily: true,
    sent: [] as ActivationStep[],
    lastEmailAt: null,
  };

  it('follows what the family has done, skipping steps already passed', () => {
    expect(nextActivationStep(base)).toBe('add-child');
    expect(nextActivationStep({ ...base, hasChild: true })).toBe('first-practice');
    expect(nextActivationStep({ ...base, hasChild: true, hasPracticed: true })).toBe('next-steps');
    expect(nextActivationStep({ ...base, sent: ['add-child'] })).toBeNull();
  });

  it('only days 1 to 7, one a day, and stops once the family pays', () => {
    expect(nextActivationStep({ ...base, signedUpAt: ago(0.5) })).toBeNull();
    expect(nextActivationStep({ ...base, signedUpAt: ago(8) })).toBeNull();
    expect(nextActivationStep({ ...base, lastEmailAt: ago(0.25) })).toBeNull();
    expect(nextActivationStep({ ...base, freeFamily: false })).toBeNull();
  });

  it('explains Premium on day 6 or 7, once, and not to school families', () => {
    const day6 = { ...base, signedUpAt: ago(6), hasChild: true, hasPracticed: true };
    expect(nextActivationStep(day6)).toBe('premium');
    expect(nextActivationStep({ ...day6, sent: ['premium'] })).toBe('next-steps');
    expect(nextActivationStep({ ...day6, signedUpAt: ago(5) })).toBe('next-steps');
  });

  it('dedupe keys record the step', () => {
    expect(stepOfKey(activationKey('u1', 'first-practice'))).toBe('first-practice');
    expect(stepOfKey(leadFollowUpKey('l1', 2))).toBe('2');
    expect(stepOfKey('welcome:u1')).toBeNull();
  });
});
