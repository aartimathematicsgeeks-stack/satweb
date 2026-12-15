import { describe, expect, it } from 'vitest';
import {
  barScale,
  describePerformance,
  exportFileName,
  formatMinutes,
  formatPercent,
  goalProgress,
  gradeLabel,
  levelProgress,
  overallAccuracy,
  summariseActivity,
  achievementEmoji,
} from '../format';

describe('parent format helpers', () => {
  it('formats grade labels with the country convention', () => {
    expect(
      gradeLabel({
        grade: { id: 'g', level: 1, name: 'Digital SAT' },
        country: { id: 'c', code: 'US', name: 'United States', gradeLabel: 'Grade' },
      }),
    ).toBe('Digital SAT');
    expect(
      gradeLabel({
        grade: { id: 'g', level: 10, name: 'Year 10' },
        country: { id: 'c', code: 'GB', name: 'United Kingdom', gradeLabel: 'Year' },
      }),
    ).toBe('Year 10');
    expect(
      gradeLabel({
        grade: { id: 'g', level: 4, name: 'Grade 4' },
        country: { id: 'c', code: 'US', name: 'US', gradeLabel: '' },
      }),
    ).toBe('Grade 4');
  });

  it('never turns missing data into zero', () => {
    expect(formatPercent(null)).toBe('No data');
    expect(formatPercent(0.825)).toBe('83%');
    expect(
      describePerformance({ attempted: 0, correct: 0, accuracy: null, band: 'NOT_ENOUGH_DATA' }),
    ).toBe('No questions answered yet');
    expect(
      describePerformance({ attempted: 3, correct: 3, accuracy: null, band: 'NOT_ENOUGH_DATA' }),
    ).toBe('3 questions answered: not enough to judge yet');
    expect(describePerformance({ attempted: 10, correct: 8, accuracy: 0.8, band: 'STRONG' })).toBe(
      '80% accuracy · 8 of 10 correct',
    );
  });

  it('only reports overall accuracy with enough answers', () => {
    expect(overallAccuracy({ accuracy: 1, questionsAttempted: 2, questionsCorrect: 2 })).toEqual({
      value: 'Not enough data yet',
      detail: '2 questions answered',
      enough: false,
    });
    expect(
      overallAccuracy({ accuracy: null, questionsAttempted: 0, questionsCorrect: 0 }).enough,
    ).toBe(false);
    expect(
      overallAccuracy({ accuracy: 0.75, questionsAttempted: 20, questionsCorrect: 15 }),
    ).toEqual({ value: '75%', detail: '15 of 20 correct', enough: true });
  });

  it('summarises activity honestly', () => {
    const day = (date: string, minutes: number, q = 0, c = 0) => ({
      date,
      minutes,
      questionsAttempted: q,
      questionsCorrect: c,
      lessonsCompleted: 0,
      xp: 0,
    });
    expect(summariseActivity([day('2026-11-01', 0), day('2026-11-02', 0)])).toEqual({
      totalMinutes: 0,
      activeDays: 0,
      questions: 0,
      correct: 0,
      accuracy: null,
    });
    expect(
      summariseActivity([
        day('2026-11-01', 10, 4, 3),
        day('2026-11-02', 0),
        day('2026-11-03', 20, 6, 3),
      ]),
    ).toEqual({ totalMinutes: 30, activeDays: 2, questions: 10, correct: 6, accuracy: 0.6 });
  });

  it('scales bars and goals safely', () => {
    expect(barScale([0, 0])).toEqual([0, 0]);
    expect(barScale([5, 10])).toEqual([0.5, 1]);
    expect(goalProgress(30, 20)).toBe(1);
    expect(goalProgress(5, 0)).toBe(0);
    expect(levelProgress({ xpIntoLevel: 50, xpForNextLevel: 200 })).toBe(0.25);
  });

  it('formats durations and file names', () => {
    expect(formatMinutes(45)).toBe('45 min');
    expect(formatMinutes(125)).toBe('2 h 5 min');
    expect(exportFileName('SATGenius', new Date('2026-11-13T10:00:00Z'))).toBe(
      'satgenius-data-2026-11-13.json',
    );
    expect(achievementEmoji('🔥')).toBe('🔥');
    expect(achievementEmoji('trophy')).toBe('🏅');
  });
});
