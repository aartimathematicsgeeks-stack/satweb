import { Permission, ROLE_CODES } from '@/shared/constants';
import {
  adminInviteStaffSchema,
  adminParentInviteSchema,
  adminUserUpdateSchema,
  appSettingUpdateSchema,
  featureFlagUpdateSchema,
  paginationQuerySchema,
  z,
} from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

const userListQuerySchema = paginationQuerySchema.extend({ role: z.enum(ROLE_CODES).optional() });
const auditListQuerySchema = paginationQuerySchema.extend({
  entityType: z.string().max(60).optional(),
  entityId: z.string().max(100).optional(),
  action: z.string().max(100).optional(),
  actorUserId: z.uuid().optional(),
});

const usersManage = { auth: 'user', permissions: [Permission.USERS_MANAGE] } as const;
const settingsManage = { auth: 'user', permissions: [Permission.SETTINGS_MANAGE] } as const;

/** Admin operations: stats, users/staff invites, feature flags, settings, audit logs. */
export function adminRoutes(route: Router) {
  route.get('/admin/stats', { auth: 'user', permissions: [Permission.ANALYTICS_VIEW] }, () =>
    c().admin.stats(),
  );

  route.get('/admin/users', { ...usersManage, query: userListQuerySchema }, ({ query }) =>
    c().admin.listUsers(query),
  );
  route.patch(
    '/admin/users/:id',
    { ...usersManage, params: { id: 'uuid' }, body: adminUserUpdateSchema },
    ({ principal, params, body }) => c().admin.updateUser(principal, params.id, body),
  );
  route.post(
    '/admin/users/staff',
    { ...usersManage, body: adminInviteStaffSchema },
    ({ principal, body }) => c().admin.inviteStaff(principal, body),
  );

  // Parent invitations (arrangements other than NONE also need billing.manage, checked in the service).
  route.get('/admin/parent-invites', usersManage, () => c().parentInvites.list());
  route.post(
    '/admin/parent-invites',
    {
      ...usersManage,
      body: adminParentInviteSchema,
      rateLimit: { key: 'admin.parent-invites', limit: 30, windowSec: 60 },
    },
    ({ principal, body }) => c().parentInvites.create(principal, body),
  );
  route.post(
    '/admin/parent-invites/:id/resend',
    { ...usersManage, params: { id: { notFound: 'Invitation' } }, status: 200 },
    ({ principal, params }) => c().parentInvites.resend(principal, params.id),
  );
  route.post(
    '/admin/parent-invites/:id/cancel',
    { ...usersManage, params: { id: { notFound: 'Invitation' } }, status: 200 },
    ({ principal, params }) => c().parentInvites.cancel(principal, params.id),
  );
  /** The public /invite/<token> page (no sign-in; the token is the key). */
  route.get(
    '/invite/:token',
    { auth: 'public', rateLimit: { key: 'invite.view', limit: 30, windowSec: 60 } },
    ({ params }) => c().parentInvites.publicView(params.token),
  );

  route.get('/admin/feature-flags', settingsManage, () => c().admin.listFlags());
  route.patch(
    '/admin/feature-flags/:key',
    { ...settingsManage, body: featureFlagUpdateSchema },
    ({ principal, params, body }) => c().admin.updateFlag(principal, params.key, body),
  );

  route.get('/admin/settings', settingsManage, () => c().admin.listSettings());
  route.patch(
    '/admin/settings/:key',
    { ...settingsManage, body: appSettingUpdateSchema },
    ({ principal, params, body }) => c().admin.updateSetting(principal, params.key, body.value),
  );

  route.get(
    '/admin/audit-logs',
    { auth: 'user', permissions: [Permission.AUDIT_VIEW], query: auditListQuerySchema },
    ({ query }) => c().admin.auditLogs(query),
  );
}
