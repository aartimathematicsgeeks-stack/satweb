import {
  CONTENT_TRANSITIONS,
  ContentStatus,
  type ContentEntityType,
  type Permission,
} from '@/shared/constants';
import type { UserPrincipal } from '@/server/auth/principal';
import { Errors } from '@/server/http/errors';
import type { Tx } from '@/server/db/prisma';

/**
 * The single source of truth for content workflow rules:
 *   DRAFT → PENDING_REVIEW → APPROVED → PUBLISHED, plus REJECTED and ARCHIVED.
 * Used by questions, lessons and exam templates.
 */
export class ContentWorkflowService {
  /** Statuses this principal may move the item to from `from`. */
  allowedTransitions(principal: UserPrincipal, from: ContentStatus): ContentStatus[] {
    const options = CONTENT_TRANSITIONS[from] ?? {};
    return (Object.entries(options) as [ContentStatus, Permission][])
      .filter(([, perm]) => principal.permissions.has(perm))
      .map(([to]) => to);
  }

  /** Throws INVALID_TRANSITION or FORBIDDEN if the move is not allowed. */
  assertTransition(principal: UserPrincipal, from: ContentStatus, to: ContentStatus): void {
    const required = CONTENT_TRANSITIONS[from]?.[to];
    if (!required) throw Errors.invalidTransition(from, to);
    if (!principal.permissions.has(required))
      throw Errors.forbidden(`You are not allowed to move content to ${to}`);
  }

  /** Writes the review/audit trail row. Call inside the same transaction as the status change. */
  async recordReview(
    tx: Tx,
    args: {
      principal: UserPrincipal;
      entityType: ContentEntityType;
      entityId: string;
      version?: number;
      from: ContentStatus;
      to: ContentStatus;
      comment?: string;
    },
  ): Promise<void> {
    if (args.to === ContentStatus.REJECTED && !args.comment?.trim())
      throw Errors.validation('Please add a comment explaining why the content was rejected');
    await tx.contentReview.create({
      data: {
        entityType: args.entityType,
        entityId: args.entityId,
        version: args.version,
        fromStatus: args.from,
        toStatus: args.to,
        comment: args.comment?.trim() || null,
        actorId: args.principal.userId,
      },
    });
    await tx.auditLog.create({
      data: {
        actorType: 'USER',
        actorUserId: args.principal.userId,
        action: `content.${args.to.toLowerCase()}`,
        entityType: args.entityType,
        entityId: args.entityId,
        metadata: { from: args.from, to: args.to, version: args.version ?? null },
      },
    });
  }
}
