import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import { createTestApp, type TestApp } from './harness';
import { studentFixture } from './fixtures';

const READS = [
  'classes',
  'overview',
  'progress',
  'performance',
  'recommendations',
  'activity',
  'achievements',
  'exam-attempts',
  'mistakes/summary',
];

describe('Admin → Students (teachers)', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  it('lets teachers and Super Admins see every child, and nobody else', async () => {
    const f = await studentFixture(t, { parentName: 'Priya Rao' });
    const teacher = await t.factory.staff([RoleCode.TEACHER]);
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const editor = await t.factory.staff([RoleCode.CONTENT_MANAGER]);

    for (const who of [teacher, admin]) {
      const list = await t.call('GET', '/api/v1/admin/students', { token: who.token }).expect(200);
      expect(list.body.total).toBe(1);
      expect(list.body.items[0]).toMatchObject({
        id: f.student.id,
        parents: [{ name: 'Priya Rao', email: f.parent.user.email }],
        deletedAt: null,
      });
      await t
        .call('GET', `/api/v1/admin/students/${f.student.id}`, { token: who.token })
        .expect(200);
      for (const r of READS)
        await t
          .call('GET', `/api/v1/admin/students/${f.student.id}/${r}`, { token: who.token })
          .expect(200);
    }
    for (const token of [editor.token, f.parent.token]) {
      await t.call('GET', '/api/v1/admin/students', { token }).expect(403);
      await t.call('GET', `/api/v1/admin/students/${f.student.id}/overview`, { token }).expect(403);
    }
    await t.call('GET', '/api/v1/admin/students').expect(401);

    // Searching by parent email finds the child; opening a profile is audited.
    const found = await t
      .call('GET', '/api/v1/admin/students', {
        token: teacher.token,
        query: { q: f.parent.user.email },
      })
      .expect(200);
    expect(found.body.total).toBe(1);
    expect(
      await t.prisma.auditLog.count({
        where: { action: 'student.staff_view', entityId: f.student.id },
      }),
    ).toBe(2);
  });

  it('keeps a deleted child visible to staff until it is erased', async () => {
    const f = await studentFixture(t);
    const teacher = await t.factory.staff([RoleCode.TEACHER]);
    await t
      .call('DELETE', `/api/v1/students/${f.student.id}`, { token: f.parent.token })
      .expect(204);

    // Gone for the parent…
    await t
      .call('GET', `/api/v1/students/${f.student.id}/overview`, { token: f.parent.token })
      .expect(404);
    // …hidden from the default staff list, shown under "deleted" with its erasure date.
    const active = await t.call('GET', '/api/v1/admin/students', { token: teacher.token });
    expect(active.body.total).toBe(0);
    const deleted = await t
      .call('GET', '/api/v1/admin/students', { token: teacher.token, query: { status: 'deleted' } })
      .expect(200);
    expect(deleted.body.items[0]).toMatchObject({ id: f.student.id });
    expect(deleted.body.items[0].deletedAt).toBeTruthy();
    expect(deleted.body.items[0].erasesAt).toBeTruthy();

    const detail = await t
      .call('GET', `/api/v1/admin/students/${f.student.id}`, { token: teacher.token })
      .expect(200);
    expect(detail.body.erasesAt).toBe(deleted.body.items[0].erasesAt);
    for (const r of READS)
      await t
        .call('GET', `/api/v1/admin/students/${f.student.id}/${r}`, { token: teacher.token })
        .expect(200);

    // After erasure there is nothing left to show.
    await t.prisma.dataDeletionRequest.updateMany({ data: { scheduledFor: new Date(0) } });
    await t.c.deletion.processDue();
    await t
      .call('GET', `/api/v1/admin/students/${f.student.id}`, { token: teacher.token })
      .expect(404);
  });

  it('serves a month calendar, daily progress and the raw activity log', async () => {
    const f = await studentFixture(t);
    const teacher = await t.factory.staff([RoleCode.TEACHER]);
    const base = { studentId: f.student.id, gradeId: f.a.grade.id };
    await t.prisma.learningActivity.createMany({
      data: [
        {
          ...base,
          type: 'LESSON_COMPLETED',
          title: 'Lesson A',
          date: '2026-11-03',
          durationSec: 900,
          xp: 20,
        },
        {
          ...base,
          type: 'PRACTICE_ANSWER',
          title: 'Answer',
          date: '2026-11-03',
          durationSec: 60,
          xp: 2,
        },
        {
          ...base,
          type: 'PRACTICE_COMPLETED',
          title: 'Practice',
          date: '2026-11-20',
          durationSec: 1800,
          xp: 30,
        },
      ],
    });

    const cal = await t
      .call('GET', `/api/v1/admin/students/${f.student.id}/calendar`, {
        token: teacher.token,
        query: { month: '2026-11' },
      })
      .expect(200);
    expect(cal.body.days).toHaveLength(30);
    expect(cal.body.days[2]).toMatchObject({
      date: '2026-11-03',
      minutes: 16,
      lessonsCompleted: 1,
      xp: 22,
      activities: 2,
    });
    expect(cal.body.days[19]).toMatchObject({ date: '2026-11-20', minutes: 30, activities: 1 });
    expect(cal.body.days[0]).toMatchObject({ minutes: 0, activities: 0 });
    await t
      .call('GET', `/api/v1/admin/students/${f.student.id}/calendar`, {
        token: teacher.token,
        query: { month: '2026-13' },
      })
      .expect(400);

    const all = await t
      .call('GET', `/api/v1/admin/students/${f.student.id}/activities`, { token: teacher.token })
      .expect(200);
    expect(all.body.total).toBe(3);
    expect(all.body.items.map((a: { type: string }) => a.type)).toContain('PRACTICE_ANSWER');
    const day = await t
      .call('GET', `/api/v1/admin/students/${f.student.id}/activities`, {
        token: teacher.token,
        query: { date: '2026-11-03', type: 'LESSON_COMPLETED' },
      })
      .expect(200);
    expect(day.body.items).toEqual([
      expect.objectContaining({ title: 'Lesson A', date: '2026-11-03', xp: 20, durationSec: 900 }),
    ]);

    const detail = await t
      .call('GET', `/api/v1/admin/students/${f.student.id}`, { token: teacher.token })
      .expect(200);
    expect(detail.body).toMatchObject({
      firstActiveDate: '2026-11-03',
      lastActiveDate: '2026-11-20',
    });
  });

  it('gives every Super Admin the Teacher role', async () => {
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const other = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const res = await t
      .call('PATCH', `/api/v1/admin/users/${other.user.id}`, {
        token: admin.token,
        body: { roles: [RoleCode.SUPER_ADMIN] },
      })
      .expect(200);
    expect([...res.body.roles].sort()).toEqual([RoleCode.SUPER_ADMIN, RoleCode.TEACHER].sort());
  });
});
