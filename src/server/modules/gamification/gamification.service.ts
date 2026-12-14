import {
  ActivityType,
  MASTERY_STRONG,
  MIN_ATTEMPTS_FOR_INSIGHT,
  NotificationType,
  type AchievementCriterion,
} from '@/shared/constants';
import type { AchievementDto } from '@/shared/types';
import { localDate } from '@/server/lib/dates';
import { FeatureFlagsService } from '@/server/flags/feature-flags.service';
import { num, PrismaService, type Tx } from '@/server/db/prisma';
import { EmailService } from '@/server/email/email.service';
import { NotificationsService } from '../notifications/notifications.service';
import {
  achievementMetric,
  achievementProgress,
  levelForXp,
  nextMastery,
  nextStreak,
  type AchievementStats,
} from './domain/rules';

export interface ProgressCounters {
  questionsAttempted?: number;
  questionsCorrect?: number;
  lessonsCompleted?: number;
  examsCompleted?: number;
  dailyChallengesCompleted?: number;
}

export interface RecordActivityInput {
  studentId: string;
  type: ActivityType;
  title: string;
  entityId?: string | null;
  detail?: string | null;
  durationSec?: number;
  xp?: number;
  counters?: ProgressCounters;
  at?: Date;
}

type AchievementRow = {
  id: string;
  code: string;
  name: string;
  description: string;
  icon: string;
  criterion: AchievementCriterion;
  threshold: number;
  xpReward: number;
};

function toAchievementDto(
  a: AchievementRow,
  earnedAt: Date | null,
  progress: number,
): AchievementDto {
  return {
    id: a.id,
    code: a.code,
    name: a.name,
    description: a.description,
    icon: a.icon,
    criterion: a.criterion,
    threshold: a.threshold,
    xpReward: a.xpReward,
    earnedAt: earnedAt?.toISOString() ?? null,
    progress: earnedAt ? 1 : progress,
  };
}

/**
 * XP, levels, streaks, mastery and achievements. All write methods take the caller's
 * transaction so learning events and their rewards commit (or roll back) together.
 * No public leaderboards: a student's progress is only ever compared with their own.
 */
export class GamificationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly flags: FeatureFlagsService,
    private readonly notifications: NotificationsService,
    private readonly email: EmailService,
  ) {}

  async enabled(): Promise<boolean> {
    return this.flags.isEnabled('gamification.enabled');
  }

  async timezoneOf(tx: Tx, studentId: string): Promise<string> {
    const s = await tx.studentProfile.findUnique({
      where: { id: studentId },
      select: { timezone: true },
    });
    return s?.timezone ?? 'UTC';
  }

  /**
   * The child's current class. Progress (XP, level, streak, totals, medals, the activity feed)
   * is kept per class: a new class starts from zero, and moving back shows the old class again.
   */
  async gradeOf(db: Tx, studentId: string): Promise<string> {
    const s = await db.studentProfile.findUniqueOrThrow({
      where: { id: studentId },
      select: { gradeId: true },
    });
    return s.gradeId;
  }

  /**
   * Appends a LearningActivity (student-local date) and updates StudentProgress counters,
   * learning time and the daily streak. Always recorded, even when gamification is off.
   */
  async recordActivity(tx: Tx, input: RecordActivityInput): Promise<void> {
    const at = input.at ?? new Date();
    const date = localDate(at, await this.timezoneOf(tx, input.studentId));
    const durationSec = Math.max(0, Math.round(input.durationSec ?? 0));
    const progress = await this.ensureProgress(tx, input.studentId);
    await tx.learningActivity.create({
      data: {
        studentId: input.studentId,
        gradeId: progress.gradeId,
        type: input.type,
        entityId: input.entityId ?? null,
        title: input.title,
        detail: input.detail ?? null,
        durationSec,
        date,
        xp: input.xp ?? 0,
        occurredAt: at,
      },
    });
    const streak = nextStreak(
      {
        current: progress.currentStreak,
        longest: progress.longestStreak,
        lastActiveDate: progress.lastActiveDate,
      },
      date,
    );
    const c = input.counters ?? {};
    await tx.studentProgress.update({
      where: { studentId_gradeId: { studentId: input.studentId, gradeId: progress.gradeId } },
      data: {
        currentStreak: streak.current,
        longestStreak: streak.longest,
        lastActiveDate: streak.lastActiveDate,
        learningSeconds: { increment: durationSec },
        questionsAttempted: { increment: c.questionsAttempted ?? 0 },
        questionsCorrect: { increment: c.questionsCorrect ?? 0 },
        lessonsCompleted: { increment: c.lessonsCompleted ?? 0 },
        examsCompleted: { increment: c.examsCompleted ?? 0 },
        dailyChallengesCompleted: { increment: c.dailyChallengesCompleted ?? 0 },
      },
    });
  }

  /**
   * Idempotent XP award (ledger unique key: studentId+sourceType+sourceId+reason).
   * Returns the XP actually granted now (0 for a duplicate or when gamification is off).
   */
  async awardXp(
    tx: Tx,
    studentId: string,
    amount: number,
    reason: string,
    sourceType: string,
    sourceId: string,
  ): Promise<number> {
    if (amount <= 0 || !(await this.enabled())) return 0;
    const { gradeId } = await this.ensureProgress(tx, studentId);
    // ON CONFLICT DO NOTHING keeps the surrounding transaction usable on duplicates.
    const { count } = await tx.xPTransaction.createMany({
      data: [{ studentId, gradeId, amount, reason, sourceType, sourceId }],
      skipDuplicates: true,
    });
    if (count === 0) return 0;
    const where = { studentId_gradeId: { studentId, gradeId } };
    const updated = await tx.studentProgress.update({
      where,
      data: { totalXp: { increment: amount } },
      select: { totalXp: true, level: true },
    });
    const level = levelForXp(updated.totalXp);
    if (level !== updated.level) await tx.studentProgress.update({ where, data: { level } });
    return amount;
  }

  /**
   * Updates running topic mastery (EWMA, see nextMastery) and the daily TopicPerformance rollup.
   * Returns the new mastery (0–1).
   */
  async updateTopicMastery(
    tx: Tx,
    studentId: string,
    topicId: string,
    scoreFraction: number,
    timeSec: number,
    at = new Date(),
  ): Promise<number> {
    const isCorrect = scoreFraction >= 1;
    await tx.studentTopicProgress.createMany({
      data: [{ studentId, topicId }],
      skipDuplicates: true,
    });
    const [row] = await tx.$queryRaw<{ attempted: number; mastery: string }[]>`
      SELECT attempted, mastery::text AS mastery FROM student_topic_progress
      WHERE student_id = ${studentId}::uuid AND topic_id = ${topicId}::uuid FOR UPDATE`;
    const mastery = nextMastery(Number(row.mastery), row.attempted, scoreFraction);
    await tx.studentTopicProgress.update({
      where: { studentId_topicId: { studentId, topicId } },
      data: {
        attempted: { increment: 1 },
        correct: { increment: isCorrect ? 1 : 0 },
        mastery,
        lastPracticedAt: at,
      },
    });
    const date = localDate(at, await this.timezoneOf(tx, studentId));
    const seconds = Math.max(0, Math.round(timeSec));
    await tx.topicPerformance.upsert({
      where: { studentId_topicId_date: { studentId, topicId, date } },
      create: {
        studentId,
        topicId,
        date,
        attempted: 1,
        correct: isCorrect ? 1 : 0,
        timeSpentSec: seconds,
      },
      update: {
        attempted: { increment: 1 },
        correct: { increment: isCorrect ? 1 : 0 },
        timeSpentSec: { increment: seconds },
      },
    });
    return mastery;
  }

  /**
   * Awards every active achievement whose criterion is now met (in the child's current class:
   * each class has its own medals). Achievement XP can unlock
   * XP-based achievements, so evaluation repeats until nothing new is earned.
   * Parents are notified (deduplicated per student+achievement).
   */
  async evaluateAchievements(tx: Tx, studentId: string): Promise<AchievementDto[]> {
    if (!(await this.enabled())) return [];
    const gradeId = await this.gradeOf(tx, studentId);
    const earned: AchievementDto[] = [];
    const forEmail: { id: string; name: string; criterion: string; threshold: number }[] = [];
    for (let round = 0; round < 4; round++) {
      const candidates = await tx.achievement.findMany({
        where: { isActive: true, students: { none: { studentId, gradeId } } },
        orderBy: [{ order: 'asc' }, { threshold: 'asc' }],
      });
      if (!candidates.length) break;
      const stats = await this.stats(tx, studentId, gradeId);
      let newThisRound = 0;
      for (const a of candidates) {
        if (achievementMetric(a.criterion, stats) < a.threshold) continue;
        const { count } = await tx.studentAchievement.createMany({
          data: [{ studentId, gradeId, achievementId: a.id }],
          skipDuplicates: true,
        });
        if (count === 0) continue;
        newThisRound++;
        const xp = await this.awardXp(
          tx,
          studentId,
          a.xpReward,
          'achievement',
          'ACHIEVEMENT',
          a.id,
        );
        const now = new Date();
        await tx.learningActivity.create({
          data: {
            studentId,
            gradeId,
            type: ActivityType.ACHIEVEMENT_EARNED,
            entityId: a.id,
            title: `Earned "${a.name}"`,
            detail: a.description,
            date: localDate(now, await this.timezoneOf(tx, studentId)),
            xp,
            occurredAt: now,
          },
        });
        const student = await tx.studentProfile.findUnique({
          where: { id: studentId },
          select: { displayName: true },
        });
        await this.notifications.notifyParentsOfStudent(
          studentId,
          {
            type: NotificationType.ACHIEVEMENT_EARNED,
            title: `${student?.displayName ?? 'Your student'} earned a badge`,
            body: `${student?.displayName ?? 'Your student'} earned "${a.name}": ${a.description}`,
            dedupeKey: `achievement:${studentId}:${gradeId}:${a.code}`,
          },
          tx,
        );
        earned.push(toAchievementDto(a, now, 1));
        forEmail.push({ id: a.id, name: a.name, criterion: a.criterion, threshold: a.threshold });
      }
      if (newThisRound === 0) break;
    }
    // One email per unlocking event, however many badges it unlocked.
    await this.email.badgesEarned(tx, studentId, forEmail, gradeId);
    return earned;
  }

  /**
   * All active achievements with earned state and progress in the child's current class, or in
   * an earlier class (`grade`) when looking back.
   */
  async listAchievements(studentId: string, grade?: string): Promise<AchievementDto[]> {
    const gradeId = grade ?? (await this.gradeOf(this.prisma, studentId));
    const [achievements, mine, stats] = await Promise.all([
      this.prisma.achievement.findMany({
        where: { isActive: true },
        orderBy: [{ order: 'asc' }, { threshold: 'asc' }],
      }),
      this.prisma.studentAchievement.findMany({ where: { studentId, gradeId } }),
      this.stats(this.prisma, studentId, gradeId),
    ]);
    const earnedAt = new Map(mine.map((m) => [m.achievementId, m.earnedAt]));
    return achievements.map((a) =>
      toAchievementDto(
        a,
        earnedAt.get(a.id) ?? null,
        achievementProgress(achievementMetric(a.criterion, stats), a.threshold),
      ),
    );
  }

  async recentAchievements(studentId: string, take = 3): Promise<AchievementDto[]> {
    const gradeId = await this.gradeOf(this.prisma, studentId);
    const rows = await this.prisma.studentAchievement.findMany({
      where: { studentId, gradeId, achievement: { isActive: true } },
      include: { achievement: true },
      orderBy: { earnedAt: 'desc' },
      take,
    });
    return rows.map((r) => toAchievementDto(r.achievement, r.earnedAt, 1));
  }

  /** The progress row for the child's current class (created on first use). */
  async ensureProgress(tx: Tx, studentId: string) {
    const gradeId = await this.gradeOf(tx, studentId);
    await tx.studentProgress.createMany({ data: [{ studentId, gradeId }], skipDuplicates: true });
    return tx.studentProgress.findUniqueOrThrow({
      where: { studentId_gradeId: { studentId, gradeId } },
    });
  }

  private async stats(db: Tx, studentId: string, gradeId: string): Promise<AchievementStats> {
    // Sequential on purpose: `db` may be an interactive transaction (one connection).
    const p = await db.studentProgress.findUnique({
      where: { studentId_gradeId: { studentId, gradeId } },
    });
    const mastered = await db.studentTopicProgress.count({
      where: {
        studentId,
        topic: { chapter: { gradeId } },
        mastery: { gte: MASTERY_STRONG },
        attempted: { gte: MIN_ATTEMPTS_FOR_INSIGHT },
      },
    });
    return {
      currentStreak: p?.currentStreak ?? 0,
      longestStreak: p?.longestStreak ?? 0,
      questionsCorrect: p?.questionsCorrect ?? 0,
      lessonsCompleted: p?.lessonsCompleted ?? 0,
      examsCompleted: p?.examsCompleted ?? 0,
      bestExamPercent: num(p?.bestExamPercent),
      masteredTopics: mastered,
      dailyChallengesCompleted: p?.dailyChallengesCompleted ?? 0,
      totalXp: p?.totalXp ?? 0,
    };
  }
}
