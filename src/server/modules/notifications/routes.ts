import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

/** In-app notifications of the signed-in parent. */
export function notificationsRoutes(route: Router) {
  /** Latest 50 notifications of the signed-in parent. */
  route.get('/notifications', { auth: 'parent' }, ({ principal }) =>
    c().notifications.list(principal.userId),
  );

  /** Mark all own notifications as read. */
  route.post('/notifications/read-all', { auth: 'parent', status: 204 }, async ({ principal }) => {
    await c().notifications.markAllRead(principal.userId);
  });

  /** Mark one own notification as read. */
  route.post(
    '/notifications/:id/read',
    { auth: 'parent', params: { id: 'uuid' }, status: 204 },
    async ({ principal, params }) => {
      await c().notifications.markRead(principal.userId, params.id);
    },
  );
}
