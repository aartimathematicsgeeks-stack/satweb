import { describe, expect, it } from 'vitest';
import {
  anchorFrom,
  formatClock,
  localDeadline,
  remainingAt,
  spokenClock,
  warningLevel,
} from '../timer';

describe('exam timer', () => {
  it('computes the deadline from remainingMs and the local receipt time only', () => {
    // A monotonic receipt time (e.g. performance.now()) — the device's date never enters the maths.
    const receivedAt = 12_345.6;
    const a = anchorFrom(30 * 60_000, receivedAt);
    expect(localDeadline(a)).toBe(receivedAt + 30 * 60_000);
    expect(remainingAt(a, receivedAt + 60_000)).toBe(29 * 60_000);
    expect(remainingAt(a, receivedAt + 31 * 60_000)).toBe(0);
  });

  it('re-anchoring from a later server response replaces local drift', () => {
    const first = anchorFrom(600_000, 0);
    // 100 s later locally, but the server says 495 s remain.
    const resync = anchorFrom(495_000, 100_000);
    expect(remainingAt(first, 100_000)).toBe(500_000);
    expect(remainingAt(resync, 100_000)).toBe(495_000);
    expect(remainingAt(resync, 105_000)).toBe(490_000);
  });

  it('freezes while paused and never goes negative', () => {
    expect(remainingAt(anchorFrom(90_000, 0, true), 999_999)).toBe(90_000);
    expect(anchorFrom(-5, 0).remainingMs).toBe(0);
    expect(anchorFrom(Number.NaN, 0).remainingMs).toBe(0);
  });

  it('formats the clock', () => {
    expect(formatClock(0)).toBe('0:00');
    expect(formatClock(7_000)).toBe('0:07');
    expect(formatClock(6_500)).toBe('0:07');
    expect(formatClock(45 * 60_000)).toBe('45:00');
    expect(formatClock(3_909_000)).toBe('1:05:09');
    expect(spokenClock(65_000)).toBe('1 minute 5 seconds left');
  });

  it('reports 5- and 1-minute warning levels', () => {
    expect(warningLevel(6 * 60_000)).toBe('none');
    expect(warningLevel(5 * 60_000)).toBe('five');
    expect(warningLevel(59_000)).toBe('one');
    expect(warningLevel(0)).toBe('over');
  });
});
