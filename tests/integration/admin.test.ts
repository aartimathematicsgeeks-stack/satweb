import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import { createTestApp, type TestApp } from './harness';

describe('Admin operations (Workstream A)', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  it('stats require analytics.view and return real counts', async () => {
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const a = await t.factory.academics();
    const p = await t.factory.parent();
    await t.factory.student(p.user.parentProfile!.id, p.user.id, a);
    await t.factory.publishedQuestion(a.topic.id);
    await t.call('GET', '/api/v1/admin/stats', { token: manager.token }).expect(403);
    const res = await t.call('GET', '/api/v1/admin/stats', { token: admin.token }).expect(200);
    expect(res.body.users).toEqual({ parents: 1, students: 1, staff: 2 });
    expect(res.body.content.questionsPublished).toBe(1);
  });

  it('users: list, change roles/status, self-protection, permission cache invalidation', async () => {
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const editor = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const parent = await t.factory.parent();
    await t.call('GET', '/api/v1/admin/users', { token: editor.token }).expect(403);

    const list = await t
      .call('GET', '/api/v1/admin/users', { query: { role: 'PARENT' }, token: admin.token })
      .expect(200);
    expect(list.body.total).toBe(1);
    expect(list.body.items[0]).toMatchObject({
      id: parent.user.id,
      roles: ['PARENT'],
      studentCount: 0,
    });

    // Grant reviewer rights to the editor: takes effect immediately.
    await t.call('GET', '/api/v1/admin/review-queue', { token: editor.token }).expect(200);
    const upd = await t
      .call('PATCH', `/api/v1/admin/users/${editor.user.id}`, {
        token: admin.token,
        body: { roles: ['CONTENT_MANAGER', 'CONTENT_REVIEWER'] },
      })
      .expect(200);
    expect(upd.body.roles).toEqual(['CONTENT_MANAGER', 'CONTENT_REVIEWER']);
    const me = await t.call('GET', '/api/v1/me', { token: editor.token }).expect(200);
    expect(me.body.user.permissions).toContain('content.review');

    await t
      .call('PATCH', `/api/v1/admin/users/${admin.user.id}`, {
        token: admin.token,
        body: { roles: ['CONTENT_MANAGER'] },
      })
      .expect(400);
    await t
      .call('PATCH', `/api/v1/admin/users/${admin.user.id}`, {
        token: admin.token,
        body: { status: 'SUSPENDED' },
      })
      .expect(400);
    await t
      .call('PATCH', `/api/v1/admin/users/${parent.user.id}`, {
        token: admin.token,
        body: { roles: ['CONTENT_MANAGER'] },
      })
      .expect(400);

    await t
      .call('PATCH', `/api/v1/admin/users/${editor.user.id}`, {
        token: admin.token,
        body: { status: 'SUSPENDED' },
      })
      .expect(200);
    await t.call('GET', '/api/v1/me', { token: editor.token }).expect(403);
    expect(
      await t.prisma.auditLog.count({
        where: { action: 'admin.user_update', entityId: editor.user.id },
      }),
    ).toBe(2);
  });

  it('invites staff (DB-only without a Supabase service key)', async () => {
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const res = await t
      .call('POST', '/api/v1/admin/users/staff', {
        token: admin.token,
        body: { email: 'New.Editor@Example.test', name: 'New Editor', roles: ['CONTENT_MANAGER'] },
      })
      .expect(201);
    expect(res.body).toMatchObject({
      email: 'new.editor@example.test',
      roles: ['CONTENT_MANAGER'],
      status: 'ACTIVE',
    });
    await t
      .call('POST', '/api/v1/admin/users/staff', {
        token: admin.token,
        body: { email: 'new.editor@example.test', name: 'Dup', roles: ['CONTENT_MANAGER'] },
      })
      .expect(409);
    await t
      .call('POST', '/api/v1/admin/users/staff', {
        token: admin.token,
        body: { email: 'p@example.test', name: 'Parent?', roles: ['PARENT'] },
      })
      .expect(400);
  });

  it('feature flags and settings', async () => {
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    await t.call('GET', '/api/v1/admin/feature-flags', { token: manager.token }).expect(403);
    const flags = await t
      .call('GET', '/api/v1/admin/feature-flags', { token: admin.token })
      .expect(200);
    expect(flags.body.map((f: { key: string }) => f.key)).toContain('ai.tutor');

    const off = await t
      .call('PATCH', '/api/v1/admin/feature-flags/ai.tutor', {
        token: admin.token,
        body: { enabled: false, description: 'Paused' },
      })
      .expect(200);
    expect(off.body).toMatchObject({ key: 'ai.tutor', enabled: false, description: 'Paused' });
    const cfg = await t.call('GET', '/api/v1/public/config').expect(200);
    expect(cfg.body.features['ai.tutor']).toBe(false);
    await t
      .call('PATCH', '/api/v1/admin/feature-flags/no.such.flag', {
        token: admin.token,
        body: { enabled: true },
      })
      .expect(404);

    const s = await t
      .call('PATCH', '/api/v1/admin/settings/support.hours', {
        token: admin.token,
        body: { value: { from: 9, to: 18 } },
      })
      .expect(200);
    expect(s.body.value).toEqual({ from: 9, to: 18 });
    const settings = await t
      .call('GET', '/api/v1/admin/settings', { token: admin.token })
      .expect(200);
    expect(settings.body).toHaveLength(1);
  });

  it('audit logs are filterable and require audit.view', async () => {
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    await t
      .call('PATCH', '/api/v1/admin/feature-flags/exams.enabled', {
        token: admin.token,
        body: { enabled: true },
      })
      .expect(200);
    await t.call('GET', '/api/v1/admin/audit-logs', { token: manager.token }).expect(403);
    const res = await t
      .call('GET', '/api/v1/admin/audit-logs', {
        query: { entityType: 'FEATURE_FLAG', entityId: 'exams.enabled' },
        token: admin.token,
      })
      .expect(200);
    expect(res.body.total).toBe(1);
    expect(res.body.items[0]).toMatchObject({
      action: 'admin.feature_flag_update',
      actor: { id: admin.user.id, email: admin.user.email },
    });
  });
});
