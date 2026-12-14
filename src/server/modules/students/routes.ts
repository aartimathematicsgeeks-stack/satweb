import { createStudentSchema } from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';
import { patchOf } from '@/server/http/validation';

/** Parent-managed child profiles CRUD. */
export function studentsRoutes(route: Router) {
  route.get('/students', { auth: 'parent' }, ({ principal }) => c().students.list(principal));

  route.post('/students', { auth: 'parent', body: createStudentSchema }, ({ principal, body }) =>
    c().students.create(principal, body),
  );

  route.get('/students/:id', { auth: 'parent', params: { id: 'uuid' } }, ({ principal, params }) =>
    c().students.get(principal, params.id),
  );

  /** Partial update: only fields present in the body change. */
  route.patch(
    '/students/:id',
    { auth: 'parent', params: { id: 'uuid' }, body: patchOf(createStudentSchema) },
    ({ principal, params, body }) => c().students.update(principal, params.id, body),
  );

  route.delete(
    '/students/:id',
    { auth: 'parent', params: { id: 'uuid' }, status: 204 },
    async ({ principal, params }) => {
      await c().students.remove(principal, params.id);
    },
  );
}
