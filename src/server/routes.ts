import 'server-only';
import { c } from './container';
import { emailRoutes } from './email/routes';
import { Router } from './http/router';
import { academicsRoutes } from './modules/academics/routes';
import { adminRoutes } from './modules/admin/routes';
import { aiRoutes } from './modules/ai/routes';
import { analyticsRoutes } from './modules/analytics/routes';
import { authRoutes } from './modules/auth/routes';
import { billingRoutes } from './modules/billing/routes';
import { contentRoutes } from './modules/content/routes';
import { examsRoutes } from './modules/exams/routes';
import { healthRoutes } from './modules/health/routes';
import { leadsRoutes } from './modules/leads/routes';
import { learnRoutes } from './modules/learn/routes';
import { lessonsRoutes } from './modules/lessons/routes';
import { notificationsRoutes } from './modules/notifications/routes';
import { practiceRoutes } from './modules/practice/routes';
import { mistakeRoutes } from './modules/mistakes/routes';
import { printablesRoutes } from './modules/printables/routes';
import { questionsRoutes } from './modules/questions/routes';
import { studentsRoutes } from './modules/students/routes';
import { staffStudentsRoutes } from './modules/students/staff-routes';
import { assignmentsRoutes } from './modules/assignments/routes';
import { testimonialsRoutes } from './modules/testimonials/routes';

/**
 * Every API route under /api/v1. One line per module: `<module>Routes(route)` registers the
 * module's `src/server/modules/<module>/routes.ts`.
 */
export function registerRoutes(route: Router) {
  healthRoutes(route);
  authRoutes(route);
  studentsRoutes(route);
  staffStudentsRoutes(route);
  assignmentsRoutes(route);
  academicsRoutes(route);
  contentRoutes(route);
  lessonsRoutes(route);
  questionsRoutes(route);
  aiRoutes(route);
  adminRoutes(route);
  analyticsRoutes(route);
  notificationsRoutes(route);
  learnRoutes(route);
  practiceRoutes(route);
  mistakeRoutes(route);
  printablesRoutes(route);
  billingRoutes(route);
  examsRoutes(route);
  emailRoutes(route);
  leadsRoutes(route);
  testimonialsRoutes(route);
}

let router: Router | null = null;

/** The application router (built once per process; dependencies resolved lazily per request). */
export function apiRouter(): Router {
  if (!router) {
    const r = new Router(() => {
      const ctr = c();
      return {
        authorize: (authorization, req) => ctr.authenticator.authorize(authorization, req),
        rateLimiter: ctr.rateLimiter,
        defaultRateLimiter: ctr.defaultRateLimiter,
        onStudentLimitReached: (principal, feature) =>
          ctr.upgradeNudges.limitReached(principal, feature),
      };
    });
    registerRoutes(r);
    router = r;
  }
  return router;
}
