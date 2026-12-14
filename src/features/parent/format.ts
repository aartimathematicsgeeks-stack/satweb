/**
 * Pure formatting helpers for the parent area. Rule: never invent numbers: when data is
 * missing these helpers say so instead of returning a misleading zero.
 */
import { MIN_ATTEMPTS_FOR_INSIGHT } from '@/shared/constants';
import type {
  DailyActivityPoint,
  LevelInfo,
  PerformanceEntry,
  StudentProgressReport,
  StudentSummary,
} from '@/shared/types';
import { INTERNATIONAL_GRADE_LABEL, gradeName } from '@/shared/copy/grade';

export type Band = PerformanceEntry['band'];
export type Tone = 'success' | 'warning' | 'danger' | 'neutral' | 'info' | 'primary';

/** "Digital SAT" for a program level, else "Grade 10" / "Year 10" by the student's country. */
export function gradeLabel(student: Pick<StudentSummary, 'grade' | 'country'>): string {
  // A known country without a label: the international norm.
  return gradeName(
    student.grade.level,
    student.country.gradeLabel?.trim() || INTERNATIONAL_GRADE_LABEL,
  );
}

/** Fraction 0–1 → "82%"; null/undefined → fallback (default "No data"). */
export function formatPercent(value: number | null | undefined, fallback = 'No data'): string {
  if (value === null || value === undefined || Number.isNaN(value)) return fallback;
  return `${Math.round(value * 100)}%`;
}

/** Already-a-percentage number (0–100) → "82%". */
export function formatPercentage(value: number | null | undefined, fallback = 'No data'): string {
  if (value === null || value === undefined || Number.isNaN(value)) return fallback;
  return `${Math.round(value)}%`;
}

export function formatMinutes(minutes: number): string {
  const m = Math.max(0, Math.round(minutes));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return rest ? `${h} h ${rest} min` : `${h} h`;
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  if (m < 60) return rem ? `${m} min ${rem} s` : `${m} min`;
  return formatMinutes(m);
}

export function formatDate(
  iso: string | null | undefined,
  opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' },
): string {
  if (!iso) return 'Not available';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Not available';
  return d.toLocaleDateString(undefined, opts);
}

/** "just now", "5 min ago", "3 h ago", "2 days ago", else a date. */
export function relativeTime(iso: string, now: Date = new Date()): string {
  const d = new Date(iso);
  const diff = Math.round((now.getTime() - d.getTime()) / 1000);
  if (Number.isNaN(diff)) return 'Not available';
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86_400) return `${Math.floor(diff / 3600)} h ago`;
  const days = Math.floor(diff / 86_400);
  if (days < 7) return days === 1 ? 'yesterday' : `${days} days ago`;
  return formatDate(iso);
}

/** Short weekday for an ISO date (YYYY-MM-DD), parsed as a local calendar day. */
export function weekdayShort(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  if (!y || !m || !d) return date;
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short' });
}

export function dayMonth(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  if (!y || !m || !d) return date;
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export const BAND_META: Record<Band, { label: string; tone: Tone; description: string }> = {
  STRONG: { label: 'Strong', tone: 'success', description: 'Consistently accurate here.' },
  DEVELOPING: {
    label: 'Developing',
    tone: 'info',
    description: 'Getting there. Keep practicing.',
  },
  NEEDS_PRACTICE: {
    label: 'Needs practice',
    tone: 'warning',
    description: 'A good place to focus next.',
  },
  NOT_ENOUGH_DATA: {
    label: 'Not enough data yet',
    tone: 'neutral',
    description: 'Too few answers to judge fairly.',
  },
};

/**
 * Honest one-line summary of a performance entry. When the API withholds accuracy
 * (fewer than the minimum attempts) we say how many were answered, not a percentage.
 */
export function describePerformance(
  entry: Pick<PerformanceEntry, 'attempted' | 'correct' | 'accuracy' | 'band'>,
): string {
  if (entry.attempted === 0) return 'No questions answered yet';
  const answered = `${entry.attempted} ${entry.attempted === 1 ? 'question' : 'questions'} answered`;
  if (entry.band === 'NOT_ENOUGH_DATA' || entry.accuracy === null)
    return `${answered}: not enough to judge yet`;
  return `${formatPercent(entry.accuracy)} accuracy · ${entry.correct} of ${entry.attempted} correct`;
}

export interface WeekSummary {
  totalMinutes: number;
  activeDays: number;
  questions: number;
  correct: number;
  /** Null when no questions were attempted. */
  accuracy: number | null;
}
export function summariseActivity(points: DailyActivityPoint[]): WeekSummary {
  let totalMinutes = 0;
  let activeDays = 0;
  let questions = 0;
  let correct = 0;
  for (const p of points) {
    totalMinutes += p.minutes;
    questions += p.questionsAttempted;
    correct += p.questionsCorrect;
    if (p.minutes > 0 || p.questionsAttempted > 0 || p.lessonsCompleted > 0) activeDays += 1;
  }
  return {
    totalMinutes,
    activeDays,
    questions,
    correct,
    accuracy: questions > 0 ? correct / questions : null,
  };
}

/** Bar heights as fractions of the busiest day (0 when there is no activity at all). */
export function barScale(values: number[]): number[] {
  const max = Math.max(0, ...values);
  return values.map((v) => (max > 0 ? Math.max(0, v) / max : 0));
}

export function goalProgress(todayMinutes: number, goalMinutes: number): number {
  if (goalMinutes <= 0) return 0;
  return Math.min(1, Math.max(0, todayMinutes / goalMinutes));
}

export function streakLabel(days: number): string {
  return days === 1 ? '1 day' : `${days} days`;
}

export const INTEREST_LABELS: Record<string, { label: string; emoji: string }> = {
  stem: { label: 'STEM', emoji: '🔬' },
  humanities: { label: 'Humanities', emoji: '📚' },
  business: { label: 'Business', emoji: '📈' },
  arts: { label: 'Arts', emoji: '🎨' },
  medicine: { label: 'Medicine', emoji: '🩺' },
  engineering: { label: 'Engineering', emoji: '⚙️' },
  law: { label: 'Law', emoji: '⚖️' },
  undecided: { label: 'Still deciding', emoji: '🧭' },
};

export function interestLabel(key: string): string {
  const i = INTEREST_LABELS[key];
  return i ? `${i.emoji} ${i.label}` : key;
}

/** Exam score tone for badges. */
export function scoreTone(percentage: number | null): Tone {
  if (percentage === null) return 'neutral';
  if (percentage >= 80) return 'success';
  if (percentage >= 50) return 'info';
  return 'warning';
}

/** Turns an export payload into a safe file name like `satprep-data-2026-11-13.json`. */
export function exportFileName(productName: string, now: Date = new Date()): string {
  const slug = productName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const date = now.toISOString().slice(0, 10);
  return `${slug || 'account'}-data-${date}.json`;
}

/** Fraction (0–1) of the way through the current level. */
export function levelProgress(level: Pick<LevelInfo, 'xpIntoLevel' | 'xpForNextLevel'>): number {
  if (level.xpForNextLevel <= 0) return 1;
  return Math.min(1, Math.max(0, level.xpIntoLevel / level.xpForNextLevel));
}

/** "12 of 20 min" style label for today's goal. */
export function goalLabel(todayMinutes: number, goalMinutes: number): string {
  return `${Math.max(0, Math.round(todayMinutes))} of ${goalMinutes} min`;
}

/** Accessible one-line description of a day in the activity chart. */
export function activityDayLabel(p: DailyActivityPoint): string {
  const parts = [`${dayMonth(p.date)}: ${formatMinutes(p.minutes)}`];
  if (p.questionsAttempted > 0)
    parts.push(
      `${p.questionsAttempted} ${p.questionsAttempted === 1 ? 'question' : 'questions'} (${p.questionsCorrect} correct)`,
    );
  if (p.lessonsCompleted > 0)
    parts.push(`${p.lessonsCompleted} ${p.lessonsCompleted === 1 ? 'lesson' : 'lessons'}`);
  return parts.join(', ');
}

/**
 * Overall accuracy for a stat tile. Only shown as a percentage once enough questions have been
 * answered to mean something; otherwise we say so.
 */
export function overallAccuracy(
  totals: Pick<
    StudentProgressReport['totals'],
    'accuracy' | 'questionsAttempted' | 'questionsCorrect'
  >,
): { value: string; detail: string; enough: boolean } {
  const n = totals.questionsAttempted;
  const answered = `${n} ${n === 1 ? 'question' : 'questions'} answered`;
  if (totals.accuracy === null || n < MIN_ATTEMPTS_FOR_INSIGHT)
    return { value: 'Not enough data yet', detail: answered, enough: false };
  return {
    value: formatPercent(totals.accuracy),
    detail: `${totals.questionsCorrect} of ${n} correct`,
    enough: true,
  };
}

/** Achievement icons may be emoji or icon names; fall back to a medal for names. */
export function achievementEmoji(icon: string): string {
  return /\p{Extended_Pictographic}/u.test(icon) ? icon : '🏅';
}
