import { ContentEntityType, ContentStatus, type LessonSectionKind } from '@/shared/constants';
import type {
  AdminLessonDetail,
  AdminLessonListItem,
  ContentReviewDto,
  LessonDetailDto,
  Paginated,
  ServedLessonBlock,
  StudentQuestionDto,
} from '@/shared/types';
import type {
  ContentTransitionInput,
  LessonBlock,
  LessonInput,
  LessonListQuery,
  LessonSectionsInput,
} from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { Errors } from '@/server/http/errors';
import { orderBy, pageArgs, paginated } from '@/server/http/pagination';
import { json, Prisma, PrismaService, type Tx } from '@/server/db/prisma';
import { listContentReviews } from '../content/content-review.mapper';
import { ContentWorkflowService } from '../content/content-workflow.service';
import { QUESTION_VERSION_INCLUDE, toStudentQuestion } from '../questions/domain/question-mapper';
import type { LessonPatchInput } from './lessons.schemas';

/**
 * Shape of Lesson.publishedSnapshot — the immutable copy served to students by LearnModule.
 * Written on every transition to PUBLISHED. DO NOT change without coordinating with Workstream B.
 */
export interface LessonSnapshot {
  title: string;
  summary: string | null;
  objectives: string[];
  estimatedMinutes: number;
  sections: {
    id: string;
    kind: LessonSectionKind;
    title: string;
    order: number;
    blocks: LessonBlock[];
  }[];
}

const LESSON_INCLUDE = {
  chapter: {
    select: {
      id: true,
      title: true,
      subject: { select: { id: true, name: true, color: true } },
      grade: { select: { id: true, level: true } },
    },
  },
  topic: { select: { id: true, title: true } },
  _count: { select: { sections: true } },
} as const satisfies Prisma.LessonInclude;
type LessonRow = Prisma.LessonGetPayload<{ include: typeof LESSON_INCLUDE }>;

const SORTABLE = ['updatedAt', 'createdAt', 'title', 'order', 'status'] as const;
/** Editing content in these states sends it back to DRAFT (re-review required). */
const RESET_ON_EDIT: ContentStatus[] = [
  ContentStatus.PENDING_REVIEW,
  ContentStatus.APPROVED,
  ContentStatus.PUBLISHED,
];

/**
 * Lesson authoring.
 *
 * A lesson has a mutable working copy (Lesson fields + LessonSection rows) and an immutable
 * `publishedSnapshot`. Editors can revise a live lesson without affecting students: edits reset
 * the status to DRAFT but keep the snapshot; publishing again replaces the snapshot.
 * `version` is the published revision number: the first publish keeps version 1, every
 * subsequent publish increments it.
 */
export class LessonsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly workflow: ContentWorkflowService,
    private readonly audit: AuditService,
  ) {}

  // ------------------------------------------------------------------ queries
  async list(query: LessonListQuery): Promise<Paginated<AdminLessonListItem>> {
    const where: Prisma.LessonWhereInput = { status: query.status, chapterId: query.chapterId };
    if (query.subjectId || query.gradeId)
      where.chapter = { subjectId: query.subjectId, gradeId: query.gradeId };
    if (query.q) where.title = { contains: query.q, mode: 'insensitive' };
    const [rows, total] = await Promise.all([
      this.prisma.lesson.findMany({
        where,
        include: LESSON_INCLUDE,
        orderBy: [orderBy(query.sort, SORTABLE, { updatedAt: 'desc' }), { id: 'asc' }],
        ...pageArgs(query),
      }),
      this.prisma.lesson.count({ where }),
    ]);
    return paginated(rows.map(toListItem), total, query);
  }

  async get(principal: UserPrincipal, id: string): Promise<AdminLessonDetail> {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
      include: { ...LESSON_INCLUDE, sections: { orderBy: { order: 'asc' } } },
    });
    if (!lesson) throw Errors.notFound('Lesson');
    return {
      ...toListItem(lesson),
      chapterId: lesson.chapterId,
      topicId: lesson.topicId,
      summary: lesson.summary,
      objectives: lesson.objectives,
      estimatedMinutes: lesson.estimatedMinutes,
      order: lesson.order,
      sections: lesson.sections.map((s) => ({
        id: s.id,
        kind: s.kind,
        title: s.title,
        order: s.order,
        blocks: json<LessonBlock[]>(s.blocks),
      })),
      allowedTransitions: this.workflow.allowedTransitions(
        principal,
        lesson.status as ContentStatus,
      ),
    };
  }

  async reviews(id: string): Promise<ContentReviewDto[]> {
    await this.findOrThrow(this.prisma, id);
    return listContentReviews(this.prisma, ContentEntityType.LESSON, id);
  }

  /** The working copy rendered exactly as a student would see it (question blocks resolved). */
  async preview(id: string): Promise<LessonDetailDto> {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
      include: { ...LESSON_INCLUDE, sections: { orderBy: { order: 'asc' } } },
    });
    if (!lesson) throw Errors.notFound('Lesson');
    const sections = lesson.sections.map((s) => ({ ...s, blocks: json<LessonBlock[]>(s.blocks) }));
    const questionIds = sections.flatMap((s) =>
      s.blocks.flatMap((b) => (b.type === 'question' ? [b.questionId] : [])),
    );
    const resolved = await this.resolveQuestions(questionIds);
    return {
      id: lesson.id,
      title: lesson.title,
      summary: lesson.summary,
      objectives: lesson.objectives,
      estimatedMinutes: lesson.estimatedMinutes,
      chapter: { id: lesson.chapter.id, title: lesson.chapter.title },
      subject: lesson.chapter.subject,
      sections: sections.map((s) => ({
        id: s.id,
        kind: s.kind,
        title: s.title,
        order: s.order,
        blocks: s.blocks.map((b): ServedLessonBlock =>
          b.type === 'question'
            ? {
                type: 'question',
                questionId: b.questionId,
                question: resolved.get(b.questionId) ?? null,
              }
            : b,
        ),
      })),
      progress: { completedSectionIds: [], status: 'NOT_STARTED' },
      nextLessonId: null,
    };
  }

  // ------------------------------------------------------------------ commands
  async create(principal: UserPrincipal, input: LessonInput): Promise<AdminLessonDetail> {
    const id = await this.prisma.$transaction(async (tx) => {
      await this.assertPlacement(tx, input.chapterId, input.topicId ?? null);
      const lesson = await tx.lesson.create({
        data: {
          chapterId: input.chapterId,
          topicId: input.topicId ?? null,
          title: input.title,
          summary: input.summary ?? null,
          objectives: input.objectives,
          estimatedMinutes: input.estimatedMinutes,
          order: input.order,
          status: ContentStatus.DRAFT,
          createdById: principal.userId,
        },
      });
      await this.audit.record(
        principal,
        { action: 'lesson.create', entityType: 'LESSON', entityId: lesson.id },
        tx,
      );
      return lesson.id;
    });
    return this.get(principal, id);
  }

  async update(
    principal: UserPrincipal,
    id: string,
    input: LessonPatchInput,
  ): Promise<AdminLessonDetail> {
    await this.prisma.$transaction(async (tx) => {
      const lesson = await this.findOrThrow(tx, id);
      const chapterId = input.chapterId ?? lesson.chapterId;
      const topicId = input.topicId !== undefined ? input.topicId : lesson.topicId;
      if (input.chapterId !== undefined || input.topicId !== undefined)
        await this.assertPlacement(tx, chapterId, topicId ?? null);
      await tx.lesson.update({
        where: { id },
        data: {
          chapterId,
          topicId: topicId ?? null,
          title: input.title,
          summary: input.summary,
          objectives: input.objectives,
          estimatedMinutes: input.estimatedMinutes,
          order: input.order,
        },
      });
      await this.resetToDraftIfNeeded(tx, principal, lesson);
      await this.audit.record(
        principal,
        {
          action: 'lesson.update',
          entityType: 'LESSON',
          entityId: id,
          metadata: { fields: Object.keys(input) },
        },
        tx,
      );
    });
    return this.get(principal, id);
  }

  async replaceSections(
    principal: UserPrincipal,
    id: string,
    input: LessonSectionsInput,
  ): Promise<AdminLessonDetail> {
    await this.prisma.$transaction(async (tx) => {
      const lesson = await this.findOrThrow(tx, id);
      await this.assertBlockReferences(
        tx,
        input.sections.flatMap((s) => s.blocks),
      );

      const existing = await tx.lessonSection.findMany({
        where: { lessonId: id },
        select: { id: true },
      });
      const existingIds = new Set(existing.map((s) => s.id));
      const keep = new Set(
        input.sections
          .map((s) => s.id)
          .filter((sid): sid is string => !!sid && existingIds.has(sid)),
      );
      await tx.lessonSection.deleteMany({ where: { lessonId: id, id: { notIn: [...keep] } } });
      const seen = new Set<string>();
      for (const [order, s] of input.sections.entries()) {
        const data = {
          kind: s.kind,
          title: s.title,
          order,
          blocks: s.blocks as unknown as Prisma.InputJsonValue,
        };
        if (s.id && keep.has(s.id) && !seen.has(s.id)) {
          seen.add(s.id);
          await tx.lessonSection.update({ where: { id: s.id }, data });
        } else {
          await tx.lessonSection.create({ data: { ...data, lessonId: id } });
        }
      }
      await tx.lesson.update({ where: { id }, data: { updatedAt: new Date() } });
      await this.resetToDraftIfNeeded(tx, principal, lesson);
      await this.audit.record(
        principal,
        {
          action: 'lesson.sections.replace',
          entityType: 'LESSON',
          entityId: id,
          metadata: { sections: input.sections.length },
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
  ): Promise<AdminLessonDetail> {
    await this.prisma.$transaction(async (tx) => {
      const lesson = await this.findOrThrow(tx, id);
      const from = lesson.status as ContentStatus;
      this.workflow.assertTransition(principal, from, input.to);
      const data: Prisma.LessonUpdateInput = { status: input.to };
      let version = lesson.version;

      if (input.to === ContentStatus.PUBLISHED) {
        const sections = await tx.lessonSection.findMany({
          where: { lessonId: id },
          orderBy: { order: 'asc' },
        });
        if (!sections.length) throw Errors.validation('Add at least one section before publishing');
        const blocks = sections.flatMap((s) => json<LessonBlock[]>(s.blocks));
        await this.assertBlockReferences(tx, blocks, { requirePublished: true });
        const snapshot: LessonSnapshot = {
          title: lesson.title,
          summary: lesson.summary,
          objectives: lesson.objectives,
          estimatedMinutes: lesson.estimatedMinutes,
          sections: sections.map((s) => ({
            id: s.id,
            kind: s.kind,
            title: s.title,
            order: s.order,
            blocks: json<LessonBlock[]>(s.blocks),
          })),
        };
        version = lesson.publishedSnapshot === null ? lesson.version : lesson.version + 1;
        Object.assign(data, {
          publishedSnapshot: snapshot as unknown as Prisma.InputJsonValue,
          publishedAt: new Date(),
          version,
        });
      }

      await tx.lesson.update({ where: { id }, data });
      await this.workflow.recordReview(tx, {
        principal,
        entityType: ContentEntityType.LESSON,
        entityId: id,
        version,
        from,
        to: input.to,
        comment: input.comment,
      });
    });
    return this.get(principal, id);
  }

  /** Only never-published lessons can be deleted; live/previously-published ones must be archived. */
  async remove(principal: UserPrincipal, id: string): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      const lesson = await this.findOrThrow(tx, id);
      if (lesson.publishedSnapshot !== null || lesson.publishedAt !== null)
        throw Errors.conflict('This lesson has been published; archive it instead of deleting it');
      await tx.lesson.delete({ where: { id } });
      await this.audit.record(
        principal,
        {
          action: 'lesson.delete',
          entityType: 'LESSON',
          entityId: id,
          metadata: { title: lesson.title },
        },
        tx,
      );
    });
  }

  // ------------------------------------------------------------------ helpers
  private async findOrThrow(db: Tx, id: string) {
    const lesson = await db.lesson.findUnique({ where: { id } });
    if (!lesson) throw Errors.notFound('Lesson');
    return lesson;
  }

  private async resetToDraftIfNeeded(
    tx: Tx,
    principal: UserPrincipal,
    lesson: { id: string; status: string; version: number },
  ): Promise<void> {
    const from = lesson.status as ContentStatus;
    if (!RESET_ON_EDIT.includes(from)) return;
    // The published snapshot is intentionally kept: students keep seeing the live copy.
    await tx.lesson.update({ where: { id: lesson.id }, data: { status: ContentStatus.DRAFT } });
    await this.workflow.recordReview(tx, {
      principal,
      entityType: ContentEntityType.LESSON,
      entityId: lesson.id,
      version: lesson.version,
      from,
      to: ContentStatus.DRAFT,
      comment: 'Edited: returned to draft',
    });
  }

  private async assertPlacement(db: Tx, chapterId: string, topicId: string | null): Promise<void> {
    const chapter = await db.chapter.findUnique({ where: { id: chapterId }, select: { id: true } });
    if (!chapter)
      throw Errors.validation('Chapter does not exist', [
        { path: 'chapterId', message: 'Unknown chapter' },
      ]);
    if (topicId) {
      const topic = await db.topic.findUnique({
        where: { id: topicId },
        select: { chapterId: true },
      });
      if (!topic || topic.chapterId !== chapterId)
        throw Errors.validation('Topic does not belong to the chapter', [
          { path: 'topicId', message: 'Topic must belong to the selected chapter' },
        ]);
    }
  }

  /** Question blocks must reference existing questions; image blocks with assetId must reference assets. */
  private async assertBlockReferences(
    db: Tx,
    blocks: LessonBlock[],
    opts: { requirePublished?: boolean } = {},
  ): Promise<void> {
    const questionIds = [
      ...new Set(blocks.flatMap((b) => (b.type === 'question' ? [b.questionId] : []))),
    ];
    if (questionIds.length) {
      const found = await db.question.findMany({
        where: { id: { in: questionIds } },
        select: { id: true, publishedVersionId: true, archivedAt: true },
      });
      const byId = new Map(found.map((q) => [q.id, q]));
      const missing = questionIds.filter((qid) => !byId.has(qid));
      if (missing.length)
        throw Errors.validation('Knowledge-check blocks reference questions that do not exist', {
          questionIds: missing,
        });
      if (opts.requirePublished) {
        const notLive = questionIds.filter((qid) => {
          const q = byId.get(qid)!;
          return !q.publishedVersionId || q.archivedAt;
        });
        if (notLive.length)
          throw Errors.validation(
            'Publish the knowledge-check questions before publishing the lesson',
            {
              questionIds: notLive,
            },
          );
      }
    }
    const assetIds = [
      ...new Set(blocks.flatMap((b) => (b.type === 'image' && b.assetId ? [b.assetId] : []))),
    ];
    if (assetIds.length) {
      const count = await db.asset.count({ where: { id: { in: assetIds } } });
      if (count !== assetIds.length)
        throw Errors.validation('Image blocks reference assets that do not exist');
    }
  }

  /** Resolves question blocks to the question's current (working) version for previews. */
  private async resolveQuestions(ids: string[]): Promise<Map<string, StudentQuestionDto>> {
    const out = new Map<string, StudentQuestionDto>();
    const unique = [...new Set(ids)];
    if (!unique.length) return out;
    const questions = await this.prisma.question.findMany({
      where: { id: { in: unique } },
      select: { id: true, currentVersion: true },
    });
    if (!questions.length) return out;
    const versions = await this.prisma.questionVersion.findMany({
      where: { OR: questions.map((q) => ({ questionId: q.id, version: q.currentVersion })) },
      include: QUESTION_VERSION_INCLUDE,
    });
    for (const v of versions) out.set(v.questionId, toStudentQuestion(v));
    return out;
  }
}

function toListItem(l: LessonRow): AdminLessonListItem {
  return {
    id: l.id,
    title: l.title,
    status: l.status as ContentStatus,
    chapter: { id: l.chapter.id, title: l.chapter.title },
    topic: l.topic ? { id: l.topic.id, title: l.topic.title } : null,
    subject: { id: l.chapter.subject.id, name: l.chapter.subject.name },
    grade: l.chapter.grade,
    sectionCount: l._count.sections,
    isLive: l.publishedSnapshot !== null && l.status !== ContentStatus.ARCHIVED,
    version: l.version,
    updatedAt: l.updatedAt.toISOString(),
  };
}
