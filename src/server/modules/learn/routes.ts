import { knowledgeCheckSchema, lessonProgressSchema } from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';
import { toStudentSummary } from '../students/student-summary';

/**
 * The signed-in child's own profile, dashboard and progress (`/student/*`), and student
 * learning: subjects, chapters, lessons, progress (`/learn/*`). Malformed ids answer 404.
 */
export function learnRoutes(route: Router) {
  // ------------------------------------------------------------------ /student
  route.get('/student/me', { auth: 'student' }, async ({ principal }) =>
    toStudentSummary(await c().studentScope.student(principal.studentId)),
  );

  /** Home screen: progress, subjects, continue learning, recommendations, exams, daily challenge. */
  route.get('/student/dashboard', { auth: 'student' }, ({ principal }) =>
    c().learn.dashboard(principal.studentId),
  );

  route.get('/student/achievements', { auth: 'student' }, ({ principal }) =>
    c().gamification.listAchievements(principal.studentId),
  );

  route.get('/student/progress', { auth: 'student' }, ({ principal }) =>
    c().analytics.progressReport(principal.studentId),
  );

  route.get('/student/performance', { auth: 'student' }, ({ principal }) =>
    c().analytics.performance(principal.studentId),
  );

  // ------------------------------------------------------------------ /learn
  route.get('/learn/subjects', { auth: 'student' }, ({ principal }) =>
    c().learn.subjects(principal.studentId),
  );

  route.get(
    '/learn/subjects/:subjectId/chapters',
    { auth: 'student', params: { subjectId: { notFound: 'Subject' } } },
    ({ principal, params }) => c().learn.chapters(principal.studentId, params.subjectId),
  );

  route.get(
    '/learn/chapters/:chapterId',
    { auth: 'student', params: { chapterId: { notFound: 'Chapter' } } },
    ({ principal, params }) => c().learn.chapter(principal.studentId, params.chapterId),
  );

  route.get(
    '/learn/lessons/:lessonId',
    { auth: 'student', params: { lessonId: { notFound: 'Lesson' } } },
    ({ principal, params }) => c().learn.lesson(principal.studentId, params.lessonId),
  );

  /** Mark a lesson section complete (idempotent per section). */
  route.post(
    '/learn/lessons/:lessonId/progress',
    {
      auth: 'student',
      params: { lessonId: { notFound: 'Lesson' } },
      body: lessonProgressSchema,
      status: 200,
    },
    ({ principal, params, body }) =>
      c().learn.completeSection(principal.studentId, params.lessonId, body),
  );

  /** Check an in-lesson question (evaluated server-side). */
  route.post(
    '/learn/lessons/:lessonId/check',
    {
      auth: 'student',
      params: { lessonId: { notFound: 'Lesson' } },
      body: knowledgeCheckSchema,
      status: 200,
    },
    ({ principal, params, body }) => c().learn.check(principal.studentId, params.lessonId, body),
  );
}
