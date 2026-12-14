import { examPaperQuerySchema, worksheetQuerySchema } from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

/**
 * Offline printables: exam papers (generated with the attempt selection rules — no attempt is
 * created) and chapter/topic worksheets (deterministic by seed), both with answer keys.
 * Malformed ids answer 404 ("Student not found" / "Exam not found").
 */
export function printablesRoutes(route: Router) {
  // ------------------------------------------------------------------ the signed-in student's own
  route.get(
    '/exams/:templateId/paper',
    { auth: 'student', params: { templateId: { notFound: 'Exam' } }, query: examPaperQuerySchema },
    ({ principal, params, query }) =>
      c().printables.examPaper(principal.studentId, params.templateId, query),
  );

  route.get(
    '/learn/worksheet',
    { auth: 'student', query: worksheetQuerySchema },
    ({ principal, query }) => c().printables.worksheet(principal.studentId, query),
  );

  // ------------------------------------------------------------------ parent (linked child) or the child
  /** Mock tests and chapters/topics that can be printed for the child. */
  route.get(
    '/students/:id/printables',
    { auth: 'parentOrStudent', params: { id: { notFound: 'Student' } } },
    async ({ principal, params }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().printables.catalogue(params.id);
    },
  );

  route.get(
    '/students/:id/exams/:templateId/paper',
    {
      auth: 'parentOrStudent',
      params: { id: { notFound: 'Student' }, templateId: { notFound: 'Exam' } },
      query: examPaperQuerySchema,
    },
    async ({ principal, params, query }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().printables.examPaper(params.id, params.templateId, query);
    },
  );

  route.get(
    '/students/:id/worksheet',
    {
      auth: 'parentOrStudent',
      params: { id: { notFound: 'Student' } },
      query: worksheetQuerySchema,
    },
    async ({ principal, params, query }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().printables.worksheet(params.id, query);
    },
  );
}
