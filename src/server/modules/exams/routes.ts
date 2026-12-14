import { CONTENT_STATUSES, Permission } from '@/shared/constants';
import {
  contentTransitionSchema,
  examStructureInputSchema,
  examTemplateInputSchema,
  paginationQuerySchema,
  saveExamAnswersSchema,
  startExamAttemptSchema,
  submitExamAttemptSchema,
  z,
} from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

const EXAM = { notFound: 'Exam' } as const;
const ATTEMPT = { notFound: 'Exam attempt' } as const;
const STUDENT = { notFound: 'Student' } as const;
const TEMPLATE = { notFound: 'Exam template' } as const;

const listQuerySchema = paginationQuerySchema.extend({
  status: z.enum(CONTENT_STATUSES).optional(),
  gradeId: z.uuid().optional(),
});
const updateSchema = examTemplateInputSchema.partial();

/** Exam engine (student attempts, autosave, scoring), parent result views, exam template admin. */
export function examsRoutes(route: Router) {
  // ---------------------------------------------------------------- /exams (student)
  /** Published mock tests for the student's grade. */
  route.get('/exams', { auth: 'student' }, ({ principal }) =>
    c().examCatalog.list(principal.studentId),
  );

  route.get(
    '/exams/:templateId',
    { auth: 'student', params: { templateId: EXAM } },
    ({ principal, params }) => c().examCatalog.detail(principal.studentId, params.templateId),
  );

  /** Start (or resume) an attempt; idempotent by idempotencyKey. */
  route.post(
    '/exams/:templateId/attempts',
    { auth: 'student', params: { templateId: EXAM }, body: startExamAttemptSchema, status: 200 },
    ({ principal, params, body }) =>
      c().examAttempts.start(principal.studentId, params.templateId, body.idempotencyKey),
  );

  // ---------------------------------------------------------------- /exam-attempts (student)
  route.get('/exam-attempts', { auth: 'student' }, ({ principal }) =>
    c().examAttempts.listForStudent(principal.studentId),
  );

  /** Attempt state with saved answers and server-authoritative remaining time. */
  route.get(
    '/exam-attempts/:id',
    { auth: 'student', params: { id: ATTEMPT } },
    ({ principal, params }) => c().examAttempts.state(principal.studentId, params.id),
  );

  /** Batched autosave (idempotent per batch; stale clientSeq ignored). */
  route.post(
    '/exam-attempts/:id/answers',
    { auth: 'student', params: { id: ATTEMPT }, body: saveExamAnswersSchema, status: 200 },
    ({ principal, params, body }) =>
      c().examAttempts.saveAnswers(principal.studentId, params.id, body),
  );

  route.post(
    '/exam-attempts/:id/pause',
    { auth: 'student', params: { id: ATTEMPT }, status: 200 },
    ({ principal, params }) => c().examAttempts.pause(principal.studentId, params.id),
  );

  route.post(
    '/exam-attempts/:id/resume',
    { auth: 'student', params: { id: ATTEMPT }, status: 200 },
    ({ principal, params }) => c().examAttempts.resume(principal.studentId, params.id),
  );

  /** Submit and score (idempotent; scored exactly once). */
  route.post(
    '/exam-attempts/:id/submit',
    { auth: 'student', params: { id: ATTEMPT }, body: submitExamAttemptSchema, status: 200 },
    ({ principal, params, body }) =>
      c().examAttempts.submit(principal.studentId, params.id, body.idempotencyKey),
  );

  route.get(
    '/exam-attempts/:id/result',
    { auth: 'student', params: { id: ATTEMPT } },
    ({ principal, params }) => c().examAttempts.result(principal.studentId, params.id),
  );

  // ---------------------------------------------------------------- /students/:id/exam-attempts
  /** Parent (or the child) view of a child's exam history and results. */
  route.get(
    '/students/:id/exam-attempts',
    {
      auth: 'parentOrStudent',
      params: { id: STUDENT },
      query: z.object({ gradeId: z.string().uuid().optional() }),
    },
    async ({ principal, params, query }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().examAttempts.listForStudent(params.id, query.gradeId);
    },
  );

  route.get(
    '/students/:id/exam-attempts/:attemptId/result',
    { auth: 'parentOrStudent', params: { id: STUDENT, attemptId: ATTEMPT } },
    async ({ principal, params }) => {
      await c().studentAccess.assertAccess(principal, params.id);
      return c().examAttempts.result(params.id, params.attemptId);
    },
  );

  // ---------------------------------------------------------------- /admin/exam-templates
  route.get(
    '/admin/exam-templates',
    { auth: 'user', permissions: [Permission.CONTENT_READ], query: listQuerySchema },
    ({ query }) => c().examTemplateAdmin.list(query),
  );

  route.get(
    '/admin/exam-templates/:id',
    { auth: 'user', permissions: [Permission.CONTENT_READ], params: { id: TEMPLATE } },
    ({ principal, params }) => c().examTemplateAdmin.get(principal, params.id),
  );

  /** Per-rule availability, feasibility and difficulty mix of the candidate pool. */
  route.get(
    '/admin/exam-templates/:id/preview',
    { auth: 'user', permissions: [Permission.CONTENT_READ], params: { id: TEMPLATE } },
    ({ params }) => c().examTemplateAdmin.preview(params.id),
  );

  route.post(
    '/admin/exam-templates',
    { auth: 'user', permissions: [Permission.EXAMS_MANAGE], body: examTemplateInputSchema },
    ({ principal, body }) => c().examTemplateAdmin.create(principal, body),
  );

  route.patch(
    '/admin/exam-templates/:id',
    {
      auth: 'user',
      permissions: [Permission.EXAMS_MANAGE],
      params: { id: TEMPLATE },
      body: updateSchema,
    },
    ({ principal, params, body }) => c().examTemplateAdmin.update(principal, params.id, body),
  );

  route.put(
    '/admin/exam-templates/:id/structure',
    {
      auth: 'user',
      permissions: [Permission.EXAMS_MANAGE],
      params: { id: TEMPLATE },
      body: examStructureInputSchema,
    },
    ({ principal, params, body }) =>
      c().examTemplateAdmin.replaceStructure(principal, params.id, body),
  );

  /** Workflow permissions per target status are enforced by ContentWorkflowService. */
  route.post(
    '/admin/exam-templates/:id/transition',
    {
      auth: 'user',
      permissions: [Permission.CONTENT_READ],
      params: { id: TEMPLATE },
      body: contentTransitionSchema,
      status: 200,
    },
    ({ principal, params, body }) => c().examTemplateAdmin.transition(principal, params.id, body),
  );

  route.delete(
    '/admin/exam-templates/:id',
    {
      auth: 'user',
      permissions: [Permission.EXAMS_MANAGE],
      params: { id: TEMPLATE },
      status: 204,
    },
    async ({ principal, params }) => {
      await c().examTemplateAdmin.remove(principal, params.id);
    },
  );
}
