import { SELF_REPORT_TYPES } from '@/shared/mistakes';
import { paginationQuerySchema, z } from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

const STUDENT_ID = { id: { notFound: 'Student' } } as const;
const MISTAKE_ID = { mistakeId: { notFound: 'Mistake' } } as const;

const listQuerySchema = paginationQuerySchema.extend({
  status: z.enum(['OPEN', 'FIXED']).optional(),
  due: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
});
const reportSchema = z.object({ type: z.enum(SELF_REPORT_TYPES) });

/**
 * Mistake Detective: the error log, where points leak, and "what went wrong?". Readable by the
 * student and their parents; only the student says what went wrong.
 */
export function mistakeRoutes(route: Router) {
  route.get(
    '/students/:id/mistakes/summary',
    { auth: 'parentOrStudent', params: STUDENT_ID },
    async ({ principal, params }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().mistakes.summary(params.id);
    },
  );

  route.get(
    '/students/:id/mistakes',
    { auth: 'parentOrStudent', params: STUDENT_ID, query: listQuerySchema },
    async ({ principal, params, query }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().mistakes.list(params.id, query);
    },
  );

  route.get(
    '/students/:id/mistakes/:mistakeId',
    { auth: 'parentOrStudent', params: { ...STUDENT_ID, ...MISTAKE_ID } },
    async ({ principal, params }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().mistakes.get(params.id, params.mistakeId);
    },
  );

  // The student's own error log (student token).
  route.get('/student/mistakes/summary', { auth: 'student' }, ({ principal }) =>
    c().mistakes.summary(principal.studentId),
  );
  route.get(
    '/student/mistakes',
    { auth: 'student', query: listQuerySchema },
    ({ principal, query }) => c().mistakes.list(principal.studentId, query),
  );
  route.get(
    '/student/mistakes/:mistakeId',
    { auth: 'student', params: MISTAKE_ID },
    ({ principal, params }) => c().mistakes.get(principal.studentId, params.mistakeId),
  );

  route.post(
    '/mistakes/:mistakeId/report',
    { auth: 'student', params: MISTAKE_ID, body: reportSchema, status: 200 },
    ({ principal, params, body }) =>
      c().mistakes.report(principal.studentId, params.mistakeId, body.type),
  );
}
