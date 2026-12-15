/** Pure display helpers for the student area (unit-tested, no React). */

/** Age band used to adapt tone and text size: Classes 1–3, 4–7, 8–10. */
export type GradeBand = 'young' | 'middle' | 'senior';

export function gradeBand(_level?: number | null): GradeBand {
  // SATGenius students are high-schoolers preparing for the SAT, whatever the program level.
  return 'senior';
}

/** Picks copy for the child's age band. `middle` is the default wording. */
export function byBand<T>(band: GradeBand, options: { young?: T; middle: T; senior?: T }): T {
  if (band === 'young') return options.young ?? options.middle;
  if (band === 'senior') return options.senior ?? options.middle;
  return options.middle;
}

export function greeting(hour: number): string {
  if (hour < 5) return 'Hello';
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function firstName(displayName: string): string {
  return displayName.trim().split(/\s+/)[0] ?? displayName;
}

/** 0–1 → "72%". Null-safe. */
export function percent(v: number | null | undefined, digits = 0): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return '–';
  return `${(v * 100).toFixed(digits)}%`;
}

/** A percentage that is already 0–100 (e.g. exam percentage). */
export function percentValue(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return '–';
  return `${Math.round(v * 10) / 10}%`;
}

/** Seconds → "1 h 5 min", "12 min", "45 s". */
export function duration(totalSec: number): string {
  const s = Math.max(0, Math.round(totalSec));
  if (s < 60) return `${s} s`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return rest ? `${h} h ${rest} min` : `${h} h`;
}

export function minutes(m: number): string {
  return duration(m * 60);
}

/** Formats a score that may be fractional (partial credit, negative marking). */
export function score(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}

const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
/** "2026-11-13" → "Fri". Uses the date only, independent of time zone. */
export function weekday(isoDate: string): string {
  const [y, m, d] = isoDate.slice(0, 10).split('-').map(Number);
  if (!y || !m || !d) return '';
  return DAY[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] ?? '';
}

export function shortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export function dateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}

export type MasteryBand = 'STRONG' | 'DEVELOPING' | 'NEEDS_PRACTICE' | 'NOT_ENOUGH_DATA';

/** Display metadata for performance bands. Bands always come from the server. */
export const BAND_META: Record<
  MasteryBand,
  { label: string; tone: 'success' | 'primary' | 'warning' | 'neutral' }
> = {
  STRONG: { label: 'Strong', tone: 'success' },
  DEVELOPING: { label: 'Getting there', tone: 'primary' },
  NEEDS_PRACTICE: { label: 'Needs practice', tone: 'warning' },
  NOT_ENOUGH_DATA: { label: 'Not enough practice yet', tone: 'neutral' },
};

/** Mastery 0–1 (server value) → short label. Null means no attempts yet. */
export function masteryLabel(m: number | null): string {
  if (m === null) return 'Not started';
  if (m >= 0.8) return 'Strong';
  if (m >= 0.5) return 'Getting there';
  return 'Keep practicing';
}

export const PRACTICE_MODE_LABEL: Record<string, string> = {
  TOPIC: 'Topic practice',
  CHAPTER: 'Chapter practice',
  SUBJECT: 'Subject practice',
  MIXED: 'Mixed practice',
  DAILY_CHALLENGE: 'Daily challenge',
  WEAK_TOPICS: 'Weak topics',
  DIFFICULT: 'Challenge mode',
  CHAPTER_ASSESSMENT: 'Chapter test',
  REVIEW: 'Review Lab',
};

/** Friendly encouragement for a result, never shaming. `fraction` is server-derived (0–1). */
export function encouragement(fraction: number | null): string {
  if (fraction === null) return 'Every question teaches you something.';
  if (fraction >= 0.9) return 'Excellent. You really know this.';
  if (fraction >= 0.7) return 'Strong work. You’re getting solid on this.';
  if (fraction >= 0.5) return 'Good effort. A bit more practice will help.';
  return 'Every mistake shows you what to work on. Keep practicing.';
}

/** `#4F6BED` + alpha → `rgb(79 107 237 / 0.12)`; falls back to the primary tint. */
export function tint(hex: string | null | undefined, alpha = 0.12): string {
  const m = /^#?([0-9a-f]{6})$/i.exec((hex ?? '').trim());
  if (!m) return `rgb(79 107 237 / ${alpha})`;
  const n = parseInt(m[1]!, 16);
  return `rgb(${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255} / ${alpha})`;
}

/** Subject colour or the primary colour when missing/invalid. */
export function solid(hex: string | null | undefined): string {
  return /^#?[0-9a-f]{6}$/i.test((hex ?? '').trim())
    ? hex!.startsWith('#')
      ? hex!
      : `#${hex}`
    : 'var(--color-primary)';
}
