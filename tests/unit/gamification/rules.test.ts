import { describe, expect, it } from 'vitest';
import {
  achievementMetric,
  achievementProgress,
  effectiveStreak,
  examXp,
  isTopicMastered,
  LEVEL_TITLES,
  levelForXp,
  levelInfo,
  levelTitle,
  nextMastery,
  nextStreak,
  practiceAnswerXp,
  xpForLevel,
  type AchievementStats,
} from '@/server/modules/gamification/domain/rules';

describe('level curve', () => {
  it('follows xp = 50·n·(n−1)', () => {
    expect([1, 2, 3, 4, 5, 10].map(xpForLevel)).toEqual([0, 100, 300, 600, 1000, 4500]);
  });
  it('maps xp to the highest reached level at every boundary', () => {
    expect(levelForXp(0)).toBe(1);
    expect(levelForXp(99)).toBe(1);
    expect(levelForXp(100)).toBe(2);
    expect(levelForXp(299)).toBe(2);
    expect(levelForXp(300)).toBe(3);
    expect(levelForXp(4499)).toBe(9);
    expect(levelForXp(4500)).toBe(10);
    for (let xp = 0; xp < 30_000; xp += 37) {
      const l = levelForXp(xp);
      expect(xpForLevel(l)).toBeLessThanOrEqual(xp);
      expect(xpForLevel(l + 1)).toBeGreaterThan(xp);
    }
  });
  it('reports progress into the level and level titles', () => {
    expect(levelInfo(150)).toEqual({
      level: 2,
      totalXp: 150,
      xpIntoLevel: 50,
      xpForNextLevel: 200,
      title: 'Steady Learner',
    });
    expect(levelTitle(1)).toBe('Curious Explorer');
    expect(levelTitle(10)).toBe('SAT Ace');
    expect(levelTitle(99)).toBe(LEVEL_TITLES[LEVEL_TITLES.length - 1]);
  });
});

describe('XP rules', () => {
  it('rewards correct answers by difficulty, halved with a hint', () => {
    expect(practiceAnswerXp('EASY', 1, false)).toBe(10);
    expect(practiceAnswerXp('MEDIUM', 1, false)).toBe(10);
    expect(practiceAnswerXp('HARD', 1, false)).toBe(15);
    expect(practiceAnswerXp('CHALLENGE', 1, false)).toBe(20);
    expect(practiceAnswerXp('HARD', 1, true)).toBe(7);
    expect(practiceAnswerXp('CHALLENGE', 1, true)).toBe(10);
  });
  it('always rewards effort and scales partial credit', () => {
    expect(practiceAnswerXp('CHALLENGE', 0, false)).toBe(2);
    expect(practiceAnswerXp('CHALLENGE', 0.5, false)).toBe(10);
    expect(practiceAnswerXp('EASY', 0.1, true)).toBe(2);
  });
  it('gives exams 50 + half the percentage', () => {
    expect(examXp(0)).toBe(50);
    expect(examXp(41.18)).toBe(71);
    expect(examXp(100)).toBe(100);
    expect(examXp(-5)).toBe(50);
  });
});

describe('streak transitions', () => {
  const s = (current: number, longest: number, lastActiveDate: string | null) => ({
    current,
    longest,
    lastActiveDate,
  });
  it('starts at 1, grows on consecutive days, is unchanged on the same day and resets after a gap', () => {
    expect(nextStreak(s(0, 0, null), '2026-11-13')).toEqual(s(1, 1, '2026-11-13'));
    expect(nextStreak(s(3, 5, '2026-11-13'), '2026-11-13')).toEqual(s(3, 5, '2026-11-13'));
    expect(nextStreak(s(3, 3, '2026-11-12'), '2026-11-13')).toEqual(s(4, 4, '2026-11-13'));
    expect(nextStreak(s(6, 9, '2026-11-10'), '2026-11-13')).toEqual(s(1, 9, '2026-11-13'));
    // Month / year boundaries.
    expect(nextStreak(s(2, 2, '2026-12-31'), '2027-01-01').current).toBe(3);
    // A clock moving backwards never decreases the streak.
    expect(nextStreak(s(2, 2, '2026-11-14'), '2026-11-13')).toEqual(s(2, 2, '2026-11-14'));
  });
  it('displays a broken streak as 0', () => {
    expect(effectiveStreak(s(4, 4, '2026-11-13'), '2026-11-13')).toEqual({
      current: 4,
      activeToday: true,
    });
    expect(effectiveStreak(s(4, 4, '2026-11-12'), '2026-11-13')).toEqual({
      current: 4,
      activeToday: false,
    });
    expect(effectiveStreak(s(4, 4, '2026-11-10'), '2026-11-13')).toEqual({
      current: 0,
      activeToday: false,
    });
  });
});

describe('topic mastery (EWMA with warm-up)', () => {
  it('averages the first answers then weights recent answers by α = 0.3', () => {
    let m = 0;
    const seq = [1, 1, 1, 1, 1, 0];
    const out = seq.map((score, i) => (m = nextMastery(m, i, score)));
    expect(out).toEqual([1, 1, 1, 1, 1, 0.7]);
    expect(nextMastery(0, 0, 0)).toBe(0);
    expect(nextMastery(1, 1, 0)).toBe(0.5);
    expect(nextMastery(0.5, 2, 1)).toBe(0.6667);
    expect(nextMastery(0.5, 10, 1)).toBe(0.65);
  });
  it('requires evidence before calling a topic mastered', () => {
    expect(isTopicMastered(0.9, 4)).toBe(false);
    expect(isTopicMastered(0.9, 5)).toBe(true);
    expect(isTopicMastered(0.79, 50)).toBe(false);
  });
});

describe('achievement metrics', () => {
  const stats: AchievementStats = {
    currentStreak: 2,
    longestStreak: 7,
    questionsCorrect: 51,
    lessonsCompleted: 3,
    examsCompleted: 1,
    bestExamPercent: 82.5,
    masteredTopics: 2,
    dailyChallengesCompleted: 4,
    totalXp: 950,
  };
  it('maps every criterion to the right statistic', () => {
    expect(achievementMetric('STREAK_DAYS', stats)).toBe(7);
    expect(achievementMetric('QUESTIONS_CORRECT', stats)).toBe(51);
    expect(achievementMetric('LESSONS_COMPLETED', stats)).toBe(3);
    expect(achievementMetric('EXAMS_COMPLETED', stats)).toBe(1);
    expect(achievementMetric('EXAM_SCORE_PERCENT', stats)).toBe(82.5);
    expect(achievementMetric('TOPIC_MASTERY', stats)).toBe(2);
    expect(achievementMetric('DAILY_CHALLENGES', stats)).toBe(4);
    expect(achievementMetric('XP_TOTAL', stats)).toBe(950);
  });
  it('caps progress at 1', () => {
    expect(achievementProgress(950, 1000)).toBe(0.95);
    expect(achievementProgress(2000, 1000)).toBe(1);
  });
});
