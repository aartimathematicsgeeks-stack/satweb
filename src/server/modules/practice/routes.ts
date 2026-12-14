import { PRACTICE_MODES } from '@/shared/constants';
import {
  createPracticeSessionSchema,
  paginationQuerySchema,
  practiceAnswerSchema,
  practiceHintSchema,
  z,
} from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

const sessionListQuerySchema = paginationQuerySchema.extend({
  mode: z.enum(PRACTICE_MODES).optional(),
});

/** Malformed ids answer 404 "Practice session not found"; value lower-cased. */
const SESSION_ID = { id: { notFound: 'Practice session' } } as const;

/** Student practice sessions (every PracticeMode) and the daily challenge. */
export function practiceRoutes(route: Router) {
  /** Start a practice session (any PracticeMode); questions are version-pinned. */
  route.post(
    '/practice/sessions',
    { auth: 'student', body: createPracticeSessionSchema },
    ({ principal, body }) => c().practice.create(principal.studentId, body),
  );

  route.get(
    '/practice/sessions',
    { auth: 'student', query: sessionListQuerySchema },
    ({ principal, query }) => c().practice.list(principal.studentId, query),
  );

  route.get('/practice/daily-challenge', { auth: 'student' }, ({ principal }) =>
    c().practice.dailyChallengeStatus(principal.studentId),
  );

  route.get(
    '/practice/sessions/:id',
    { auth: 'student', params: SESSION_ID },
    ({ principal, params }) => c().practice.get(principal.studentId, params.id),
  );

  /** Answer a question (idempotent by idempotencyKey; evaluated server-side). */
  route.post(
    '/practice/sessions/:id/answers',
    { auth: 'student', params: SESSION_ID, body: practiceAnswerSchema, status: 200 },
    ({ principal, params, body }) => c().practice.answer(principal.studentId, params.id, body),
  );

  route.post(
    '/practice/sessions/:id/hint',
    { auth: 'student', params: SESSION_ID, body: practiceHintSchema, status: 200 },
    ({ principal, params, body }) =>
      c().practice.hint(principal.studentId, params.id, body.questionId),
  );

  route.post(
    '/practice/sessions/:id/complete',
    { auth: 'student', params: SESSION_ID, status: 200 },
    ({ principal, params }) => c().practice.complete(principal.studentId, params.id),
  );
}
