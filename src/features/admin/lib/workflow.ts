import { CONTENT_TRANSITIONS, type ContentStatus, type Permission } from '@/shared/constants';

/** Reviewer actions offered inline in the review queue. */
const REVIEW_TARGETS: readonly ContentStatus[] = ['APPROVED', 'REJECTED', 'PUBLISHED'];

/**
 * Review-queue items don't carry `allowedTransitions`, so the queue derives the reviewer
 * actions from the shared transition table and the user's permissions. The API still
 * enforces every transition; editors always use the server-provided list.
 */
export function reviewTransitions(
  status: ContentStatus,
  permissions: readonly Permission[],
): ContentStatus[] {
  const table = CONTENT_TRANSITIONS[status];
  return REVIEW_TARGETS.filter((to) => {
    const perm = table[to];
    return !!perm && permissions.includes(perm);
  });
}
