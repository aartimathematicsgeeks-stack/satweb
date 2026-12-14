import { z } from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

/** `gradeId`: look back at an earlier class (progress is kept per class); default the current one. */
const gradeQuerySchema = z.object({ gradeId: z.string().uuid().optional() });
const activityQuerySchema = gradeQuerySchema.extend({
  days: z.coerce.number().int().min(1).max(90).default(30),
});

/** Malformed ids answer 404 "Student not found" (probing reveals nothing); value lower-cased. */
const STUDENT_ID = { id: { notFound: 'Student' } } as const;

/** Per-child analytics for the child's parents and the child (ownership enforced on every route). */
export function analyticsRoutes(route: Router) {
  route.get(
    '/students/:id/classes',
    { auth: 'parentOrStudent', params: STUDENT_ID },
    async ({ principal, params }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().analytics.classes(params.id);
    },
  );

  route.get(
    '/students/:id/overview',
    { auth: 'parentOrStudent', params: STUDENT_ID, query: gradeQuerySchema },
    async ({ principal, params, query }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      const overview = await c().analytics.overview(params.id, query.gradeId);
      // The level suggestion is for the parent; the child never sees it.
      return principal.type === 'STUDENT' ? { ...overview, levelSuggestion: null } : overview;
    },
  );

  route.get(
    '/students/:id/progress',
    { auth: 'parentOrStudent', params: STUDENT_ID, query: gradeQuerySchema },
    async ({ principal, params, query }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().analytics.progressReport(params.id, query.gradeId);
    },
  );

  route.get(
    '/students/:id/performance',
    { auth: 'parentOrStudent', params: STUDENT_ID, query: gradeQuerySchema },
    async ({ principal, params, query }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().analytics.performance(params.id, query.gradeId);
    },
  );

  route.get(
    '/students/:id/recommendations',
    { auth: 'parentOrStudent', params: STUDENT_ID },
    async ({ principal, params }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().analytics.recommendations(params.id);
    },
  );

  route.get(
    '/students/:id/activity',
    { auth: 'parentOrStudent', params: STUDENT_ID, query: activityQuerySchema },
    async ({ principal, params, query }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().analytics.activity(params.id, query.days, query.gradeId);
    },
  );

  route.get(
    '/students/:id/achievements',
    { auth: 'parentOrStudent', params: STUDENT_ID, query: gradeQuerySchema },
    async ({ principal, params, query }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().gamification.listAchievements(params.id, query.gradeId);
    },
  );
}
