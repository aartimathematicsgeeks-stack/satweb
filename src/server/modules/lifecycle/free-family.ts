import { paymentsEnabled } from '@/shared/constants';
import type { Prisma, PrismaService } from '@/server/db/prisma';

/**
 * Read-only helpers for "is this family on the free plan?", used to pick email content. A family
 * counts as paying when the parent, or any other parent linked to one of their children, holds
 * any active entitlement (subscription or a grant by hand). Pricing and access rules live in
 * billing; nothing here grants or checks access.
 */

/** Child fields the helpers below need (select them in the caller's query). */
export const FAMILY_STUDENT_SELECT = {
  parents: { select: { parent: { select: { userId: true } } } },
} as const satisfies Prisma.StudentProfileSelect;

export interface FamilyStudent {
  parents: { parent: { userId: string } }[];
}

/** Every account in the family: the parent and the other parents of their children. */
export function familyUserIds(userId: string, students: readonly FamilyStudent[]): string[] {
  const ids = new Set([userId]);
  for (const s of students) for (const p of s.parents) ids.add(p.parent.userId);
  return [...ids];
}

/** The ids among `userIds` holding at least one active entitlement at `at` (one query). */
export async function paidUserIds(
  prisma: PrismaService,
  userIds: readonly string[],
  at = new Date(),
): Promise<Set<string>> {
  if (!userIds.length) return new Set();
  const rows = await prisma.entitlement.findMany({
    where: {
      userId: { in: [...userIds] },
      revokedAt: null,
      validFrom: { lte: at },
      OR: [{ validUntil: null }, { validUntil: { gt: at } }],
    },
    select: { userId: true },
    distinct: ['userId'],
  });
  return new Set(rows.map((r) => r.userId));
}

/**
 * True when nobody in the family pays. Always false while payments are switched off: every
 * family then has every feature, so free-plan and "What Premium adds" copy must not be sent.
 */
export function isFreeFamily(
  userId: string,
  students: readonly FamilyStudent[],
  paid: ReadonlySet<string>,
): boolean {
  if (!paymentsEnabled()) return false;
  return !familyUserIds(userId, students).some((id) => paid.has(id));
}
