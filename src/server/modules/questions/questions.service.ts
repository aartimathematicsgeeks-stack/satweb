import { ContentEntityType, ContentStatus } from '@/shared/constants';
import type {
  AdminQuestionDetail,
  AdminQuestionListItem,
  AnswerRevealDto,
  ContentReviewDto,
  Paginated,
  QuestionVersionDto,
  StudentQuestionDto,
} from '@/shared/types';
import type {
  CreateQuestionInput,
  ContentTransitionInput,
  QuestionListQuery,
  UpdateQuestionInput,
} from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { Errors } from '@/server/http/errors';
import { orderBy, pageArgs, paginated } from '@/server/http/pagination';
import { json, num, Prisma, PrismaService, type Tx } from '@/server/db/prisma';
import { listContentReviews } from '../content/content-review.mapper';
import { ContentWorkflowService } from '../content/content-workflow.service';
import {
  ADMIN_QUESTION_INCLUDE,
  ADMIN_VERSION_INCLUDE,
  toAdminListItem,
  toVersionDto,
  type AdminVersionRow,
} from './domain/question-admin-mapper';
import { QUESTION_VERSION_INCLUDE, toReveal, toStudentQuestion } from './domain/question-mapper';
import {
  assertQuestionRefs,
  contentHashOf,
  createQuestionRecord,
  carryTraps,
  versionChildren,
  versionScalars,
  type QuestionContent,
} from './domain/question-writer';
import type { AnswerKey } from '@/shared/validation';

const SORTABLE = ['updatedAt', 'createdAt', 'difficulty', 'status', 'type'] as const;

/**
 * Question bank administration.
 *
 * Versioning model:
 *  - A Question has an ordered list of QuestionVersions; `currentVersion` is the working copy.
 *  - `publishedVersionId` is the version students see. Contract with the learning engine:
 *    a question is servable iff `publishedVersionId IS NOT NULL AND archivedAt IS NULL`.
 *  - Published versions (and any version referenced by attempts) are immutable. Editing such a
 *    question creates version N+1 as a DRAFT; the published version stays live until N+1 is published.
 *  - `Question.status` mirrors the workflow status of the current version.
 */
export class QuestionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly workflow: ContentWorkflowService,
    private readonly audit: AuditService,
  ) {}

  // ------------------------------------------------------------------ queries
  async list(query: QuestionListQuery): Promise<Paginated<AdminQuestionListItem>> {
    const where: Prisma.QuestionWhereInput = {
      status: query.status,
      type: query.type,
      difficulty: query.difficulty,
      source: query.source,
      topicId: query.topicId,
    };
    if (query.chapterId || query.subjectId || query.gradeId) {
      where.topic = {
        chapterId: query.chapterId,
        chapter: { subjectId: query.subjectId, gradeId: query.gradeId },
      };
    }
    if (query.q) {
      where.OR = [
        { versions: { some: { stem: { contains: query.q, mode: 'insensitive' } } } },
        { externalId: { equals: query.q } },
        { tags: { some: { tag: query.q.toLowerCase() } } },
      ];
    }
    const [rows, total] = await Promise.all([
      this.prisma.question.findMany({
        where,
        include: ADMIN_QUESTION_INCLUDE,
        orderBy: [orderBy(query.sort, SORTABLE, { updatedAt: 'desc' }), { id: 'asc' }],
        ...pageArgs(query),
      }),
      this.prisma.question.count({ where }),
    ]);
    return paginated(await this.withStems(rows), total, query);
  }

  /** List items for specific ids, in the given order (used by AI generation results). */
  async listItems(ids: string[]): Promise<AdminQuestionListItem[]> {
    if (!ids.length) return [];
    const rows = await this.prisma.question.findMany({
      where: { id: { in: ids } },
      include: ADMIN_QUESTION_INCLUDE,
    });
    const items = await this.withStems(rows);
    const byId = new Map(items.map((i) => [i.id, i]));
    return ids.map((id) => byId.get(id)).filter((i): i is AdminQuestionListItem => Boolean(i));
  }

  private async withStems(
    rows: Prisma.QuestionGetPayload<{ include: typeof ADMIN_QUESTION_INCLUDE }>[],
  ): Promise<AdminQuestionListItem[]> {
    if (!rows.length) return [];
    const versions = await this.prisma.questionVersion.findMany({
      where: { OR: rows.map((r) => ({ questionId: r.id, version: r.currentVersion })) },
      select: { questionId: true, stem: true },
    });
    const stems = new Map(versions.map((v) => [v.questionId, v.stem]));
    return rows.map((r) => toAdminListItem(r, stems.get(r.id) ?? ''));
  }

  async get(principal: UserPrincipal, id: string): Promise<AdminQuestionDetail> {
    const q = await this.prisma.question.findUnique({
      where: { id },
      include: ADMIN_QUESTION_INCLUDE,
    });
    if (!q) throw Errors.notFound('Question');
    const current = await this.prisma.questionVersion.findUnique({
      where: { questionId_version: { questionId: id, version: q.currentVersion } },
      include: ADMIN_VERSION_INCLUDE,
    });
    if (!current) throw Errors.notFound('Question version');
    return {
      ...toAdminListItem(q, current.stem),
      topicId: q.topicId,
      conceptId: q.conceptId,
      sourceReference: q.sourceReference,
      examinationIds: q.examinations.map((e) => e.examinationId),
      current: toVersionDto(current),
      allowedTransitions: this.workflow.allowedTransitions(principal, q.status as ContentStatus),
    };
  }

  async versions(id: string): Promise<QuestionVersionDto[]> {
    await this.ensureExists(id);
    const rows = await this.prisma.questionVersion.findMany({
      where: { questionId: id },
      include: ADMIN_VERSION_INCLUDE,
      orderBy: { version: 'desc' },
    });
    return rows.map(toVersionDto);
  }

  async reviews(id: string): Promise<ContentReviewDto[]> {
    await this.ensureExists(id);
    return listContentReviews(this.prisma, ContentEntityType.QUESTION, id);
  }

  /** Renders the working copy as a student would see it, plus the reveal and hint. */
  async preview(
    id: string,
  ): Promise<{ question: StudentQuestionDto; reveal: AnswerRevealDto; hint: string | null }> {
    const q = await this.prisma.question.findUnique({
      where: { id },
      select: { currentVersion: true },
    });
    if (!q) throw Errors.notFound('Question');
    const v = await this.prisma.questionVersion.findUnique({
      where: { questionId_version: { questionId: id, version: q.currentVersion } },
      include: QUESTION_VERSION_INCLUDE,
    });
    if (!v) throw Errors.notFound('Question version');
    return {
      question: toStudentQuestion(v),
      reveal: toReveal(v, { isCorrect: true, scoreFraction: 1 }),
      hint: v.hint,
    };
  }

  // ------------------------------------------------------------------ commands
  async create(principal: UserPrincipal, input: CreateQuestionInput): Promise<AdminQuestionDetail> {
    const id = await this.prisma.$transaction(async (tx) => {
      await assertQuestionRefs(tx, input);
      const questionId = await createQuestionRecord(tx, input, { createdById: principal.userId });
      await this.audit.record(
        principal,
        {
          action: 'question.create',
          entityType: 'QUESTION',
          entityId: questionId,
          metadata: { source: input.source },
        },
        tx,
      );
      return questionId;
    });
    return this.get(principal, id);
  }

  async update(
    principal: UserPrincipal,
    id: string,
    input: UpdateQuestionInput,
  ): Promise<AdminQuestionDetail> {
    await this.prisma.$transaction(async (tx) => {
      const q = await tx.question.findUnique({ where: { id } });
      if (!q) throw Errors.notFound('Question');
      if (q.status === ContentStatus.ARCHIVED)
        throw Errors.conflict(
          'Archived questions cannot be edited. Restore the question to draft first.',
        );
      await assertQuestionRefs(tx, input);

      const current = await tx.questionVersion.findUniqueOrThrow({
        where: { questionId_version: { questionId: id, version: q.currentVersion } },
        include: { options: { select: { key: true, label: true } } },
      });
      const immutable = await this.isImmutable(
        tx,
        current.id,
        current.status as ContentStatus,
        q.publishedVersionId,
      );
      const content: QuestionContent = input;
      let versionNumber = current.version;

      if (immutable) {
        versionNumber = current.version + 1;
        await tx.questionVersion.create({
          data: {
            questionId: id,
            version: versionNumber,
            status: ContentStatus.DRAFT,
            ...versionScalars(content),
            traps: carryTraps(current, content),
            changeNote: input.changeNote ?? null,
            createdById: principal.userId,
            ...versionChildren(content),
          },
        });
      } else {
        await tx.questionOption.deleteMany({ where: { questionVersionId: current.id } });
        await tx.questionAsset.deleteMany({ where: { questionVersionId: current.id } });
        await tx.questionVersion.update({
          where: { id: current.id },
          data: {
            status: ContentStatus.DRAFT,
            ...versionScalars(content),
            traps: carryTraps(current, content),
            changeNote: input.changeNote ?? current.changeNote,
            ...versionChildren(content),
          },
        });
      }

      const tags = [...new Set(input.tags.map((t) => t.trim().toLowerCase()).filter(Boolean))];
      await tx.questionTag.deleteMany({ where: { questionId: id } });
      await tx.questionExamination.deleteMany({ where: { questionId: id } });
      await tx.question.update({
        where: { id },
        data: {
          topicId: input.topicId,
          conceptId: input.conceptId ?? null,
          status: ContentStatus.DRAFT,
          source: input.source,
          sourceReference: input.sourceReference ?? null,
          currentVersion: versionNumber,
          contentHash: contentHashOf(content),
          // Denormalised filter columns follow the live version once one exists.
          ...(q.publishedVersionId
            ? {}
            : { type: input.type, format: input.format, difficulty: input.difficulty }),
          tags: { create: tags.map((tag) => ({ tag })) },
          examinations: {
            create: [...new Set(input.examinationIds)].map((examinationId) => ({ examinationId })),
          },
        },
      });

      if (q.status !== ContentStatus.DRAFT) {
        await this.workflow.recordReview(tx, {
          principal,
          entityType: ContentEntityType.QUESTION,
          entityId: id,
          version: versionNumber,
          from: q.status as ContentStatus,
          to: ContentStatus.DRAFT,
          comment: immutable
            ? `Edited: created version ${versionNumber}`
            : 'Edited: returned to draft',
        });
      }
      await this.audit.record(
        principal,
        {
          action: 'question.update',
          entityType: 'QUESTION',
          entityId: id,
          metadata: { version: versionNumber, newVersion: immutable },
        },
        tx,
      );
    });
    return this.get(principal, id);
  }

  async transition(
    principal: UserPrincipal,
    id: string,
    input: ContentTransitionInput,
  ): Promise<AdminQuestionDetail> {
    await this.prisma.$transaction(async (tx) => {
      const q = await tx.question.findUnique({ where: { id } });
      if (!q) throw Errors.notFound('Question');
      const from = q.status as ContentStatus;
      const to = input.to;
      this.workflow.assertTransition(principal, from, to);

      const current = await tx.questionVersion.findUniqueOrThrow({
        where: { questionId_version: { questionId: id, version: q.currentVersion } },
        include: ADMIN_VERSION_INCLUDE,
      });
      const immutable = await this.isImmutable(
        tx,
        current.id,
        current.status as ContentStatus,
        q.publishedVersionId,
      );
      let versionNumber = current.version;
      const data: Prisma.QuestionUpdateInput = { status: to };

      if (to === ContentStatus.PUBLISHED) {
        if (immutable) throw Errors.conflict('This version is already published');
        await tx.questionVersion.update({
          where: { id: current.id },
          data: { status: ContentStatus.PUBLISHED },
        });
        Object.assign(data, {
          publishedVersion: { connect: { id: current.id } },
          archivedAt: null,
          type: current.type,
          format: current.format,
          difficulty: current.difficulty,
        });
      } else if (to === ContentStatus.ARCHIVED) {
        if (!immutable)
          await tx.questionVersion.update({ where: { id: current.id }, data: { status: to } });
        data.archivedAt = new Date();
      } else if (from === ContentStatus.ARCHIVED && to === ContentStatus.DRAFT) {
        data.archivedAt = null;
        if (immutable) {
          // The archived working copy is a published version: open a new draft version from it.
          versionNumber = current.version + 1;
          await tx.questionVersion.create({
            data: {
              questionId: id,
              version: versionNumber,
              status: ContentStatus.DRAFT,
              ...versionScalars(rowToContent(current)),
              traps: current.traps ?? Prisma.DbNull,
              changeNote: 'Restored from archive',
              createdById: principal.userId,
              ...versionChildren(rowToContent(current)),
            },
          });
          data.currentVersion = versionNumber;
        } else {
          await tx.questionVersion.update({ where: { id: current.id }, data: { status: to } });
        }
      } else {
        if (immutable)
          throw Errors.conflict('The current version is published and cannot change status');
        await tx.questionVersion.update({ where: { id: current.id }, data: { status: to } });
      }

      await tx.question.update({ where: { id }, data });
      await this.workflow.recordReview(tx, {
        principal,
        entityType: ContentEntityType.QUESTION,
        entityId: id,
        version: versionNumber,
        from,
        to,
        comment: input.comment,
      });
    });
    return this.get(principal, id);
  }

  // ------------------------------------------------------------------ helpers
  private async ensureExists(id: string) {
    const q = await this.prisma.question.findUnique({ where: { id }, select: { id: true } });
    if (!q) throw Errors.notFound('Question');
  }

  /** Published versions and versions referenced by any attempt must never be modified. */
  private async isImmutable(
    tx: Tx,
    versionId: string,
    status: ContentStatus,
    publishedVersionId: string | null,
  ): Promise<boolean> {
    if (versionId === publishedVersionId || status === ContentStatus.PUBLISHED) return true;
    const refs = await tx.questionVersion.findUnique({
      where: { id: versionId },
      select: {
        publishedFor: { select: { id: true } },
        _count: { select: { attempts: true, examQuestions: true, practiceItems: true } },
      },
    });
    if (!refs) return false;
    return (
      Boolean(refs.publishedFor) ||
      refs._count.attempts + refs._count.examQuestions + refs._count.practiceItems > 0
    );
  }
}

function rowToContent(v: AdminVersionRow): QuestionContent {
  return {
    type: v.type,
    format: v.format,
    difficulty: v.difficulty,
    stem: v.stem,
    options: v.options.map((o) => ({
      key: o.key,
      label: o.label,
      imageUrl: o.imageUrl,
      side: o.side,
    })),
    answerKey: json<AnswerKey>(v.answerKey),
    explanation: v.explanation,
    hint: v.hint,
    marks: num(v.marks),
    expectedTimeSec: v.expectedTimeSec,
    learningObjective: v.learningObjective,
    assets: v.assets.map((a) => ({
      assetId: a.assetId ?? undefined,
      url: a.url,
      alt: a.alt,
      role: a.role,
    })),
    passageId: v.passageId,
    passageOrder: v.passageOrder,
  };
}
