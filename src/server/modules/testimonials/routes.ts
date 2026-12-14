import { Permission } from '@/shared/constants';
import {
  testimonialCandidatesQuerySchema,
  testimonialCreateSchema,
  testimonialRequestSchema,
  testimonialSubmitSchema,
  testimonialUpdateSchema,
} from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

/**
 * Admin → Testimonials (super admin: settings.manage), and the public /testimonial/<token> form a
 * requested parent fills in. The homepage reads published testimonials server-side.
 */
export function testimonialsRoutes(route: Router) {
  const perms = [Permission.SETTINGS_MANAGE];

  /** Published testimonials (a handful of short rows), for client screens such as billing. */
  route.get('/public/testimonials', { auth: 'public' }, () => c().testimonials.published());

  route.get('/admin/testimonials', { auth: 'user', permissions: perms }, () =>
    c().testimonials.list(),
  );

  /** Parent accounts to choose from when sending requests (search by name or email). */
  route.get(
    '/admin/testimonials/candidates',
    { auth: 'user', permissions: perms, query: testimonialCandidatesQuerySchema },
    ({ query }) => c().testimonials.candidates(query.q),
  );

  /** Emails a testimonial request to each chosen parent (skips anyone already asked). */
  route.post(
    '/admin/testimonials/requests',
    { auth: 'user', permissions: perms, body: testimonialRequestSchema, status: 200 },
    ({ principal, body }) => c().testimonials.request(principal, body),
  );

  route.post(
    '/admin/testimonials/:id/resend',
    { auth: 'user', permissions: perms, params: { id: 'uuid' }, status: 200 },
    ({ principal, params }) => c().testimonials.resend(principal, params.id),
  );

  route.post(
    '/admin/testimonials',
    { auth: 'user', permissions: perms, body: testimonialCreateSchema },
    ({ principal, body }) => c().testimonials.create(principal, body),
  );

  route.patch(
    '/admin/testimonials/:id',
    { auth: 'user', permissions: perms, params: { id: 'uuid' }, body: testimonialUpdateSchema },
    ({ principal, params, body }) => c().testimonials.update(principal, params.id, body),
  );

  route.delete(
    '/admin/testimonials/:id',
    { auth: 'user', permissions: perms, params: { id: 'uuid' }, status: 204 },
    async ({ principal, params }) => {
      await c().testimonials.remove(principal, params.id);
    },
  );

  // ---------------------------------------------------------------- public form (token is the key)
  route.get(
    '/testimonial-requests/:token',
    { auth: 'public', rateLimit: { key: 'testimonial.view', limit: 30, windowSec: 60 } },
    ({ params }) => c().testimonials.form(params.token),
  );

  route.post(
    '/testimonial-requests/:token',
    {
      auth: 'public',
      body: testimonialSubmitSchema,
      status: 200,
      rateLimit: { key: 'testimonial.submit', limit: 10, windowSec: 60 },
    },
    ({ params, body }) => c().testimonials.submit(params.token, body),
  );
}
