import { createLogger } from '@/server/lib/logger';
import { ActivityType, ExamAttemptStatus, NotificationType, UserStatus } from '@/shared/constants';
import { PrismaService } from '@/server/db/prisma';
import { EmailService } from '@/server/email/email.service';
import type { ChildWeek } from '@/server/email/templates/weekly-summary';
import { AnalyticsService } from '../analytics/analytics.service';
import { premiumMonthlyLine, type PriceLine } from '../billing/price-lines';
import {
  FAMILY_STUDENT_SELECT,
  familyUserIds,
  isFreeFamily,
  paidUserIds,
} from '../lifecycle/free-family';
import { isoWeekKey } from './iso-week';
import { NotificationsService } from './notifications.service';

export interface WeeklyStats {
  minutes: number;
  questionsAttempted: number;
  questionsCorrect: number;
  lessonsCompleted: number;
  examsCompleted: number;
  currentStreak: number;
}

/** Parent-facing weekly message built only from real numbers; honest when there was no activity. */
export function weeklySummaryText(name: string, s: WeeklyStats): { title: string; body: string } {
  const title = `Weekly summary for ${name}`;
  const active =
    s.minutes > 0 || s.questionsAttempted > 0 || s.lessonsCompleted > 0 || s.examsCompleted > 0;
  if (!active) {
    return {
      title,
      body: `${name} did not record any learning this week. A short 10-minute session is a great way to get going again.`,
    };
  }
  const parts: string[] = [
    `${name} learned for ${s.minutes} minute${s.minutes === 1 ? '' : 's'} this week`,
  ];
  if (s.questionsAttempted > 0) {
    const pct = Math.round((s.questionsCorrect / s.questionsAttempted) * 100);
    parts.push(
      `answered ${s.questionsAttempted} question${s.questionsAttempted === 1 ? '' : 's'} (${s.questionsCorrect} correct, ${pct}%)`,
    );
  }
  if (s.lessonsCompleted > 0)
    parts.push(`completed ${s.lessonsCompleted} lesson${s.lessonsCompleted === 1 ? '' : 's'}`);
  if (s.examsCompleted > 0)
    parts.push(`finished ${s.examsCompleted} mock test${s.examsCompleted === 1 ? '' : 's'}`);
  const last = parts.length > 1 ? `, and ${parts.pop()}` : '';
  const streak =
    s.currentStreak > 0
      ? ` Current streak: ${s.currentStreak} day${s.currentStreak === 1 ? '' : 's'}.`
      : '';
  return { title, body: `${parts.join(', ')}${last}.${streak}` };
}

/**
 * Weekly parent summary producer. Runs from the `weekly-summary` Vercel Cron route (Sundays 17:00 UTC,
 * `vercel.json`); `runWeeklySummaries()` can also be called directly (tests, admin tooling).
 *
 * Per parent, in one transaction: an in-app notification per child (deduped per ISO week + student
 * + parent) and ONE email covering all of the parent's children (deduped per ISO week + parent),
 * unless the parent switched the weekly email off. Reruns never duplicate either.
 */
export class WeeklySummaryService {
  private readonly logger = createLogger(WeeklySummaryService.name);
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
    private readonly email: EmailService,
    private readonly analytics: AnalyticsService,
  ) {}

  async runWeeklySummaries(
    now = new Date(),
  ): Promise<{ students: number; emails: number; week: string }> {
    const week = isoWeekKey(now);
    this.premium = null;
    const since = new Date(now.getTime() - 7 * 86_400_000);
    const window = { gte: since, lt: now };
    const pageSize = 100;
    const notified = new Set<string>();
    let cursor: string | undefined;
    let emails = 0;
    for (;;) {
      const parents = await this.prisma.parentProfile.findMany({
        where: { students: { some: { student: { deletedAt: null } } } },
        select: {
          id: true,
          emailWeeklySummary: true,
          user: {
            select: {
              id: true,
              email: true,
              name: true,
              status: true,
              country: { select: { code: true } },
            },
          },
          students: {
            where: { student: { deletedAt: null } },
            orderBy: { createdAt: 'asc' },
            select: {
              student: {
                select: {
                  id: true,
                  displayName: true,
                  ...FAMILY_STUDENT_SELECT,
                  gradeId: true,
                  progress: { select: { currentStreak: true, gradeId: true } },
                },
              },
            },
          },
        },
        orderBy: { id: 'asc' },
        take: pageSize,
        ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      });
      if (!parents.length) break;
      const ids = [...new Set(parents.flatMap((p) => p.students.map((s) => s.student.id)))];
      const emailing = parents.filter(
        (p) => p.emailWeeklySummary && p.user.status === UserStatus.ACTIVE,
      );
      const [stats, paid] = await Promise.all([
        this.statsFor(ids, window),
        paidUserIds(
          this.prisma,
          [
            ...new Set(
              emailing.flatMap((p) =>
                familyUserIds(
                  p.user.id,
                  p.students.map((s) => s.student),
                ),
              ),
            ),
          ],
          now,
        ),
      ]);

      for (const parent of parents) {
        const children = parent.students.map(({ student }) => ({
          student,
          stats: {
            ...(stats.get(student.id) ?? EMPTY),
            // The streak in the child's current class (progress is kept per class).
            currentStreak:
              student.progress.find((p) => p.gradeId === student.gradeId)?.currentStreak ?? 0,
          },
        }));
        const wantsEmail = parent.emailWeeklySummary && parent.user.status === UserStatus.ACTIVE;
        const childWeeks: ChildWeek[] = [];
        if (wantsEmail) {
          for (const { student, stats: s } of children) {
            const active =
              s.minutes > 0 ||
              s.questionsAttempted > 0 ||
              s.lessonsCompleted > 0 ||
              s.examsCompleted > 0;
            childWeeks.push({
              name: student.displayName,
              ...s,
              badges: s.badges,
              suggestion: active ? await this.suggestion(student.id) : null,
            });
          }
        }
        const family = parent.students.map((s) => s.student);
        // Families on the free plan get a short "What Premium adds" note (not school families).
        const freePlan =
          wantsEmail && isFreeFamily(parent.user.id, family, paid)
            ? { perMonth: (await this.premiumLine())(parent.user.country?.code) }
            : null;
        await this.prisma.$transaction(async (tx) => {
          for (const { student, stats: s } of children) {
            if (notified.has(student.id)) continue;
            const { title, body } = weeklySummaryText(student.displayName, s);
            await this.notifications.notifyParentsOfStudent(
              student.id,
              {
                type: NotificationType.WEEKLY_SUMMARY,
                title,
                body,
                dedupeKey: `weekly:${week}:${student.id}`,
              },
              tx,
            );
          }
          if (wantsEmail && childWeeks.length) {
            const id = await this.email.enqueue(tx, {
              userId: parent.user.id,
              to: parent.user.email,
              template: 'weekly-summary',
              data: {
                parentName: parent.user.name,
                from: new Date(now.getTime() - 6 * 86_400_000).toISOString(),
                to: now.toISOString(),
                children: childWeeks,
                freePlan,
              },
              dedupeKey: `weekly:${week}:${parent.user.id}`,
            });
            if (id) emails++;
          }
        });
        for (const { student } of children) notified.add(student.id);
      }
      cursor = parents[parents.length - 1]!.id;
      if (parents.length < pageSize) break;
    }
    this.logger.log(`Weekly summaries ${week}: ${notified.size} students, ${emails} emails`);
    return { students: notified.size, emails, week };
  }

  private premium: Promise<PriceLine> | null = null;

  /** Premium monthly price per country, read once per run when first needed. */
  private premiumLine(): Promise<PriceLine> {
    this.premium ??= premiumMonthlyLine(this.prisma).catch((e: unknown) => {
      this.logger.warn('weekly summary: premium price unavailable', { err: e });
      return () => null;
    });
    return this.premium;
  }

  /** One parent-facing suggestion from the recommendation engine, or null. Never fails the run. */
  private async suggestion(studentId: string): Promise<string | null> {
    try {
      const [top] = await this.analytics.recommendations(studentId);
      return top?.parentMessage ?? null;
    } catch (e) {
      this.logger.warn('weekly summary: recommendations unavailable', { studentId, err: e });
      return null;
    }
  }

  private async statsFor(
    ids: string[],
    window: { gte: Date; lt: Date },
  ): Promise<Map<string, Omit<WeeklyStats, 'currentStreak'> & { badges: string[] }>> {
    const [minutes, lessons, attempts, correct, exams, badges] = await Promise.all([
      this.prisma.learningActivity.groupBy({
        by: ['studentId'],
        where: { studentId: { in: ids }, occurredAt: window },
        _sum: { durationSec: true },
      }),
      this.prisma.learningActivity.groupBy({
        by: ['studentId'],
        where: { studentId: { in: ids }, occurredAt: window, type: ActivityType.LESSON_COMPLETED },
        _count: { _all: true },
      }),
      this.prisma.questionAttempt.groupBy({
        by: ['studentId'],
        where: { studentId: { in: ids }, createdAt: window },
        _count: { _all: true },
      }),
      this.prisma.questionAttempt.groupBy({
        by: ['studentId'],
        where: { studentId: { in: ids }, createdAt: window, isCorrect: true },
        _count: { _all: true },
      }),
      this.prisma.examAttempt.groupBy({
        by: ['studentId'],
        where: {
          studentId: { in: ids },
          submittedAt: window,
          status: { in: [ExamAttemptStatus.SUBMITTED, ExamAttemptStatus.AUTO_SUBMITTED] },
        },
        _count: { _all: true },
      }),
      this.prisma.studentAchievement.findMany({
        where: { studentId: { in: ids }, earnedAt: window },
        select: { studentId: true, achievement: { select: { name: true } } },
        orderBy: { earnedAt: 'asc' },
      }),
    ]);
    const secMap = new Map(minutes.map((r) => [r.studentId, r._sum.durationSec ?? 0]));
    const countMap = (rows: { studentId: string; _count: { _all: number } }[]) =>
      new Map(rows.map((r) => [r.studentId, r._count._all]));
    const lessonMap = countMap(lessons);
    const attemptMap = countMap(attempts);
    const correctMap = countMap(correct);
    const examMap = countMap(exams);
    const out = new Map<string, Omit<WeeklyStats, 'currentStreak'> & { badges: string[] }>();
    for (const id of ids) {
      out.set(id, {
        minutes: Math.round((secMap.get(id) ?? 0) / 60),
        questionsAttempted: attemptMap.get(id) ?? 0,
        questionsCorrect: correctMap.get(id) ?? 0,
        lessonsCompleted: lessonMap.get(id) ?? 0,
        examsCompleted: examMap.get(id) ?? 0,
        badges: badges.filter((b) => b.studentId === id).map((b) => b.achievement.name),
      });
    }
    return out;
  }
}

const EMPTY: Omit<WeeklyStats, 'currentStreak'> & { badges: string[] } = {
  minutes: 0,
  questionsAttempted: 0,
  questionsCorrect: 0,
  lessonsCompleted: 0,
  examsCompleted: 0,
  badges: [],
};
