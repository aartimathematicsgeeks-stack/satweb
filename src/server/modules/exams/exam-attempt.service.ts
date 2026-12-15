import { ActivityType, ExamAttemptStatus, FeatureKey, PausePolicy } from '@/shared/constants';
import type {
  ExamAttemptListItem,
  ExamAttemptState,
  ExamResultDetail,
  RecommendationDto,
  SaveExamAnswersResponse,
  SubmitExamResponse,
} from '@/shared/types';
import type { AnswerKey, QuestionResponse, SaveExamAnswersInput } from '@/shared/validation';
import { Errors } from '@/server/http/errors';
import { json, num, Prisma, PrismaService } from '@/server/db/prisma';
import { AnalyticsService } from '../analytics/analytics.service';
import { StudentScopeService } from '../analytics/student-scope.service';
import { GamificationService } from '../gamification/gamification.service';
import { evaluateAnswer } from '../questions/domain/answer-evaluator';
import {
  QUESTION_VERSION_INCLUDE,
  toReveal,
  toStudentQuestion,
} from '../questions/domain/question-mapper';
import {
  ATTEMPT_LIST_SELECT,
  readConfig,
  toExamAttemptListItem,
  withSnapshotPassage,
  type ExamConfigSnapshot,
} from './domain/config-snapshot';
import { arrangeQuestions, optionOrderFor, selectExamQuestions } from './domain/exam-selection';
import type { Breakdown } from './domain/exam-scoring';
import { randomRng } from './domain/random';
import { acceptsAnswers, isOverdue, remainingMs } from './domain/timing';
import { ExamCatalogService, templateTotals } from './exam-catalog.service';
import { EXAM_TX_OPTS, ExamFinalizerService, lockAttempt } from './exam-finalizer.service';
import { ExamPoolService, ruleSpecs, type TemplateWithStructure } from './exam-pool.service';

const OPEN = [ExamAttemptStatus.IN_PROGRESS, ExamAttemptStatus.PAUSED];
const FINAL = new Set<ExamAttemptStatus>([
  ExamAttemptStatus.SUBMITTED,
  ExamAttemptStatus.AUTO_SUBMITTED,
]);

const STATE_INCLUDE = {
  questions: {
    orderBy: { order: 'asc' },
    include: { questionVersion: { include: QUESTION_VERSION_INCLUDE } },
  },
  answers: true,
} as const satisfies Prisma.ExamAttemptInclude;
type AttemptWithState = Prisma.ExamAttemptGetPayload<{ include: typeof STATE_INCLUDE }>;

/** One question of a new attempt, in order. */
export interface AttemptItem {
  sectionId: string;
  questionId: string;
  questionVersionId: string;
  topicId: string;
  subjectId: string;
  passageId: string | null;
  marks: number;
  negativeMarks: number;
  optionOrder: string[];
}

function isUniqueViolation(e: unknown): boolean {
  return e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002';
}

export class ExamAttemptService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scopes: StudentScopeService,
    private readonly catalog: ExamCatalogService,
    private readonly pools: ExamPoolService,
    private readonly finalizer: ExamFinalizerService,
    private readonly gamification: GamificationService,
    private readonly analytics: AnalyticsService,
  ) {}

  // ---------------------------------------------------------------- start
  async start(
    studentId: string,
    templateId: string,
    idempotencyKey: string,
  ): Promise<ExamAttemptState> {
    await this.catalog.assertEnabled();
    const prior = await this.prisma.examAttempt.findUnique({
      where: { startIdempotencyKey: idempotencyKey },
    });
    if (prior) {
      if (prior.studentId !== studentId || prior.templateId !== templateId)
        throw Errors.conflict('This idempotency key was already used for a different request');
      return this.state(studentId, prior.id);
    }
    const student = await this.scopes.student(studentId);
    const template = await this.catalog.publishedForStudent(templateId, student.gradeId);
    await this.finalizer.finalizeOverdueForStudent(studentId, templateId);

    // Resume rather than duplicate: one open attempt per template (assignment attempts are apart).
    const open = await this.prisma.examAttempt.findFirst({
      where: { studentId, templateId, assignmentId: null, status: { in: OPEN } },
    });
    if (open) return this.state(studentId, open.id);

    const used = await this.prisma.examAttempt.count({
      where: { studentId, templateId, assignmentId: null },
    });
    if (template.maxAttempts !== null && used >= template.maxAttempts)
      throw Errors.conflict(`You've used all ${template.maxAttempts} attempts for this test`);
    const ctx = await this.catalog.accessContext(studentId, student.timezone);
    if (!this.catalog.isAccessible(template, ctx))
      throw Errors.entitlementRequired(FeatureKey.MOCK_EXAMS);

    // Generate the question set from the template rules.
    return this.createAttempt(studentId, template, idempotencyKey, {
      items: await this.drawQuestions(template),
    });
  }

  /**
   * The question list for a new attempt: a fresh draw from the template rules (shuffled as the
   * template says). Used by mock attempts, RANDOM assignments and FIXED assignment creation.
   */
  async drawQuestions(template: TemplateWithStructure, rng = randomRng()): Promise<AttemptItem[]> {
    const pools = await this.pools.pools(template);
    const { picks, shortages } = selectExamQuestions(ruleSpecs(template), pools, rng);
    if (shortages.length)
      throw Errors.conflict(
        "This test can't be started right now because there aren't enough questions available.",
        { shortages },
      );
    return arrangeQuestions(
      picks,
      template.sections.map((s) => s.id),
      template.shuffleQuestions,
      rng,
    ).map((p) => ({
      sectionId: p.rule.sectionId,
      questionId: p.candidate.questionId,
      questionVersionId: p.candidate.versionId,
      topicId: p.candidate.topicId,
      subjectId: p.candidate.subjectId,
      passageId: p.candidate.passageId ?? null,
      marks: p.rule.marks,
      negativeMarks: p.rule.negativeMarks,
      optionOrder: optionOrderFor(
        p.candidate.type,
        p.candidate.optionKeys,
        template.shuffleOptions,
        rng,
      ),
    }));
  }

  /**
   * Starts (or resumes) the student's one attempt at a teacher assignment. The caller has checked
   * that the assignment is open to this student. No pausing; the clock stops at the assignment's
   * end even if the duration would run past it.
   */
  async startAssignment(
    studentId: string,
    assignment: {
      id: string;
      title: string;
      durationSec: number;
      endsAt: Date;
      template: TemplateWithStructure;
      items: () => Promise<AttemptItem[]>;
    },
    idempotencyKey: string,
  ): Promise<ExamAttemptState> {
    const prior = await this.prisma.examAttempt.findFirst({
      where: {
        OR: [{ startIdempotencyKey: idempotencyKey }, { assignmentId: assignment.id, studentId }],
      },
    });
    if (prior) {
      if (prior.studentId !== studentId || prior.assignmentId !== assignment.id)
        throw Errors.conflict('This idempotency key was already used for a different request');
      if (FINAL.has(prior.status as ExamAttemptStatus))
        throw Errors.conflict('You have already taken this test');
      return this.state(studentId, prior.id);
    }
    return this.createAttempt(studentId, assignment.template, idempotencyKey, {
      items: await assignment.items(),
      assignment,
    });
  }

  private async createAttempt(
    studentId: string,
    template: TemplateWithStructure,
    idempotencyKey: string,
    opts: {
      items: AttemptItem[];
      assignment?: { id: string; title: string; durationSec: number; endsAt: Date };
    },
  ): Promise<ExamAttemptState> {
    const { items, assignment } = opts;
    const templateId = template.id;
    const totals = templateTotals(template);
    const passageIds = [...new Set(items.flatMap((p) => (p.passageId ? [p.passageId] : [])))];
    const passages = passageIds.length
      ? await this.prisma.passage.findMany({
          where: { id: { in: passageIds } },
          select: { id: true, title: true, body: true, source: true },
          orderBy: { id: 'asc' },
        })
      : [];
    const durationSec = assignment?.durationSec ?? template.durationSec;
    const pausePolicy = assignment ? PausePolicy.NONE : template.pausePolicy;
    const snapshot: ExamConfigSnapshot = {
      templateId: template.id,
      templateVersion: template.version,
      title: assignment?.title ?? template.title,
      instructions: template.instructions,
      examination: template.examination,
      durationSec,
      pausePolicy,
      maxPauses: pausePolicy === PausePolicy.ALLOW_PAUSE ? template.maxPauses : 0,
      totalMarks: totals.totalMarks,
      totalQuestions: items.length,
      sections: template.sections.map((s) => ({
        id: s.id,
        title: s.title,
        instructions: s.instructions,
        subjectId: s.subjectId,
        subjectName: s.subject?.name ?? null,
        order: s.order,
      })),
      passages,
    };
    const lockKey = assignment
      ? `${studentId}:assignment:${assignment.id}`
      : `${studentId}:${templateId}`;

    let attemptId: string;
    try {
      attemptId = await this.prisma.$transaction(async (tx) => {
        // Serialise concurrent starts for the same student+template (different idempotency keys).
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${lockKey}))`;
        const raced = await tx.examAttempt.findFirst({
          where: assignment
            ? { studentId, assignmentId: assignment.id }
            : { studentId, templateId, assignmentId: null, status: { in: OPEN } },
          select: { id: true },
        });
        if (raced) return raced.id;
        const startedAt = new Date();
        const timeUp = startedAt.getTime() + durationSec * 1000;
        const created = await tx.examAttempt.create({
          data: {
            templateId,
            templateVersion: template.version,
            studentId,
            assignmentId: assignment?.id ?? null,
            configSnapshot: snapshot as unknown as Prisma.InputJsonValue,
            startedAt,
            deadlineAt: new Date(
              assignment ? Math.min(timeUp, assignment.endsAt.getTime()) : timeUp,
            ),
            startIdempotencyKey: idempotencyKey,
            questions: {
              create: items.map((p, i) => ({
                sectionId: p.sectionId,
                order: i + 1,
                questionId: p.questionId,
                questionVersionId: p.questionVersionId,
                topicId: p.topicId,
                subjectId: p.subjectId,
                marks: p.marks,
                negativeMarks: p.negativeMarks,
                optionOrder: p.optionOrder,
              })),
            },
          },
        });
        await this.gamification.recordActivity(tx, {
          studentId,
          type: ActivityType.EXAM_STARTED,
          title: `Started ${snapshot.title}`,
          entityId: created.id,
          at: startedAt,
        });
        return created.id;
      }, EXAM_TX_OPTS);
    } catch (e) {
      if (!isUniqueViolation(e)) throw e;
      const again = await this.prisma.examAttempt.findFirst({
        where: assignment
          ? { studentId, assignmentId: assignment.id }
          : { startIdempotencyKey: idempotencyKey },
      });
      if (!again || again.studentId !== studentId)
        throw Errors.conflict('This idempotency key was already used');
      attemptId = again.id;
    }
    // Overdue attempts are auto-submitted lazily on every read/write and by the exam-sweep cron
    // (src/app/api/cron/exam-sweep) — the former per-attempt BullMQ job is gone.
    return this.state(studentId, attemptId);
  }

  // ---------------------------------------------------------------- read
  private async owned(studentId: string, attemptId: string) {
    const a = await this.prisma.examAttempt.findFirst({ where: { id: attemptId, studentId } });
    if (!a) throw Errors.notFound('Exam attempt');
    return a;
  }

  /** Lazy enforcement: any access after deadline+grace finalises the attempt first. */
  private async enforceDeadline(a: {
    id: string;
    status: ExamAttemptStatus;
    deadlineAt: Date;
    remainingMsAtPause: number | null;
  }) {
    if (isOverdue(a, new Date())) await this.finalizer.finalize(a.id, 'AUTO');
  }

  async state(studentId: string, attemptId: string): Promise<ExamAttemptState> {
    const a = await this.owned(studentId, attemptId);
    await this.enforceDeadline(a);
    const full = await this.prisma.examAttempt.findUniqueOrThrow({
      where: { id: attemptId },
      include: STATE_INCLUDE,
    });
    return this.toState(full, new Date());
  }

  private toState(a: AttemptWithState, now: Date): ExamAttemptState {
    const config = readConfig(a.configSnapshot);
    return {
      id: a.id,
      templateId: a.templateId,
      title: config.title,
      status: a.status,
      pausePolicy: config.pausePolicy,
      pausesRemaining:
        config.pausePolicy === PausePolicy.ALLOW_PAUSE
          ? Math.max(0, config.maxPauses - a.pauseCount)
          : 0,
      startedAt: a.startedAt.toISOString(),
      deadlineAt: a.status === ExamAttemptStatus.IN_PROGRESS ? a.deadlineAt.toISOString() : null,
      serverNow: now.toISOString(),
      remainingMs: remainingMs(a, now),
      sections: config.sections.map((s) => ({
        id: s.id,
        title: s.title,
        instructions: s.instructions,
      })),
      // Student-safe projection of the PINNED version: never answer keys, explanations or hints.
      questions: a.questions.map((q) => ({
        attemptQuestionId: q.id,
        order: q.order,
        sectionId: q.sectionId,
        marks: num(q.marks),
        negativeMarks: num(q.negativeMarks),
        question: withSnapshotPassage(toStudentQuestion(q.questionVersion, q.optionOrder), config),
      })),
      answers: a.answers.map((ans) => ({
        attemptQuestionId: ans.attemptQuestionId,
        response: ans.response ? json<QuestionResponse>(ans.response) : null,
        markedForReview: ans.markedForReview,
        clientSeq: ans.clientSeq,
        updatedAt: ans.updatedAt.toISOString(),
      })),
    };
  }

  /** Mock history is per class, like the rest of the child's progress (`grade`: an earlier class). */
  async listForStudent(studentId: string, grade?: string): Promise<ExamAttemptListItem[]> {
    await this.finalizer.finalizeOverdueForStudent(studentId);
    const gradeId =
      grade ??
      (
        await this.prisma.studentProfile.findUniqueOrThrow({
          where: { id: studentId },
          select: { gradeId: true },
        })
      ).gradeId;
    const rows = await this.prisma.examAttempt.findMany({
      where: { studentId, template: { gradeId } },
      select: ATTEMPT_LIST_SELECT,
      orderBy: { startedAt: 'desc' },
    });
    return rows.map(toExamAttemptListItem);
  }

  // ---------------------------------------------------------------- autosave
  async saveAnswers(
    studentId: string,
    attemptId: string,
    input: SaveExamAnswersInput,
  ): Promise<SaveExamAnswersResponse> {
    await this.owned(studentId, attemptId);
    const replay = await this.batchReplay(attemptId, input.idempotencyKey);
    if (replay) return replay;

    let overdue = false;
    const result = await this.prisma.$transaction(async (tx) => {
      await lockAttempt(tx, attemptId);
      // Re-check under the lock: a concurrent duplicate of this batch may have just committed.
      const stored = await tx.examAnswerBatch.findUnique({
        where: { idempotencyKey: input.idempotencyKey },
      });
      if (stored) {
        if (stored.attemptId !== attemptId)
          throw Errors.conflict('This idempotency key was already used for another attempt');
        return json<SaveExamAnswersResponse>(stored.response);
      }
      const a = await tx.examAttempt.findUniqueOrThrow({ where: { id: attemptId } });
      const now = new Date();
      if (isOverdue(a, now)) {
        overdue = true;
        return null;
      }
      if (a.status === ExamAttemptStatus.PAUSED)
        throw Errors.examClosed('This test is paused. Resume it to keep answering.');
      if (!acceptsAnswers(a, now)) throw Errors.examClosed();

      const questions = await tx.examAttemptQuestion.findMany({
        where: { attemptId },
        select: { id: true, questionVersion: { select: { type: true } } },
      });
      const typeOf = new Map(questions.map((q) => [q.id, q.questionVersion.type]));
      for (const item of input.answers) {
        const type = typeOf.get(item.attemptQuestionId);
        if (!type)
          throw Errors.validation(
            'One of the answers refers to a question that is not part of this test',
          );
        if (item.response && item.response.type !== type)
          throw Errors.validation(
            `Answer type ${item.response.type} does not match question type ${type}`,
          );
      }
      const existing = new Map(
        (
          await tx.examAnswer.findMany({
            where: { attemptId },
            select: { id: true, attemptQuestionId: true, clientSeq: true },
          })
        ).map((r) => [r.attemptQuestionId, r]),
      );
      const saved: SaveExamAnswersResponse['saved'] = [];
      for (const item of input.answers) {
        const response =
          item.response === null ? Prisma.DbNull : (item.response as Prisma.InputJsonValue);
        const cur = existing.get(item.attemptQuestionId);
        if (!cur) {
          const row = await tx.examAnswer.create({
            data: {
              attemptId,
              attemptQuestionId: item.attemptQuestionId,
              response,
              markedForReview: item.markedForReview,
              clientSeq: item.clientSeq,
            },
          });
          existing.set(item.attemptQuestionId, {
            id: row.id,
            attemptQuestionId: row.attemptQuestionId,
            clientSeq: row.clientSeq,
          });
          saved.push({
            attemptQuestionId: item.attemptQuestionId,
            clientSeq: item.clientSeq,
            applied: true,
          });
        } else if (item.clientSeq > cur.clientSeq) {
          await tx.examAnswer.update({
            where: { id: cur.id },
            data: { response, markedForReview: item.markedForReview, clientSeq: item.clientSeq },
          });
          cur.clientSeq = item.clientSeq;
          saved.push({
            attemptQuestionId: item.attemptQuestionId,
            clientSeq: item.clientSeq,
            applied: true,
          });
        } else {
          // Stale (or duplicate) write: a newer edit from the client already won.
          saved.push({
            attemptQuestionId: item.attemptQuestionId,
            clientSeq: item.clientSeq,
            applied: false,
          });
        }
      }
      const response: SaveExamAnswersResponse = {
        saved,
        serverNow: now.toISOString(),
        remainingMs: remainingMs(a, now),
        status: a.status,
      };
      await tx.examAnswerBatch.create({
        data: {
          idempotencyKey: input.idempotencyKey,
          attemptId,
          response: response as unknown as Prisma.InputJsonValue,
        },
      });
      return response;
    }, EXAM_TX_OPTS);

    if (overdue || !result) {
      await this.finalizer.finalize(attemptId, 'AUTO');
      throw Errors.examClosed('Time is up: your test was submitted automatically.');
    }
    return result;
  }

  private async batchReplay(
    attemptId: string,
    key: string,
  ): Promise<SaveExamAnswersResponse | null> {
    const stored = await this.prisma.examAnswerBatch.findUnique({ where: { idempotencyKey: key } });
    if (!stored) return null;
    if (stored.attemptId !== attemptId)
      throw Errors.conflict('This idempotency key was already used for another attempt');
    return json<SaveExamAnswersResponse>(stored.response);
  }

  // ---------------------------------------------------------------- pause / resume
  async pause(studentId: string, attemptId: string): Promise<ExamAttemptState> {
    await this.owned(studentId, attemptId);
    const outcome = await this.prisma.$transaction(async (tx) => {
      await lockAttempt(tx, attemptId);
      const a = await tx.examAttempt.findUniqueOrThrow({ where: { id: attemptId } });
      const config = readConfig(a.configSnapshot);
      const now = new Date();
      if (isOverdue(a, now)) return 'overdue' as const;
      if (config.pausePolicy !== PausePolicy.ALLOW_PAUSE)
        throw Errors.conflict('This test cannot be paused');
      if (a.status === ExamAttemptStatus.PAUSED) return 'ok' as const; // idempotent
      if (a.status !== ExamAttemptStatus.IN_PROGRESS) throw Errors.examClosed();
      if (a.pauseCount >= config.maxPauses)
        throw Errors.conflict('You have no pauses left for this test');
      const left = a.deadlineAt.getTime() - now.getTime();
      if (left <= 0) throw Errors.examClosed('Time is up for this test');
      await tx.examAttempt.update({
        where: { id: attemptId },
        data: {
          status: ExamAttemptStatus.PAUSED,
          pausedAt: now,
          remainingMsAtPause: left,
          pauseCount: { increment: 1 },
          lockVersion: { increment: 1 },
        },
      });
      return 'ok' as const;
    }, EXAM_TX_OPTS);
    if (outcome === 'overdue') {
      await this.finalizer.finalize(attemptId, 'AUTO');
      throw Errors.examClosed('Time is up: your test was submitted automatically.');
    }
    return this.state(studentId, attemptId);
  }

  async resume(studentId: string, attemptId: string): Promise<ExamAttemptState> {
    await this.owned(studentId, attemptId);
    await this.prisma.$transaction(async (tx) => {
      await lockAttempt(tx, attemptId);
      const a = await tx.examAttempt.findUniqueOrThrow({ where: { id: attemptId } });
      if (a.status === ExamAttemptStatus.IN_PROGRESS) return null; // idempotent
      if (a.status !== ExamAttemptStatus.PAUSED) throw Errors.examClosed();
      const deadlineAt = new Date(Date.now() + (a.remainingMsAtPause ?? 0));
      await tx.examAttempt.update({
        where: { id: attemptId },
        data: {
          status: ExamAttemptStatus.IN_PROGRESS,
          deadlineAt,
          pausedAt: null,
          remainingMsAtPause: null,
          lockVersion: { increment: 1 },
        },
      });
      return deadlineAt;
    }, EXAM_TX_OPTS);
    return this.state(studentId, attemptId);
  }

  // ---------------------------------------------------------------- submit
  async submit(
    studentId: string,
    attemptId: string,
    idempotencyKey: string,
  ): Promise<SubmitExamResponse> {
    const a = await this.owned(studentId, attemptId);
    if (a.submitIdempotencyKey === idempotencyKey && a.submittedAt)
      return { attemptId, status: a.status, submittedAt: a.submittedAt.toISOString() };
    let outcome;
    try {
      outcome = await this.finalizer.finalize(attemptId, 'SUBMIT', idempotencyKey);
    } catch (e) {
      if (isUniqueViolation(e))
        throw Errors.conflict('This idempotency key was already used for another submission');
      throw e;
    }
    // Duplicate submits (any key) after finalisation return the original outcome — scored once.
    return {
      attemptId,
      status: outcome.status,
      submittedAt: (outcome.submittedAt ?? new Date()).toISOString(),
    };
  }

  // ---------------------------------------------------------------- result
  async result(studentId: string, attemptId: string): Promise<ExamResultDetail> {
    const a = await this.owned(studentId, attemptId);
    await this.enforceDeadline(a);
    const full = await this.prisma.examAttempt.findUniqueOrThrow({
      where: { id: attemptId },
      include: { ...STATE_INCLUDE, result: true, student: { select: { displayName: true } } },
    });
    if (!FINAL.has(full.status) || !full.result)
      throw Errors.conflict('Results are available once the test has been submitted');
    const r = full.result;
    const config = readConfig(full.configSnapshot);
    const answers = new Map(full.answers.map((x) => [x.attemptQuestionId, x]));
    const others = await this.prisma.examResult.findMany({
      where: { attempt: { studentId, templateId: full.templateId, id: { not: attemptId } } },
      select: { percentage: true },
    });
    const percentage = num(r.percentage);
    const topics = json<Breakdown['topics']>(r.topicBreakdown);
    return {
      attemptId,
      templateId: full.templateId,
      title: config.title,
      status: full.status,
      submittedAt: (full.submittedAt ?? r.computedAt).toISOString(),
      score: num(r.score),
      maxScore: num(r.maxScore),
      percentage,
      correct: r.correct,
      incorrect: r.incorrect,
      unanswered: r.unanswered,
      timeSpentSec: r.timeSpentSec,
      sections: json<Breakdown['sections']>(r.sectionBreakdown),
      subjects: json<Breakdown['subjects']>(r.subjectBreakdown),
      topics,
      questions: full.questions.map((q) => {
        const ans = answers.get(q.id);
        const response = ans?.response ? json<QuestionResponse>(ans.response) : null;
        return {
          attemptQuestionId: q.id,
          order: q.order,
          question: withSnapshotPassage(
            toStudentQuestion(q.questionVersion, q.optionOrder),
            config,
          ),
          response,
          marksAwarded: num(ans?.marksAwarded),
          reveal: toReveal(
            q.questionVersion,
            evaluateAnswer(json<AnswerKey>(q.questionVersion.answerKey), response),
          ),
        };
      }),
      recommendations: await this.resultRecommendations(
        studentId,
        full.student.displayName,
        config.title,
        topics,
      ),
      isPersonalBest: others.length > 0 && others.every((o) => percentage > num(o.percentage)),
    };
  }

  /** Exam-specific advice (topics scored poorly in THIS test) followed by the general engine's picks. */
  private async resultRecommendations(
    studentId: string,
    name: string,
    title: string,
    topics: Breakdown['topics'],
  ): Promise<RecommendationDto[]> {
    const topicRows = await this.prisma.topic.findMany({
      where: { id: { in: topics.map((t) => t.topicId) } },
      select: { id: true, chapterId: true, chapter: { select: { subjectId: true } } },
    });
    const where = new Map(topicRows.map((t) => [t.id, t]));
    const fromExam: RecommendationDto[] = topics
      .filter((t) => t.total >= 2 && t.accuracy < 0.5)
      .sort((a, b) => a.accuracy - b.accuracy || a.topicId.localeCompare(b.topicId))
      .slice(0, 3)
      .map((t) => ({
        kind: 'PRACTICE_TOPIC',
        title: `Practice ${t.title}`,
        reason: `In this test you got ${t.correct} of ${t.total} questions right in ${t.title}. A focused practice set will help.`,
        parentMessage: `In "${title}", ${name} got ${t.correct} of ${t.total} questions right in ${t.title}. More practice here will help.`,
        priority: 95,
        target: {
          topicId: t.topicId,
          chapterId: where.get(t.topicId)?.chapterId,
          subjectId: where.get(t.topicId)?.chapter.subjectId,
        },
        evidence: { attempted: t.total, correct: t.correct, accuracy: t.accuracy },
      }));
    const seen = new Set(fromExam.map((r) => r.target.topicId));
    const general = (await this.analytics.recommendations(studentId)).filter(
      (r) => !r.target.topicId || !seen.has(r.target.topicId),
    );
    return [...fromExam, ...general].slice(0, 5);
  }
}
