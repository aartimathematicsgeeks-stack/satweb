/**
 * Performance bands. Claims about strength/weakness are only made with enough evidence:
 *  attempted < MIN_ATTEMPTS_FOR_INSIGHT → NOT_ENOUGH_DATA (accuracy and mastery reported as null)
 *  mastery ≥ MASTERY_STRONG → STRONG;  mastery < MASTERY_WEAK → NEEDS_PRACTICE;  otherwise DEVELOPING.
 * For chapters/subjects, mastery is the attempt-weighted mean of their topics' mastery.
 */
import { MASTERY_STRONG, MASTERY_WEAK, MIN_ATTEMPTS_FOR_INSIGHT } from '@/shared/constants';
import type { PerformanceEntry } from '@/shared/types';

export function bandFor(attempted: number, mastery: number): PerformanceEntry['band'] {
  if (attempted < MIN_ATTEMPTS_FOR_INSIGHT) return 'NOT_ENOUGH_DATA';
  if (mastery >= MASTERY_STRONG) return 'STRONG';
  if (mastery < MASTERY_WEAK) return 'NEEDS_PRACTICE';
  return 'DEVELOPING';
}

export function performanceEntry(
  id: string,
  name: string,
  attempted: number,
  correct: number,
  mastery: number,
): PerformanceEntry {
  const band = bandFor(attempted, mastery);
  const enough = band !== 'NOT_ENOUGH_DATA';
  return {
    id,
    name,
    attempted,
    correct,
    accuracy: enough ? Math.round((correct / attempted) * 10_000) / 10_000 : null,
    mastery: enough ? Math.round(mastery * 10_000) / 10_000 : null,
    band,
  };
}

export interface TopicStat {
  attempted: number;
  correct: number;
  mastery: number;
}

/** Attempt-weighted aggregate of several topics. */
export function combine(stats: TopicStat[]): TopicStat {
  const attempted = stats.reduce((s, t) => s + t.attempted, 0);
  const correct = stats.reduce((s, t) => s + t.correct, 0);
  const mastery =
    attempted > 0 ? stats.reduce((s, t) => s + t.mastery * t.attempted, 0) / attempted : 0;
  return { attempted, correct, mastery };
}
