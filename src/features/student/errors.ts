import { ApiError } from '@/shared/api-client';

export type StudentErrorKind =
  | 'auth'
  | 'entitlement'
  | 'conflict'
  | 'exam-closed'
  | 'rate-limited'
  | 'forbidden'
  | 'feature-disabled'
  | 'not-found'
  | 'validation'
  | 'network'
  | 'server'
  | 'unknown';

/** Maps any thrown value to the small set of cases the student UI handles differently. */
export function classifyError(e: unknown): StudentErrorKind {
  if (!(e instanceof ApiError)) return 'unknown';
  if (e.isNetworkError) return 'network';
  if (e.status === 401 || e.code === 'UNAUTHENTICATED') return 'auth';
  if (e.status === 402 || e.code === 'ENTITLEMENT_REQUIRED') return 'entitlement';
  if (e.code === 'EXAM_CLOSED') return 'exam-closed';
  if (e.code === 'FEATURE_DISABLED') return 'feature-disabled';
  if (e.status === 429 || e.code === 'RATE_LIMITED') return 'rate-limited';
  if (e.status === 403) return 'forbidden';
  if (e.status === 404) return 'not-found';
  if (e.status === 409) return 'conflict';
  if (e.status === 400 || e.code === 'VALIDATION_FAILED') return 'validation';
  if (e.status >= 500) return 'server';
  return 'unknown';
}

/** Errors worth retrying automatically (the request may simply not have arrived). */
export function isTransient(e: unknown): boolean {
  const k = classifyError(e);
  return k === 'network' || k === 'server' || k === 'rate-limited';
}

/** Child-friendly message. Never shows raw technical text for network/server failures. */
export function friendlyError(e: unknown): string {
  switch (classifyError(e)) {
    case 'network':
      return 'We can’t reach the internet right now. Check the connection and try again.';
    case 'server':
      return 'Something went wrong on our side. Please try again in a moment.';
    case 'auth':
      return 'Your study session has ended. Ask your parent to open your profile again.';
    case 'entitlement':
      return 'This needs a different plan. Ask your parent to take a look.';
    case 'not-found':
      return 'We couldn’t find that. It may have been moved.';
    default:
      return e instanceof Error && e.message
        ? e.message
        : 'Something went wrong. Please try again.';
  }
}

/** An Error carrying the friendly message, for components (ErrorState) that print `error.message`. */
export function friendly(e: unknown): Error {
  return new Error(friendlyError(e));
}
