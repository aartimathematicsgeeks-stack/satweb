import { createLogger } from '@/server/lib/logger';
import { ActivityType, ExamAttemptStatus, NotificationType } from '@/shared/constants';
import type { AnswerKey, QuestionResponse } from '@/shared/validation';
import { json, num, Prisma, PrismaService, type Tx } from '@/server/db/prisma';
import { examXp } from '../gamification/domain/rules';
import { GamificationService } from '../gamification/gamification.service';
import { NotificationsService } from '../notifications/notifications.service';
import type { MistakesService } from '../mistakes/mistakes.service';
import { readConfig } from './domain/config-snapshot';
import { aggregate, scoreItem } from './domain/exam-scoring';
import { GRACE_MS, isOverdue, timeSpentSec } from './domain/timing';

export const EXAM_TX_OPTS = { maxWait: 10_000, timeout: 30_000 } as const;
const OPEN = [ExamAttemptStatus.IN_PROGRESS, ExamAttemptStatus.PAUSED];
const FINAL = new Set<ExamAttemptStatus>([
  ExamAttemptStatus.SUBMITTED,
  ExamAttemptStatus.AUTO_SUBMITTED,
]);

export interface FinalizeOutcome {
  status: ExamAttemptStatus;
  submittedAt: Date | null;
  submitIdempotencyKey: string | null;
}

/** Locks the attempt row for the rest of the interactive transaction (serialises save/submit/pause). */
export async function lockAttempt(tx: Tx, attemptId: string): Promise<void> {
  await tx.$queryRaw`SELECT id FROM exam_attempts WHERE id = ${attemptId}::uuid FOR UPDATE`;
}

/**
 * Finalises attempts exactly once. Manual submit, the exam-sweep cron (every minute) and lazy
 * enforcement on read/write all funnel through finalize(), which:
 *   1. locks the attempt row (SELECT … FOR UPDATE),
 *   2. moves it out of IN_PROGRESS/PAUSED with a conditional update,
 *   3. scores it with the pinned versions' answer keys and per-attempt marks,
 *   4. records result, rewards, mastery and the parent notification — all in one transaction.
 */
export class ExamFinalizerService {
  private readonly logger = createLogger(ExamFinalizerService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly gamification: GamificationService,
    private readonly notifications: NotificationsService,
    private readonly mistakes: MistakesService,
  ) {}

  /**
   * mode 'SUBMIT': student submits (allowed while IN_PROGRESS or PAUSED; past deadline+grace it
   * is recorded as AUTO_SUBMITTED because time had already run out).
   * mode 'AUTO': only finalises if the attempt is overdue; otherwise a no-op.
   */
  async finalize(
    attemptId: string,
    mode: 'SUBMIT' | 'AUTO',
    submitKey?: string,
  ): Promise<FinalizeOutcome> {
    return this.prisma.$transaction(async (tx) => {
      await lockAttempt(tx, attemptId);
      const a = await tx.examAttempt.findUniqueOrThrow({ where: { id: attemptId } });
      const current: FinalizeOutcome = {
        status: a.status,
        submittedAt: a.submittedAt,
        submitIdempotencyKey: a.submitIdempotencyKey,
      };
      if (FINAL.has(a.status)) return current;
      const now = new Date();
      const overdue = isOverdue(a, now);
      if (mode === 'AUTO' && !overdue) return current;

      const status = overdue ? ExamAttemptStatus.AUTO_SUBMITTED : ExamAttemptStatus.SUBMITTED;
      // Time ran out at the deadline; a manual submit happens now.
      const submittedAt = overdue ? a.deadlineAt : now;
      const remainingAtSubmit =
        a.status === ExamAttemptStatus.PAUSED
          ? (a.remainingMsAtPause ?? 0)
          : Math.max(0, a.deadlineAt.getTime() - submittedAt.getTime());
      const { count } = await tx.examAttempt.updateMany({
        where: { id: attemptId, status: { in: OPEN } },
        data: {
          status,
          submittedAt,
          submitIdempotencyKey: mode === 'SUBMIT' ? (submitKey ?? null) : null,
          pausedAt: null,
          lockVersion: { increment: 1 },
        },
      });
      if (count !== 1) return current; // unreachable under the row lock; kept as a belt-and-braces guard
      const config = readConfig(a.configSnapshot);
      await this.score(
        tx,
        a.id,
        a.studentId,
        config.title,
        config.sections,
        submittedAt,
        timeSpentSec(config.durationSec, remainingAtSubmit),
      );
      return {
        status,
        submittedAt,
        submitIdempotencyKey: mode === 'SUBMIT' ? (submitKey ?? null) : null,
      };
    }, EXAM_TX_OPTS);
  }

  /** Lazily finalises every overdue attempt of a student (cheap no-op when none). */
  async finalizeOverdueForStudent(studentId: string, templateId?: string): Promise<void> {
    const due = await this.prisma.examAttempt.findMany({
      where: {
        studentId,
        status: ExamAttemptStatus.IN_PROGRESS,
        deadlineAt: { lt: new Date() },
        ...(templateId ? { templateId } : {}),
      },
      select: { id: true, status: true, deadlineAt: true, remainingMsAtPause: true },
    });
    const now = new Date();
    for (const a of due) if (isOverdue(a, now)) await this.finalize(a.id, 'AUTO');
  }

  /** exam-sweep cron entry point (src/app/api/cron/exam-sweep). Returns how many attempts were finalised. */
  async sweep(limit = 50): Promise<number> {
    const cutoff = new Date(Date.now() - GRACE_MS);
    const due = await this.prisma.examAttempt.findMany({
      where: { status: ExamAttemptStatus.IN_PROGRESS, deadlineAt: { lt: cutoff } },
      select: { id: true },
      orderBy: { deadlineAt: 'asc' },
      take: limit,
    });
    let n = 0;
    for (const { id } of due) {
      try {
        const out = await this.finalize(id, 'AUTO');
        if (out.status === ExamAttemptStatus.AUTO_SUBMITTED) n++;
      } catch (e) {
        this.logger.error('Auto-submit of exam attempt failed', { attemptId: id, err: e });
      }
    }
    return n;
  }

  private async score(
    tx: Tx,
    attemptId: string,
    studentId: string,
    title: string,
    sections: { id: string; title: string }[],
    submittedAt: Date,
    timeSpent: number,
  ): Promise<void> {
    const aqs = await tx.examAttemptQuestion.findMany({
      where: { attemptId },
      include: {
        questionVersion: {
          select: { id: true, answerKey: true, traps: true, expectedTimeSec: true },
        },
        answer: true,
      },
      orderBy: { order: 'asc' },
    });
    const scored = aqs.map((q) =>
      scoreItem({
        attemptQuestionId: q.id,
        sectionId: q.sectionId,
        subjectId: q.subjectId,
        topicId: q.topicId,
        marks: num(q.marks),
        negativeMarks: num(q.negativeMarks),
        answerKey: json<AnswerKey>(q.questionVersion.answerKey),
        response: q.answer?.response ? json<QuestionResponse>(q.answer.response) : null,
      }),
    );
    for (const s of scored) {
      const row = aqs.find((q) => q.id === s.attemptQuestionId)?.answer;
      if (row)
        await tx.examAnswer.update({
          where: { id: row.id },
          data: { isCorrect: s.evaluation.isCorrect, marksAwarded: s.marksAwarded },
        });
    }
    const topics = await tx.topic.findMany({
      where: { id: { in: [...new Set(scored.map((s) => s.topicId))] } },
      select: { id: true, title: true },
    });
    const subjects = await tx.subject.findMany({
      where: { id: { in: [...new Set(scored.map((s) => s.subjectId))] } },
      select: { id: true, name: true },
    });
    const b = aggregate(
      scored,
      sections,
      new Map(subjects.map((s) => [s.id, s.name])),
      new Map(topics.map((t) => [t.id, t.title])),
    );
    await tx.examResult.create({
      data: {
        attemptId,
        score: b.score,
        maxScore: b.maxScore,
        percentage: b.percentage,
        correct: b.correct,
        incorrect: b.incorrect,
        unanswered: b.unanswered,
        timeSpentSec: timeSpent,
        sectionBreakdown: b.sections as unknown as Prisma.InputJsonValue,
        subjectBreakdown: b.subjects as unknown as Prisma.InputJsonValue,
        topicBreakdown: b.topics as unknown as Prisma.InputJsonValue,
      },
    });

    // Mistake Detective: every answered-but-wrong question goes to the error log (no per-question
    // timing in a mock, so the diagnosis comes from the chosen answer).
    for (const s of scored.filter((x) => x.answered && !x.evaluation.isCorrect)) {
      const q = aqs.find((x) => x.id === s.attemptQuestionId)!;
      await this.mistakes.recordMiss(tx, {
        studentId,
        version: { ...q.questionVersion, questionId: q.questionId, topicId: q.topicId },
        response: q.answer?.response ? json<QuestionResponse>(q.answer.response) : null,
        timeTakenMs: null,
        source: 'EXAM',
        sourceId: attemptId,
        now: submittedAt,
      });
    }

    // Learning signals: answered questions feed topic mastery and the daily topic rollup.
    for (const s of scored.filter((x) => x.answered))
      await this.gamification.updateTopicMastery(
        tx,
        studentId,
        s.topicId,
        s.evaluation.scoreFraction,
        0,
        submittedAt,
      );
    const progress = await this.gamification.ensureProgress(tx, studentId);
    if (progress.bestExamPercent === null || b.percentage > num(progress.bestExamPercent))
      await tx.studentProgress.update({
        where: { studentId_gradeId: { studentId, gradeId: progress.gradeId } },
        data: { bestExamPercent: b.percentage },
      });
    const xp = await this.gamification.awardXp(
      tx,
      studentId,
      examXp(b.percentage),
      'exam_submitted',
      'EXAM',
      attemptId,
    );
    const answered = scored.filter((x) => x.answered).length;
    await this.gamification.recordActivity(tx, {
      studentId,
      type: ActivityType.EXAM_SUBMITTED,
      title: `Completed ${title}`,
      entityId: attemptId,
      detail: `Scored ${b.score}/${b.maxScore} (${b.percentage}%)`,
      durationSec: timeSpent,
      xp,
      counters: { examsCompleted: 1, questionsAttempted: answered, questionsCorrect: b.correct },
    });
    await this.gamification.evaluateAchievements(tx, studentId);
    const student = await tx.studentProfile.findUnique({
      where: { id: studentId },
      select: { displayName: true },
    });
    const name = student?.displayName ?? 'Your student';
    await this.notifications.notifyParentsOfStudent(
      studentId,
      {
        type: NotificationType.EXAM_COMPLETED,
        title: `${name} finished a mock test`,
        body: `${name} completed "${title}" and scored ${b.score}/${b.maxScore} (${b.percentage}%): ${b.correct} correct, ${b.incorrect} incorrect, ${b.unanswered} unanswered.`,
        dedupeKey: `exam:${attemptId}`,
      },
      tx,
    );
  }
}
