import { Permission } from '@/shared/constants';
import {
  assignmentListQuerySchema,
  createAssignmentSchema,
  startExamAttemptSchema,
} from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

const manage = { auth: 'user', permissions: [Permission.ASSIGNMENTS_MANAGE] } as const;
const ASSIGNMENT = { notFound: 'Assignment' } as const;
const STUDENT = { notFound: 'Student' } as const;

/**
 * Teacher assignments (see AssignmentsService). Teachers set and follow them under /admin; a
 * student takes theirs under /assignments; a parent (or the child) reads results and leaderboards
 * under /students/:id/assignments. Staff read any child's under /admin/students (staff-routes).
 */
export function assignmentsRoutes(route: Router) {
  // ---------------------------------------------------------------- teachers
  route.get('/admin/assignments/options', manage, () => c().assignments.options());

  route.get('/admin/assignments', { ...manage, query: assignmentListQuerySchema }, ({ query }) =>
    c().assignments.list(query),
  );

  route.post(
    '/admin/assignments',
    { ...manage, body: createAssignmentSchema },
    ({ principal, body }) => c().assignments.create(principal, body),
  );

  route.get('/admin/assignments/:id', { ...manage, params: { id: ASSIGNMENT } }, ({ params }) =>
    c().assignments.detail(params.id, { staff: true, studentId: null }),
  );

  route.post(
    '/admin/assignments/:id/cancel',
    { ...manage, params: { id: ASSIGNMENT }, status: 200 },
    ({ principal, params }) => c().assignments.cancel(principal, params.id),
  );

  /** FIXED only: the class paper (no name on it), printed to PDF by the browser. */
  route.get(
    '/admin/assignments/:id/paper',
    { ...manage, params: { id: ASSIGNMENT } },
    ({ params }) => c().assignments.paper(params.id),
  );

  // ---------------------------------------------------------------- the signed-in student
  route.get('/assignments', { auth: 'student' }, ({ principal }) =>
    c().assignments.forStudent(principal.studentId),
  );

  route.get(
    '/assignments/:assignmentId',
    { auth: 'student', params: { assignmentId: ASSIGNMENT } },
    ({ principal, params }) =>
      c().assignments.detail(params.assignmentId, {
        staff: false,
        studentId: principal.studentId,
      }),
  );

  route.post(
    '/assignments/:assignmentId/start',
    {
      auth: 'student',
      params: { assignmentId: ASSIGNMENT },
      body: startExamAttemptSchema,
      status: 200,
    },
    ({ principal, params, body }) =>
      c().assignments.start(principal.studentId, params.assignmentId, body.idempotencyKey),
  );

  // ---------------------------------------------------------------- parent (linked child) or the child
  route.get(
    '/students/:id/assignments',
    { auth: 'parentOrStudent', params: { id: STUDENT } },
    async ({ principal, params }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().assignments.forStudent(params.id);
    },
  );

  route.get(
    '/students/:id/assignments/:assignmentId',
    { auth: 'parentOrStudent', params: { id: STUDENT, assignmentId: ASSIGNMENT } },
    async ({ principal, params }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().assignments.detail(params.assignmentId, { staff: false, studentId: params.id });
    },
  );
}
