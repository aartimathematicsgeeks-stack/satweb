import { createLogger } from '@/server/lib/logger';
import type { NotificationType } from '@/shared/constants';
import type { NotificationDto } from '@/shared/types';
import { Errors } from '@/server/http/errors';
import { PrismaService, type Tx } from '@/server/db/prisma';

export interface NotifyInput {
  type: NotificationType;
  title: string;
  body: string;
  /** Prevents duplicates, e.g. `exam:<attemptId>`. Scoped per parent automatically. */
  dedupeKey?: string;
}

/**
 * In-app notifications for parents. Deliberately low-volume: no push or marketing
 * notifications are sent to children.
 */
export class NotificationsService {
  private readonly logger = createLogger(NotificationsService.name);
  constructor(private readonly prisma: PrismaService) {}

  async notifyParentsOfStudent(studentId: string, input: NotifyInput, tx?: Tx): Promise<void> {
    const db = tx ?? this.prisma;
    const links = await db.parentStudentRelationship.findMany({
      where: { studentProfileId: studentId },
      select: { parent: { select: { userId: true } } },
    });
    for (const { parent } of links) {
      const dedupeKey = input.dedupeKey ? `${input.dedupeKey}:${parent.userId}` : null;
      try {
        if (dedupeKey) {
          await db.notification.upsert({
            where: { dedupeKey },
            update: {},
            create: {
              userId: parent.userId,
              studentId,
              type: input.type,
              title: input.title,
              body: input.body,
              dedupeKey,
            },
          });
        } else {
          await db.notification.create({
            data: {
              userId: parent.userId,
              studentId,
              type: input.type,
              title: input.title,
              body: input.body,
            },
          });
        }
      } catch (e) {
        if (tx) throw e;
        this.logger.warn(`Failed to create notification: ${(e as Error).message}`);
      }
    }
  }

  async list(userId: string): Promise<NotificationDto[]> {
    const rows = await this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    return rows.map((n) => ({
      id: n.id,
      type: n.type,
      title: n.title,
      body: n.body,
      studentId: n.studentId,
      readAt: n.readAt?.toISOString() ?? null,
      createdAt: n.createdAt.toISOString(),
    }));
  }

  /** Marks one of the user's own notifications read. Another user's id is reported as 404. */
  async markRead(userId: string, id: string): Promise<void> {
    const res = await this.prisma.notification.updateMany({
      where: { id, userId, readAt: null },
      data: { readAt: new Date() },
    });
    if (res.count === 0) {
      const own = await this.prisma.notification.findFirst({
        where: { id, userId },
        select: { id: true },
      });
      if (!own) throw Errors.notFound('Notification');
    }
  }

  async markAllRead(userId: string): Promise<void> {
    await this.prisma.notification.updateMany({
      where: { userId, readAt: null },
      data: { readAt: new Date() },
    });
  }
}
