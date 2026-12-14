/**
 * Pure gamification rules: level curve, XP awards, streak transitions and topic mastery.
 * Everything here is deterministic and unit-tested (rules.spec.ts).
 */
import {
  AchievementCriterion,
  Difficulty,
  MASTERY_STRONG,
  MIN_ATTEMPTS_FOR_INSIGHT,
} from '@/shared/constants';
import type { LevelInfo } from '@/shared/types';
import { addDays } from '@/server/lib/dates';

// ---------------------------------------------------------------------------
// Level curve
// ---------------------------------------------------------------------------
/**
 * Total XP required to REACH level n:  xpForLevel(n) = 50 · n · (n − 1)
 *   level 1 → 0, 2 → 100, 3 → 300, 4 → 600, 5 → 1 000, 6 → 1 500, 10 → 4 500, 20 → 19 000.
 * Each level needs 100 XP more than the previous one (level n → n+1 costs 100·n XP),
 * so early levels come quickly (one good practice session ≈ one level) and later ones
 * reward sustained effort.
 */
export function xpForLevel(level: number): number {
  const n = Math.max(1, Math.floor(level));
  return 50 * n * (n - 1);
}

/** Highest level whose threshold is ≤ totalXp. */
export function levelForXp(totalXp: number): number {
  const xp = Math.max(0, Math.floor(totalXp));
  // Solve 50n(n-1) ≤ xp  →  n ≤ (1 + sqrt(1 + xp/12.5)) / 2
  let n = Math.max(1, Math.floor((1 + Math.sqrt(1 + xp / 12.5)) / 2));
  while (xpForLevel(n + 1) <= xp) n++;
  while (n > 1 && xpForLevel(n) > xp) n--;
  return n;
}

/**
 * Level titles for SAT students; the last title applies to every level beyond the list. Level 1
 * keeps its original title (integration tests and existing profiles refer to it).
 */
export const LEVEL_TITLES = [
  'Curious Explorer', // 1
  'Steady Learner', // 2
  'Focused Practicer', // 3
  'Problem Solver', // 4
  'Sharp Reader', // 5
  'Rising Scorer', // 6
  'Skill Builder', // 7
  'Test Strategist', // 8
  'Module Master', // 9
  'SAT Ace', // 10
  'Top Scorer', // 11+
] as const;

export function levelTitle(level: number): string {
  return LEVEL_TITLES[Math.min(Math.max(level, 1), LEVEL_TITLES.length) - 1];
}

export function levelInfo(totalXp: number): LevelInfo {
  const level = levelForXp(totalXp);
  const floor = xpForLevel(level);
  return {
    level,
    totalXp,
    xpIntoLevel: totalXp - floor,
    /** XP span of the current level (xp needed from the start of this level to the next). */
    xpForNextLevel: xpForLevel(level + 1) - floor,
    title: levelTitle(level),
  };
}

// ---------------------------------------------------------------------------
// XP rules
// ---------------------------------------------------------------------------
/**
 * XP awarded for learning events. Effort is always rewarded a little, mastery more.
 *  - Correct practice answer: EASY/MEDIUM 10, HARD 15, CHALLENGE 20 — halved (rounded down) if a hint was used.
 *  - Incorrect practice answer: 2 (effort XP; never zero so trying is encouraged).
 *  - Partially-correct answer (partial credit): effort XP + the correct XP scaled by the score fraction.
 *  - Lesson section completed: 5. Lesson completed: 20 (on top of the section XP).
 *  - Practice session completed (with ≥1 answer): 10. Daily challenge fully completed: 30.
 *  - Exam submitted: 50 + round(percentage / 2)  (so 50–100 XP).
 * Every award is idempotent through the XPTransaction unique key (studentId, sourceType, sourceId, reason).
 */
export const XP = {
  CORRECT: { EASY: 10, MEDIUM: 10, HARD: 15, CHALLENGE: 20 } as Record<Difficulty, number>,
  INCORRECT_EFFORT: 2,
  LESSON_SECTION: 5,
  LESSON_COMPLETE: 20,
  PRACTICE_SESSION_COMPLETE: 10,
  DAILY_CHALLENGE_COMPLETE: 30,
  EXAM_BASE: 50,
} as const;

export function practiceAnswerXp(
  difficulty: Difficulty,
  scoreFraction: number,
  hintUsed: boolean,
): number {
  const full = XP.CORRECT[difficulty] ?? XP.CORRECT.EASY;
  if (scoreFraction >= 1) return hintUsed ? Math.floor(full / 2) : full;
  if (scoreFraction <= 0) return XP.INCORRECT_EFFORT;
  const partial = Math.round(full * scoreFraction);
  return Math.max(XP.INCORRECT_EFFORT, hintUsed ? Math.floor(partial / 2) : partial);
}

export function examXp(percentage: number): number {
  const p = Math.min(100, Math.max(0, percentage));
  return XP.EXAM_BASE + Math.round(p / 2);
}

// ---------------------------------------------------------------------------
// Streaks (student-local calendar dates, YYYY-MM-DD)
// ---------------------------------------------------------------------------
export interface StreakState {
  current: number;
  longest: number;
  lastActiveDate: string | null;
}

/**
 * Applies a learning activity on `today`:
 *  - same day as the last activity → unchanged
 *  - the day after → +1
 *  - any gap (or first activity ever) → reset to 1
 */
export function nextStreak(state: StreakState, today: string): StreakState {
  if (state.lastActiveDate === today) return state;
  // Clock skew / timezone change could make "today" earlier than the last active date: never decrease.
  if (state.lastActiveDate && state.lastActiveDate > today) return state;
  const current =
    state.lastActiveDate && addDays(state.lastActiveDate, 1) === today ? state.current + 1 : 1;
  return { current, longest: Math.max(state.longest, current), lastActiveDate: today };
}

/** The streak as it should be displayed today (a streak is broken once a whole day is missed). */
export function effectiveStreak(
  state: StreakState,
  today: string,
): { current: number; activeToday: boolean } {
  const activeToday = state.lastActiveDate === today;
  const alive =
    activeToday || (state.lastActiveDate !== null && addDays(state.lastActiveDate, 1) === today);
  return { current: alive ? state.current : 0, activeToday };
}

// ---------------------------------------------------------------------------
// Topic mastery
// ---------------------------------------------------------------------------
export const MASTERY_ALPHA = 0.3;

/**
 * Exponentially-weighted accuracy with a running-mean warm-up:
 *   weight = max(α, 1 / n)  where n is the attempt number (1-based), α = 0.3
 * The first answers are averaged (so one lucky answer doesn't dominate), and from the
 * 4th answer on, each new answer moves mastery 30 % of the way towards its score.
 */
export function nextMastery(
  previous: number,
  attemptsBefore: number,
  scoreFraction: number,
): number {
  const score = Math.min(1, Math.max(0, scoreFraction));
  const weight = Math.max(MASTERY_ALPHA, 1 / (attemptsBefore + 1));
  const m = previous * (1 - weight) + score * weight;
  return Math.round(m * 10_000) / 10_000;
}

// ---------------------------------------------------------------------------
// Achievements
// ---------------------------------------------------------------------------
export interface AchievementStats {
  currentStreak: number;
  longestStreak: number;
  questionsCorrect: number;
  lessonsCompleted: number;
  examsCompleted: number;
  bestExamPercent: number;
  masteredTopics: number;
  dailyChallengesCompleted: number;
  totalXp: number;
}

/** The value compared against an achievement's threshold. */
export function achievementMetric(criterion: AchievementCriterion, s: AchievementStats): number {
  switch (criterion) {
    case AchievementCriterion.STREAK_DAYS:
      return Math.max(s.currentStreak, s.longestStreak);
    case AchievementCriterion.QUESTIONS_CORRECT:
      return s.questionsCorrect;
    case AchievementCriterion.LESSONS_COMPLETED:
      return s.lessonsCompleted;
    case AchievementCriterion.EXAMS_COMPLETED:
      return s.examsCompleted;
    case AchievementCriterion.EXAM_SCORE_PERCENT:
      return s.bestExamPercent;
    case AchievementCriterion.TOPIC_MASTERY:
      return s.masteredTopics;
    case AchievementCriterion.DAILY_CHALLENGES:
      return s.dailyChallengesCompleted;
    case AchievementCriterion.XP_TOTAL:
      return s.totalXp;
  }
}

export function achievementProgress(metric: number, threshold: number): number {
  if (threshold <= 0) return 1;
  return Math.min(1, Math.round((metric / threshold) * 1000) / 1000);
}

/** A topic counts as mastered when mastery ≥ MASTERY_STRONG with enough evidence. */
export function isTopicMastered(mastery: number, attempted: number): boolean {
  return attempted >= MIN_ATTEMPTS_FOR_INSIGHT && mastery >= MASTERY_STRONG;
}
