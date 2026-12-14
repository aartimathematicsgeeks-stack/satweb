import { Permission } from '@/shared/constants';
import {
  contentTransitionSchema,
  createQuestionSchema,
  passageInputSchema,
  passageListQuerySchema,
  questionListQuerySchema,
  updateQuestionSchema,
} from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

const read = { auth: 'user', permissions: [Permission.CONTENT_READ] } as const;
const write = { auth: 'user', permissions: [Permission.CONTENT_WRITE] } as const;

/** Question bank (admin). */
export function questionsRoutes(route: Router) {
  route.get('/admin/questions', { ...read, query: questionListQuerySchema }, ({ query }) =>
    c().questions.list(query),
  );
  route.post('/admin/questions', { ...write, body: createQuestionSchema }, ({ principal, body }) =>
    c().questions.create(principal, body),
  );
  route.get('/admin/questions/:id', { ...read, params: { id: 'uuid' } }, ({ principal, params }) =>
    c().questions.get(principal, params.id),
  );
  /** Full-content update. Editing a published question creates a new draft version. */
  route.put(
    '/admin/questions/:id',
    { ...write, params: { id: 'uuid' }, body: updateQuestionSchema },
    ({ principal, params, body }) => c().questions.update(principal, params.id, body),
  );
  /** Workflow transition; the permission required depends on the target status. */
  route.post(
    '/admin/questions/:id/transition',
    { ...read, params: { id: 'uuid' }, body: contentTransitionSchema },
    ({ principal, params, body }) => c().questions.transition(principal, params.id, body),
  );
  route.get('/admin/questions/:id/versions', { ...read, params: { id: 'uuid' } }, ({ params }) =>
    c().questions.versions(params.id),
  );
  route.get('/admin/questions/:id/reviews', { ...read, params: { id: 'uuid' } }, ({ params }) =>
    c().questions.reviews(params.id),
  );
  route.get('/admin/questions/:id/preview', { ...read, params: { id: 'uuid' } }, ({ params }) =>
    c().questions.preview(params.id),
  );

  /** Reading passages for passage sets. Immutable: to fix one, create a new passage. */
  route.get('/admin/passages', { ...read, query: passageListQuerySchema }, ({ query }) =>
    c().passages.list(query),
  );
  route.post('/admin/passages', { ...write, body: passageInputSchema }, ({ principal, body }) =>
    c().passages.create(principal, body),
  );
  route.get('/admin/passages/:id', { ...read, params: { id: 'uuid' } }, ({ params }) =>
    c().passages.get(params.id),
  );
}
