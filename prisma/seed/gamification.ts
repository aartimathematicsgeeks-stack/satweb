import type { PrismaClient } from '../../src/server/db/generated/client';
import type { AchievementCriterion } from '../../src/server/db/generated/enums';

type AchievementSpec = {
  code: string;
  name: string;
  description: string;
  icon: string;
  criterion: AchievementCriterion;
  threshold: number;
  xpReward: number;
};

/** One ladder: the same criterion at rising thresholds (each step a badge). */
const ladder = (
  criterion: AchievementCriterion,
  steps: Omit<AchievementSpec, 'criterion'>[],
): AchievementSpec[] => steps.map((s) => ({ ...s, criterion }));

/**
 * Badges: ladders over every criterion, so there is always a next badge to work towards. Icons are
 * names drawn by the app (src/features/progress/achievement-icon.tsx); the tier color (bronze,
 * silver, gold, legend) comes from a badge's step on its ladder. Idempotent (upsert by code); the
 * first 13 codes are the original badges and keep their rewards.
 */
export const ACHIEVEMENTS: AchievementSpec[] = [
  ...ladder('QUESTIONS_CORRECT', [
    {
      code: 'FIRST_STEPS',
      name: 'First Steps',
      description: 'You answered your first question correctly. A solid start.',
      icon: 'footsteps',
      threshold: 1,
      xpReward: 10,
    },
    {
      code: 'QUICK_THINKER',
      name: 'Quick Thinker',
      description: '50 correct answers. You are building momentum.',
      icon: 'flash',
      threshold: 50,
      xpReward: 30,
    },
    {
      code: 'PROBLEM_CRUSHER',
      name: 'Problem Crusher',
      description: '250 correct answers. Your practice is adding up.',
      icon: 'trophy',
      threshold: 250,
      xpReward: 75,
    },
    {
      code: 'ANSWER_ACE',
      name: 'Answer Ace',
      description: '500 correct answers. Consistent, accurate work.',
      icon: 'target',
      threshold: 500,
      xpReward: 100,
    },
    {
      code: 'THOUSAND_CLUB',
      name: 'Thousand Club',
      description: '1,000 correct answers. Few students practice this much.',
      icon: 'gem',
      threshold: 1000,
      xpReward: 150,
    },
    {
      code: 'BRAIN_POWER',
      name: 'Deep Focus',
      description: '2,500 correct answers. Serious, sustained effort.',
      icon: 'brain',
      threshold: 2500,
      xpReward: 200,
    },
    {
      code: 'ANSWER_LEGEND',
      name: 'Answer Legend',
      description: '5,000 correct answers. Exceptional commitment.',
      icon: 'crown',
      threshold: 5000,
      xpReward: 300,
    },
    {
      code: 'GRANDMASTER',
      name: 'Grandmaster',
      description: '10,000 correct answers. A rare level of practice.',
      icon: 'crown',
      threshold: 10000,
      xpReward: 500,
    },
  ]),
  ...ladder('STREAK_DAYS', [
    {
      code: 'ON_A_ROLL',
      name: 'On a Roll',
      description: 'You studied 3 days in a row. Keep the streak going.',
      icon: 'flame',
      threshold: 3,
      xpReward: 20,
    },
    {
      code: 'WEEK_WARRIOR',
      name: 'Week Warrior',
      description: 'You studied every day for a week. That is a real habit.',
      icon: 'bonfire',
      threshold: 7,
      xpReward: 50,
    },
    {
      code: 'FORTNIGHT_HERO',
      name: 'Two-Week Streak',
      description: 'You studied 14 days in a row. Two full weeks.',
      icon: 'flame',
      threshold: 14,
      xpReward: 75,
    },
    {
      code: 'MONTH_OF_LEARNING',
      name: 'Month of Learning',
      description: 'You studied 30 days in a row. A full month of steady prep.',
      icon: 'sun',
      threshold: 30,
      xpReward: 120,
    },
    {
      code: 'UNSTOPPABLE',
      name: 'Unstoppable',
      description: 'You studied 60 days in a row. Impressive consistency.',
      icon: 'flash',
      threshold: 60,
      xpReward: 180,
    },
    {
      code: 'CENTURY_STREAK',
      name: 'Century Streak',
      description: 'You studied 100 days in a row. That kind of routine pays off on test day.',
      icon: 'mountain',
      threshold: 100,
      xpReward: 250,
    },
    {
      code: 'IRON_WILL',
      name: 'Iron Will',
      description: 'You studied 200 days in a row. Remarkable discipline.',
      icon: 'shield',
      threshold: 200,
      xpReward: 350,
    },
    {
      code: 'YEAR_LONG_LEARNER',
      name: 'Year-Long Learner',
      description: 'You studied every day for a full year.',
      icon: 'crown',
      threshold: 365,
      xpReward: 500,
    },
  ]),
  ...ladder('LESSONS_COMPLETED', [
    {
      code: 'BOOKWORM',
      name: 'Bookworm',
      description: 'You finished your first skill lesson.',
      icon: 'book',
      threshold: 1,
      xpReward: 10,
    },
    {
      code: 'LESSON_EXPLORER',
      name: 'Lesson Regular',
      description: 'You completed 10 skill lessons.',
      icon: 'library',
      threshold: 10,
      xpReward: 50,
    },
    {
      code: 'PAGE_TURNER',
      name: 'Page Turner',
      description: 'You completed 25 skill lessons. Your toolkit is growing.',
      icon: 'book',
      threshold: 25,
      xpReward: 75,
    },
    {
      code: 'KNOWLEDGE_SEEKER',
      name: 'Knowledge Seeker',
      description: 'You completed 50 skill lessons.',
      icon: 'graduation',
      threshold: 50,
      xpReward: 120,
    },
    {
      code: 'LESSON_LEGEND',
      name: 'Lesson Legend',
      description: 'You completed 100 skill lessons. Thorough preparation.',
      icon: 'library',
      threshold: 100,
      xpReward: 200,
    },
    {
      code: 'MASTER_READER',
      name: 'Master Reader',
      description: 'You completed 200 skill lessons.',
      icon: 'crown',
      threshold: 200,
      xpReward: 300,
    },
  ]),
  ...ladder('TOPIC_MASTERY', [
    {
      code: 'TOPIC_MASTER',
      name: 'Skill Mastered',
      description: 'You mastered your first SAT skill.',
      icon: 'star',
      threshold: 1,
      xpReward: 30,
    },
    {
      code: 'SUPER_SCHOLAR',
      name: 'Skill Builder',
      description: 'You mastered 5 SAT skills. Your work is paying off.',
      icon: 'medal',
      threshold: 5,
      xpReward: 75,
    },
    {
      code: 'TOPIC_CHAMPION',
      name: 'Skill Champion',
      description: 'You mastered 10 SAT skills.',
      icon: 'medal',
      threshold: 10,
      xpReward: 100,
    },
    {
      code: 'SUBJECT_STAR',
      name: 'Section Star',
      description: 'You mastered 25 SAT skills. Strong coverage across the test.',
      icon: 'star',
      threshold: 25,
      xpReward: 150,
    },
    {
      code: 'MASTERMIND',
      name: 'Mastermind',
      description: 'You mastered 50 SAT skills.',
      icon: 'brain',
      threshold: 50,
      xpReward: 250,
    },
    {
      code: 'GRAND_MASTER_OF_TOPICS',
      name: 'Grand Master',
      description: 'You mastered 100 SAT skills. Few students get this far.',
      icon: 'crown',
      threshold: 100,
      xpReward: 400,
    },
  ]),
  ...ladder('DAILY_CHALLENGES', [
    {
      code: 'CHALLENGE_CHAMP',
      name: 'Challenge Champ',
      description: 'You completed 5 daily challenges.',
      icon: 'calendar',
      threshold: 5,
      xpReward: 40,
    },
    {
      code: 'CHALLENGE_SEEKER',
      name: 'Challenge Seeker',
      description: 'You completed 15 daily challenges.',
      icon: 'calendar',
      threshold: 15,
      xpReward: 60,
    },
    {
      code: 'DAILY_DEVOTEE',
      name: 'Daily Devotee',
      description: 'You completed 30 daily challenges. A daily habit.',
      icon: 'sun',
      threshold: 30,
      xpReward: 100,
    },
    {
      code: 'CHALLENGE_HERO',
      name: 'Challenge Hero',
      description: 'You completed 60 daily challenges.',
      icon: 'shield',
      threshold: 60,
      xpReward: 150,
    },
    {
      code: 'CHALLENGE_LEGEND',
      name: 'Challenge Legend',
      description: 'You completed 100 daily challenges. Outstanding consistency.',
      icon: 'trophy',
      threshold: 100,
      xpReward: 200,
    },
    {
      code: 'CHALLENGE_GRANDMASTER',
      name: 'Challenge Grandmaster',
      description: 'You completed 200 daily challenges.',
      icon: 'crown',
      threshold: 200,
      xpReward: 300,
    },
  ]),
  ...ladder('EXAMS_COMPLETED', [
    {
      code: 'TEST_TAKER',
      name: 'Test Taker',
      description: 'You finished your first full-length practice test. Now you know your baseline.',
      icon: 'document-text',
      threshold: 1,
      xpReward: 25,
    },
    {
      code: 'TEST_TREKKER',
      name: 'Test Regular',
      description: 'You finished 5 practice tests. Test day will feel familiar.',
      icon: 'document-text',
      threshold: 5,
      xpReward: 50,
    },
    {
      code: 'EXAM_EXPLORER',
      name: 'Steady Test Taker',
      description: 'You finished 10 practice tests. Your pacing is getting sharper.',
      icon: 'clipboard',
      threshold: 10,
      xpReward: 80,
    },
    {
      code: 'EXAM_EXPERT',
      name: 'Test Expert',
      description: 'You finished 25 practice tests.',
      icon: 'graduation',
      threshold: 25,
      xpReward: 150,
    },
    {
      code: 'EXAM_LEGEND',
      name: 'Test Veteran',
      description: 'You finished 50 practice tests. Exceptional preparation.',
      icon: 'crown',
      threshold: 50,
      xpReward: 250,
    },
  ]),
  ...ladder('EXAM_SCORE_PERCENT', [
    {
      code: 'HIGH_FLYER',
      name: 'High Flyer',
      description: 'You scored 80% or more on a practice test.',
      icon: 'rocket',
      threshold: 80,
      xpReward: 50,
    },
    {
      code: 'SKY_SCORER',
      name: 'Sky Scorer',
      description: 'You scored 90% or more on a practice test. Excellent work.',
      icon: 'rocket',
      threshold: 90,
      xpReward: 100,
    },
    {
      code: 'PERFECT_SCORE',
      name: 'Perfect Score',
      description: 'You scored 100% on a practice test. Every question right.',
      icon: 'sparkles',
      threshold: 100,
      xpReward: 200,
    },
  ]),
  ...ladder('XP_TOTAL', [
    {
      code: 'XP_SUPERSTAR',
      name: 'XP Starter',
      description: 'You earned 1,000 XP.',
      icon: 'sparkles',
      threshold: 1000,
      xpReward: 50,
    },
    {
      code: 'XP_ROCKET',
      name: 'XP Climber',
      description: 'You earned 2,500 XP.',
      icon: 'rocket',
      threshold: 2500,
      xpReward: 75,
    },
    {
      code: 'XP_HERO',
      name: 'XP Hero',
      description: 'You earned 5,000 XP. Steady progress.',
      icon: 'flash',
      threshold: 5000,
      xpReward: 100,
    },
    {
      code: 'XP_CHAMPION',
      name: 'XP Champion',
      description: 'You earned 10,000 XP.',
      icon: 'trophy',
      threshold: 10000,
      xpReward: 150,
    },
    {
      code: 'XP_LEGEND',
      name: 'XP Legend',
      description: 'You earned 25,000 XP. Serious dedication.',
      icon: 'gem',
      threshold: 25000,
      xpReward: 200,
    },
    {
      code: 'XP_GRANDMASTER',
      name: 'XP Grandmaster',
      description: 'You earned 50,000 XP. The top of the ladder.',
      icon: 'crown',
      threshold: 50000,
      xpReward: 300,
    },
  ]),
];

export async function seedGamification(prisma: PrismaClient, log: (s: string) => void) {
  for (const [order, a] of ACHIEVEMENTS.entries()) {
    const data = { ...a, order, isActive: true };
    await prisma.achievement.upsert({ where: { code: a.code }, update: data, create: data });
  }
  log(`achievements (${ACHIEVEMENTS.length})`);
}
