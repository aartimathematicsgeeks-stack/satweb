import { ErrorCode } from '@/shared/constants';
import { Prisma } from '../db/generated/client';
import { createLogger } from '../lib/logger';
import { AppError } from './errors';

const logger = createLogger('Exceptions');

export interface ErrorPayload {
  status: number;
  body: { error: { code: ErrorCode; message: string; details?: unknown; requestId: string } };
}

/**
 * Maps every error to `{ error: { code, message, details?, requestId } }`. Never leaks internals.
 * Port of the former Nest GlobalExceptionFilter (AppError, Prisma P2002/P2025/P2003, else 500).
 */
export function toErrorPayload(
  exception: unknown,
  ctx: { requestId: string; path: string },
): ErrorPayload {
  let status = 500;
  let code: ErrorCode = ErrorCode.INTERNAL;
  let message = 'Something went wrong. Please try again.';
  let details: unknown;

  if (exception instanceof AppError) {
    status = exception.status;
    code = exception.code;
    message = exception.message;
    details = exception.details;
  } else if (exception instanceof Prisma.PrismaClientKnownRequestError) {
    if (exception.code === 'P2002') {
      status = 409;
      code = ErrorCode.CONFLICT;
      message = 'A record with these details already exists';
      details = { target: exception.meta?.target };
    } else if (exception.code === 'P2025') {
      status = 404;
      code = ErrorCode.NOT_FOUND;
      message = 'Resource not found';
    } else if (exception.code === 'P2003') {
      status = 400;
      code = ErrorCode.VALIDATION_FAILED;
      message = 'A referenced record does not exist';
    }
  }

  if (status >= 500 && status !== 501) {
    logger.error('Unhandled error', { err: exception, requestId: ctx.requestId, path: ctx.path });
  }
  return {
    status,
    body: {
      error: {
        code,
        message,
        ...(details !== undefined ? { details } : {}),
        requestId: ctx.requestId,
      },
    },
  };
}
