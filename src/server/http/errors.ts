import { ErrorCode } from '@/shared/constants';

/** Application error carrying an HTTP status and a stable machine-readable code. */
export class AppError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: ErrorCode,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const Errors = {
  validation: (message: string, details?: unknown) =>
    new AppError(400, ErrorCode.VALIDATION_FAILED, message, details),
  unauthenticated: (message = 'Authentication required') =>
    new AppError(401, ErrorCode.UNAUTHENTICATED, message),
  /** `details.reason` gives clients a stable, machine-readable cause (e.g. AI_CONSENT_REQUIRED). */
  forbidden: (message = 'You do not have access to this resource', details?: { reason: string }) =>
    new AppError(403, ErrorCode.FORBIDDEN, message, details),
  /** Use for ownership failures too, so existence of other users' records is not leaked. */
  notFound: (what = 'Resource') => new AppError(404, ErrorCode.NOT_FOUND, `${what} not found`),
  conflict: (message: string, details?: unknown) =>
    new AppError(409, ErrorCode.CONFLICT, message, details),
  rateLimited: (message = 'Too many requests, please slow down') =>
    new AppError(429, ErrorCode.RATE_LIMITED, message),
  onboardingRequired: () =>
    new AppError(403, ErrorCode.ONBOARDING_REQUIRED, 'Complete your parent profile first'),
  entitlementRequired: (feature: string) =>
    new AppError(402, ErrorCode.ENTITLEMENT_REQUIRED, 'Upgrade your plan to use this feature', {
      feature,
    }),
  examClosed: (message = 'This exam attempt is closed') =>
    new AppError(409, ErrorCode.EXAM_CLOSED, message),
  invalidTransition: (from: string, to: string) =>
    new AppError(409, ErrorCode.INVALID_TRANSITION, `Cannot move from ${from} to ${to}`),
  featureDisabled: (feature: string) =>
    new AppError(403, ErrorCode.FEATURE_DISABLED, `${feature} is disabled`),
  /** Unknown path or method — mirrors Nest's "Cannot GET /api/v1/x" 404. */
  routeNotFound: (method: string, path: string) =>
    new AppError(404, ErrorCode.NOT_FOUND, `Cannot ${method} ${path}`),
};
