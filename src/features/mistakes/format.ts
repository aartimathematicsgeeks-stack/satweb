import type { BadgeTone } from '@/components/ui';
import { MISTAKE_COPY, type MistakeType } from '@/shared/mistakes';

export const mistakeLabel = (t: MistakeType) => MISTAKE_COPY[t].label;

/** Badge colors by reason: knowledge gaps, slips and reading errors, traps, pace. */
export const MISTAKE_TONE: Record<MistakeType, BadgeTone> = {
  CONCEPT: 'danger',
  METHOD: 'warning',
  CALCULATION: 'info',
  MISREAD: 'primary',
  TRAP: 'warning',
  RUSHED: 'info',
  TIME_PRESSURE: 'info',
  GUESS: 'neutral',
  UNKNOWN: 'neutral',
};

/** Bar colors for the leakage chart (same families as the badges). */
export const MISTAKE_BAR: Record<MistakeType, string> = {
  CONCEPT: 'bg-danger',
  METHOD: 'bg-warning',
  CALCULATION: 'bg-info',
  MISREAD: 'bg-primary',
  TRAP: 'bg-accent',
  RUSHED: 'bg-info/60',
  TIME_PRESSURE: 'bg-info/60',
  GUESS: 'bg-ink-secondary/40',
  UNKNOWN: 'bg-border',
};

const DAY_MS = 86_400_000;

/** "now", "tomorrow", "in 3 days" or "Fri, Dec 18" for a retest time. */
export function whenDue(iso: string | null, now = new Date()): string {
  if (!iso) return '';
  const at = new Date(iso);
  if (at.getTime() <= now.getTime()) return 'now';
  const days = Math.round(
    (new Date(at.toDateString()).getTime() - new Date(now.toDateString()).getTime()) / DAY_MS,
  );
  if (days <= 0) return 'later today';
  if (days === 1) return 'tomorrow';
  if (days < 7) return `in ${days} days`;
  return at.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function shortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
