import {
  ActivityType,
  Difficulty,
  FeatureKey,
  FREE_TIER,
  MASTERY_WEAK,
  PracticeMode,
  LEVEL_MIX_MODES,
  type PracticeLevel,
  PracticeSessionStatus,
} from '@/shared/constants';
import type {
  AchievementDto,
  DailyChallengeStatus,
  Paginated,
  PracticeAnswerFeedback,
  PracticeSessionDetail,
  PracticeSessionListItem,
  PracticeSummary,
} from '@/shared/types';
import type {
  AnswerKey,
  CreatePracticeSessionInput,
  PracticeAnswerInput,
  QuestionResponse,
} from '@/shared/validation';
import { localDate } from '@/server/lib/dates';
import { Errors } from '@/server/http/errors';
import { paginated, pageArgs } from '@/server/http/pagination';
import { json, num, Prisma, PrismaService, type Tx } from '@/server/db/prisma';
import {
  SERVABLE_QUESTION,
  StudentScopeService,
  type StudentScope,
} from '../analytics/student-scope.service';
import { EntitlementsService } from '../billing/entitlements.service';
import { randomRng, seededRng } from '../exams/domain/random';
import { practiceAnswerXp, XP } from '../gamification/domain/rules';
import { GamificationService } from '../gamification/gamification.service';
import type { MistakesService } from '../mistakes/mistakes.service';
import { evaluateAnswer } from '../questions/domain/answer-evaluator';
import { keepPassagesTogether } from '../questions/domain/passage';
import {
  QUESTION_VERSION_INCLUDE,
  toReveal,
  toStudentQuestion,
} from '../questions/domain/question-mapper';
import {
  DAILY_CHALLENGE_SIZE,
  dailyChallengeSeed,
  selectPractice,
  type Balance,
  type PracticeCandidate,
} from './domain/selection';

const TX_OPTS = { maxWait: 10_000, timeout: 30_000 } as const;
/** Answer time counted towards learning minutes is capped so an idle tab doesn't inflate stats. */
const MAX_ANSWER_SECONDS = 600;

const SESSION_DETAIL_INCLUDE = {
  questions: {
    orderBy: { order: 'asc' },
    include: { questionVersion: { include: QUESTION_VERSION_INCLUDE } },
  },
  attempts: true,
  chapter: { select: { id: true, title: true } },
  topic: { select: { chapter: { select: { id: true, title: true } } } },
} as const satisfies Prisma.PracticeSessionInclude;
type SessionWithDetail = Prisma.PracticeSessionGetPayload<{
  include: typeof SESSION_DETAIL_INCLUDE;
}>;

const NO_QUESTIONS =
  "We don't have practice questions for this yet. Please try another skill or check back soon.";

const passageOf = (c: PracticeCandidate) => ({
  passageId: c.passageId ?? null,
  passageOrder: c.passageOrder ?? null,
});

function isUniqueViolation(e: unknown): boolean {
  return e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002';
}

export class PracticeService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scopes: StudentScopeService,
    private readonly gamification: GamificationService,
    private readonly entitlements: EntitlementsService,
    private readonly mistakes: MistakesService,
  ) {}

  // ---------------------------------------------------------------- create
  async create(
    studentId: string,
    input: CreatePracticeSessionInput,
  ): Promise<PracticeSessionDetail> {
    const scope = await this.scopes.scope(studentId);
    if (input.mode === PracticeMode.DAILY_CHALLENGE) return this.startDailyChallenge(scope);
    if (input.mode === PracticeMode.REVIEW) return this.startReview(scope, input.questionCount);

    const plan = await this.plan(scope, input);
    const candidates = await this.candidates(studentId, plan.topicIds, plan.difficulties);
    const level = LEVEL_MIX_MODES.includes(input.mode)
      ? (scope.student.practiceLevel as PracticeLevel)
      : null;
    // Passage questions are drawn like any other question (each shows its passage); questions of
    // the same passage that were both drawn are placed next to each other, in passage order.
    const picked = keepPassagesTogether(
      selectPractice(candidates, input.questionCount, plan.balance, randomRng(), level),
      passageOf,
    );
    if (!picked.length) throw Errors.conflict(NO_QUESTIONS);

    const session = await this.prisma.practiceSession.create({
      data: {
        studentId,
        gradeId: scope.student.gradeId,
        mode: input.mode,
        title: plan.title,
        subjectId: plan.subjectId,
        chapterId: plan.chapterId,
        topicId: plan.topicId,
        questionCount: picked.length,
        questions: {
          create: picked.map((c, i) => ({
            order: i + 1,
            questionId: c.questionId,
            questionVersionId: c.versionId,
          })),
        },
      },
      include: SESSION_DETAIL_INCLUDE,
    });
    return this.toDetail(session);
  }

  /** Review Lab: one retest per due mistake (see MistakesService.planReview). */
  private async startReview(scope: StudentScope, count: number): Promise<PracticeSessionDetail> {
    const picked = await this.mistakes.planReview(scope.student.id, count);
    const session = await this.prisma.practiceSession.create({
      data: {
        studentId: scope.student.id,
        gradeId: scope.student.gradeId,
        mode: PracticeMode.REVIEW,
        title: 'Review Lab',
        questionCount: picked.length,
        questions: {
          create: picked.map((p, i) => ({
            order: i + 1,
            questionId: p.questionId,
            questionVersionId: p.versionId,
            mistakeId: p.mistakeId,
          })),
        },
      },
      include: SESSION_DETAIL_INCLUDE,
    });
    return this.toDetail(session);
  }

  private async plan(scope: StudentScope, input: CreatePracticeSessionInput) {
    const topicsOf = (pred: (t: StudentScope['topics'][number]) => boolean) =>
      scope.topics.filter(pred).map((t) => t.id);
    const base = {
      subjectId: null as string | null,
      chapterId: null as string | null,
      topicId: null as string | null,
    };
    let difficulties: Difficulty[] | null = null;
    let balance: Balance = 'none';
    let topicIds: string[];
    let title: string;

    switch (input.mode) {
      case PracticeMode.TOPIC: {
        const t = scope.topics.find((x) => x.id === input.topicId);
        if (!t) throw Errors.notFound('Topic');
        topicIds = [t.id];
        title = `${t.title} practice`;
        Object.assign(base, { subjectId: t.subjectId, chapterId: t.chapterId, topicId: t.id });
        break;
      }
      case PracticeMode.CHAPTER:
      case PracticeMode.CHAPTER_ASSESSMENT: {
        const c = scope.chapters.find((x) => x.id === input.chapterId);
        if (!c) throw Errors.notFound('Chapter');
        topicIds = topicsOf((t) => t.chapterId === c.id);
        const assessment = input.mode === PracticeMode.CHAPTER_ASSESSMENT;
        title = assessment ? `${c.title}: chapter test` : `${c.title} practice`;
        balance = assessment ? 'difficulty' : 'topic';
        Object.assign(base, { subjectId: c.subjectId, chapterId: c.id });
        break;
      }
      case PracticeMode.SUBJECT: {
        const s = scope.subjects.find((x) => x.id === input.subjectId);
        if (!s) throw Errors.notFound('Subject');
        topicIds = topicsOf((t) => t.subjectId === s.id);
        title = `${s.name} practice`;
        balance = 'topic';
        base.subjectId = s.id;
        break;
      }
      case PracticeMode.MIXED: {
        topicIds = scope.topics.map((t) => t.id);
        title = 'Mixed practice';
        balance = 'subject';
        break;
      }
      case PracticeMode.DIFFICULT: {
        topicIds = this.narrow(scope, input);
        difficulties = [Difficulty.HARD, Difficulty.CHALLENGE];
        title = 'Challenge mode';
        balance = 'topic';
        Object.assign(base, {
          subjectId: input.subjectId ?? null,
          chapterId: input.chapterId ?? null,
          topicId: input.topicId ?? null,
        });
        break;
      }
      case PracticeMode.WEAK_TOPICS: {
        const narrowed = new Set(this.narrow(scope, input));
        const progress = await this.prisma.studentTopicProgress.findMany({
          where: { studentId: scope.student.id, topicId: { in: [...narrowed] } },
        });
        const weak = progress
          .filter((p) => p.attempted >= 3 && num(p.mastery) < MASTERY_WEAK)
          .sort((a, b) => num(a.mastery) - num(b.mastery))
          .map((p) => p.topicId);
        if (weak.length) {
          topicIds = weak;
          title = 'Strengthen weak topics';
        } else {
          // No weak topics yet: practice the least-practiced topics that actually have questions.
          const attempted = new Map(progress.map((p) => [p.topicId, p.attempted]));
          const withQuestions = await this.prisma.question.groupBy({
            by: ['topicId'],
            where: { ...SERVABLE_QUESTION, topicId: { in: [...narrowed] } },
          });
          const order = new Map(scope.topics.map((t, i) => [t.id, i]));
          topicIds = withQuestions
            .map((q) => q.topicId)
            .sort(
              (a, b) =>
                (attempted.get(a) ?? 0) - (attempted.get(b) ?? 0) ||
                (order.get(a) ?? 0) - (order.get(b) ?? 0),
            )
            .slice(0, 3);
          title = 'Practice new topics';
        }
        balance = 'topic';
        break;
      }
      default:
        throw Errors.validation(`Unsupported practice mode ${input.mode}`);
    }
    return { ...base, topicIds, difficulties, balance, title };
  }

  /** Optional narrowing for DIFFICULT / WEAK_TOPICS (ids must be in scope). */
  private narrow(scope: StudentScope, input: CreatePracticeSessionInput): string[] {
    if (input.topicId) {
      if (!scope.topicIds.has(input.topicId)) throw Errors.notFound('Topic');
      return [input.topicId];
    }
    if (input.chapterId) {
      if (!scope.chapterIds.has(input.chapterId)) throw Errors.notFound('Chapter');
      return scope.topics.filter((t) => t.chapterId === input.chapterId).map((t) => t.id);
    }
    if (input.subjectId) {
      if (!scope.subjectIds.has(input.subjectId)) throw Errors.notFound('Subject');
      return scope.topics.filter((t) => t.subjectId === input.subjectId).map((t) => t.id);
    }
    return scope.topics.map((t) => t.id);
  }

  private async candidates(
    studentId: string,
    topicIds: string[],
    difficulties: Difficulty[] | null,
  ): Promise<PracticeCandidate[]> {
    if (!topicIds.length) return [];
    const rows = await this.prisma.question.findMany({
      where: {
        ...SERVABLE_QUESTION,
        topicId: { in: topicIds },
        ...(difficulties ? { publishedVersion: { difficulty: { in: difficulties } } } : {}),
      },
      select: {
        id: true,
        topicId: true,
        publishedVersionId: true,
        publishedVersion: { select: { difficulty: true, passageId: true, passageOrder: true } },
        topic: { select: { chapterId: true, chapter: { select: { subjectId: true } } } },
      },
    });
    const history = rows.length
      ? await this.prisma.questionAttempt.groupBy({
          by: ['questionId'],
          where: { studentId, questionId: { in: rows.map((r) => r.id) } },
          _max: { createdAt: true },
        })
      : [];
    const last = new Map(history.map((h) => [h.questionId, h._max.createdAt?.getTime() ?? null]));
    return rows
      .filter((r) => r.publishedVersionId && r.publishedVersion)
      .map((r) => ({
        questionId: r.id,
        versionId: r.publishedVersionId as string,
        topicId: r.topicId,
        chapterId: r.topic.chapterId,
        subjectId: r.topic.chapter.subjectId,
        difficulty: r.publishedVersion?.difficulty ?? Difficulty.EASY,
        lastAttemptAt: last.get(r.id) ?? null,
        passageId: r.publishedVersion?.passageId ?? null,
        passageOrder: r.publishedVersion?.passageOrder ?? null,
      }));
  }

  // ---------------------------------------------------------------- daily challenge
  /** Persists the (date, grade) challenge on first request; deterministic for everyone in the grade. */
  private async ensureDailyChallenge(gradeId: string, date: string) {
    const existing = await this.prisma.dailyChallenge.findUnique({
      where: { date_gradeId: { date, gradeId } },
    });
    if (existing) return existing;
    const rows = await this.prisma.question.findMany({
      where: {
        ...SERVABLE_QUESTION,
        topic: {
          isActive: true,
          chapter: { gradeId, isActive: true, subject: { isActive: true } },
        },
      },
      select: {
        id: true,
        topicId: true,
        publishedVersionId: true,
        publishedVersion: { select: { difficulty: true, passageId: true, passageOrder: true } },
        topic: { select: { chapterId: true, chapter: { select: { subjectId: true } } } },
      },
    });
    const candidates: PracticeCandidate[] = rows.map((r) => ({
      questionId: r.id,
      versionId: r.publishedVersionId as string,
      topicId: r.topicId,
      chapterId: r.topic.chapterId,
      subjectId: r.topic.chapter.subjectId,
      difficulty: r.publishedVersion?.difficulty ?? Difficulty.EASY,
      lastAttemptAt: null,
      passageId: r.publishedVersion?.passageId ?? null,
      passageOrder: r.publishedVersion?.passageOrder ?? null,
    }));
    const picked = keepPassagesTogether(
      selectPractice(
        candidates,
        DAILY_CHALLENGE_SIZE,
        'subject',
        seededRng(dailyChallengeSeed(date, gradeId)),
      ),
      passageOf,
    );
    if (!picked.length) return null; // Nothing to persist yet; content may arrive later today.
    await this.prisma.dailyChallenge.createMany({
      data: [{ date, gradeId, questionIds: picked.map((p) => p.questionId) }],
      skipDuplicates: true,
    });
    return this.prisma.dailyChallenge.findUnique({ where: { date_gradeId: { date, gradeId } } });
  }

  private async startDailyChallenge(scope: StudentScope): Promise<PracticeSessionDetail> {
    const studentId = scope.student.id;
    const challenge = await this.ensureDailyChallenge(scope.student.gradeId, scope.today);
    if (!challenge?.questionIds.length)
      throw Errors.conflict("Today's challenge isn't ready yet. Please check back soon.");
    const existingRun = await this.prisma.dailyChallengeRun.findUnique({
      where: { challengeId_studentId: { challengeId: challenge.id, studentId } },
    });
    if (existingRun) return this.get(studentId, existingRun.sessionId);

    const servable = await this.prisma.question.findMany({
      where: { ...SERVABLE_QUESTION, id: { in: challenge.questionIds } },
      select: { id: true, publishedVersionId: true },
    });
    const versionOf = new Map(servable.map((q) => [q.id, q.publishedVersionId as string]));
    const ids = challenge.questionIds.filter((id) => versionOf.has(id));
    if (!ids.length)
      throw Errors.conflict(
        "Today's challenge isn't available right now. Please try regular practice.",
      );
    try {
      const sessionId = await this.prisma.$transaction(async (tx) => {
        const s = await tx.practiceSession.create({
          data: {
            studentId,
            gradeId: scope.student.gradeId,
            mode: PracticeMode.DAILY_CHALLENGE,
            title: `Daily challenge · ${scope.today}`,
            challengeDate: scope.today,
            questionCount: ids.length,
            questions: {
              create: ids.map((id, i) => ({
                order: i + 1,
                questionId: id,
                questionVersionId: versionOf.get(id) as string,
              })),
            },
          },
        });
        await tx.dailyChallengeRun.create({
          data: { challengeId: challenge.id, studentId, sessionId: s.id },
        });
        return s.id;
      }, TX_OPTS);
      return this.get(studentId, sessionId);
    } catch (e) {
      if (!isUniqueViolation(e)) throw e;
      // A concurrent request created the run first: one run per student per day.
      const run = await this.prisma.dailyChallengeRun.findUniqueOrThrow({
        where: { challengeId_studentId: { challengeId: challenge.id, studentId } },
      });
      return this.get(studentId, run.sessionId);
    }
  }

  async dailyChallengeStatus(studentId: string): Promise<DailyChallengeStatus> {
    const student = await this.scopes.student(studentId);
    const date = localDate(new Date(), student.timezone);
    const challenge = await this.ensureDailyChallenge(student.gradeId, date);
    if (!challenge)
      return { date, questionCount: 0, completed: false, sessionId: null, correct: null };
    const run = await this.prisma.dailyChallengeRun.findUnique({
      where: { challengeId_studentId: { challengeId: challenge.id, studentId } },
    });
    const session = run
      ? await this.prisma.practiceSession.findUnique({ where: { id: run.sessionId } })
      : null;
    return {
      date,
      questionCount: session?.questionCount ?? challenge.questionIds.length,
      completed: session?.status === PracticeSessionStatus.COMPLETED,
      sessionId: session?.id ?? null,
      correct: session ? session.correctCount : null,
    };
  }

  // ---------------------------------------------------------------- read
  async list(
    studentId: string,
    q: { page: number; pageSize: number; mode?: PracticeMode },
  ): Promise<Paginated<PracticeSessionListItem>> {
    const student = await this.scopes.student(studentId);
    const where: Prisma.PracticeSessionWhereInput = {
      studentId,
      gradeId: student.gradeId,
      ...(q.mode ? { mode: q.mode } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.practiceSession.findMany({
        where,
        orderBy: { startedAt: 'desc' },
        ...pageArgs(q),
      }),
      this.prisma.practiceSession.count({ where }),
    ]);
    return paginated(
      rows.map((s) => ({
        id: s.id,
        mode: s.mode,
        title: s.title,
        status: s.status,
        total: s.questionCount,
        correct: s.correctCount,
        startedAt: s.startedAt.toISOString(),
        completedAt: s.completedAt?.toISOString() ?? null,
      })),
      total,
      q,
    );
  }

  async get(studentId: string, sessionId: string): Promise<PracticeSessionDetail> {
    const s = await this.prisma.practiceSession.findFirst({
      where: { id: sessionId, studentId },
      include: SESSION_DETAIL_INCLUDE,
    });
    if (!s) throw Errors.notFound('Practice session');
    return this.toDetail(s);
  }

  private toDetail(s: SessionWithDetail): PracticeSessionDetail {
    const attempts = new Map(s.attempts.map((a) => [a.questionId, a]));
    return {
      id: s.id,
      mode: s.mode,
      status: s.status,
      title: s.title,
      chapter: s.chapter ?? s.topic?.chapter ?? null,
      startedAt: s.startedAt.toISOString(),
      completedAt: s.completedAt?.toISOString() ?? null,
      questions: s.questions.map((q) => {
        const a = attempts.get(q.questionId);
        return {
          order: q.order,
          question: toStudentQuestion(q.questionVersion),
          // Reveals (answer key, explanation) exist ONLY for answered questions.
          answer: a
            ? {
                response: json<QuestionResponse>(a.response),
                hintUsed: a.hintUsed,
                timeTakenMs: a.timeTakenMs,
                // The stored feedback also carries the mistake diagnosis and review progress.
                reveal: a.feedback
                  ? json<PracticeAnswerFeedback>(a.feedback)
                  : toReveal(q.questionVersion, {
                      isCorrect: a.isCorrect,
                      scoreFraction: num(a.scoreFraction),
                    }),
              }
            : null,
        };
      }),
      correctCount: s.correctCount,
      answeredCount: s.answeredCount,
      xpEarned: s.xpEarned,
    };
  }

  // ---------------------------------------------------------------- answer
  async answer(
    studentId: string,
    sessionId: string,
    input: PracticeAnswerInput,
  ): Promise<PracticeAnswerFeedback> {
    const replay = await this.replay(studentId, sessionId, input);
    if (replay) return replay;

    const session = await this.prisma.practiceSession.findFirst({
      where: { id: sessionId, studentId },
    });
    if (!session) throw Errors.notFound('Practice session');
    const item = await this.prisma.practiceSessionQuestion.findUnique({
      where: { sessionId_questionId: { sessionId, questionId: input.questionId } },
      include: { questionVersion: { include: QUESTION_VERSION_INCLUDE } },
    });
    if (!item) throw Errors.notFound('Question in this session');
    if (session.status !== PracticeSessionStatus.ACTIVE)
      throw Errors.conflict('This practice session is already finished');
    const unlimited = await this.entitlements.studentHasFeature(
      studentId,
      FeatureKey.UNLIMITED_PRACTICE,
    );

    const version = item.questionVersion;
    const evaluation = evaluateAnswer(json<AnswerKey>(version.answerKey), input.response);
    const hintUsed = input.hintUsed || item.hintRevealed;
    const topicId = version.question.topic.id;
    const seconds = Math.min(MAX_ANSWER_SECONDS, Math.round(input.timeTakenMs / 1000));

    try {
      return await this.prisma.$transaction(async (tx) => {
        // Serialise this student's answers: makes the daily cap exact and duplicate detection race-free.
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${studentId}))`;
        const dup = await tx.questionAttempt.findFirst({
          where: { sessionId, questionId: input.questionId },
        });
        if (dup) {
          if (dup.idempotencyKey === input.idempotencyKey && dup.feedback)
            return json<PracticeAnswerFeedback>(dup.feedback);
          throw Errors.conflict('This question has already been answered in this session');
        }
        const fresh = await tx.practiceSession.findUniqueOrThrow({ where: { id: sessionId } });
        if (fresh.status !== PracticeSessionStatus.ACTIVE)
          throw Errors.conflict('This practice session is already finished');
        if (!unlimited) await this.assertDailyCap(tx, studentId);

        const attempt = await tx.questionAttempt.create({
          data: {
            studentId,
            sessionId,
            questionId: input.questionId,
            questionVersionId: version.id,
            topicId,
            response: input.response as Prisma.InputJsonValue,
            isCorrect: evaluation.isCorrect,
            scoreFraction: evaluation.scoreFraction,
            timeTakenMs: input.timeTakenMs,
            hintUsed,
            idempotencyKey: input.idempotencyKey,
          },
        });
        const xpAwarded = await this.gamification.awardXp(
          tx,
          studentId,
          practiceAnswerXp(version.difficulty, evaluation.scoreFraction, hintUsed),
          'practice_answer',
          'PRACTICE_ANSWER',
          attempt.id,
        );
        await tx.practiceSession.update({
          where: { id: sessionId },
          data: {
            answeredCount: { increment: 1 },
            correctCount: { increment: evaluation.isCorrect ? 1 : 0 },
            xpEarned: { increment: xpAwarded },
          },
        });
        const topicMastery = await this.gamification.updateTopicMastery(
          tx,
          studentId,
          topicId,
          evaluation.scoreFraction,
          seconds,
        );
        await this.gamification.recordActivity(tx, {
          studentId,
          type: ActivityType.PRACTICE_ANSWER,
          title: `Answered a question in ${version.question.topic.title}`,
          entityId: sessionId,
          durationSec: seconds,
          xp: xpAwarded,
          counters: { questionsAttempted: 1, questionsCorrect: evaluation.isCorrect ? 1 : 0 },
        });
        const newAchievements = await this.gamification.evaluateAchievements(tx, studentId);
        // Mistake Detective: a retest moves its mistake along; any other miss is diagnosed and
        // logged for the Review Lab.
        const review = item.mistakeId
          ? await this.mistakes.recordReview(tx, {
              studentId,
              mistakeId: item.mistakeId,
              correct: evaluation.isCorrect,
              original: await this.mistakes.isOriginal(item.mistakeId, input.questionId),
              response: input.response,
            })
          : null;
        const mistake =
          !item.mistakeId && !evaluation.isCorrect
            ? await this.mistakes.recordMiss(tx, {
                studentId,
                version: { ...version, topicId },
                response: input.response,
                timeTakenMs: input.timeTakenMs,
                source: 'PRACTICE',
                sourceId: sessionId,
              })
            : null;
        const feedback: PracticeAnswerFeedback = {
          ...toReveal(version, evaluation),
          questionId: input.questionId,
          xpAwarded,
          topicMastery,
          newAchievements,
          mistake,
          review,
        };
        await tx.questionAttempt.update({
          where: { id: attempt.id },
          data: { feedback: feedback as unknown as Prisma.InputJsonValue },
        });
        return feedback;
      }, TX_OPTS);
    } catch (e) {
      if (!isUniqueViolation(e)) throw e;
      // Same idempotency key raced in from another request (or was used elsewhere).
      const again = await this.replay(studentId, sessionId, input);
      if (again) return again;
      throw Errors.conflict('This answer was already submitted');
    }
  }

  /** Returns the stored feedback for a retried idempotency key, or null if the key is new. */
  private async replay(
    studentId: string,
    sessionId: string,
    input: PracticeAnswerInput,
  ): Promise<PracticeAnswerFeedback | null> {
    const prior = await this.prisma.questionAttempt.findUnique({
      where: { idempotencyKey: input.idempotencyKey },
    });
    if (!prior) return null;
    if (
      prior.studentId !== studentId ||
      prior.sessionId !== sessionId ||
      prior.questionId !== input.questionId
    )
      throw Errors.conflict('This idempotency key was already used for a different answer');
    if (!prior.feedback) throw Errors.conflict('This answer is still being processed');
    return json<PracticeAnswerFeedback>(prior.feedback);
  }

  /** Free tier: FREE_TIER.practiceQuestionsPerDay answers per student-local day. */
  private async assertDailyCap(tx: Tx, studentId: string): Promise<void> {
    const tz = await this.gamification.timezoneOf(tx, studentId);
    const now = new Date();
    const today = localDate(now, tz);
    const recent = await tx.questionAttempt.findMany({
      where: {
        studentId,
        sessionId: { not: null },
        createdAt: { gte: new Date(now.getTime() - 36 * 3600_000) },
      },
      select: { createdAt: true },
    });
    const used = recent.filter((r) => localDate(r.createdAt, tz) === today).length;
    if (used >= FREE_TIER.practiceQuestionsPerDay)
      throw Errors.entitlementRequired(FeatureKey.UNLIMITED_PRACTICE);
  }

  // ---------------------------------------------------------------- hint
  async hint(studentId: string, sessionId: string, questionId: string): Promise<{ hint: string }> {
    const item = await this.prisma.practiceSessionQuestion.findFirst({
      where: { sessionId, questionId, session: { studentId } },
      include: { questionVersion: { select: { hint: true } } },
    });
    if (!item) throw Errors.notFound('Question in this session');
    const hint = item.questionVersion.hint?.trim();
    if (!hint) throw Errors.notFound('Hint');
    if (!item.hintRevealed)
      await this.prisma.practiceSessionQuestion.update({
        where: { sessionId_questionId: { sessionId, questionId } },
        data: { hintRevealed: true },
      });
    return { hint };
  }

  // ---------------------------------------------------------------- complete
  async complete(studentId: string, sessionId: string): Promise<PracticeSummary> {
    const owned = await this.prisma.practiceSession.findFirst({
      where: { id: sessionId, studentId },
      select: { id: true },
    });
    if (!owned) throw Errors.notFound('Practice session');
    return this.prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT id FROM practice_sessions WHERE id = ${sessionId}::uuid FOR UPDATE`;
      const s = await tx.practiceSession.findUniqueOrThrow({ where: { id: sessionId } });
      const accuracy =
        s.answeredCount > 0 ? Math.round((s.correctCount / s.answeredCount) * 10_000) / 10_000 : 0;
      const eligibleForBest = s.answeredCount >= 5;
      let newAchievements: AchievementDto[] = [];
      let isPersonalBest = false;

      if (s.status === PracticeSessionStatus.ACTIVE) {
        await tx.practiceSession.update({
          where: { id: sessionId },
          data: { status: PracticeSessionStatus.COMPLETED, completedAt: new Date() },
        });
        let xp = 0;
        if (s.answeredCount > 0)
          xp += await this.gamification.awardXp(
            tx,
            studentId,
            XP.PRACTICE_SESSION_COMPLETE,
            'practice_complete',
            'PRACTICE_SESSION',
            sessionId,
          );
        const dailyDone =
          s.mode === PracticeMode.DAILY_CHALLENGE && s.answeredCount >= s.questionCount;
        if (dailyDone)
          xp += await this.gamification.awardXp(
            tx,
            studentId,
            XP.DAILY_CHALLENGE_COMPLETE,
            'daily_challenge',
            'DAILY_CHALLENGE',
            sessionId,
          );
        if (xp)
          await tx.practiceSession.update({
            where: { id: sessionId },
            data: { xpEarned: { increment: xp } },
          });

        const progress = await this.gamification.ensureProgress(tx, studentId);
        const prevBest =
          progress.bestPracticeAccuracy === null ? null : num(progress.bestPracticeAccuracy);
        if (eligibleForBest && (prevBest === null || accuracy > prevBest)) {
          isPersonalBest = prevBest !== null;
          await tx.studentProgress.update({
            where: { studentId_gradeId: { studentId, gradeId: progress.gradeId } },
            data: { bestPracticeAccuracy: accuracy },
          });
        }
        await this.gamification.recordActivity(tx, {
          studentId,
          type: ActivityType.PRACTICE_COMPLETED,
          title: `Completed ${s.title}`,
          entityId: sessionId,
          detail: `${s.correctCount} of ${s.answeredCount} correct`,
          xp,
          counters: { dailyChallengesCompleted: dailyDone ? 1 : 0 },
        });
        newAchievements = await this.gamification.evaluateAchievements(tx, studentId);
      } else {
        const progress = await tx.studentProgress.findUnique({
          where: { studentId_gradeId: { studentId, gradeId: s.gradeId } },
        });
        const best =
          progress?.bestPracticeAccuracy === null || !progress
            ? null
            : num(progress.bestPracticeAccuracy);
        const earlier = await tx.practiceSession.count({
          where: {
            studentId,
            gradeId: s.gradeId,
            status: PracticeSessionStatus.COMPLETED,
            answeredCount: { gte: 5 },
            completedAt: { lt: s.completedAt ?? new Date() },
          },
        });
        isPersonalBest = eligibleForBest && best !== null && accuracy >= best && earlier > 0;
      }

      const finalSession = await tx.practiceSession.findUniqueOrThrow({ where: { id: sessionId } });
      const attempts = await tx.questionAttempt.findMany({
        where: { sessionId },
        select: { topicId: true, isCorrect: true, timeTakenMs: true },
      });
      const topics = await tx.topic.findMany({
        where: { id: { in: [...new Set(attempts.map((a) => a.topicId))] } },
        select: { id: true, title: true },
      });
      const titles = new Map(topics.map((t) => [t.id, t.title]));
      const breakdown = new Map<string, { attempted: number; correct: number }>();
      for (const a of attempts) {
        const b = breakdown.get(a.topicId) ?? { attempted: 0, correct: 0 };
        b.attempted++;
        if (a.isCorrect) b.correct++;
        breakdown.set(a.topicId, b);
      }
      return {
        sessionId,
        mode: finalSession.mode,
        total: finalSession.questionCount,
        answered: finalSession.answeredCount,
        correct: finalSession.correctCount,
        accuracy,
        timeSpentSec: Math.round(attempts.reduce((sum, a) => sum + a.timeTakenMs, 0) / 1000),
        xpEarned: finalSession.xpEarned,
        topicBreakdown: [...breakdown].map(([topicId, b]) => ({
          topicId,
          title: titles.get(topicId) ?? 'Topic',
          ...b,
        })),
        newAchievements,
        isPersonalBest,
      };
    }, TX_OPTS);
  }
}
