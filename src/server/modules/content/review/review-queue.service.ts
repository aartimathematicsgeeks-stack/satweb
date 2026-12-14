import { ContentEntityType, ContentStatus } from '@/shared/constants';
import type { ReviewQueueItem } from '@/shared/types';
import { PrismaService } from '@/server/db/prisma';
import { stemPreview } from '../../questions/domain/question-admin-mapper';

const QUEUE_STATUSES = [ContentStatus.PENDING_REVIEW, ContentStatus.APPROVED];
const MAX_PER_KIND = 500;

interface Candidate {
  entityType: ContentEntityType;
  entityId: string;
  title: string;
  status: ContentStatus;
  updatedAt: Date;
  context: string;
}

/** Items awaiting review (PENDING_REVIEW) or publication (APPROVED), oldest submission first. */
export class ReviewQueueService {
  constructor(private readonly prisma: PrismaService) {}

  async queue(): Promise<ReviewQueueItem[]> {
    const chapterSelect = {
      title: true,
      subject: { select: { name: true } },
      grade: { select: { name: true } },
    } as const;
    const [questions, lessons, templates] = await Promise.all([
      this.prisma.question.findMany({
        where: { status: { in: QUEUE_STATUSES } },
        select: {
          id: true,
          status: true,
          currentVersion: true,
          updatedAt: true,
          topic: { select: { title: true, chapter: { select: chapterSelect } } },
        },
        orderBy: { updatedAt: 'asc' },
        take: MAX_PER_KIND,
      }),
      this.prisma.lesson.findMany({
        where: { status: { in: QUEUE_STATUSES } },
        select: {
          id: true,
          title: true,
          status: true,
          updatedAt: true,
          chapter: { select: chapterSelect },
        },
        orderBy: { updatedAt: 'asc' },
        take: MAX_PER_KIND,
      }),
      this.prisma.examTemplate.findMany({
        where: { status: { in: QUEUE_STATUSES } },
        select: {
          id: true,
          title: true,
          status: true,
          updatedAt: true,
          grade: { select: { name: true } },
          examination: { select: { code: true } },
        },
        orderBy: { updatedAt: 'asc' },
        take: MAX_PER_KIND,
      }),
    ]);

    const stems = questions.length
      ? await this.prisma.questionVersion.findMany({
          where: { OR: questions.map((q) => ({ questionId: q.id, version: q.currentVersion })) },
          select: { questionId: true, stem: true },
        })
      : [];
    const stemById = new Map(stems.map((s) => [s.questionId, s.stem]));

    const candidates: Candidate[] = [
      ...questions.map((q) => ({
        entityType: ContentEntityType.QUESTION,
        entityId: q.id,
        title: stemPreview(stemById.get(q.id) ?? '', 100),
        status: q.status as ContentStatus,
        updatedAt: q.updatedAt,
        context: [
          q.topic.chapter.grade.name,
          q.topic.chapter.subject.name,
          q.topic.chapter.title,
          q.topic.title,
        ].join(' · '),
      })),
      ...lessons.map((l) => ({
        entityType: ContentEntityType.LESSON,
        entityId: l.id,
        title: l.title,
        status: l.status as ContentStatus,
        updatedAt: l.updatedAt,
        context: [l.chapter.grade.name, l.chapter.subject.name, l.chapter.title].join(' · '),
      })),
      ...templates.map((t) => ({
        entityType: ContentEntityType.EXAM_TEMPLATE,
        entityId: t.id,
        title: t.title,
        status: t.status as ContentStatus,
        updatedAt: t.updatedAt,
        context: [t.grade.name, t.examination?.code ?? 'Mock exam'].join(' · '),
      })),
    ];
    if (!candidates.length) return [];

    // Latest review row that moved each item into its current status = the submission.
    const reviews = await this.prisma.contentReview.findMany({
      where: {
        entityId: { in: candidates.map((c) => c.entityId) },
        toStatus: { in: QUEUE_STATUSES },
      },
      select: {
        entityType: true,
        entityId: true,
        toStatus: true,
        createdAt: true,
        actor: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    const latest = new Map<string, (typeof reviews)[number]>();
    for (const r of reviews) {
      const k = `${r.entityType}:${r.entityId}:${r.toStatus}`;
      if (!latest.has(k)) latest.set(k, r);
    }

    return candidates
      .map((c): ReviewQueueItem => {
        const r = latest.get(`${c.entityType}:${c.entityId}:${c.status}`);
        return {
          entityType: c.entityType,
          entityId: c.entityId,
          title: c.title,
          status: c.status,
          submittedAt: (r?.createdAt ?? c.updatedAt).toISOString(),
          submittedBy: r ? { id: r.actor.id, name: r.actor.name } : null,
          context: c.context,
        };
      })
      .sort((a, b) => a.submittedAt.localeCompare(b.submittedAt));
  }
}
