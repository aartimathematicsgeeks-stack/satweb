import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { ASSESSMENT, Difficulty } from '@/shared/constants';
import type {
  AssessmentOptionsDto,
  AssessmentResultDto,
  AssessmentStartResponse,
} from '@/shared/types';
import type {
  AnswerKey,
  AssessmentStartInput,
  AssessmentSubmitInput,
  QuestionResponse,
} from '@/shared/validation';
import { EmailService } from '@/server/email/email.service';
import type { LeadPersonal } from '@/server/email/templates';
import { AppError, Errors } from '@/server/http/errors';
import { json, Prisma, PrismaService } from '@/server/db/prisma';
import { DEFAULT_GRADE_LABEL, gradeName } from '@/shared/copy/grade';
import { gradeLabelFor, gradeNameFor } from '../academics/grade-label';
import { SERVABLE_QUESTION } from '../analytics/student-scope.service';
import { randomRng } from '../exams/domain/random';
import type { PracticeCandidate } from '../practice/domain/selection';
import { evaluateAnswer } from '../questions/domain/answer-evaluator';
import {
  QUESTION_VERSION_INCLUDE,
  toReveal,
  toStudentQuestion,
  type QuestionVersionWithRelations,
} from '../questions/domain/question-mapper';
import {
  bandOf,
  breakdownOf,
  focusOf,
  normaliseEmail,
  percentOf,
  selectAssessment,
  strengthsOf,
  type LeadAssessmentBreakdown,
} from './domain/assessment';

/** Shown when an address already took the assessment or belongs to an account. */
export const ASSESSMENT_USED_MESSAGE =
  'This email address has already been used for the free SAT diagnostic. Log in, or create a free account, to keep practicing.';
export const ASSESSMENT_USED_REASON = 'ASSESSMENT_ALREADY_TAKEN';
const NO_QUESTIONS_REASON = 'NO_QUESTIONS';

const OPTIONS_TTL_MS = 10 * 60_000;

/** One stored answer (lead_assessments.answers). */
interface StoredAnswer {
  questionId: string;
  versionId: string;
  response: QuestionResponse | null;
  isCorrect: boolean;
  scoreFraction: number;
}

const VERSION_INCLUDE = {
  ...QUESTION_VERSION_INCLUDE,
  question: {
    select: {
      id: true,
      topic: {
        select: {
          id: true,
          title: true,
          chapter: { select: { subject: { select: { code: true, name: true } } } },
        },
      },
    },
  },
} as const satisfies Prisma.QuestionVersionInclude;
type VersionRow = Prisma.QuestionVersionGetPayload<{ include: typeof VERSION_INCLUDE }>;

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

function sameHash(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

function isUniqueViolation(e: unknown): boolean {
  return e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002';
}

/**
 * The free SAT diagnostic: a parent enters an email, the level (auto-selected when there is only
 * the Digital SAT) and a section or both; the email is saved as a lead before any question is
 * served; the student answers 5, 10 or 15 questions; the results come back at once and by email.
 * One diagnostic per email address, and none for addresses that already have an account (they
 * practice in the app instead).
 */
export class AssessmentService {
  private options: { at: number; value: AssessmentOptionsDto } | null = null;

  constructor(
    private readonly prisma: PrismaService,
    private readonly email: EmailService,
  ) {}

  // ---------------------------------------------------------------- options

  /** Levels, sections and how many questions each level/section has (cached for 10 minutes). */
  async getOptions(countryCode?: string | null): Promise<AssessmentOptionsDto> {
    const value = await this.cachedOptions();
    // Level names: "Digital SAT" for the SAT program (see gradeName), else the country's wording.
    const label = await gradeLabelFor(this.prisma, countryCode);
    return {
      ...value,
      gradeLabel: label,
      grades: value.grades.map((g) => ({ ...g, name: gradeName(g.level, label) })),
    };
  }

  private async cachedOptions(): Promise<AssessmentOptionsDto> {
    if (this.options && Date.now() - this.options.at < OPTIONS_TTL_MS) return this.options.value;
    const [grades, subjects, counts] = await Promise.all([
      this.prisma.grade.findMany({
        where: { isActive: true, level: { gte: 1, lte: 10 } },
        orderBy: { level: 'asc' },
        select: { level: true, name: true },
      }),
      this.prisma.subject.findMany({
        where: { isActive: true },
        orderBy: [{ order: 'asc' }, { name: 'asc' }],
        select: { code: true, name: true },
      }),
      this.prisma.$queryRaw<{ level: number; code: string; n: number }[]>`
        SELECT g.level, s.code, count(*)::int AS n
        FROM questions q
        JOIN topics t ON t.id = q.topic_id
        JOIN chapters c ON c.id = t.chapter_id
        JOIN grades g ON g.id = c.grade_id
        JOIN subjects s ON s.id = c.subject_id
        WHERE q.published_version_id IS NOT NULL AND q.archived_at IS NULL
          AND t.is_active AND c.is_active AND s.is_active AND g.is_active
        GROUP BY g.level, s.code`,
    ]);
    const available: AssessmentOptionsDto['available'] = {};
    for (const r of counts) (available[r.level] ??= {})[r.code] = r.n;
    const value: AssessmentOptionsDto = {
      gradeLabel: DEFAULT_GRADE_LABEL,
      grades,
      // Only subjects that have questions somewhere.
      subjects: subjects.filter((s) => counts.some((r) => r.code === s.code)),
      available,
      questionCounts: [...ASSESSMENT.questionCounts],
    };
    this.options = { at: Date.now(), value };
    return value;
  }

  // ---------------------------------------------------------------- start

  async start(
    input: AssessmentStartInput,
    meta: { ip: string; userAgent?: string; countryCode?: string | null },
  ): Promise<AssessmentStartResponse> {
    const email = normaliseEmail(input.email);
    const mixed = input.subject.toUpperCase() === ASSESSMENT.mixed;
    const [grade, subject] = await Promise.all([
      this.prisma.grade.findFirst({
        where: { level: input.gradeLevel, isActive: true },
        select: { id: true, level: true },
      }),
      mixed
        ? null
        : this.prisma.subject.findFirst({
            where: { code: input.subject, isActive: true },
            select: { id: true, code: true, name: true },
          }),
    ]);
    if (!grade)
      throw Errors.validation('Choose a level', [
        { path: 'gradeLevel', message: 'Choose a level' },
      ]);
    if (!mixed && !subject)
      throw Errors.validation('Choose a section', [
        { path: 'subject', message: 'Choose a section' },
      ]);

    // One diagnostic per address; parents with an account practice in the app.
    const [account, existing] = await Promise.all([
      this.prisma.user.findFirst({
        where: { email: { equals: email, mode: 'insensitive' } },
        select: { id: true },
      }),
      this.prisma.lead.findUnique({
        where: { email },
        select: { id: true, marketingOptIn: true, assessment: { select: { id: true } } },
      }),
    ]);
    if (account || existing?.assessment) throw this.used();

    // Save the lead first: it is kept even if no questions can be served.
    const now = new Date();
    const choice = {
      phone: input.phone,
      gradeLevel: input.gradeLevel,
      subjectCode: subject?.code ?? null,
      countryCode: meta.countryCode ?? null,
      noticeVersion: ASSESSMENT.noticeVersion,
      ipAddress: meta.ip,
      userAgent: meta.userAgent?.slice(0, 500) ?? null,
    };
    const optIn = input.marketingOptIn
      ? { marketingOptIn: true, marketingOptInAt: now, unsubscribedAt: null }
      : { marketingOptIn: false };
    const lead = await this.prisma.lead.upsert({
      where: { email },
      create: { email, ...choice, ...optIn },
      update: {
        ...choice,
        // Keep the original opt-in date when they opt in again.
        ...(input.marketingOptIn && existing?.marketingOptIn ? { marketingOptIn: true } : optIn),
      },
      select: { id: true },
    });

    const candidates = await this.candidates(grade.id, subject?.id ?? null);
    const picked = selectAssessment(candidates, input.questionCount, mixed, randomRng());
    if (!picked.length)
      throw Errors.validation(
        'We don’t have questions for this section yet. Please choose another section.',
        { reason: NO_QUESTIONS_REASON },
      );

    const token = randomBytes(24).toString('base64url');
    let assessmentId: string;
    try {
      const created = await this.prisma.leadAssessment.create({
        data: {
          leadId: lead.id,
          gradeId: grade.id,
          subjectId: subject?.id ?? null,
          questionCount: picked.length,
          questionVersionIds: picked.map((p) => p.versionId),
          tokenHash: hashToken(token),
        },
        select: { id: true },
      });
      assessmentId = created.id;
    } catch (e) {
      if (isUniqueViolation(e)) throw this.used(); // a parallel start won the race
      throw e;
    }

    const versions = await this.versions(picked.map((p) => p.versionId));
    return {
      assessmentId,
      token,
      gradeName: await gradeNameFor(this.prisma, grade.level, meta.countryCode),
      subjectName: subject?.name ?? null,
      questions: versions.map((v) => toStudentQuestion(v)),
    };
  }

  // ---------------------------------------------------------------- submit

  /** Scores the answers once; later calls with the same token return the stored result. */
  async submit(id: string, input: AssessmentSubmitInput): Promise<AssessmentResultDto> {
    const row = await this.prisma.leadAssessment.findUnique({
      where: { id },
      include: {
        grade: { select: { level: true } },
        subject: { select: { code: true, name: true } },
        lead: { select: { id: true, email: true, countryCode: true } },
      },
    });
    if (!row || !sameHash(row.tokenHash, hashToken(input.token)))
      throw Errors.notFound('Assessment');
    const a = {
      ...row,
      grade: {
        level: row.grade.level,
        name: await gradeNameFor(this.prisma, row.grade.level, row.lead.countryCode),
      },
    };

    const versions = await this.versions(a.questionVersionIds);
    if (a.status === 'COMPLETED')
      return this.result(a, versions, json<StoredAnswer[]>(a.answers) ?? []);

    const given = new Map(input.answers.map((x) => [x.questionId, x.response]));
    const answers: StoredAnswer[] = versions.map((v) => {
      const response = given.get(v.questionId) ?? null;
      const ev = evaluateAnswer(json<AnswerKey>(v.answerKey), response);
      return {
        questionId: v.questionId,
        versionId: v.id,
        response,
        isCorrect: ev.isCorrect,
        scoreFraction: ev.scoreFraction,
      };
    });
    const breakdown = this.breakdown(versions, answers);
    const correct = answers.filter((x) => x.isCorrect).length;
    const scorePercent = percentOf(correct, answers.length);

    const completed = await this.prisma.$transaction(async (tx) => {
      const done = await tx.leadAssessment.updateMany({
        where: { id, status: 'IN_PROGRESS' },
        data: {
          status: 'COMPLETED',
          answers: answers as unknown as Prisma.InputJsonValue,
          correctCount: correct,
          scorePercent,
          breakdown: breakdown as unknown as Prisma.InputJsonValue,
          completedAt: new Date(),
        },
      });
      if (!done.count) return false; // a parallel submit finished first
      const personal: LeadPersonal = {
        gradeName: a.grade.name,
        gradeLevel: a.grade.level,
        subjectName: a.subject?.name ?? null,
        subjectCode: a.subject?.code ?? null,
        completed: true,
        correct,
        total: answers.length,
        scorePercent,
        strengths: strengthsOf(breakdown).map((t) => t.title),
        focus: focusOf(breakdown).map((t) => t.title),
      };
      await this.email.enqueue(tx, {
        userId: null,
        leadId: a.lead.id,
        to: a.lead.email,
        template: 'lead-results',
        data: personal,
        dedupeKey: `lead-results:${id}`,
      });
      return true;
    });
    if (!completed) {
      const fresh = await this.prisma.leadAssessment.findUniqueOrThrow({ where: { id } });
      return this.result(a, versions, json<StoredAnswer[]>(fresh.answers) ?? []);
    }
    return this.result(a, versions, answers);
  }

  // ---------------------------------------------------------------- helpers

  private used(): AppError {
    return Errors.conflict(ASSESSMENT_USED_MESSAGE, { reason: ASSESSMENT_USED_REASON });
  }

  private async candidates(
    gradeId: string,
    subjectId: string | null,
  ): Promise<PracticeCandidate[]> {
    const rows = await this.prisma.question.findMany({
      where: {
        ...SERVABLE_QUESTION,
        topic: {
          isActive: true,
          chapter: {
            gradeId,
            isActive: true,
            subject: subjectId ? { id: subjectId, isActive: true } : { isActive: true },
          },
        },
        // A short free assessment draws stand-alone questions only (no passage sets).
        publishedVersion: { passageId: null },
      },
      select: {
        id: true,
        topicId: true,
        publishedVersionId: true,
        publishedVersion: { select: { difficulty: true } },
        topic: { select: { chapterId: true, chapter: { select: { subjectId: true } } } },
      },
    });
    return rows.map((r) => ({
      questionId: r.id,
      versionId: r.publishedVersionId as string,
      topicId: r.topicId,
      chapterId: r.topic.chapterId,
      subjectId: r.topic.chapter.subjectId,
      difficulty: r.publishedVersion?.difficulty ?? Difficulty.EASY,
      lastAttemptAt: null,
    }));
  }

  /** Versions in the given order. */
  private async versions(ids: string[]): Promise<VersionRow[]> {
    const rows = await this.prisma.questionVersion.findMany({
      where: { id: { in: ids } },
      include: VERSION_INCLUDE,
    });
    const byId = new Map(rows.map((r) => [r.id, r]));
    return ids.map((i) => byId.get(i)).filter((r): r is VersionRow => !!r);
  }

  private breakdown(versions: VersionRow[], answers: StoredAnswer[]): LeadAssessmentBreakdown {
    const right = new Map(answers.map((x) => [x.versionId, x.isCorrect]));
    return breakdownOf(
      versions.map((v) => ({
        topicId: v.question.topic.id,
        topicTitle: v.question.topic.title,
        subjectCode: v.question.topic.chapter.subject.code,
        subjectName: v.question.topic.chapter.subject.name,
        isCorrect: right.get(v.id) ?? false,
      })),
    );
  }

  private result(
    a: {
      id: string;
      grade: { level: number; name: string };
      subject: { code: string; name: string } | null;
    },
    versions: VersionRow[],
    answers: StoredAnswer[],
  ): AssessmentResultDto {
    const byVersion = new Map(answers.map((x) => [x.versionId, x]));
    const breakdown = this.breakdown(versions, answers);
    const correct = answers.filter((x) => x.isCorrect).length;
    const scorePercent = percentOf(correct, versions.length);
    return {
      assessmentId: a.id,
      gradeLevel: a.grade.level,
      gradeName: a.grade.name,
      subjectCode: a.subject?.code ?? null,
      subjectName: a.subject?.name ?? null,
      total: versions.length,
      correct,
      scorePercent,
      band: bandOf(scorePercent),
      subjects: breakdown.subjects,
      strengths: strengthsOf(breakdown),
      focus: focusOf(breakdown),
      review: versions.map((v) => {
        const ans = byVersion.get(v.id);
        const ev = { isCorrect: ans?.isCorrect ?? false, scoreFraction: ans?.scoreFraction ?? 0 };
        return {
          question: toStudentQuestion(v as unknown as QuestionVersionWithRelations),
          response: ans?.response ?? null,
          reveal: toReveal(v as unknown as QuestionVersionWithRelations, ev),
        };
      }),
    };
  }
}
