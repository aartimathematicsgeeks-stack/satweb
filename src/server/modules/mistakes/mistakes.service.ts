import { ContentStatus } from '@/shared/constants';
import { REVIEW_STEPS_TO_FIX, type MistakeType, type SelfReportType } from '@/shared/mistakes';
import type {
  MistakeDetail,
  MistakeDiagnosisDto,
  MistakeLeak,
  MistakeListItem,
  MistakePace,
  MistakeSummary,
  Paginated,
  ReviewProgressDto,
} from '@/shared/types';
import type { AnswerKey, QuestionResponse } from '@/shared/validation';
import { splitPassageStem } from '@/features/content/math-markup';
import { Errors } from '@/server/http/errors';
import { paginated, pageArgs } from '@/server/http/pagination';
import { json, Prisma, PrismaService, type Tx } from '@/server/db/prisma';
import { SERVABLE_QUESTION } from '../analytics/student-scope.service';
import { evaluateAnswer } from '../questions/domain/answer-evaluator';
import {
  QUESTION_VERSION_INCLUDE,
  toReveal,
  toStudentQuestion,
} from '../questions/domain/question-mapper';
import {
  diagnose,
  matchTrap,
  retestsOriginal,
  scheduleAfterMiss,
  scheduleAfterReview,
  trapsOf,
} from './domain/diagnose';

const DAY_MS = 86_400_000;
const WINDOW_DAYS = 30;

const LIST_INCLUDE = {
  questionVersion: {
    select: {
      stem: true,
      difficulty: true,
      question: {
        select: {
          topic: {
            select: {
              id: true,
              title: true,
              chapter: {
                select: {
                  id: true,
                  title: true,
                  subject: { select: { id: true, name: true, code: true } },
                },
              },
            },
          },
        },
      },
    },
  },
} as const satisfies Prisma.MistakeInclude;
type MistakeRow = Prisma.MistakeGetPayload<{ include: typeof LIST_INCLUDE }>;

/** The version facts needed to diagnose a miss. */
export interface MissedVersion {
  id: string;
  questionId: string;
  topicId: string;
  answerKey: unknown;
  traps: unknown;
  expectedTimeSec: number;
}

/** Start of the question (not its passage), cut without breaking inline math. */
export function previewOf(stem: string, max = 180): string {
  const { question } = splitPassageStem(stem);
  const flat = question.replace(/\s+/g, ' ').trim();
  if (flat.length <= max) return flat;
  let cut = flat.slice(0, max);
  const space = cut.lastIndexOf(' ');
  if (space > max * 0.6) cut = cut.slice(0, space);
  if ((cut.match(/\$/g) ?? []).length % 2) cut = cut.slice(0, cut.lastIndexOf('$')).trimEnd();
  return `${cut}…`;
}

const effective = (m: { diagnosis: string; selfReport: string | null }) =>
  (m.selfReport ?? m.diagnosis) as MistakeType;

/**
 * Mistake Detective: the error log, the diagnosis of each miss, and the Review Lab schedule.
 * Every miss in practice or a mock test lands here; a spaced series of retests closes it.
 */
export class MistakesService {
  constructor(private readonly prisma: PrismaService) {}

  // ---------------------------------------------------------------- write (inside callers' tx)

  /** A wrong answer: diagnose it and (re)open its error-log entry with a retest due now. */
  async recordMiss(
    tx: Tx,
    input: {
      studentId: string;
      version: MissedVersion;
      response: QuestionResponse | null;
      timeTakenMs: number | null;
      source: 'PRACTICE' | 'EXAM';
      sourceId: string;
      now?: Date;
    },
  ): Promise<MistakeDiagnosisDto> {
    const now = input.now ?? new Date();
    const d = diagnose({
      traps: input.version.traps,
      answerKey: input.version.answerKey as AnswerKey,
      response: input.response,
      timeTakenMs: input.timeTakenMs,
      expectedTimeSec: input.version.expectedTimeSec,
    });
    const schedule = scheduleAfterMiss(now);
    const fresh = {
      questionVersionId: input.version.id,
      topicId: input.version.topicId,
      source: input.source,
      sourceId: input.sourceId,
      response: (input.response ?? Prisma.DbNull) as Prisma.InputJsonValue,
      diagnosis: d.type,
      selfReport: null,
      pace: d.pace,
      timeTakenMs: input.timeTakenMs,
      status: 'OPEN' as const,
      fixedAt: null,
      lastMissedAt: now,
      ...schedule,
    };
    const row = await tx.mistake.upsert({
      where: {
        studentId_questionId: { studentId: input.studentId, questionId: input.version.questionId },
      },
      create: { studentId: input.studentId, questionId: input.version.questionId, ...fresh },
      update: { ...fresh, missCount: { increment: 1 } },
    });
    return {
      mistakeId: row.id,
      type: d.type,
      diagnosis: d.type,
      selfReport: null,
      why: d.trap?.why ?? null,
      pace: d.pace,
      missCount: row.missCount,
      lesson: await this.lessonFor(tx, input.version.topicId),
      reviewStep: row.reviewStep,
      reviewSteps: REVIEW_STEPS_TO_FIX,
      nextReviewAt: row.nextReviewAt.toISOString(),
    };
  }

  /** A Review Lab retest was answered: advance, fix or restart the mistake it retests. */
  async recordReview(
    tx: Tx,
    input: {
      studentId: string;
      mistakeId: string;
      correct: boolean;
      /** True when the retest was the original question (a miss counts as a repeat). */
      original: boolean;
      response: QuestionResponse | null;
      now?: Date;
    },
  ): Promise<ReviewProgressDto | null> {
    const now = input.now ?? new Date();
    const m = await tx.mistake.findFirst({
      where: { id: input.mistakeId, studentId: input.studentId },
    });
    if (!m) return null;
    if (m.status === 'FIXED')
      return {
        mistakeId: m.id,
        correct: input.correct,
        reviewStep: m.reviewStep,
        reviewSteps: REVIEW_STEPS_TO_FIX,
        fixed: true,
        nextReviewAt: null,
      };
    const next = scheduleAfterReview(m.reviewStep, input.correct, now);
    await tx.mistake.update({
      where: { id: m.id },
      data: {
        reviewStep: next.reviewStep,
        nextReviewAt: next.nextReviewAt,
        lastReviewedAt: now,
        ...(next.fixed ? { status: 'FIXED', fixedAt: now } : {}),
        ...(!input.correct && input.original
          ? {
              missCount: { increment: 1 },
              lastMissedAt: now,
              response: (input.response ?? Prisma.DbNull) as Prisma.InputJsonValue,
            }
          : {}),
      },
    });
    return {
      mistakeId: m.id,
      correct: input.correct,
      reviewStep: next.reviewStep,
      reviewSteps: REVIEW_STEPS_TO_FIX,
      fixed: next.fixed,
      nextReviewAt: next.fixed ? null : next.nextReviewAt.toISOString(),
    };
  }

  /** "What went wrong?": the student's own reason replaces the diagnosis. */
  async report(
    studentId: string,
    mistakeId: string,
    type: SelfReportType,
  ): Promise<MistakeDiagnosisDto> {
    const m = await this.prisma.mistake.findFirst({
      where: { id: mistakeId, studentId },
      include: { questionVersion: { select: { traps: true, answerKey: true } } },
    });
    if (!m) throw Errors.notFound('Mistake');
    const row = await this.prisma.mistake.update({
      where: { id: m.id },
      data: { selfReport: type },
    });
    return this.toDiagnosis(row, m.questionVersion, await this.lessonFor(this.prisma, m.topicId));
  }

  // ---------------------------------------------------------------- Review Lab

  /**
   * Questions for a Review Lab session: one per due mistake (oldest due first). Early retests use a
   * fresh question on the same skill, so the student shows the skill and not a remembered answer;
   * the last retest is the original question.
   */
  async planReview(
    studentId: string,
    limit: number,
    now = new Date(),
  ): Promise<{ questionId: string; versionId: string; mistakeId: string }[]> {
    const due = await this.prisma.mistake.findMany({
      where: { studentId, status: 'OPEN', nextReviewAt: { lte: now } },
      orderBy: [{ nextReviewAt: 'asc' }, { lastMissedAt: 'asc' }],
      take: limit,
    });
    if (!due.length) {
      const next = await this.prisma.mistake.findFirst({
        where: { studentId, status: 'OPEN' },
        orderBy: { nextReviewAt: 'asc' },
      });
      throw Errors.conflict(
        next
          ? `No retests are due yet. The next one is due ${next.nextReviewAt.toISOString().slice(0, 10)}.`
          : 'Your error log is empty. Missed questions from practice and mock tests show up here.',
      );
    }
    const used = new Set<string>();
    const picked: { questionId: string; versionId: string; mistakeId: string }[] = [];
    const history = await this.prisma.questionAttempt.groupBy({
      by: ['questionId'],
      where: { studentId, topicId: { in: [...new Set(due.map((m) => m.topicId))] } },
      _max: { createdAt: true },
    });
    const lastSeen = new Map(history.map((h) => [h.questionId, h._max.createdAt?.getTime() ?? 0]));
    const open = new Set(due.map((m) => m.questionId));

    for (const m of due) {
      const original = await this.prisma.question.findFirst({
        where: { id: m.questionId, ...SERVABLE_QUESTION },
        select: { id: true, publishedVersionId: true },
      });
      let choice: { id: string; publishedVersionId: string | null } | null = null;
      if (!retestsOriginal(m.reviewStep)) {
        const siblings = await this.prisma.question.findMany({
          where: { ...SERVABLE_QUESTION, topicId: m.topicId, id: { notIn: [m.questionId] } },
          select: { id: true, publishedVersionId: true },
        });
        const fresh = siblings
          .filter((q) => !used.has(q.id) && !open.has(q.id))
          .sort((a, b) => (lastSeen.get(a.id) ?? 0) - (lastSeen.get(b.id) ?? 0));
        // Among the least recently seen, vary which one comes up.
        const oldest = fresh.filter(
          (q) => (lastSeen.get(q.id) ?? 0) === (lastSeen.get(fresh[0]?.id ?? '') ?? 0),
        );
        choice = oldest[Math.floor(Math.random() * oldest.length)] ?? fresh[0] ?? null;
      }
      if (!choice && original && !used.has(original.id)) choice = original;
      if (!choice?.publishedVersionId) continue;
      used.add(choice.id);
      picked.push({ questionId: choice.id, versionId: choice.publishedVersionId, mistakeId: m.id });
    }
    if (!picked.length)
      throw Errors.conflict('The questions for your due retests are not available right now.');
    return picked;
  }

  /** Whether a retest item is the mistake's original question. */
  async isOriginal(mistakeId: string, questionId: string): Promise<boolean> {
    const m = await this.prisma.mistake.findUnique({
      where: { id: mistakeId },
      select: { questionId: true },
    });
    return m?.questionId === questionId;
  }

  // ---------------------------------------------------------------- read

  async list(
    studentId: string,
    q: { page: number; pageSize: number; status?: 'OPEN' | 'FIXED'; due?: boolean },
    now = new Date(),
  ): Promise<Paginated<MistakeListItem>> {
    const where: Prisma.MistakeWhereInput = {
      studentId,
      ...(q.status ? { status: q.status } : {}),
      ...(q.due ? { status: 'OPEN', nextReviewAt: { lte: now } } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.mistake.findMany({
        where,
        include: LIST_INCLUDE,
        orderBy: [{ status: 'asc' }, { lastMissedAt: 'desc' }],
        ...pageArgs(q),
      }),
      this.prisma.mistake.count({ where }),
    ]);
    return paginated(
      rows.map((r) => this.toListItem(r, now)),
      total,
      q,
    );
  }

  async get(studentId: string, mistakeId: string, now = new Date()): Promise<MistakeDetail> {
    const m = await this.prisma.mistake.findFirst({
      where: { id: mistakeId, studentId },
      include: LIST_INCLUDE,
    });
    if (!m) throw Errors.notFound('Mistake');
    const v = await this.prisma.questionVersion.findUniqueOrThrow({
      where: { id: m.questionVersionId },
      include: QUESTION_VERSION_INCLUDE,
    });
    const response = m.response ? json<QuestionResponse>(m.response) : null;
    const key = json<AnswerKey>(v.answerKey);
    const evaluation = response
      ? evaluateAnswer(key, response)
      : { isCorrect: false, scoreFraction: 0 };
    return {
      ...this.toListItem(m, now),
      question: toStudentQuestion(v),
      response,
      reveal: toReveal(v, evaluation),
      why: matchTrap(trapsOf(v.traps), key, response)?.why ?? null,
      lesson: await this.lessonFor(this.prisma, m.topicId),
    };
  }

  /** Where points leak: misses in the last 30 days by domain and reason, plus review progress. */
  async summary(studentId: string, now = new Date()): Promise<MistakeSummary> {
    const since = new Date(now.getTime() - WINDOW_DAYS * DAY_MS);
    const rows = await this.prisma.mistake.findMany({
      where: { studentId },
      select: {
        status: true,
        diagnosis: true,
        selfReport: true,
        missCount: true,
        nextReviewAt: true,
        lastMissedAt: true,
        fixedAt: true,
        questionVersion: {
          select: {
            question: {
              select: {
                topic: {
                  select: {
                    chapter: {
                      select: {
                        id: true,
                        title: true,
                        order: true,
                        subject: { select: { code: true, name: true } },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });
    const open = rows.filter((r) => r.status === 'OPEN');
    const recent = rows.filter((r) => r.lastMissedAt >= since);
    const byType: Partial<Record<MistakeType, number>> = {};
    const leaks = new Map<string, MistakeLeak & { order: number }>();
    for (const r of recent) {
      const t = effective(r);
      byType[t] = (byType[t] ?? 0) + 1;
      const ch = r.questionVersion.question.topic.chapter;
      const leak =
        leaks.get(ch.id) ??
        leaks
          .set(ch.id, {
            chapterId: ch.id,
            title: ch.title,
            subject: ch.subject,
            misses: 0,
            open: 0,
            byType: {},
            topType: null,
            order: ch.order,
          })
          .get(ch.id)!;
      leak.misses++;
      if (r.status === 'OPEN') leak.open++;
      leak.byType[t] = (leak.byType[t] ?? 0) + 1;
    }
    for (const l of leaks.values())
      l.topType =
        (Object.entries(l.byType).sort((a, b) => b[1] - a[1])[0]?.[0] as MistakeType) ?? null;
    const nextDue = open.map((r) => r.nextReviewAt).sort((a, b) => a.getTime() - b.getTime())[0];
    return {
      windowDays: WINDOW_DAYS,
      open: open.length,
      dueNow: open.filter((r) => r.nextReviewAt <= now).length,
      fixed: rows.length - open.length,
      repeated: rows.filter((r) => r.missCount > 1).length,
      fixedInWindow: rows.filter((r) => r.fixedAt && r.fixedAt >= since).length,
      missesInWindow: recent.length,
      nextDueAt: nextDue ? nextDue.toISOString() : null,
      byType,
      leaks: [...leaks.values()]
        .sort((a, b) => b.misses - a.misses || a.order - b.order)
        .map(({ order: _order, ...l }) => l),
    };
  }

  // ---------------------------------------------------------------- helpers

  private async lessonFor(
    db: Tx | PrismaService,
    topicId: string,
  ): Promise<{ id: string; title: string } | null> {
    return db.lesson.findFirst({
      where: { topicId, status: ContentStatus.PUBLISHED },
      orderBy: { order: 'asc' },
      select: { id: true, title: true },
    });
  }

  private toDiagnosis(
    m: Prisma.MistakeGetPayload<object>,
    v: { traps: unknown; answerKey: unknown },
    lesson: { id: string; title: string } | null,
  ): MistakeDiagnosisDto {
    const response = m.response ? json<QuestionResponse>(m.response) : null;
    return {
      mistakeId: m.id,
      type: effective(m),
      diagnosis: m.diagnosis as MistakeType,
      selfReport: (m.selfReport as MistakeType | null) ?? null,
      why: matchTrap(trapsOf(v.traps), v.answerKey as AnswerKey, response)?.why ?? null,
      pace: (m.pace as MistakePace | null) ?? null,
      missCount: m.missCount,
      lesson,
      reviewStep: m.reviewStep,
      reviewSteps: REVIEW_STEPS_TO_FIX,
      nextReviewAt: m.nextReviewAt.toISOString(),
    };
  }

  private toListItem(r: MistakeRow, now: Date): MistakeListItem {
    const topic = r.questionVersion.question.topic;
    const open = r.status === 'OPEN';
    return {
      id: r.id,
      status: r.status,
      type: effective(r),
      diagnosis: r.diagnosis as MistakeType,
      selfReport: (r.selfReport as MistakeType | null) ?? null,
      pace: (r.pace as MistakePace | null) ?? null,
      source: r.source,
      missCount: r.missCount,
      reviewStep: r.reviewStep,
      reviewSteps: REVIEW_STEPS_TO_FIX,
      nextReviewAt: open ? r.nextReviewAt.toISOString() : null,
      due: open && r.nextReviewAt <= now,
      lastMissedAt: r.lastMissedAt.toISOString(),
      fixedAt: r.fixedAt?.toISOString() ?? null,
      difficulty: r.questionVersion.difficulty,
      preview: previewOf(r.questionVersion.stem),
      topic: { id: topic.id, title: topic.title },
      chapter: { id: topic.chapter.id, title: topic.chapter.title },
      subject: topic.chapter.subject,
    };
  }
}
