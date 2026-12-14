import { Permission } from '@/shared/constants';
import {
  contentTransitionSchema,
  lessonInputSchema,
  lessonListQuerySchema,
  lessonSectionsInputSchema,
} from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';
import { lessonPatchSchema } from './lessons.schemas';

const read = { auth: 'user', permissions: [Permission.CONTENT_READ] } as const;
const write = { auth: 'user', permissions: [Permission.CONTENT_WRITE] } as const;

/** Lesson authoring (admin). Student lesson delivery lives in the learn module. */
export function lessonsRoutes(route: Router) {
  route.get('/admin/lessons', { ...read, query: lessonListQuerySchema }, ({ query }) =>
    c().lessons.list(query),
  );
  route.post('/admin/lessons', { ...write, body: lessonInputSchema }, ({ principal, body }) =>
    c().lessons.create(principal, body),
  );
  route.get('/admin/lessons/:id', { ...read, params: { id: 'uuid' } }, ({ principal, params }) =>
    c().lessons.get(principal, params.id),
  );
  /** Editing a lesson under review or live returns it to DRAFT; the live snapshot is unaffected. */
  route.patch(
    '/admin/lessons/:id',
    // lessonPatchSchema has no defaults, so omitted fields are left untouched (as before).
    { ...write, params: { id: 'uuid' }, body: lessonPatchSchema },
    ({ principal, params, body }) => c().lessons.update(principal, params.id, body),
  );
  route.put(
    '/admin/lessons/:id/sections',
    { ...write, params: { id: 'uuid' }, body: lessonSectionsInputSchema },
    ({ principal, params, body }) => c().lessons.replaceSections(principal, params.id, body),
  );
  route.get('/admin/lessons/:id/preview', { ...read, params: { id: 'uuid' } }, ({ params }) =>
    c().lessons.preview(params.id),
  );
  /** Workflow transition; the permission required depends on the target status. */
  route.post(
    '/admin/lessons/:id/transition',
    { ...read, params: { id: 'uuid' }, body: contentTransitionSchema },
    ({ principal, params, body }) => c().lessons.transition(principal, params.id, body),
  );
  route.get('/admin/lessons/:id/reviews', { ...read, params: { id: 'uuid' } }, ({ params }) =>
    c().lessons.reviews(params.id),
  );
  route.delete(
    '/admin/lessons/:id',
    { ...write, params: { id: 'uuid' }, status: 204 },
    async ({ principal, params }) => {
      await c().lessons.remove(principal, params.id);
    },
  );
}
