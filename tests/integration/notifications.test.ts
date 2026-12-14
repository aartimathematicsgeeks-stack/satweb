import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { NotificationDto } from '@/shared/types';
import { randomUUID } from 'node:crypto';
import { isoWeekKey } from '@/server/modules/notifications/iso-week';
import { GET as weeklySummaryCron } from '@/app/api/cron/weekly-summary/route';
import { studentFixture } from './fixtures';
import { createTestApp, type TestApp } from './harness';

// Cron route handlers await `connection()`, which only works inside a Next.js request scope.
vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  connection: async () => {},
}));

describe('Notifications (Workstream B)', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  async function family() {
    const a = await t.factory.academics();
    const parent = await t.factory.parent();
    const kid = await t.factory.student(parent.user.parentProfile!.id, parent.user.id, a);
    return { a, parent, kid };
  }

  it("lists and marks only the parent's own notifications", async () => {
    const mine = await family();
    const theirs = await family();
    const svc = t.c.notifications;
    await svc.notifyParentsOfStudent(mine.kid.student.id, {
      type: 'SYSTEM',
      title: 'Hello',
      body: 'One',
    });
    await svc.notifyParentsOfStudent(mine.kid.student.id, {
      type: 'EXAM_COMPLETED',
      title: 'Exam',
      body: 'Two',
      dedupeKey: 'exam:x',
    });
    await svc.notifyParentsOfStudent(mine.kid.student.id, {
      type: 'EXAM_COMPLETED',
      title: 'Exam',
      body: 'Two',
      dedupeKey: 'exam:x',
    });
    await svc.notifyParentsOfStudent(theirs.kid.student.id, {
      type: 'SYSTEM',
      title: 'Other',
      body: 'Three',
    });

    const list = await t
      .call('GET', '/api/v1/notifications', { token: mine.parent.token })
      .expect(200);
    const items = list.body as NotificationDto[];
    expect(items).toHaveLength(2);
    expect(items.every((n) => n.studentId === mine.kid.student.id && n.readAt === null)).toBe(true);

    const other = (
      await t.call('GET', '/api/v1/notifications', { token: theirs.parent.token }).expect(200)
    ).body as NotificationDto[];
    expect(other).toHaveLength(1);

    // Cannot mark someone else's notification.
    await t
      .call('POST', `/api/v1/notifications/${other[0]!.id}/read`, { token: mine.parent.token })
      .expect(404);
    expect(
      (await t.prisma.notification.findUniqueOrThrow({ where: { id: other[0]!.id } })).readAt,
    ).toBeNull();
    await t
      .call('POST', `/api/v1/notifications/${randomUUID()}/read`, { token: mine.parent.token })
      .expect(404);

    await t
      .call('POST', `/api/v1/notifications/${items[0]!.id}/read`, { token: mine.parent.token })
      .expect(204);
    await t
      .call('POST', `/api/v1/notifications/${items[0]!.id}/read`, { token: mine.parent.token })
      .expect(204);
    await t
      .call('POST', '/api/v1/notifications/read-all', { token: mine.parent.token })
      .expect(204);
    const after = (
      await t.call('GET', '/api/v1/notifications', { token: mine.parent.token }).expect(200)
    ).body as NotificationDto[];
    expect(after.every((n) => n.readAt !== null)).toBe(true);
    expect(
      await t.prisma.notification.count({ where: { userId: theirs.parent.user.id, readAt: null } }),
    ).toBe(1);

    // Students cannot read parent notifications.
    await t.call('GET', '/api/v1/notifications', { token: mine.kid.token }).expect(403);
  });

  it('weekly summary uses real stats, is honest without activity, and is deduped', async () => {
    const { a, parent, kid } = await family();
    const idle = await t.factory.student(parent.user.parentProfile!.id, parent.user.id, a);
    const now = new Date('2026-11-15T17:00:00Z');
    const day = new Date('2026-11-13T10:00:00Z');
    const old = new Date('2026-11-01T10:00:00Z');

    await t.prisma.learningActivity.createMany({
      data: [
        {
          studentId: kid.student.id,
          gradeId: kid.student.gradeId,
          type: 'LESSON_COMPLETED',
          title: 'Fractions',
          durationSec: 600,
          date: '2026-11-13',
          occurredAt: day,
        },
        {
          studentId: kid.student.id,
          gradeId: kid.student.gradeId,
          type: 'PRACTICE_COMPLETED',
          title: 'Practice',
          durationSec: 900,
          date: '2026-11-13',
          occurredAt: day,
        },
        {
          studentId: kid.student.id,
          gradeId: kid.student.gradeId,
          type: 'PRACTICE_COMPLETED',
          title: 'Old',
          durationSec: 3000,
          date: '2026-11-01',
          occurredAt: old,
        },
      ],
    });
    const q = await t.factory.publishedQuestion(a.topic.id);
    const attempt = (isCorrect: boolean, createdAt: Date) => ({
      studentId: kid.student.id,
      questionId: q.question.id,
      questionVersionId: q.version.id,
      topicId: a.topic.id,
      response: { type: 'SINGLE_CHOICE', optionKey: 'B' },
      isCorrect,
      scoreFraction: isCorrect ? 1 : 0,
      timeTakenMs: 1000,
      idempotencyKey: randomUUID(),
      createdAt,
    });
    await t.prisma.questionAttempt.createMany({
      data: [
        attempt(true, day),
        attempt(true, day),
        attempt(true, day),
        attempt(false, day),
        attempt(true, old),
      ],
    });
    await t.prisma.studentProgress.create({
      data: {
        studentId: kid.student.id,
        gradeId: kid.student.gradeId,
        currentStreak: 3,
        longestStreak: 4,
      },
    });

    const svc = t.c.weeklySummary;
    const res = await svc.runWeeklySummaries(now);
    expect(res).toEqual({ students: 2, emails: 1, week: isoWeekKey(now) });

    const rows = await t.prisma.notification.findMany({
      where: { userId: parent.user.id, type: 'WEEKLY_SUMMARY' },
    });
    expect(rows).toHaveLength(2);
    const active = rows.find((r) => r.studentId === kid.student.id)!;
    expect(active.dedupeKey).toBe(`weekly:2026-W46:${kid.student.id}:${parent.user.id}`);
    expect(active.body).toContain('learned for 25 minutes');
    expect(active.body).toContain('answered 4 questions (3 correct, 75%)');
    expect(active.body).toContain('completed 1 lesson');
    expect(active.body).toContain('Current streak: 3 days');
    const quiet = rows.find((r) => r.studentId === idle.student.id)!;
    expect(quiet.body).toContain('did not record any learning');

    await svc.runWeeklySummaries(new Date('2026-11-15T18:00:00Z'));
    expect(await t.prisma.notification.count({ where: { type: 'WEEKLY_SUMMARY' } })).toBe(2);
  });

  it('runs the weekly summary from the CRON_SECRET-protected cron route', async () => {
    const { parent, student } = await studentFixture(t);
    const cron = (authorization?: string) =>
      weeklySummaryCron(
        new Request('http://localhost/api/cron/weekly-summary', {
          headers: authorization ? { authorization } : {},
        }),
      );

    expect((await cron()).status).toBe(401);
    expect((await cron('Bearer wrong')).status).toBe(401);
    expect(await t.prisma.notification.count()).toBe(0);

    const res = await cron(`Bearer ${process.env.CRON_SECRET}`);
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({
      ok: true,
      job: 'weekly-summary',
      result: { students: 1, week: isoWeekKey(new Date()) },
    });
    const rows = await t.prisma.notification.findMany({ where: { type: 'WEEKLY_SUMMARY' } });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ userId: parent.user.id, studentId: student.id });

    await cron(`Bearer ${process.env.CRON_SECRET}`).then((r) => expect(r.status).toBe(200));
    expect(await t.prisma.notification.count({ where: { type: 'WEEKLY_SUMMARY' } })).toBe(1);
  });
});
