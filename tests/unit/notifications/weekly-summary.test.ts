import { describe, expect, it } from 'vitest';
import { isoWeekKey } from '@/server/modules/notifications/iso-week';
import { weeklySummaryText } from '@/server/modules/notifications/weekly-summary.service';

describe('isoWeekKey', () => {
  it.each([
    ['2026-11-13T10:00:00Z', '2026-W46'],
    ['2026-01-01T00:00:00Z', '2026-W01'],
    ['2021-01-03T12:00:00Z', '2020-W53'],
    ['2024-12-30T00:00:00Z', '2025-W01'],
    ['2026-11-15T17:00:00Z', '2026-W46'],
  ])('%s → %s', (iso, key) => {
    expect(isoWeekKey(new Date(iso))).toBe(key);
  });
});

describe('weeklySummaryText', () => {
  it('is honest when there was no activity', () => {
    const { body } = weeklySummaryText('Asha', {
      minutes: 0,
      questionsAttempted: 0,
      questionsCorrect: 0,
      lessonsCompleted: 0,
      examsCompleted: 0,
      currentStreak: 0,
    });
    expect(body).toContain('did not record any learning');
  });

  it('reports real numbers', () => {
    const { title, body } = weeklySummaryText('Asha', {
      minutes: 42,
      questionsAttempted: 10,
      questionsCorrect: 7,
      lessonsCompleted: 2,
      examsCompleted: 1,
      currentStreak: 3,
    });
    expect(title).toBe('Weekly summary for Asha');
    expect(body).toBe(
      'Asha learned for 42 minutes this week, answered 10 questions (7 correct, 70%), completed 2 lessons, and finished 1 mock test. Current streak: 3 days.',
    );
  });
});
