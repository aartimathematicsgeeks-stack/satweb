import { Permission } from '@/shared/constants';
import {
  staffActivityQuerySchema,
  staffCalendarQuerySchema,
  staffStudentListQuerySchema,
  z,
} from '@/shared/validation';
import { withDeletedStudents } from '@/server/auth/deleted-students';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

const viewAll = { auth: 'user', permissions: [Permission.STUDENTS_VIEW_ALL] } as const;
/** Malformed ids answer 404 "Student not found", like the parent routes. */
const STUDENT_ID = { id: { notFound: 'Student' } } as const;
const gradeQuery = z.object({ gradeId: z.string().uuid().optional() });
const activityQuery = gradeQuery.extend({
  days: z.coerce.number().int().min(1).max(90).default(30),
});

/**
 * Admin → Students: a read-only view of every child for teachers and Super Admins. The progress
 * endpoints mirror the parent ones (same services, same responses) and also work for a deleted
 * child until it is erased. Nothing here changes a child's data.
 */
export function staffStudentsRoutes(route: Router) {
  route.get('/admin/students', { ...viewAll, query: staffStudentListQuerySchema }, ({ query }) =>
    c().staffStudents.list(query),
  );

  route.get('/admin/students/:id', { ...viewAll, params: STUDENT_ID }, ({ principal, params }) =>
    c().staffStudents.detail(principal, params.id),
  );

  route.get(
    '/admin/students/:id/calendar',
    { ...viewAll, params: STUDENT_ID, query: staffCalendarQuerySchema },
    ({ params, query }) => c().staffStudents.calendar(params.id, query.month),
  );

  route.get(
    '/admin/students/:id/activities',
    { ...viewAll, params: STUDENT_ID, query: staffActivityQuerySchema },
    ({ params, query }) => c().staffStudents.activities(params.id, query),
  );

  /** The same reports parents see, for any child (deleted ones included until erased). */
  const read = <T>(id: string, fn: () => Promise<T>) =>
    withDeletedStudents(async () => {
      await c().staffStudents.assertExists(id);
      return fn();
    });

  route.get('/admin/students/:id/assignments', { ...viewAll, params: STUDENT_ID }, ({ params }) =>
    read(params.id, () => c().assignments.forStudent(params.id)),
  );
  route.get('/admin/students/:id/classes', { ...viewAll, params: STUDENT_ID }, ({ params }) =>
    read(params.id, () => c().analytics.classes(params.id)),
  );
  route.get(
    '/admin/students/:id/overview',
    { ...viewAll, params: STUDENT_ID, query: gradeQuery },
    ({ params, query }) => read(params.id, () => c().analytics.overview(params.id, query.gradeId)),
  );
  route.get(
    '/admin/students/:id/progress',
    { ...viewAll, params: STUDENT_ID, query: gradeQuery },
    ({ params, query }) =>
      read(params.id, () => c().analytics.progressReport(params.id, query.gradeId)),
  );
  route.get(
    '/admin/students/:id/performance',
    { ...viewAll, params: STUDENT_ID, query: gradeQuery },
    ({ params, query }) =>
      read(params.id, () => c().analytics.performance(params.id, query.gradeId)),
  );
  route.get(
    '/admin/students/:id/recommendations',
    { ...viewAll, params: STUDENT_ID },
    ({ params }) => read(params.id, () => c().analytics.recommendations(params.id)),
  );
  route.get(
    '/admin/students/:id/activity',
    { ...viewAll, params: STUDENT_ID, query: activityQuery },
    ({ params, query }) =>
      read(params.id, () => c().analytics.activity(params.id, query.days, query.gradeId)),
  );
  route.get(
    '/admin/students/:id/achievements',
    { ...viewAll, params: STUDENT_ID, query: gradeQuery },
    ({ params, query }) =>
      read(params.id, () => c().gamification.listAchievements(params.id, query.gradeId)),
  );
  route.get(
    '/admin/students/:id/exam-attempts',
    { ...viewAll, params: STUDENT_ID, query: gradeQuery },
    ({ params, query }) =>
      read(params.id, () => c().examAttempts.listForStudent(params.id, query.gradeId)),
  );
  route.get(
    '/admin/students/:id/exam-attempts/:attemptId/result',
    { ...viewAll, params: { ...STUDENT_ID, attemptId: { notFound: 'Exam attempt' } } },
    ({ params }) => read(params.id, () => c().examAttempts.result(params.id, params.attemptId)),
  );
  route.get(
    '/admin/students/:id/mistakes/summary',
    { ...viewAll, params: STUDENT_ID },
    ({ params }) => read(params.id, () => c().mistakes.summary(params.id)),
  );
}
