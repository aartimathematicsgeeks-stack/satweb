import type { AssignmentStatus } from '@/shared/types';

/** Scores compare at 2 decimals, so 7.5 and 7.50 are the same score. */
const key = (score: number) => Math.round(score * 100);

/**
 * Competition ranking ("1, 2, 2, 4"): a score's rank is 1 + the number of strictly higher scores,
 * so equal scores share a rank and the next rank skips. Returns ranks in the input's order.
 */
export function competitionRanks(scores: readonly number[]): number[] {
  const keys = scores.map(key);
  const sorted = [...keys].sort((a, b) => b - a);
  const firstIndex = new Map<number, number>();
  sorted.forEach((k, i) => {
    if (!firstIndex.has(k)) firstIndex.set(k, i);
  });
  return keys.map((k) => (firstIndex.get(k) as number) + 1);
}

export function assignmentStatus(
  a: { startsAt: Date; endsAt: Date; cancelledAt: Date | null },
  now: Date,
): AssignmentStatus {
  if (a.cancelledAt) return 'CANCELLED';
  if (now < a.startsAt) return 'UPCOMING';
  if (now < a.endsAt) return 'OPEN';
  return 'CLOSED';
}

/**
 * Whether a student is expected to take the assignment: in its class and on the platform before
 * it closed. Students added later are neither ranked nor marked absent.
 */
export function isEligible(
  student: { gradeId: string; createdAt: Date },
  a: { gradeId: string; endsAt: Date },
): boolean {
  return student.gradeId === a.gradeId && student.createdAt < a.endsAt;
}
