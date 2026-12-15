import { lessonVideo } from './lesson-videos';
import { ActivityType, ErrorCode, SettingKey, type Difficulty } from '@/shared/constants';
import { ProgressStatus } from '@/server/db/generated/enums';
import type {
  AnswerRevealDto,
  LearnChapterDetail,
  LearnChapterListItem,
  LearnSubjectDto,
  LessonDetailDto,
  LessonProgressResponse,
  ServedLessonBlock,
  StudentDashboard,
  StudentQuestionDto,
} from '@/shared/types';
import type { AnswerKey, KnowledgeCheckInput, LessonProgressInput } from '@/shared/validation';
import { randomUUID } from 'node:crypto';
import { AppError, Errors } from '@/server/http/errors';
import { json, num, Prisma, PrismaService } from '@/server/db/prisma';
import { AnalyticsService } from '../analytics/analytics.service';
import {
  SERVABLE_LESSON,
  SERVABLE_QUESTION,
  StudentScopeService,
  type ContentScope,
  type StudentScope,
} from '../analytics/student-scope.service';
import { ExamCatalogService } from '../exams/exam-catalog.service';
import { XP } from '../gamification/domain/rules';
import { GamificationService } from '../gamification/gamification.service';
import { PracticeService } from '../practice/practice.service';
import { evaluateAnswer } from '../questions/domain/answer-evaluator';
import {
  QUESTION_VERSION_INCLUDE,
  toReveal,
  toStudentQuestion,
} from '../questions/domain/question-mapper';
import { toStudentSummary } from '../students/student-summary';
import {
  ONE_QUESTION_INTRO,
  knowledgeCheckExtras,
  knowledgeCheckQuestionIds,
} from './domain/knowledge-check';
import { readSnapshot, snapshotQuestionIds, type LessonSnapshot } from './domain/lesson-snapshot';
import type { AppSettingsService } from '@/server/settings/app-settings.service';

const TX_OPTS = { maxWait: 10_000, timeout: 30_000 } as const;
type LessonStatus = LessonDetailDto['progress']['status'];

const LESSON_SELECT = {
  id: true,
  chapterId: true,
  topicId: true,
  order: true,
  title: true,
  publishedSnapshot: true,
  createdAt: true,
} as const satisfies Prisma.LessonSelect;
type LessonRow = Prisma.LessonGetPayload<{ select: typeof LESSON_SELECT }>;

/** Student learning surface. All content is resolved through the student's scope; anything else is 404. */
export class LearnService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scopes: StudentScopeService,
    private readonly analytics: AnalyticsService,
    private readonly gamification: GamificationService,
    private readonly practice: PracticeService,
    private readonly exams: ExamCatalogService,
    private readonly settings: AppSettingsService,
  ) {}

  private async servableLessons(chapterIds: string[]): Promise<LessonRow[]> {
    if (!chapterIds.length) return [];
    return this.prisma.lesson.findMany({
      where: { ...SERVABLE_LESSON, chapterId: { in: chapterIds } },
      select: LESSON_SELECT,
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
  }

  private async lessonProgress(studentId: string, lessonIds: string[]) {
    const rows = await this.prisma.lessonProgress.findMany({
      where: { studentId, lessonId: { in: lessonIds } },
    });
    return new Map(rows.map((r) => [r.lessonId, r]));
  }

  /**
   * How far through these lessons the student is (0–1): a completed lesson counts 1, a started one
   * by the share of its parts done. Lesson work only; null before any of them is started.
   */
  private lessonShare(
    lessons: LessonRow[],
    progress: Map<string, { status: string; completedSectionIds: string[] }>,
  ): number | null {
    if (!lessons.length || !lessons.some((l) => progress.has(l.id))) return null;
    const total = lessons.reduce((sum, l) => {
      const lp = progress.get(l.id);
      if (!lp) return sum;
      if (lp.status === ProgressStatus.COMPLETED) return sum + 1;
      const snap = readSnapshot(l.publishedSnapshot) as LessonSnapshot;
      const ids = new Set(snap.sections.map((x) => x.id));
      const done = lp.completedSectionIds.filter((id) => ids.has(id)).length;
      return sum + (ids.size ? done / ids.size : 0);
    }, 0);
    return Math.round((total / lessons.length) * 10_000) / 10_000;
  }

  private async topicStats(studentId: string, topicIds: string[]) {
    const rows = await this.prisma.studentTopicProgress.findMany({
      where: { studentId, topicId: { in: topicIds } },
    });
    return new Map(rows.map((r) => [r.topicId, r]));
  }

  private async questionCounts(topicIds: string[]) {
    if (!topicIds.length) return new Map<string, number>();
    const rows = await this.prisma.question.groupBy({
      by: ['topicId'],
      where: { ...SERVABLE_QUESTION, topicId: { in: topicIds } },
      _count: { _all: true },
    });
    return new Map(rows.map((r) => [r.topicId, r._count._all]));
  }

  // ---------------------------------------------------------------- subjects & chapters
  async subjects(studentId: string, scope?: StudentScope): Promise<LearnSubjectDto[]> {
    const s = scope ?? (await this.scopes.scope(studentId));
    const lessons = await this.servableLessons([...s.chapterIds]);
    const progress = await this.lessonProgress(
      studentId,
      lessons.map((l) => l.id),
    );
    const chapterSubject = new Map(s.chapters.map((c) => [c.id, c.subjectId]));
    return s.subjects.map((subject) => {
      const subjectLessons = lessons.filter((l) => chapterSubject.get(l.chapterId) === subject.id);
      return {
        subject,
        chapterCount: s.chapters.filter((c) => c.subjectId === subject.id).length,
        lessonsTotal: subjectLessons.length,
        lessonsCompleted: subjectLessons.filter(
          (l) => progress.get(l.id)?.status === ProgressStatus.COMPLETED,
        ).length,
        lessonProgress: this.lessonShare(subjectLessons, progress),
      };
    });
  }

  async chapters(studentId: string, subjectId: string): Promise<LearnChapterListItem[]> {
    const s = await this.scopes.scope(studentId);
    if (!s.subjectIds.has(subjectId)) throw Errors.notFound('Subject');
    const chapters = s.chapters.filter((c) => c.subjectId === subjectId);
    const topics = s.topics.filter((t) => t.subjectId === subjectId);
    const [lessons, counts] = await Promise.all([
      this.servableLessons(chapters.map((c) => c.id)),
      this.questionCounts(topics.map((t) => t.id)),
    ]);
    const progress = await this.lessonProgress(
      studentId,
      lessons.map((l) => l.id),
    );
    return chapters.map((c) => {
      const chTopics = topics.filter((t) => t.chapterId === c.id);
      const chLessons = lessons.filter((l) => l.chapterId === c.id);
      return {
        id: c.id,
        title: c.title,
        description: c.description,
        order: c.order,
        topicCount: chTopics.length,
        lessonsTotal: chLessons.length,
        lessonsCompleted: chLessons.filter(
          (l) => progress.get(l.id)?.status === ProgressStatus.COMPLETED,
        ).length,
        questionsAvailable: chTopics.reduce((sum, t) => sum + (counts.get(t.id) ?? 0), 0),
        lessonProgress: this.lessonShare(chLessons, progress),
      };
    });
  }

  async chapter(studentId: string, chapterId: string): Promise<LearnChapterDetail> {
    const s = await this.scopes.scope(studentId);
    const c = s.chapters.find((x) => x.id === chapterId);
    if (!c) throw Errors.notFound('Chapter');
    const subject = s.subjects.find((x) => x.id === c.subjectId);
    if (!subject) throw Errors.notFound('Chapter');
    const topics = s.topics.filter((t) => t.chapterId === chapterId);
    const [lessons, stats, counts, assessments, place, prefs] = await Promise.all([
      this.servableLessons([chapterId]),
      this.topicStats(
        studentId,
        topics.map((t) => t.id),
      ),
      this.questionCounts(topics.map((t) => t.id)),
      this.prisma.practiceSession.findMany({
        where: { studentId, chapterId, mode: 'CHAPTER_ASSESSMENT', status: 'COMPLETED' },
        select: { correctCount: true, questionCount: true },
      }),
      this.prisma.chapter.findUnique({
        where: { id: chapterId },
        select: {
          slug: true,
          grade: { select: { level: true } },
          subject: { select: { code: true } },
        },
      }),
      this.prisma.studentProfile.findUnique({
        where: { id: studentId },
        select: { lessonVideosEnabled: true },
      }),
    ]);
    const progress = await this.lessonProgress(
      studentId,
      lessons.map((l) => l.id),
    );
    return {
      id: c.id,
      title: c.title,
      description: c.description,
      subject,
      video:
        place && prefs?.lessonVideosEnabled !== false
          ? lessonVideo(place.subject.code, place.grade.level, place.slug)
          : null,
      topics: topics.map((t) => {
        const st = stats.get(t.id);
        return {
          id: t.id,
          title: t.title,
          description: t.description,
          mastery: st && st.attempted > 0 ? num(st.mastery) : null,
          attempted: st?.attempted ?? 0,
          questionsAvailable: counts.get(t.id) ?? 0,
        };
      }),
      lessons: lessons.map((l) => {
        const snap = readSnapshot(l.publishedSnapshot) as LessonSnapshot;
        const lp = progress.get(l.id);
        const ids = new Set(snap.sections.map((x) => x.id));
        return {
          id: l.id,
          title: snap.title || l.title,
          summary: snap.summary,
          estimatedMinutes: snap.estimatedMinutes,
          topicId: l.topicId,
          status: (lp?.status ?? ProgressStatus.NOT_STARTED) as LessonStatus,
          sectionsCompleted: lp ? lp.completedSectionIds.filter((id) => ids.has(id)).length : 0,
          sectionsTotal: snap.sections.length,
        };
      }),
      assessment: {
        bestScorePercent: assessments.length
          ? Math.max(
              ...assessments.map((a) =>
                a.questionCount ? Math.round((a.correctCount / a.questionCount) * 100) : 0,
              ),
            )
          : null,
        attempts: assessments.length,
      },
    };
  }

  // ---------------------------------------------------------------- lessons
  /** Loads a lesson the student may see (servable + in scope) with its snapshot, or 404. */
  private async servableLesson(studentId: string, lessonId: string) {
    const s = await this.scopes.scope(studentId);
    return { scope: s, ...(await this.servableLessonIn(s, lessonId)) };
  }

  private async servableLessonIn(scope: ContentScope, lessonId: string) {
    const lesson = await this.prisma.lesson.findFirst({
      where: { ...SERVABLE_LESSON, id: lessonId, chapterId: { in: [...scope.chapterIds] } },
      select: {
        ...LESSON_SELECT,
        chapter: {
          select: {
            id: true,
            title: true,
            subjectId: true,
            order: true,
          },
        },
      },
    });
    const snapshot = lesson ? readSnapshot(lesson.publishedSnapshot) : null;
    if (!lesson || !snapshot) throw Errors.notFound('Lesson');
    return { lesson, snapshot };
  }

  async lesson(studentId: string, lessonId: string): Promise<LessonDetailDto> {
    const { scope, lesson, snapshot } = await this.servableLesson(studentId, lessonId);
    const lp = await this.prisma.lessonProgress.findUnique({
      where: { studentId_lessonId: { studentId, lessonId } },
    });
    return this.lessonDetail(scope, lesson, snapshot, lp);
  }

  private async lessonDetail(
    scope: ContentScope,
    lesson: Awaited<ReturnType<LearnService['servableLessonIn']>>['lesson'],
    snapshot: LessonSnapshot,
    lp: { completedSectionIds: string[]; status: string } | null,
  ): Promise<LessonDetailDto> {
    const subject = scope.subjects.find((x) => x.id === lesson.chapter.subjectId);
    const extras = await this.checkExtras(lesson, snapshot);
    const questionIds = [...snapshotQuestionIds(snapshot), ...extras];
    const questions = questionIds.length
      ? await this.prisma.question.findMany({
          where: { ...SERVABLE_QUESTION, id: { in: questionIds } },
          select: { id: true, publishedVersion: { include: QUESTION_VERSION_INCLUDE } },
        })
      : [];
    const served = new Map<string, StudentQuestionDto>();
    for (const q of questions)
      if (q.publishedVersion) served.set(q.id, toStudentQuestion(q.publishedVersion));
    const sectionIds = new Set(snapshot.sections.map((x) => x.id));
    const questionBlock = (questionId: string): ServedLessonBlock => ({
      type: 'question',
      questionId,
      question: served.get(questionId) ?? null,
    });
    // The first "Check your understanding" part also gets the extra questions from the skill.
    const checkSectionId = extras.length
      ? snapshot.sections.find((x) => x.kind === 'KNOWLEDGE_CHECK')?.id
      : undefined;
    const checkCount = knowledgeCheckQuestionIds(snapshot).length + extras.length;
    return {
      id: lesson.id,
      title: snapshot.title || lesson.title,
      summary: snapshot.summary,
      objectives: snapshot.objectives,
      estimatedMinutes: snapshot.estimatedMinutes,
      chapter: { id: lesson.chapter.id, title: lesson.chapter.title },
      subject: {
        id: subject?.id ?? lesson.chapter.subjectId,
        name: subject?.name ?? '',
        color: subject?.color ?? '#4F6BED',
      },
      sections: snapshot.sections.map((sec) => ({
        id: sec.id,
        kind: sec.kind,
        title: sec.title,
        order: sec.order,
        blocks: [
          ...sec.blocks.map((b): ServedLessonBlock => {
            if (b.type === 'question') return questionBlock(b.questionId);
            if (
              sec.id === checkSectionId &&
              b.type === 'paragraph' &&
              b.text === ONE_QUESTION_INTRO
            )
              return {
                ...b,
                text: `Try these ${checkCount} test-style questions before you practice.`,
              };
            return b;
          }),
          ...(sec.id === checkSectionId ? extras.map(questionBlock) : []),
        ],
      })),
      progress: {
        completedSectionIds: lp ? lp.completedSectionIds.filter((id) => sectionIds.has(id)) : [],
        status: (lp?.status ?? ProgressStatus.NOT_STARTED) as LessonStatus,
      },
      nextLessonId: await this.nextLessonId(scope, lesson),
    };
  }

  /** Next lesson in the same chapter, else the first lesson of the next chapter of the same subject. */
  private async nextLessonId(
    scope: ContentScope,
    lesson: LessonRow & { chapter: { subjectId: string; order: number } },
  ): Promise<string | null> {
    const chapters = scope.chapters.filter((c) => c.subjectId === lesson.chapter.subjectId);
    const lessons = await this.servableLessons(chapters.map((c) => c.id));
    const chapterRank = new Map(chapters.map((c, i) => [c.id, i]));
    const ordered = [...lessons].sort(
      (a, b) =>
        (chapterRank.get(a.chapterId) ?? 0) - (chapterRank.get(b.chapterId) ?? 0) ||
        a.order - b.order ||
        a.createdAt.getTime() - b.createdAt.getTime() ||
        a.id.localeCompare(b.id),
    );
    const i = ordered.findIndex((l) => l.id === lesson.id);
    return i >= 0 && i + 1 < ordered.length ? ordered[i + 1].id : null;
  }

  async completeSection(
    studentId: string,
    lessonId: string,
    input: LessonProgressInput,
  ): Promise<LessonProgressResponse> {
    const { lesson, snapshot } = await this.servableLesson(studentId, lessonId);
    const section = snapshot.sections.find((x) => x.id === input.sectionId);
    if (!section) throw Errors.notFound('Lesson section');
    const allIds = snapshot.sections.map((x) => x.id);
    const title = snapshot.title || lesson.title;

    return this.prisma.$transaction(async (tx) => {
      await tx.lessonProgress.createMany({ data: [{ studentId, lessonId }], skipDuplicates: true });
      // Serialise concurrent section completions for the same lesson.
      await tx.$queryRaw`SELECT lesson_id FROM lesson_progress WHERE student_id = ${studentId}::uuid AND lesson_id = ${lessonId}::uuid FOR UPDATE`;
      const lp = await tx.lessonProgress.findUniqueOrThrow({
        where: { studentId_lessonId: { studentId, lessonId } },
      });
      const done = new Set(lp.completedSectionIds);
      const current = () => ({
        completedSectionIds: allIds.filter((id) => done.has(id)),
        status: lp.status as LessonStatus,
      });
      if (done.has(input.sectionId)) return { ...current(), xpAwarded: 0 }; // idempotent per section

      done.add(input.sectionId);
      const allDone = allIds.every((id) => done.has(id));
      const completingNow = allDone && lp.status !== ProgressStatus.COMPLETED;
      await tx.lessonProgress.update({
        where: { studentId_lessonId: { studentId, lessonId } },
        data: {
          completedSectionIds: [...done],
          timeSpentSec: { increment: input.timeSpentSec },
          ...(completingNow ? { status: ProgressStatus.COMPLETED, completedAt: new Date() } : {}),
        },
      });
      let xpAwarded = await this.gamification.awardXp(
        tx,
        studentId,
        XP.LESSON_SECTION,
        'lesson_section',
        'LESSON_SECTION',
        `${lessonId}:${input.sectionId}`,
      );
      await this.gamification.recordActivity(tx, {
        studentId,
        type: ActivityType.LESSON_SECTION_COMPLETED,
        title: `${title}: ${section.title}`,
        entityId: lessonId,
        durationSec: input.timeSpentSec,
        xp: xpAwarded,
      });
      if (completingNow) {
        const lessonXp = await this.gamification.awardXp(
          tx,
          studentId,
          XP.LESSON_COMPLETE,
          'lesson_complete',
          'LESSON',
          lessonId,
        );
        xpAwarded += lessonXp;
        await this.gamification.recordActivity(tx, {
          studentId,
          type: ActivityType.LESSON_COMPLETED,
          title: `Completed the lesson "${title}"`,
          entityId: lessonId,
          xp: lessonXp,
          counters: { lessonsCompleted: 1 },
        });
      }
      await this.gamification.evaluateAchievements(tx, studentId);
      return {
        completedSectionIds: allIds.filter((id) => done.has(id)),
        status: (completingNow ? ProgressStatus.COMPLETED : lp.status) as LessonStatus,
        xpAwarded,
      };
    }, TX_OPTS);
  }

  /** In-lesson knowledge check: the question must be a `question` block of this lesson's snapshot. */
  async check(
    studentId: string,
    lessonId: string,
    input: KnowledgeCheckInput,
  ): Promise<AnswerRevealDto> {
    const { lesson, snapshot } = await this.servableLesson(studentId, lessonId);
    const q = await this.lessonQuestion(lesson, snapshot, input.questionId);
    const version = q.publishedVersion;
    const evaluation = evaluateAnswer(json<AnswerKey>(version.answerKey), input.response);
    await this.prisma.$transaction(async (tx) => {
      await tx.questionAttempt.create({
        data: {
          studentId,
          sessionId: null,
          questionId: q.id,
          questionVersionId: version.id,
          topicId: q.topicId,
          response: input.response as Prisma.InputJsonValue,
          isCorrect: evaluation.isCorrect,
          scoreFraction: evaluation.scoreFraction,
          timeTakenMs: 0,
          idempotencyKey: randomUUID(),
        },
      });
      // Knowledge checks inform mastery but award no XP (they can be retried freely).
      await this.gamification.updateTopicMastery(
        tx,
        studentId,
        q.topicId,
        evaluation.scoreFraction,
        0,
      );
    }, TX_OPTS);
    return toReveal(version, evaluation);
  }

  /**
   * More questions from the lesson's skill (or its chapter, for a lesson without one) for its
   * "Check your understanding" part, up to the admin setting (default KNOWLEDGE_CHECK_QUESTIONS) in all. Deterministic, so the
   * knowledge check accepts exactly the questions the lesson shows.
   */
  private async checkExtras(
    lesson: { topicId: string | null; chapterId: string },
    snapshot: LessonSnapshot,
  ): Promise<string[]> {
    if (!snapshot.sections.some((x) => x.kind === 'KNOWLEDGE_CHECK')) return [];
    const rows = await this.prisma.question.findMany({
      where: {
        ...SERVABLE_QUESTION,
        ...(lesson.topicId
          ? { topicId: lesson.topicId }
          : { topic: { chapterId: lesson.chapterId } }),
      },
      select: { id: true, publishedVersion: { select: { difficulty: true } } },
    });
    const total = await this.settings.number(SettingKey.KNOWLEDGE_CHECK_QUESTIONS);
    return knowledgeCheckExtras(
      knowledgeCheckQuestionIds(snapshot),
      rows.flatMap((r) =>
        r.publishedVersion
          ? [{ id: r.id, difficulty: r.publishedVersion.difficulty as Difficulty }]
          : [],
      ),
      total,
    );
  }

  private async lessonQuestion(
    lesson: { topicId: string | null; chapterId: string },
    snapshot: LessonSnapshot,
    questionId: string,
  ) {
    if (
      !snapshotQuestionIds(snapshot).includes(questionId) &&
      !(await this.checkExtras(lesson, snapshot)).includes(questionId)
    )
      throw Errors.notFound('Question in this lesson');
    const q = await this.prisma.question.findFirst({
      where: { ...SERVABLE_QUESTION, id: questionId },
      select: { id: true, topicId: true, publishedVersion: { include: QUESTION_VERSION_INCLUDE } },
    });
    if (!q?.publishedVersion) throw Errors.notFound('Question');
    return { ...q, publishedVersion: q.publishedVersion };
  }

  /** Each chapter's website video (by subject code, class level and chapter slug). */
  private async chapterVideos(chapterIds: string[]) {
    const rows = await this.prisma.chapter.findMany({
      where: { id: { in: chapterIds } },
      select: {
        id: true,
        slug: true,
        grade: { select: { level: true } },
        subject: { select: { code: true } },
      },
    });
    return new Map(rows.map((r) => [r.id, lessonVideo(r.subject.code, r.grade.level, r.slug)]));
  }

  // ---------------------------------------------------------------- dashboard
  async dashboard(studentId: string): Promise<StudentDashboard> {
    const scope = await this.scopes.scope(studentId);
    const [
      progress,
      subjects,
      recommendations,
      upcomingExams,
      dailyChallenge,
      recentAchievements,
      continueLearning,
    ] = await Promise.all([
      this.analytics.progressReport(studentId),
      this.subjects(studentId, scope),
      this.analytics.recommendations(studentId),
      this.exams.list(studentId, { onlyUnattempted: true, take: 3 }).catch((e: unknown) => {
        // Mock exams switched off by flag: the dashboard simply shows none.
        if (e instanceof AppError && e.code === ErrorCode.FEATURE_DISABLED) return [];
        throw e;
      }),
      this.practice.dailyChallengeStatus(studentId),
      this.gamification.recentAchievements(studentId, 3),
      this.continueLearning(studentId, scope),
    ]);
    return {
      student: toStudentSummary(scope.student),
      progress,
      subjects,
      continueLearning,
      recommendations,
      upcomingExams,
      dailyChallenge,
      recentAchievements,
    };
  }

  private async continueLearning(
    studentId: string,
    scope: StudentScope,
  ): Promise<StudentDashboard['continueLearning']> {
    const rows = await this.prisma.lessonProgress.findMany({
      where: {
        studentId,
        status: ProgressStatus.IN_PROGRESS,
        lesson: { ...SERVABLE_LESSON, chapterId: { in: [...scope.chapterIds] } },
      },
      include: {
        lesson: {
          select: {
            title: true,
            publishedSnapshot: true,
            chapter: { select: { title: true, subjectId: true } },
          },
        },
      },
      orderBy: { updatedAt: 'desc' },
      take: 1,
    });
    const lp = rows[0];
    const snap = lp ? readSnapshot(lp.lesson.publishedSnapshot) : null;
    if (!lp || !snap) return null;
    const ids = new Set(snap.sections.map((x) => x.id));
    return {
      lessonId: lp.lessonId,
      title: snap.title || lp.lesson.title,
      chapterTitle: lp.lesson.chapter.title,
      subjectName: scope.subjects.find((x) => x.id === lp.lesson.chapter.subjectId)?.name ?? '',
      sectionsCompleted: lp.completedSectionIds.filter((id) => ids.has(id)).length,
      sectionsTotal: snap.sections.length,
    };
  }
}
