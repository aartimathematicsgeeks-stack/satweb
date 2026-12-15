import type { AssignmentKind, AssignmentSelection } from '@/shared/constants';
import type { AssignmentStatus, AssignmentSummary, LeaderboardRow } from '@/shared/types';

export const KIND_LABEL: Record<AssignmentKind, string> = {
  PRACTICE: 'Timed practice',
  MOCK: 'Mock test',
};

export const SELECTION_LABEL: Record<AssignmentSelection, string> = {
  FIXED: 'Same questions for everyone',
  RANDOM: 'Different questions for each student',
};

export const STATUS_TONE: Record<AssignmentStatus, 'info' | 'success' | 'neutral' | 'danger'> = {
  UPCOMING: 'info',
  OPEN: 'success',
  CLOSED: 'neutral',
  CANCELLED: 'danger',
};

/** "Mon 15 Dec, 4:30 pm" in the viewer's own time zone. */
export function when(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function shortDay(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export function statusLabel(a: Pick<AssignmentSummary, 'status' | 'startsAt' | 'endsAt'>): string {
  switch (a.status) {
    case 'UPCOMING':
      return `Opens ${when(a.startsAt)}`;
    case 'OPEN':
      return `Open until ${when(a.endsAt)}`;
    case 'CLOSED':
      return `Closed ${when(a.endsAt)}`;
    case 'CANCELLED':
      return 'Cancelled';
  }
}

export function minutes(n: number): string {
  if (n < 60) return `${n} min`;
  const h = Math.floor(n / 60);
  const m = n % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export function duration(sec: number | null): string {
  if (sec === null) return '–';
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m ? `${m}m ${String(s).padStart(2, '0')}s` : `${s}s`;
}

/** "Rank 2 of 14", "In progress", "Absent"… for one student's line. */
export function standing(row: LeaderboardRow, rankedCount?: number): string {
  switch (row.status) {
    case 'SUBMITTED':
      return rankedCount ? `Rank ${row.rank} of ${rankedCount}` : `Rank ${row.rank}`;
    case 'IN_PROGRESS':
      return 'In progress';
    case 'NOT_STARTED':
      return 'Not taken yet';
    case 'ABSENT':
      return 'Absent';
  }
}

export function scoreText(row: LeaderboardRow): string {
  if (row.score === null || row.maxScore === null) return '–';
  return `${row.score} / ${row.maxScore}`;
}
