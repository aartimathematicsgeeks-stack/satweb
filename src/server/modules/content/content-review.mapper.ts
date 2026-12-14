import type { ContentEntityType, ContentStatus } from '@/shared/constants';
import type { ContentReviewDto } from '@/shared/types';
import type { PrismaService } from '@/server/db/prisma';

/** Review/audit trail of one content item, newest first. */
export async function listContentReviews(
  prisma: PrismaService,
  entityType: ContentEntityType,
  entityId: string,
): Promise<ContentReviewDto[]> {
  const rows = await prisma.contentReview.findMany({
    where: { entityType, entityId },
    include: { actor: { select: { id: true, name: true } } },
    orderBy: { createdAt: 'desc' },
  });
  return rows.map((r) => ({
    id: r.id,
    entityType: r.entityType as ContentEntityType,
    entityId: r.entityId,
    fromStatus: r.fromStatus as ContentStatus,
    toStatus: r.toStatus as ContentStatus,
    comment: r.comment,
    actor: { id: r.actor.id, name: r.actor.name },
    createdAt: r.createdAt.toISOString(),
  }));
}
