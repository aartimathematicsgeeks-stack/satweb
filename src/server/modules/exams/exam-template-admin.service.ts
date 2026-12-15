import { ContentEntityType, ContentStatus } from '@/shared/constants';
import type {
  AdminExamTemplateDetail,
  AdminExamTemplateListItem,
  ExamTemplatePreview,
  Paginated,
} from '@/shared/types';
import type {
  ContentTransitionInput,
  ExamStructureInput,
  ExamTemplateInput,
} from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { Errors } from '@/server/http/errors';
import { paginated, pageArgs } from '@/server/http/pagination';
import { num, Prisma, PrismaService, type Tx } from '@/server/db/prisma';
import { ContentWorkflowService } from '../content/content-workflow.service';
import { templateTotals } from './exam-catalog.service';
import { EXAM_TX_OPTS } from './exam-finalizer.service';
import {
  allowedRuleGradeLevels,
  describeRule,
  ExamPoolService,
  rulePassageSets,
  TEMPLATE_STRUCTURE_INCLUDE,
  type TemplateWithStructure,
} from './exam-pool.service';

export interface TemplateListQuery {
  page: number;
  pageSize: number;
  q?: string;
  status?: ContentStatus;
  gradeId?: string;
}

/** Statuses whose content was reviewed/published: editing them sends the template back to DRAFT. */
const REVIEWED = new Set<ContentStatus>([
  ContentStatus.PENDING_REVIEW,
  ContentStatus.APPROVED,
  ContentStatus.PUBLISHED,
]);

/**
 * Exam template CMS. Running attempts are unaffected by any edit: they read their frozen
 * configSnapshot and version-pinned questions only.
 */
export class ExamTemplateAdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pools: ExamPoolService,
    private readonly workflow: ContentWorkflowService,
    private readonly audit: AuditService,
  ) {}

  async list(q: TemplateListQuery): Promise<Paginated<AdminExamTemplateListItem>> {
    const where: Prisma.ExamTemplateWhereInput = {
      assignmentOnly: false,
      ...(q.status ? { status: q.status } : {}),
      ...(q.gradeId ? { gradeId: q.gradeId } : {}),
      ...(q.q ? { title: { contains: q.q, mode: 'insensitive' } } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.examTemplate.findMany({
        where,
        include: TEMPLATE_STRUCTURE_INCLUDE,
        orderBy: { updatedAt: 'desc' },
        ...pageArgs(q),
      }),
      this.prisma.examTemplate.count({ where }),
    ]);
    return paginated(
      rows.map((t) => this.toListItem(t)),
      total,
      q,
    );
  }

  async get(principal: UserPrincipal, id: string): Promise<AdminExamTemplateDetail> {
    return this.toDetail(principal, await this.load(id));
  }

  async create(
    principal: UserPrincipal,
    input: ExamTemplateInput,
  ): Promise<AdminExamTemplateDetail> {
    await this.assertRefs(input.gradeId, input.examinationId ?? null);
    const t = await this.prisma.examTemplate.create({
      data: {
        title: input.title,
        description: input.description ?? null,
        instructions: input.instructions ?? null,
        examinationId: input.examinationId ?? null,
        gradeId: input.gradeId,
        durationSec: input.durationMinutes * 60,
        pausePolicy: input.pausePolicy,
        maxPauses: input.pausePolicy === 'ALLOW_PAUSE' ? input.maxPauses : 0,
        shuffleQuestions: input.shuffleQuestions,
        shuffleOptions: input.shuffleOptions,
        maxAttempts: input.maxAttempts ?? null,
        isFree: input.isFree,
        createdById: principal.userId,
      },
    });
    await this.audit.record(principal, {
      action: 'exam_template.create',
      entityType: 'EXAM_TEMPLATE',
      entityId: t.id,
    });
    return this.get(principal, t.id);
  }

  async update(
    principal: UserPrincipal,
    id: string,
    input: Partial<ExamTemplateInput>,
  ): Promise<AdminExamTemplateDetail> {
    const current = await this.load(id);
    if (current.status === ContentStatus.ARCHIVED)
      throw Errors.conflict('Restore this template to draft before editing it');
    if (input.gradeId !== undefined || input.examinationId !== undefined)
      await this.assertRefs(
        input.gradeId ?? current.gradeId,
        input.examinationId === undefined ? current.examinationId : input.examinationId,
      );
    if (
      input.gradeId &&
      input.gradeId !== current.gradeId &&
      current.sections.some((s) => s.rules.some((r) => r.chapterId || r.topicId))
    )
      throw Errors.validation(
        'Changing the grade would invalidate chapter/topic rules. Replace the structure first.',
      );
    const pausePolicy = input.pausePolicy ?? current.pausePolicy;
    await this.prisma.$transaction(async (tx) => {
      await tx.examTemplate.update({
        where: { id },
        data: {
          title: input.title,
          description: input.description,
          instructions: input.instructions,
          examinationId: input.examinationId,
          gradeId: input.gradeId,
          durationSec: input.durationMinutes !== undefined ? input.durationMinutes * 60 : undefined,
          pausePolicy: input.pausePolicy,
          maxPauses: pausePolicy === 'ALLOW_PAUSE' ? (input.maxPauses ?? current.maxPauses) : 0,
          shuffleQuestions: input.shuffleQuestions,
          shuffleOptions: input.shuffleOptions,
          maxAttempts: input.maxAttempts,
          isFree: input.isFree,
        },
      });
      await this.backToDraft(tx, principal, current, 'Settings edited');
    }, EXAM_TX_OPTS);
    await this.audit.record(principal, {
      action: 'exam_template.update',
      entityType: 'EXAM_TEMPLATE',
      entityId: id,
    });
    return this.get(principal, id);
  }

  async replaceStructure(
    principal: UserPrincipal,
    id: string,
    input: ExamStructureInput,
  ): Promise<AdminExamTemplateDetail> {
    const current = await this.load(id);
    if (current.status === ContentStatus.ARCHIVED)
      throw Errors.conflict('Restore this template to draft before editing it');
    await this.validateStructure(current.gradeId, input);
    await this.prisma.$transaction(async (tx) => {
      // Attempts keep their own copy of section titles (configSnapshot) and pinned questions,
      // so replacing the structure never changes a running or finished attempt.
      await tx.examTemplateSection.deleteMany({ where: { templateId: id } });
      for (const [si, s] of input.sections.entries()) {
        await tx.examTemplateSection.create({
          data: {
            ...(s.id ? { id: s.id } : {}),
            templateId: id,
            title: s.title,
            subjectId: s.subjectId ?? null,
            instructions: s.instructions ?? null,
            order: si,
            rules: {
              create: s.rules.map((r, ri) => ({
                ...(r.id ? { id: r.id } : {}),
                chapterId: r.chapterId ?? null,
                topicId: r.topicId ?? null,
                questionId: r.questionId ?? null,
                difficulty: r.difficulty ?? null,
                questionType: r.questionType ?? null,
                count: r.questionId ? 1 : r.count,
                marksPerQuestion: r.marksPerQuestion,
                negativeMarksPerQuestion: r.negativeMarksPerQuestion,
                passageSets: r.questionId ? null : (r.passageSets ?? null),
                questionsPerPassage: r.questionId ? null : (r.questionsPerPassage ?? null),
                order: ri,
              })),
            },
          },
        });
      }
      await this.backToDraft(tx, principal, current, 'Structure edited');
    }, EXAM_TX_OPTS);
    await this.audit.record(principal, {
      action: 'exam_template.structure',
      entityType: 'EXAM_TEMPLATE',
      entityId: id,
      metadata: { sections: input.sections.length },
    });
    return this.get(principal, id);
  }

  async preview(id: string): Promise<ExamTemplatePreview> {
    return this.buildPreview(await this.load(id));
  }

  async transition(
    principal: UserPrincipal,
    id: string,
    input: ContentTransitionInput,
  ): Promise<AdminExamTemplateDetail> {
    const t = await this.load(id);
    this.workflow.assertTransition(principal, t.status, input.to);
    const publishing = input.to === ContentStatus.PUBLISHED;
    if (publishing) {
      const preview = await this.buildPreview(t);
      if (!preview.isValid)
        throw Errors.conflict(
          'This template cannot be published until every rule has enough questions',
          { preview },
        );
    }
    await this.prisma.$transaction(async (tx) => {
      const { count } = await tx.examTemplate.updateMany({
        where: { id, status: t.status },
        data: {
          status: input.to,
          ...(publishing ? { version: { increment: 1 }, publishedAt: new Date() } : {}),
        },
      });
      if (count !== 1)
        throw Errors.conflict('This template was changed by someone else. Reload and try again.');
      await this.workflow.recordReview(tx, {
        principal,
        entityType: ContentEntityType.EXAM_TEMPLATE,
        entityId: id,
        version: publishing ? t.version + 1 : t.version,
        from: t.status,
        to: input.to,
        comment: input.comment,
      });
    }, EXAM_TX_OPTS);
    return this.get(principal, id);
  }

  async remove(principal: UserPrincipal, id: string): Promise<void> {
    const t = await this.load(id);
    if (t.status === ContentStatus.PUBLISHED)
      throw Errors.conflict('Archive a published template instead of deleting it');
    const attempts = await this.prisma.examAttempt.count({ where: { templateId: id } });
    if (attempts > 0)
      throw Errors.conflict(
        'This template has student attempts; archive it instead of deleting it',
      );
    if (await this.prisma.assignment.count({ where: { templateId: id } }))
      throw Errors.conflict('A teacher assignment uses this template; archive it instead');
    await this.prisma.examTemplate.delete({ where: { id } });
    await this.audit.record(principal, {
      action: 'exam_template.delete',
      entityType: 'EXAM_TEMPLATE',
      entityId: id,
      metadata: { title: t.title },
    });
  }

  // ---------------------------------------------------------------- helpers
  private async load(id: string): Promise<TemplateWithStructure> {
    const t = await this.prisma.examTemplate.findUnique({
      where: { id },
      include: TEMPLATE_STRUCTURE_INCLUDE,
    });
    if (!t || t.assignmentOnly) throw Errors.notFound('Exam template');
    return t;
  }

  /** Reviewed content that is edited must be reviewed again (published → draft takes it offline for new attempts only). */
  private async backToDraft(
    tx: Tx,
    principal: UserPrincipal,
    t: TemplateWithStructure,
    comment: string,
  ): Promise<void> {
    if (!REVIEWED.has(t.status)) return;
    await tx.examTemplate.update({ where: { id: t.id }, data: { status: ContentStatus.DRAFT } });
    await this.workflow.recordReview(tx, {
      principal,
      entityType: ContentEntityType.EXAM_TEMPLATE,
      entityId: t.id,
      version: t.version,
      from: t.status,
      to: ContentStatus.DRAFT,
      comment,
    });
  }

  private async assertRefs(gradeId: string, examinationId: string | null): Promise<void> {
    if (!(await this.prisma.grade.findUnique({ where: { id: gradeId }, select: { id: true } })))
      throw Errors.validation('Unknown grade');
    if (
      examinationId &&
      !(await this.prisma.examination.findUnique({
        where: { id: examinationId },
        select: { id: true },
      }))
    )
      throw Errors.validation('Unknown examination');
  }

  private async validateStructure(gradeId: string, input: ExamStructureInput): Promise<void> {
    const problems: { path: string; message: string }[] = [];
    const rules = input.sections.flatMap((s, si) => s.rules.map((r, ri) => ({ s, si, r, ri })));
    const chapterIds = [...new Set(rules.flatMap(({ r }) => (r.chapterId ? [r.chapterId] : [])))];
    const topicIds = [...new Set(rules.flatMap(({ r }) => (r.topicId ? [r.topicId] : [])))];
    const questionIds = [
      ...new Set(rules.flatMap(({ r }) => (r.questionId ? [r.questionId] : []))),
    ];
    const subjectIds = [
      ...new Set(input.sections.flatMap((s) => (s.subjectId ? [s.subjectId] : []))),
    ];
    const [grade, chapters, topics, questions, subjects] = await Promise.all([
      this.prisma.grade.findUniqueOrThrow({ where: { id: gradeId }, select: { level: true } }),
      this.prisma.chapter.findMany({
        where: { id: { in: chapterIds } },
        select: { id: true, subjectId: true, grade: { select: { level: true } } },
      }),
      this.prisma.topic.findMany({
        where: { id: { in: topicIds } },
        select: {
          id: true,
          chapterId: true,
          chapter: { select: { subjectId: true, grade: { select: { level: true } } } },
        },
      }),
      this.prisma.question.findMany({ where: { id: { in: questionIds } }, select: { id: true } }),
      this.prisma.subject.findMany({ where: { id: { in: subjectIds } }, select: { id: true } }),
    ]);
    const ch = new Map(chapters.map((c) => [c.id, c]));
    const tp = new Map(topics.map((t) => [t.id, t]));
    const qs = new Set(questions.map((q) => q.id));
    const sj = new Set(subjects.map((s) => s.id));
    // Chapter/topic rules may use this grade or the previous one (papers that mix in last year's syllabus).
    const levels = allowedRuleGradeLevels(grade.level);
    const gradeOk = (level: number) => levels.includes(level);
    const gradeMessage = "is not in this template's grade or the previous grade";
    input.sections.forEach((s, si) => {
      if (s.subjectId && !sj.has(s.subjectId))
        problems.push({ path: `sections.${si}.subjectId`, message: 'Unknown subject' });
    });
    const pinned = new Set<string>();
    for (const { s, si, r, ri } of rules) {
      const path = `sections.${si}.rules.${ri}`;
      const sets = r.passageSets ?? null;
      const perPassage = r.questionsPerPassage ?? null;
      if ((sets === null) !== (perPassage === null))
        problems.push({
          path: `${path}.passageSets`,
          message: 'A passage-set rule needs both the number of passages and questions per passage',
        });
      else if (sets !== null && perPassage !== null) {
        if (r.questionId)
          problems.push({
            path: `${path}.passageSets`,
            message: 'A pinned question rule cannot draw passage sets',
          });
        else if (r.count !== sets * perPassage)
          problems.push({
            path: `${path}.count`,
            message: `A passage-set rule's count must be passages × questions per passage (${sets * perPassage})`,
          });
      }
      if (r.questionId) {
        if (r.count !== 1)
          problems.push({
            path: `${path}.count`,
            message: 'A pinned question rule must have count 1',
          });
        if (!qs.has(r.questionId))
          problems.push({ path: `${path}.questionId`, message: 'Unknown question' });
        if (pinned.has(r.questionId))
          problems.push({
            path: `${path}.questionId`,
            message: 'The same question is pinned twice',
          });
        pinned.add(r.questionId);
        continue;
      }
      if (r.chapterId) {
        const c = ch.get(r.chapterId);
        if (!c) problems.push({ path: `${path}.chapterId`, message: 'Unknown chapter' });
        else {
          if (!gradeOk(c.grade.level))
            problems.push({ path: `${path}.chapterId`, message: `Chapter ${gradeMessage}` });
          if (s.subjectId && c.subjectId !== s.subjectId)
            problems.push({
              path: `${path}.chapterId`,
              message: "Chapter is not in the section's subject",
            });
        }
      }
      if (r.topicId) {
        const t = tp.get(r.topicId);
        if (!t) problems.push({ path: `${path}.topicId`, message: 'Unknown topic' });
        else {
          if (r.chapterId && t.chapterId !== r.chapterId)
            problems.push({
              path: `${path}.topicId`,
              message: 'Topic is not in the selected chapter',
            });
          if (!gradeOk(t.chapter.grade.level))
            problems.push({ path: `${path}.topicId`, message: `Topic ${gradeMessage}` });
          if (s.subjectId && t.chapter.subjectId !== s.subjectId)
            problems.push({
              path: `${path}.topicId`,
              message: "Topic is not in the section's subject",
            });
        }
      }
    }
    if (problems.length) throw Errors.validation('The exam structure is invalid', problems);
  }

  private async buildPreview(t: TemplateWithStructure): Promise<ExamTemplatePreview> {
    const analysis = await this.pools.analyse(t);
    const chapterIds = t.sections.flatMap((s) =>
      s.rules.flatMap((r) => (r.chapterId ? [r.chapterId] : [])),
    );
    const topicIds = t.sections.flatMap((s) =>
      s.rules.flatMap((r) => (r.topicId ? [r.topicId] : [])),
    );
    const [chapters, topics] = await Promise.all([
      this.prisma.chapter.findMany({
        where: { id: { in: chapterIds } },
        select: { id: true, title: true },
      }),
      this.prisma.topic.findMany({
        where: { id: { in: topicIds } },
        select: { id: true, title: true },
      }),
    ]);
    const names = {
      chapters: new Map(chapters.map((c) => [c.id, c.title])),
      topics: new Map(topics.map((x) => [x.id, x.title])),
    };
    const shortageRules = new Set(analysis.shortages.map((s) => s.ruleId));
    const warnings: string[] = [];
    if (!t.sections.length || !analysis.specs.length)
      warnings.push('The template has no sections or rules yet.');
    const sections = t.sections.map((s) => ({
      sectionId: s.id,
      title: s.title,
      rules: s.rules.map((r) => {
        const requested = r.questionId ? 1 : r.count;
        const available = analysis.perRule.get(r.id) ?? 0;
        const sets = rulePassageSets(r);
        return {
          ruleId: r.id,
          description: describeRule(r, s, names),
          requested,
          available,
          ok: available >= requested && !shortageRules.has(r.id),
          passages: sets
            ? {
                requested: sets.passageSets,
                available: analysis.perRulePassages.get(r.id) ?? 0,
              }
            : null,
        };
      }),
    }));
    const overlapping = sections
      .flatMap((s) => s.rules)
      .filter((r) => r.available >= r.requested && shortageRules.has(r.ruleId));
    if (overlapping.length)
      warnings.push(
        'Some rules draw from overlapping pools; together they need more distinct questions than are available.',
      );
    for (const s of sections)
      for (const r of s.rules)
        if (r.available < r.requested)
          warnings.push(
            r.passages
              ? `"${s.title}": ${r.description} (only ${r.passages.available} passage${r.passages.available === 1 ? '' : 's'} with enough questions).`
              : `"${s.title}": ${r.description} (only ${r.available} available).`,
          );
    const totals = templateTotals(t);
    if (t.durationSec < totals.totalQuestions * 30)
      warnings.push('The duration allows less than 30 seconds per question.');
    return {
      templateId: t.id,
      totalQuestions: totals.totalQuestions,
      totalMarks: totals.totalMarks,
      durationMinutes: Math.round(t.durationSec / 60),
      isValid: analysis.specs.length > 0 && analysis.shortages.length === 0,
      sections,
      difficultyDistribution: analysis.distribution,
      warnings,
    };
  }

  private toListItem(t: TemplateWithStructure): AdminExamTemplateListItem {
    const totals = templateTotals(t);
    return {
      id: t.id,
      title: t.title,
      status: t.status,
      grade: t.grade,
      examination: t.examination ? { id: t.examination.id, code: t.examination.code } : null,
      durationMinutes: Math.round(t.durationSec / 60),
      totalQuestions: totals.totalQuestions,
      totalMarks: totals.totalMarks,
      version: t.version,
      updatedAt: t.updatedAt.toISOString(),
    };
  }

  private toDetail(principal: UserPrincipal, t: TemplateWithStructure): AdminExamTemplateDetail {
    return {
      ...this.toListItem(t),
      description: t.description,
      instructions: t.instructions,
      examinationId: t.examinationId,
      gradeId: t.gradeId,
      pausePolicy: t.pausePolicy,
      maxPauses: t.maxPauses,
      shuffleQuestions: t.shuffleQuestions,
      shuffleOptions: t.shuffleOptions,
      maxAttempts: t.maxAttempts,
      isFree: t.isFree,
      sections: t.sections.map((s) => ({
        id: s.id,
        title: s.title,
        subjectId: s.subjectId,
        instructions: s.instructions,
        order: s.order,
        rules: s.rules.map((r) => ({
          id: r.id,
          chapterId: r.chapterId,
          topicId: r.topicId,
          questionId: r.questionId,
          difficulty: r.difficulty,
          questionType: r.questionType,
          count: r.count,
          marksPerQuestion: num(r.marksPerQuestion),
          negativeMarksPerQuestion: num(r.negativeMarksPerQuestion),
          passageSets: r.passageSets,
          questionsPerPassage: r.questionsPerPassage,
        })),
      })),
      allowedTransitions: this.workflow.allowedTransitions(principal, t.status),
    };
  }
}
