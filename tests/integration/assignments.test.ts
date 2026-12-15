import { randomUUID as uuid } from 'node:crypto';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import { createTestApp, type TestApp } from './harness';
import { publishedTemplate, studentFixture } from './fixtures';

const SC = (optionKey: string) => ({ type: 'SINGLE_CHOICE', optionKey });
const HOUR = 3_600_000;

interface State {
  id: string;
  title: string;
  deadlineAt: string;
  pausePolicy: string;
  questions: { attemptQuestionId: string; question: { questionId: string } }[];
}

describe('Teacher assignments', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  /** A class of four children (two families) and 12 questions in one skill. */
  async function classroom() {
    const f = await studentFixture(t, { parentName: 'Parent A' });
    const kids = [{ student: f.student, token: f.token }];
    for (let i = 0; i < 3; i++)
      kids.push(await t.factory.student(f.parent.user.parentProfile!.id, f.parent.user.id, f.a));
    const other = await t.factory.parent({ name: 'Parent B' });
    for (let i = 0; i < 12; i++) await t.factory.publishedQuestion(f.a.topic.id);
    const teacher = await t.factory.staff([RoleCode.TEACHER]);
    // On the platform well before any assignment in these tests closes.
    await t.prisma.studentProfile.updateMany({
      data: { createdAt: new Date(Date.now() - 48 * HOUR) },
    });
    return { ...f, kids, other, teacher };
  }

  const practice = (
    f: Awaited<ReturnType<typeof classroom>>,
    overrides: Record<string, unknown> = {},
  ) => ({
    title: 'Fractions sprint',
    kind: 'PRACTICE',
    selection: 'FIXED',
    gradeId: f.a.grade.id,
    subjectId: f.a.subject.id,
    chapterId: f.a.chapter.id,
    questionCount: 5,
    durationMinutes: 20,
    startsAt: new Date(Date.now() - HOUR).toISOString(),
    endsAt: new Date(Date.now() + 24 * HOUR).toISOString(),
    studentIds: f.kids.map((k) => k.student.id),
    ...overrides,
  });

  const start = async (token: string, id: string) =>
    (
      await t
        .call('POST', `/api/v1/assignments/${id}/start`, {
          token,
          body: { idempotencyKey: uuid() },
        })
        .expect(200)
    ).body as State;

  /** Answers the first `right` questions with B (correct), the rest with A, then submits. */
  async function take(token: string, id: string, right: number) {
    const s = await start(token, id);
    await t
      .call('POST', `/api/v1/exam-attempts/${s.id}/answers`, {
        token,
        body: {
          idempotencyKey: uuid(),
          answers: s.questions.map((q, i) => ({
            attemptQuestionId: q.attemptQuestionId,
            response: SC(i < right ? 'B' : 'A'),
            clientSeq: 1,
          })),
        },
      })
      .expect(200);
    await t
      .call('POST', `/api/v1/exam-attempts/${s.id}/submit`, {
        token,
        body: { idempotencyKey: uuid() },
      })
      .expect(200);
    return s;
  }

  it('only teachers and Super Admins set assignments', async () => {
    const f = await classroom();
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const editor = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    for (const token of [editor.token, f.parent.token, f.token])
      await t.call('POST', '/api/v1/admin/assignments', { token, body: practice(f) }).expect(403);
    for (const who of [f.teacher, admin]) {
      await t.call('GET', '/api/v1/admin/assignments/options', { token: who.token }).expect(200);
      await t
        .call('POST', '/api/v1/admin/assignments', { token: who.token, body: practice(f) })
        .expect(201);
    }
    // The hidden practice templates never reach the mock catalogue or the template admin.
    const exams = await t.call('GET', '/api/v1/exams', { token: f.token }).expect(200);
    expect(exams.body).toEqual([]);
    const templates = await t
      .call('GET', '/api/v1/admin/exam-templates', { token: admin.token })
      .expect(200);
    expect(templates.body.total).toBe(0);
  });

  it('rejects a choice without enough questions, and bad windows', async () => {
    const f = await classroom();
    const res = await t
      .call('POST', '/api/v1/admin/assignments', {
        token: f.teacher.token,
        body: practice(f, { questionCount: 50 }),
      })
      .expect(409);
    expect(res.body.error.message).toMatch(/enough questions/);
    expect(await t.prisma.examTemplate.count()).toBe(0);
    await t
      .call('POST', '/api/v1/admin/assignments', {
        token: f.teacher.token,
        body: practice(f, { endsAt: new Date(Date.now() - 2 * HOUR).toISOString() }),
      })
      .expect(400);
  });

  it('FIXED gives everyone the same questions; ranks share ties; absent is unranked', async () => {
    const f = await classroom();
    const created = await t
      .call('POST', '/api/v1/admin/assignments', { token: f.teacher.token, body: practice(f) })
      .expect(201);
    const id = created.body.id as string;
    expect(created.body).toMatchObject({
      status: 'OPEN',
      totalQuestions: 5,
      durationMinutes: 20,
      counts: { eligible: 4, submitted: 0, absent: 0 },
    });

    const [k1, k2, k3] = f.kids;
    const s1 = await take(k1!.token, id, 4);
    const s2 = await take(k2!.token, id, 4);
    const s3 = await take(k3!.token, id, 2);
    const ids = (s: State) => s.questions.map((q) => q.question.questionId);
    expect(ids(s2)).toEqual(ids(s1));
    expect(ids(s3)).toEqual(ids(s1));
    expect(s1).toMatchObject({ title: 'Fractions sprint', pausePolicy: 'NONE' });

    // One attempt each: a second start after submitting is refused.
    await t
      .call('POST', `/api/v1/assignments/${id}/start`, {
        token: k1!.token,
        body: { idempotencyKey: uuid() },
      })
      .expect(409);

    // While open: two share rank 1, the next is 3, the fourth hasn't started.
    const open = await t
      .call('GET', `/api/v1/admin/assignments/${id}`, { token: f.teacher.token })
      .expect(200);
    expect(open.body.provisional).toBe(true);
    expect(open.body.leaderboard.map((r: { rank: number | null }) => r.rank)).toEqual([
      1,
      1,
      3,
      null,
    ]);
    expect(open.body.leaderboard[3].status).toBe('NOT_STARTED');

    // After the end the fourth is absent and still unranked.
    await t.prisma.assignment.update({
      where: { id },
      data: { endsAt: new Date(Date.now() - 1000) },
    });
    const closed = await t
      .call('GET', `/api/v1/admin/assignments/${id}`, { token: f.teacher.token })
      .expect(200);
    expect(closed.body).toMatchObject({
      status: 'CLOSED',
      provisional: false,
      counts: { eligible: 4, submitted: 3, absent: 1 },
    });
    expect(closed.body.leaderboard[3]).toMatchObject({ rank: null, status: 'ABSENT' });
    await t
      .call('POST', `/api/v1/assignments/${id}/start`, {
        token: f.kids[3]!.token,
        body: { idempotencyKey: uuid() },
      })
      .expect(409);

    // A parent sees the leaderboard with names only, their child marked, and the rank timeline.
    const mine = await t
      .call('GET', `/api/v1/students/${k3!.student.id}/assignments/${id}`, {
        token: f.parent.token,
      })
      .expect(200);
    expect(mine.body.you).toMatchObject({ rank: 3, isYou: true, score: 2 });
    expect(mine.body.leaderboard.every((r: { studentId: null }) => r.studentId === null)).toBe(
      true,
    );
    const list = await t
      .call('GET', `/api/v1/students/${k3!.student.id}/assignments`, { token: f.parent.token })
      .expect(200);
    expect(list.body.items[0].you).toMatchObject({ rank: 3, status: 'SUBMITTED' });
    expect(list.body.timeline).toHaveLength(1);
    expect(list.body.timeline[0]).toMatchObject({ rank: 3, rankedCount: 3, provisional: false });
    // Another family can't read this child's.
    const outsider = await t.factory.parent();
    await t
      .call('GET', `/api/v1/students/${k3!.student.id}/assignments`, { token: outsider.token })
      .expect(404);

    // The class paper: the same questions, no name.
    const paper = await t
      .call('GET', `/api/v1/admin/assignments/${id}/paper`, { token: f.teacher.token })
      .expect(200);
    expect(paper.body.studentName).toBeNull();
    expect(paper.body.sections[0].questions).toHaveLength(5);

    // Staff see the child's assignments on the student page too.
    const staffView = await t
      .call('GET', `/api/v1/admin/students/${k1!.student.id}/assignments`, {
        token: f.teacher.token,
      })
      .expect(200);
    expect(staffView.body.items[0].you.rank).toBe(1);
  });

  it('RANDOM draws per student; mocks use the mock template; upcoming ones cannot start', async () => {
    const f = await classroom();
    const random = await t
      .call('POST', '/api/v1/admin/assignments', {
        token: f.teacher.token,
        body: practice(f, { selection: 'RANDOM' }),
      })
      .expect(201);
    expect(await t.prisma.assignmentQuestion.count()).toBe(0);
    await t
      .call('GET', `/api/v1/admin/assignments/${random.body.id}/paper`, { token: f.teacher.token })
      .expect(409);
    const a = await start(f.kids[0]!.token, random.body.id);
    expect(a.questions).toHaveLength(5);

    const mock = await publishedTemplate(t, f.a.grade.id, {
      title: 'Full mock',
      durationMinutes: 60,
      sections: [{ rules: [{ chapterId: f.a.chapter.id, count: 6 }] }],
    });
    const later = await t
      .call('POST', '/api/v1/admin/assignments', {
        token: f.teacher.token,
        body: {
          title: 'Friday mock',
          kind: 'MOCK',
          selection: 'FIXED',
          templateId: mock.id,
          startsAt: new Date(Date.now() + HOUR).toISOString(),
          endsAt: new Date(Date.now() + 3 * HOUR).toISOString(),
          studentIds: f.kids.map((k) => k.student.id),
        },
      })
      .expect(201);
    expect(later.body).toMatchObject({
      status: 'UPCOMING',
      totalQuestions: 6,
      durationMinutes: 60,
      scope: 'Full mock',
    });
    await t
      .call('POST', `/api/v1/assignments/${later.body.id}/start`, {
        token: f.token,
        body: { idempotencyKey: uuid() },
      })
      .expect(409);

    // Opened, the clock never runs past the end; the mock's own history stays separate.
    await t.prisma.assignment.update({
      where: { id: later.body.id },
      data: { startsAt: new Date(Date.now() - 1000), endsAt: new Date(Date.now() + 10 * 60_000) },
    });
    const m = await start(f.token, later.body.id);
    expect(new Date(m.deadlineAt).getTime()).toBeLessThanOrEqual(Date.now() + 10 * 60_000);
    const exams = await t.call('GET', '/api/v1/exams', { token: f.token }).expect(200);
    expect(exams.body[0]).toMatchObject({
      id: mock.id,
      inProgressAttemptId: null,
      attemptsUsed: 0,
    });

    // Cancelled: gone for families.
    await t
      .call('POST', `/api/v1/admin/assignments/${random.body.id}/cancel`, {
        token: f.teacher.token,
      })
      .expect(200);
    const list = await t.call('GET', '/api/v1/assignments', { token: f.token }).expect(200);
    expect(list.body.items.map((i: { id: string }) => i.id)).toEqual([later.body.id]);
    await t.call('GET', `/api/v1/assignments/${random.body.id}`, { token: f.token }).expect(404);
  });

  it('is only for the chosen students, and emails each of their parents once', async () => {
    const f = await classroom();
    const otherKid = await t.factory.student(f.other.user.parentProfile!.id, f.other.user.id, f.a);
    const [k1, k2, k3] = f.kids;
    const body = practice(f, { studentIds: [k1!.student.id, k2!.student.id, otherKid.student.id] });

    // Nobody, or a removed profile (or one from another class), is refused (and leaves no hidden template).
    await t
      .call('POST', '/api/v1/admin/assignments', {
        token: f.teacher.token,
        body: { ...body, studentIds: [] },
      })
      .expect(400);
    const removed = await studentFixture(t, { parentName: 'Parent C' });
    await t.prisma.studentProfile.update({
      where: { id: removed.student.id },
      data: { deletedAt: new Date() },
    });
    await t
      .call('POST', '/api/v1/admin/assignments', {
        token: f.teacher.token,
        body: { ...body, studentIds: [k1!.student.id, removed.student.id] },
      })
      .expect(400);
    expect(await t.prisma.examTemplate.count()).toBe(0);

    const created = await t
      .call('POST', '/api/v1/admin/assignments', { token: f.teacher.token, body })
      .expect(201);
    const id = created.body.id as string;
    expect(created.body.counts).toMatchObject({ eligible: 3 });
    expect(created.body.leaderboard).toHaveLength(3);

    // A student who wasn't chosen neither sees nor starts it.
    const theirs = await t.call('GET', '/api/v1/assignments', { token: k3!.token }).expect(200);
    expect(theirs.body.items).toEqual([]);
    await t.call('GET', `/api/v1/assignments/${id}`, { token: k3!.token }).expect(404);
    await t
      .call('POST', `/api/v1/assignments/${id}/start`, {
        token: k3!.token,
        body: { idempotencyKey: uuid() },
      })
      .expect(404);
    await start(otherKid.token, id);

    // One email per parent, naming their chosen children.
    const emails = await t.prisma.emailOutbox.findMany({
      where: { template: 'assignment-set' },
      orderBy: { to: 'asc' },
    });
    expect(emails).toHaveLength(2);
    const byParent = new Map(
      emails.map((e) => [e.userId, e.payload as { children: { name: string }[] }]),
    );
    expect(
      byParent
        .get(f.parent.user.id)
        ?.children.map((c) => c.name)
        .sort(),
    ).toEqual([k1!.student.displayName, k2!.student.displayName].sort());
    expect(byParent.get(f.other.user.id)?.children).toHaveLength(1);
    expect(emails[0]!.subject).toMatch(/^New timed practice for .+: Fractions sprint$/);
  });
});
