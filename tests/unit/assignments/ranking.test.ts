import { describe, expect, it } from 'vitest';
import {
  assignmentStatus,
  competitionRanks,
  isEligible,
} from '@/server/modules/assignments/domain/ranking';

describe('competitionRanks', () => {
  it('gives equal scores the same rank and skips the next', () => {
    expect(competitionRanks([10, 8, 10, 7, 8])).toEqual([1, 3, 1, 5, 3]);
  });
  it('treats scores equal at two decimals as ties', () => {
    expect(competitionRanks([7.5, 7.499999, 6])).toEqual([1, 1, 3]);
  });
  it('handles empty and single lists', () => {
    expect(competitionRanks([])).toEqual([]);
    expect(competitionRanks([0])).toEqual([1]);
  });
});

describe('assignmentStatus', () => {
  const a = { startsAt: new Date('2026-12-10'), endsAt: new Date('2026-12-12'), cancelledAt: null };
  it('moves from upcoming to open to closed', () => {
    expect(assignmentStatus(a, new Date('2026-12-09'))).toBe('UPCOMING');
    expect(assignmentStatus(a, new Date('2026-12-11'))).toBe('OPEN');
    expect(assignmentStatus(a, new Date('2026-12-12'))).toBe('CLOSED');
    expect(assignmentStatus({ ...a, cancelledAt: new Date() }, new Date('2026-12-11'))).toBe(
      'CANCELLED',
    );
  });
});

describe('isEligible', () => {
  it('needs the same class and joining before the end', () => {
    const a = { gradeId: 'g', endsAt: new Date('2026-12-12') };
    expect(isEligible({ gradeId: 'g', createdAt: new Date('2026-12-01') }, a)).toBe(true);
    expect(isEligible({ gradeId: 'g', createdAt: new Date('2026-12-13') }, a)).toBe(false);
    expect(isEligible({ gradeId: 'h', createdAt: new Date('2026-12-01') }, a)).toBe(false);
  });
});
