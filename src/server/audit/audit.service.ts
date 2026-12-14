import { Prisma, type PrismaService, type Tx } from '../db/prisma';
import { createLogger } from '../lib/logger';
import type { Principal } from '../auth/principal';

export interface AuditEntry {
  action: string;
  entityType: string;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
}

/**
 * Append-only audit trail for security- and content-relevant actions.
 * Never put child learning content, answers or free text from children in metadata.
 */
export class AuditService {
  private readonly logger = createLogger(AuditService.name);
  constructor(private readonly prisma: PrismaService) {}

  async record(actor: Principal | 'SYSTEM', entry: AuditEntry, tx?: Tx): Promise<void> {
    const db = tx ?? this.prisma;
    try {
      await db.auditLog.create({
        data: {
          actorType: actor === 'SYSTEM' ? 'SYSTEM' : actor.type,
          actorUserId: actor !== 'SYSTEM' && actor.type === 'USER' ? actor.userId : null,
          actorStudentId: actor !== 'SYSTEM' && actor.type === 'STUDENT' ? actor.studentId : null,
          action: entry.action,
          entityType: entry.entityType,
          entityId: entry.entityId ?? null,
          metadata: (entry.metadata ?? undefined) as Prisma.InputJsonValue | undefined,
          ipAddress: entry.ipAddress,
        },
      });
    } catch (e) {
      // Inside a transaction, propagate so the whole operation rolls back.
      if (tx) throw e;
      this.logger.error('Failed to write audit log', {
        err: e,
        action: entry.action,
        entityType: entry.entityType,
      });
    }
  }
}
