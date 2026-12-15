import { ContentStatus, ExamAttemptStatus, FeatureKey, FREE_TIER } from '@/shared/constants';
import type { ExamListItem, ExamTemplateDetail } from '@/shared/types';
import { localDate } from '@/server/lib/dates';
import { FeatureFlagsService } from '@/server/flags/feature-flags.service';
import { Errors } from '@/server/http/errors';
import { num, PrismaService, type Prisma } from '@/server/db/prisma';
import { StudentScopeService } from '../analytics/student-scope.service';
import { EntitlementsService } from '../billing/entitlements.service';
import { ExamFinalizerService } from './exam-finalizer.service';
import { TEMPLATE_STRUCTURE_INCLUDE, type TemplateWithStructure } from './exam-pool.service';

const ATTEMPT_SUMMARY = {
  id: true,
  templateId: true,
  status: true,
  result: { select: { percentage: true } },
} as const;
const OPEN = [ExamAttemptStatus.IN_PROGRESS, ExamAttemptStatus.PAUSED];
const FINAL = [ExamAttemptStatus.SUBMITTED, ExamAttemptStatus.AUTO_SUBMITTED];

export function templateTotals(t: TemplateWithStructure) {
  let totalQuestions = 0;
  let totalMarks = 0;
  let hasNegativeMarking = false;
  for (const s of t.sections)
    for (const r of s.rules) {
      const n = r.questionId ? 1 : r.count;
      totalQuestions += n;
      totalMarks += n * num(r.marksPerQuestion);
      if (num(r.negativeMarksPerQuestion) > 0) hasNegativeMarking = true;
    }
  return { totalQuestions, totalMarks: Math.round(totalMarks * 100) / 100, hasNegativeMarking };
}

export interface ExamAccessContext {
  hasMockEntitlement: boolean;
  /** Attempts of non-free templates started this calendar month (student-local). */
  paidAttemptsThisMonth: number;
}

/**
 * Student-facing exam catalogue: published templates for the student's grade, with
 * entitlement-aware `accessible`:
 *   template.isFree  OR  parent holds exams.mock  OR  fewer than FREE_TIER.mockExamsPerMonth
 *   attempts at non-free mocks this month.
 */
export class ExamCatalogService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scopes: StudentScopeService,
    private readonly entitlements: EntitlementsService,
    private readonly flags: FeatureFlagsService,
    private readonly finalizer: ExamFinalizerService,
  ) {}

  async assertEnabled(): Promise<void> {
    if (!(await this.flags.isEnabled('exams.enabled'))) throw Errors.featureDisabled('Mock exams');
  }

  async accessContext(studentId: string, timezone: string): Promise<ExamAccessContext> {
    const hasMockEntitlement = await this.entitlements.studentHasFeature(
      studentId,
      FeatureKey.MOCK_EXAMS,
    );
    if (hasMockEntitlement) return { hasMockEntitlement, paidAttemptsThisMonth: 0 };
    const now = new Date();
    const month = localDate(now, timezone).slice(0, 7);
    const recent = await this.prisma.examAttempt.findMany({
      where: {
        studentId,
        assignmentId: null,
        template: { isFree: false },
        startedAt: { gte: new Date(now.getTime() - 32 * 86_400_000) },
      },
      select: { startedAt: true },
    });
    return {
      hasMockEntitlement,
      paidAttemptsThisMonth: recent.filter(
        (r) => localDate(r.startedAt, timezone).slice(0, 7) === month,
      ).length,
    };
  }

  isAccessible(t: { isFree: boolean }, ctx: ExamAccessContext): boolean {
    return (
      t.isFree || ctx.hasMockEntitlement || ctx.paidAttemptsThisMonth < FREE_TIER.mockExamsPerMonth
    );
  }

  async list(
    studentId: string,
    opts: { onlyUnattempted?: boolean; take?: number } = {},
  ): Promise<ExamListItem[]> {
    await this.assertEnabled();
    const student = await this.scopes.student(studentId);
    await this.finalizer.finalizeOverdueForStudent(studentId);
    const templates = await this.prisma.examTemplate.findMany({
      where: {
        gradeId: student.gradeId,
        status: ContentStatus.PUBLISHED,
        assignmentOnly: false,
        ...(opts.onlyUnattempted ? { attempts: { none: { studentId, assignmentId: null } } } : {}),
      },
      include: TEMPLATE_STRUCTURE_INCLUDE,
      orderBy: [{ isFree: 'desc' }, { title: 'asc' }],
      take: opts.take,
    });
    const ctx = await this.accessContext(studentId, student.timezone);
    // One query for the student's attempts at every listed paper (not one per paper: production's
    // pooled database has only a few connections per instance).
    const attempts = templates.length
      ? await this.prisma.examAttempt.findMany({
          where: {
            studentId,
            assignmentId: null,
            templateId: { in: templates.map((t) => t.id) },
          },
          select: ATTEMPT_SUMMARY,
          orderBy: { startedAt: 'desc' },
        })
      : [];
    return templates.map((t) =>
      this.listItem(
        t,
        ctx,
        attempts.filter((a) => a.templateId === t.id),
      ),
    );
  }

  async detail(studentId: string, templateId: string): Promise<ExamTemplateDetail> {
    await this.assertEnabled();
    const student = await this.scopes.student(studentId);
    const t = await this.publishedForStudent(templateId, student.gradeId);
    await this.finalizer.finalizeOverdueForStudent(studentId, templateId);
    const item = await this.toListItem(
      studentId,
      t,
      await this.accessContext(studentId, student.timezone),
    );
    return {
      ...item,
      instructions: t.instructions,
      pausePolicy: t.pausePolicy,
      sections: t.sections.map((s) => {
        let questionCount = 0;
        let marks = 0;
        let negativeMarks = 0;
        for (const r of s.rules) {
          const n = r.questionId ? 1 : r.count;
          questionCount += n;
          marks += n * num(r.marksPerQuestion);
          negativeMarks = Math.max(negativeMarks, num(r.negativeMarksPerQuestion));
        }
        return {
          id: s.id,
          title: s.title,
          subjectName: s.subject?.name ?? null,
          questionCount,
          marks: Math.round(marks * 100) / 100,
          negativeMarks,
        };
      }),
    };
  }

  async publishedForStudent(templateId: string, gradeId: string): Promise<TemplateWithStructure> {
    const t = await this.prisma.examTemplate.findFirst({
      where: { id: templateId, gradeId, status: ContentStatus.PUBLISHED, assignmentOnly: false },
      include: TEMPLATE_STRUCTURE_INCLUDE,
    });
    if (!t) throw Errors.notFound('Exam');
    return t;
  }

  private async toListItem(
    studentId: string,
    t: TemplateWithStructure,
    ctx: ExamAccessContext,
  ): Promise<ExamListItem> {
    const attempts = await this.prisma.examAttempt.findMany({
      where: { studentId, templateId: t.id, assignmentId: null },
      select: ATTEMPT_SUMMARY,
      orderBy: { startedAt: 'desc' },
    });
    return this.listItem(t, ctx, attempts);
  }

  /** A list item from the student's attempts at this paper, newest first. */
  private listItem(
    t: TemplateWithStructure,
    ctx: ExamAccessContext,
    attempts: Prisma.ExamAttemptGetPayload<{ select: typeof ATTEMPT_SUMMARY }>[],
  ): ExamListItem {
    const open = attempts.find((a) => OPEN.includes(a.status as (typeof OPEN)[number]));
    const finals = attempts.filter(
      (a) => FINAL.includes(a.status as (typeof FINAL)[number]) && a.result,
    );
    const totals = templateTotals(t);
    return {
      id: t.id,
      title: t.title,
      description: t.description,
      examination: t.examination,
      durationMinutes: Math.round(t.durationSec / 60),
      ...totals,
      isFree: t.isFree,
      accessible: Boolean(open) || this.isAccessible(t, ctx),
      attemptsUsed: attempts.length,
      maxAttempts: t.maxAttempts,
      inProgressAttemptId: open?.id ?? null,
      bestScorePercent: finals.length
        ? Math.max(...finals.map((a) => num(a.result?.percentage)))
        : null,
    };
  }
}
