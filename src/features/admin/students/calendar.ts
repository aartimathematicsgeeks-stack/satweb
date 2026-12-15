import type { ActivityType } from '@/shared/constants';
import type { StaffCalendarDay } from '@/shared/types';

/** Calendar colour of a day: no activity, active below the daily goal, or goal met. */
export type DayLevel = 'none' | 'active' | 'goal';

export function dayLevel(day: Pick<StaffCalendarDay, 'activities' | 'minutes'>, goal: number) {
  if (day.activities === 0 && day.minutes === 0) return 'none' as const;
  return goal > 0 && day.minutes >= goal ? ('goal' as const) : ('active' as const);
}

/** "2026-12" → "2026-11" / "2027-01". */
export function shiftMonth(month: string, by: number): string {
  const [y, m] = month.split('-').map(Number) as [number, number];
  const d = new Date(Date.UTC(y, m - 1 + by, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

/** Today's date (YYYY-MM-DD) in a time zone. */
export function todayIn(timeZone: string, now = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone }).format(now);
  } catch {
    return now.toISOString().slice(0, 10);
  }
}

/** Blank cells before the 1st of the month in a Monday-first week. */
export function leadingBlanks(month: string): number {
  const [y, m] = month.split('-').map(Number) as [number, number];
  return (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
}

export function monthLabel(month: string): string {
  const [y, m] = month.split('-').map(Number) as [number, number];
  return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, 1)),
  );
}

export function dayLabel(date: string): string {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  return new Intl.DateTimeFormat('en', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

export const ACTIVITY_LABEL: Record<ActivityType, string> = {
  LESSON_SECTION_COMPLETED: 'Lesson step',
  LESSON_COMPLETED: 'Lesson completed',
  PRACTICE_ANSWER: 'Answer',
  PRACTICE_COMPLETED: 'Practice session',
  EXAM_STARTED: 'Mock test started',
  EXAM_SUBMITTED: 'Mock test submitted',
  ACHIEVEMENT_EARNED: 'Badge earned',
};
