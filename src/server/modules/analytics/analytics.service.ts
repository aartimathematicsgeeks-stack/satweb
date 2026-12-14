import {
  ActivityType,
  ContentStatus,
  ExamAttemptStatus,
  LEVEL_MIX_MODES,
  PRACTICE_LEVEL_NUDGE,
  type PracticeLevel,
} from '@/shared/constants';
import type {
  ActivityItem,
  ChildClassDto,
  DailyActivityPoint,
  ExamAttemptListItem,
  ParentChildOverview,
  PerformanceEntry,
  RecommendationDto,
  StudentPerformanceReport,
  StudentProgressReport,
} from '@/shared/types';
import { lastNDates, localDate } from '@/server/lib/dates';
import { num, PrismaService } from '@/server/db/prisma';
import {
  readConfig,
  ATTEMPT_LIST_SELECT,
  toExamAttemptListItem,
} from '../exams/domain/config-snapshot';
import { effectiveStreak, levelInfo } from '../gamification/domain/rules';
import { readSnapshot } from '../learn/domain/lesson-snapshot';
import { suggestLevel } from '../practice/domain/level';
import { toStudentSummary } from '../students/student-summary';
import { combine, performanceEntry, type TopicStat } from './domain/performance';
import {
  buildRecommendations,
  type ChapterFact,
  type LessonFact,
  type TopicFact,
} from './domain/recommendations';
import { SERVABLE_LESSON, SERVABLE_QUESTION, StudentScopeService } from './student-scope.service';

const SUBMITTED = [ExamAttemptStatus.SUBMITTED, ExamAttemptStatus.AUTO_SUBMITTED];

/**
 * Read-side analytics for students and parents. Everything is computed from recorded
 * learning events — nothing is estimated or invented. Callers enforce ownership
 * (StudentAccessService) before calling. Reports cover the child's current class only:
 * progress is kept per class (see GamificationService.gradeOf).
 */
export class AnalyticsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scopes: StudentScopeService,
  ) {}

  /** `gradeId` looks back at an earlier class; the default is the child's current class. */
  async progressReport(studentId: string, grade?: string): Promise<StudentProgressReport> {
    const student = await this.scopes.student(studentId);
    const today = localDate(new Date(), student.timezone);
    const gradeId = grade ?? student.gradeId;
    const [p, achievementsTotal, achievementsEarned, week] = await Promise.all([
      this.prisma.studentProgress.findUnique({
        where: { studentId_gradeId: { studentId, gradeId } },
      }),
      this.prisma.achievement.count({ where: { isActive: true } }),
      this.prisma.studentAchievement.count({
        where: { studentId, gradeId, achievement: { isActive: true } },
      }),
      this.dailyPoints(studentId, gradeId, lastNDates(today, 7)),
    ]);
    const streak = effectiveStreak(
      {
        current: p?.currentStreak ?? 0,
        longest: p?.longestStreak ?? 0,
        lastActiveDate: p?.lastActiveDate ?? null,
      },
      today,
    );
    const attempted = p?.questionsAttempted ?? 0;
    const correct = p?.questionsCorrect ?? 0;
    return {
      studentId,
      level: levelInfo(p?.totalXp ?? 0),
      streak: {
        current: streak.current,
        longest: p?.longestStreak ?? 0,
        activeToday: streak.activeToday,
      },
      todayMinutes: week[week.length - 1]?.minutes ?? 0,
      dailyGoalMinutes: student.dailyGoalMinutes,
      totals: {
        questionsAttempted: attempted,
        questionsCorrect: correct,
        accuracy: attempted > 0 ? Math.round((correct / attempted) * 10_000) / 10_000 : null,
        lessonsCompleted: p?.lessonsCompleted ?? 0,
        examsCompleted: p?.examsCompleted ?? 0,
        learningMinutes: Math.round((p?.learningSeconds ?? 0) / 60),
      },
      week,
      achievementsEarned,
      achievementsTotal,
    };
  }

  /**
   * One point per local date (oldest first) in one class, aggregated from activities and
   * topic rollups.
   */
  async dailyPoints(
    studentId: string,
    gradeId: string,
    dates: string[],
  ): Promise<DailyActivityPoint[]> {
    const [acts, lessons, perf] = await Promise.all([
      this.prisma.learningActivity.groupBy({
        by: ['date'],
        where: { studentId, gradeId, date: { in: dates } },
        _sum: { durationSec: true, xp: true },
      }),
      this.prisma.learningActivity.groupBy({
        by: ['date'],
        where: { studentId, gradeId, date: { in: dates }, type: ActivityType.LESSON_COMPLETED },
        _count: { _all: true },
      }),
      this.prisma.topicPerformance.groupBy({
        by: ['date'],
        where: { studentId, date: { in: dates }, topic: { chapter: { gradeId } } },
        _sum: { attempted: true, correct: true },
      }),
    ]);
    const a = new Map(acts.map((r) => [r.date, r]));
    const l = new Map(lessons.map((r) => [r.date, r._count._all]));
    const q = new Map(perf.map((r) => [r.date, r]));
    return dates.map((date) => ({
      date,
      minutes: Math.round((a.get(date)?._sum.durationSec ?? 0) / 60),
      questionsAttempted: q.get(date)?._sum.attempted ?? 0,
      questionsCorrect: q.get(date)?._sum.correct ?? 0,
      lessonsCompleted: l.get(date) ?? 0,
      xp: a.get(date)?._sum.xp ?? 0,
    }));
  }

  async activity(
    studentId: string,
    days: number,
    grade?: string,
  ): Promise<{ daily: DailyActivityPoint[]; items: ActivityItem[] }> {
    const student = await this.scopes.student(studentId);
    const gradeId = grade ?? student.gradeId;
    let end = localDate(new Date(), student.timezone);
    // An earlier class: the last `days` days the child learnt in it (it has no "today").
    if (gradeId !== student.gradeId) {
      const p = await this.prisma.studentProgress.findUnique({
        where: { studentId_gradeId: { studentId, gradeId } },
        select: { lastActiveDate: true },
      });
      if (p?.lastActiveDate && p.lastActiveDate < end) end = p.lastActiveDate;
    }
    const dates = lastNDates(end, days);
    const [daily, rows] = await Promise.all([
      this.dailyPoints(studentId, gradeId, dates),
      this.prisma.learningActivity.findMany({
        // Individual practice answers are summarised by their session; they would drown the feed.
        where: {
          studentId,
          gradeId,
          date: { gte: dates[0] },
          type: { not: ActivityType.PRACTICE_ANSWER },
        },
        orderBy: { occurredAt: 'desc' },
        take: 100,
      }),
    ]);
    return {
      daily,
      items: rows.map((r) => ({
        id: r.id,
        type: r.type,
        title: r.title,
        occurredAt: r.occurredAt.toISOString(),
        durationSec: r.durationSec,
        detail: r.detail,
      })),
    };
  }

  async performance(studentId: string, grade?: string): Promise<StudentPerformanceReport> {
    const scope = await this.scopes.scope(studentId, grade);
    const { gradeId } = scope;
    const rows = await this.prisma.studentTopicProgress.findMany({
      where: { studentId, topic: { chapter: { gradeId } } },
      include: {
        topic: {
          select: {
            id: true,
            title: true,
            chapterId: true,
            chapter: {
              select: {
                id: true,
                title: true,
                subjectId: true,
                subject: { select: { id: true, name: true } },
              },
            },
          },
        },
      },
    });
    const topicInfo = new Map<string, { title: string; chapterId: string; subjectId: string }>();
    const chapterInfo = new Map<string, { title: string; subjectId: string }>();
    const subjectInfo = new Map<string, string>();
    for (const s of scope.subjects) subjectInfo.set(s.id, s.name);
    for (const c of scope.chapters)
      chapterInfo.set(c.id, { title: c.title, subjectId: c.subjectId });
    for (const t of scope.topics)
      topicInfo.set(t.id, { title: t.title, chapterId: t.chapterId, subjectId: t.subjectId });
    // Topics practiced earlier but no longer in scope still count — the history is real.
    for (const r of rows) {
      const ch = r.topic.chapter;
      topicInfo.set(r.topicId, { title: r.topic.title, chapterId: ch.id, subjectId: ch.subjectId });
      if (!chapterInfo.has(ch.id))
        chapterInfo.set(ch.id, { title: ch.title, subjectId: ch.subjectId });
      if (!subjectInfo.has(ch.subjectId)) subjectInfo.set(ch.subjectId, ch.subject.name);
    }
    const stat = new Map<string, TopicStat>(
      rows.map((r) => [
        r.topicId,
        { attempted: r.attempted, correct: r.correct, mastery: num(r.mastery) },
      ]),
    );
    const zero: TopicStat = { attempted: 0, correct: 0, mastery: 0 };

    const topics = [...topicInfo].map(([id, t]) => {
      const s = stat.get(id) ?? zero;
      return {
        ...performanceEntry(id, t.title, s.attempted, s.correct, s.mastery),
        chapterId: t.chapterId,
        subjectId: t.subjectId,
      };
    });
    const chapters = [...chapterInfo].map(([id, c]) => {
      const s = combine(
        [...topicInfo].filter(([, t]) => t.chapterId === id).map(([tid]) => stat.get(tid) ?? zero),
      );
      return {
        ...performanceEntry(id, c.title, s.attempted, s.correct, s.mastery),
        subjectId: c.subjectId,
      };
    });
    const subjects = [...subjectInfo].map(([id, name]) => {
      const s = combine(
        [...topicInfo].filter(([, t]) => t.subjectId === id).map(([tid]) => stat.get(tid) ?? zero),
      );
      return performanceEntry(id, name, s.attempted, s.correct, s.mastery);
    });
    const exams = await this.prisma.examAttempt.findMany({
      where: {
        studentId,
        status: { in: SUBMITTED },
        result: { isNot: null },
        template: { gradeId },
      },
      select: {
        id: true,
        submittedAt: true,
        configSnapshot: true,
        result: { select: { percentage: true, score: true, maxScore: true } },
      },
      orderBy: { submittedAt: 'desc' },
      take: 20,
    });
    return {
      studentId,
      subjects,
      chapters,
      topics,
      exams: exams.map((e) => ({
        attemptId: e.id,
        title: readConfig(e.configSnapshot).title,
        submittedAt: (e.submittedAt ?? new Date()).toISOString(),
        percentage: num(e.result?.percentage),
        score: num(e.result?.score),
        maxScore: num(e.result?.maxScore),
      })),
    };
  }

  async recentExams(studentId: string, take = 5, grade?: string): Promise<ExamAttemptListItem[]> {
    const gradeId = grade ?? (await this.scopes.student(studentId)).gradeId;
    const rows = await this.prisma.examAttempt.findMany({
      where: { studentId, status: { in: SUBMITTED }, template: { gradeId } },
      select: ATTEMPT_LIST_SELECT,
      orderBy: { submittedAt: 'desc' },
      take,
    });
    return rows.map(toExamAttemptListItem);
  }

  async recommendations(studentId: string): Promise<RecommendationDto[]> {
    const scope = await this.scopes.scope(studentId);
    const topicIds = [...scope.topicIds];
    const chapterIds = [...scope.chapterIds];
    const [progressRows, questionCounts, lessonRows, lessonProgress, p, mock] = await Promise.all([
      this.prisma.studentTopicProgress.findMany({
        where: { studentId, topic: { chapter: { gradeId: scope.student.gradeId } } },
      }),
      this.prisma.question.groupBy({
        by: ['topicId'],
        where: { ...SERVABLE_QUESTION, topicId: { in: topicIds } },
        _count: { _all: true },
      }),
      this.prisma.lesson.findMany({
        where: { ...SERVABLE_LESSON, chapterId: { in: chapterIds } },
        select: { id: true, chapterId: true, order: true, title: true },
        orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
      }),
      this.prisma.lessonProgress.findMany({
        where: { studentId, lesson: { chapter: { gradeId: scope.student.gradeId } } },
        include: {
          lesson: {
            select: {
              id: true,
              chapterId: true,
              publishedSnapshot: true,
              status: true,
              title: true,
            },
          },
        },
      }),
      this.prisma.studentProgress.findUnique({
        where: { studentId_gradeId: { studentId, gradeId: scope.student.gradeId } },
      }),
      this.prisma.examTemplate.findFirst({
        where: {
          gradeId: scope.student.gradeId,
          status: ContentStatus.PUBLISHED,
          attempts: { none: { studentId } },
        },
        orderBy: [{ isFree: 'desc' }, { createdAt: 'asc' }],
        select: { id: true, title: true },
      }),
    ]);
    const tz = scope.student.timezone;
    const qCount = new Map(questionCounts.map((q) => [q.topicId, q._count._all]));
    const prog = new Map(progressRows.map((r) => [r.topicId, r]));
    const topics: TopicFact[] = scope.topics.map((t) => {
      const r = prog.get(t.id);
      return {
        topicId: t.id,
        title: t.title,
        chapterId: t.chapterId,
        subjectId: t.subjectId,
        attempted: r?.attempted ?? 0,
        correct: r?.correct ?? 0,
        mastery: num(r?.mastery),
        lastPracticedDate: r?.lastPracticedAt ? localDate(r.lastPracticedAt, tz) : null,
        questionsAvailable: qCount.get(t.id) ?? 0,
      };
    });
    const chapterSubject = new Map(scope.chapters.map((c) => [c.id, c.subjectId]));
    const inProgressLessons: LessonFact[] = lessonProgress
      .filter(
        (lp) =>
          lp.status === 'IN_PROGRESS' &&
          lp.lesson.status !== 'ARCHIVED' &&
          scope.chapterIds.has(lp.lesson.chapterId),
      )
      .flatMap((lp) => {
        const snap = readSnapshot(lp.lesson.publishedSnapshot);
        if (!snap) return [];
        const ids = new Set(snap.sections.map((s) => s.id));
        return [
          {
            lessonId: lp.lessonId,
            title: snap.title || lp.lesson.title,
            chapterId: lp.lesson.chapterId,
            subjectId: chapterSubject.get(lp.lesson.chapterId) ?? '',
            sectionsCompleted: lp.completedSectionIds.filter((id) => ids.has(id)).length,
            sectionsTotal: snap.sections.length,
            updatedAt: lp.updatedAt,
          },
        ];
      });
    const startedChapters = new Set<string>(lessonProgress.map((lp) => lp.lesson.chapterId));
    for (const t of topics) if (t.attempted > 0) startedChapters.add(t.chapterId);
    const chapters: ChapterFact[] = scope.chapters.map((c) => {
      const lessons = lessonRows.filter((l) => l.chapterId === c.id);
      return {
        chapterId: c.id,
        title: c.title,
        subjectId: c.subjectId,
        order: c.order,
        lessonCount: lessons.length,
        firstLessonId: lessons[0]?.id ?? null,
        started: startedChapters.has(c.id),
      };
    });
    return buildRecommendations({
      studentName: scope.student.displayName,
      today: scope.today,
      topics,
      inProgressLessons,
      chapters,
      questionsAttempted: p?.questionsAttempted ?? 0,
      questionsCorrect: p?.questionsCorrect ?? 0,
      streak: { current: p?.currentStreak ?? 0, lastActiveDate: p?.lastActiveDate ?? null },
      mock: mock ? { templateId: mock.id, title: mock.title } : null,
    });
  }

  /** The classes a child has learnt in, plus the current class (newest class first). */
  async classes(studentId: string): Promise<ChildClassDto[]> {
    const student = await this.scopes.student(studentId);
    const [rows, medals] = await Promise.all([
      this.prisma.studentProgress.findMany({
        where: { studentId },
        select: {
          gradeId: true,
          totalXp: true,
          lastActiveDate: true,
          grade: { select: { level: true } },
        },
      }),
      this.prisma.studentAchievement.groupBy({
        by: ['gradeId'],
        where: { studentId, achievement: { isActive: true } },
        _count: { _all: true },
      }),
    ]);
    const earned = new Map(medals.map((m) => [m.gradeId, m._count._all]));
    const list: ChildClassDto[] = rows.map((r) => ({
      gradeId: r.gradeId,
      level: r.grade.level,
      current: r.gradeId === student.gradeId,
      totalXp: r.totalXp,
      achievementsEarned: earned.get(r.gradeId) ?? 0,
      lastActiveDate: r.lastActiveDate,
    }));
    if (!list.some((c) => c.current))
      list.push({
        gradeId: student.gradeId,
        level: student.grade.level,
        current: true,
        totalXp: 0,
        achievementsEarned: 0,
        lastActiveDate: null,
      });
    return list.sort((a, b) => b.level - a.level);
  }

  /**
   * Everything a parent sees about one child. `grade` looks back at an earlier class: its
   * progress as it was, without suggestions (those are about what to do next, in the current class).
   */
  async overview(studentId: string, grade?: string): Promise<ParentChildOverview> {
    const student = await this.scopes.student(studentId);
    const past = grade !== undefined && grade !== student.gradeId;
    const [progress, performance, recentExams, recommendations, levelAnswers] = await Promise.all([
      this.progressReport(studentId, grade),
      this.performance(studentId, grade),
      this.recentExams(studentId, 5, grade),
      past ? Promise.resolve([]) : this.recommendations(studentId),
      this.prisma.questionAttempt.findMany({
        where: {
          studentId,
          session: { mode: { in: [...LEVEL_MIX_MODES] }, gradeId: student.gradeId },
          ...(student.practiceLevelSetAt ? { createdAt: { gt: student.practiceLevelSetAt } } : {}),
        },
        orderBy: { createdAt: 'desc' },
        take: PRACTICE_LEVEL_NUDGE.window,
        select: { isCorrect: true },
      }),
    ]);
    const byMastery = (dir: 1 | -1) => (a: PerformanceEntry, b: PerformanceEntry) =>
      dir * ((a.mastery ?? 0) - (b.mastery ?? 0));
    return {
      student: toStudentSummary(student),
      progress,
      strengths: performance.topics
        .filter((t) => t.band === 'STRONG')
        .sort(byMastery(-1))
        .slice(0, 3),
      needsPractice: performance.topics
        .filter((t) => t.band === 'NEEDS_PRACTICE')
        .sort(byMastery(1))
        .slice(0, 3),
      recentExams,
      recommendations,
      levelSuggestion: past
        ? null
        : suggestLevel(
            student.practiceLevel as PracticeLevel,
            levelAnswers.map((a) => a.isCorrect),
          ),
    };
  }
}
