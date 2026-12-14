import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { CURRENT_CONSENT_VERSION } from '@/shared/constants';
import { GET as lifecycleCron } from '@/app/api/cron/lifecycle-emails/route';
import { createTestApp, type TestApp } from './harness';

// Cron route handlers await `connection()`, which only works inside a Next.js request scope.
vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  connection: async () => {},
}));

const DAY = 86_400_000;

const cron = (auth = true) =>
  lifecycleCron(
    new Request('http://localhost/api/cron/lifecycle-emails', {
      headers: auth ? { authorization: `Bearer ${process.env.CRON_SECRET}` } : {},
    }),
  );

describe('Lifecycle emails (lead follow-ups, first-week activation, weekly Premium note)', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  const now = new Date();
  const at = (days: number) => new Date(now.getTime() + days * DAY);

  const outbox = (template: string) =>
    t.prisma.emailOutbox.findMany({ where: { template }, orderBy: { createdAt: 'asc' } });

  async function consent(userId: string, granted: boolean, when = new Date()) {
    await t.prisma.consentRecord.create({
      data: {
        userId,
        type: 'PRODUCT_EMAILS',
        version: CURRENT_CONSENT_VERSION,
        granted,
        createdAt: when,
      },
    });
  }

  /** A parent who signed up `days` days before `now`. */
  async function parent(days: number) {
    const p = await t.factory.parent({ name: 'Priya Shah' });
    await t.prisma.user.update({
      where: { id: p.user.id },
      data: { createdAt: new Date(now.getTime() - days * DAY) },
    });
    return p;
  }

  async function practise(studentId: string, topicId: string) {
    const { question, version } = await t.factory.publishedQuestion(topicId);
    await t.prisma.questionAttempt.create({
      data: {
        studentId,
        questionId: question.id,
        questionVersionId: version.id,
        topicId,
        response: { type: 'SINGLE_CHOICE', optionKey: 'B' },
        isCorrect: true,
        scoreFraction: 1,
        timeTakenMs: 1000,
        idempotencyKey: randomUUID(),
      },
    });
  }

  const steps = async (userId: string) =>
    (await t.prisma.emailOutbox.findMany({ where: { userId, template: 'activation' } }))
      .map((r) => (r.payload as { step: string }).step)
      .sort();

  it('activation: nothing without consent, then one step a day that follows what the family did', async () => {
    const a = await t.factory.academics();
    const p = await parent(1.2);
    const id = p.user.id;
    const svc = t.c.lifecycleEmails;

    // No product-email consent: nothing.
    expect((await svc.runActivation(now)).enqueued).toBe(0);
    // Consent given and later withdrawn: still nothing.
    await consent(id, true, new Date(now.getTime() - 60_000));
    await consent(id, false);
    expect((await svc.runActivation(now)).enqueued).toBe(0);

    await consent(id, true, new Date(now.getTime() + 1000));
    expect((await svc.runActivation(now)).enqueued).toBe(1);
    const [first] = await outbox('activation');
    expect(first).toMatchObject({
      userId: id,
      to: p.user.email,
      subject: 'Add your student to get started',
      dedupeKey: `activation:add-child:${id}`,
      status: 'PENDING',
    });
    // Same day again: nothing new (one a day, deduped).
    expect((await svc.runActivation(at(0.1))).enqueued).toBe(0);

    // A child added (step "add-child" is now passed), no practice yet.
    const kid = await t.factory.student(p.user.parentProfile!.id, id, a);
    expect((await svc.runActivation(at(1))).enqueued).toBe(1);
    expect(await steps(id)).toEqual(['add-child', 'first-practice']);

    // Practised before the next run: the mock test / progress step, never first-practice again.
    await practise(kid.student.id, a.topic.id);
    await t.prisma.emailOutbox.updateMany({
      where: { userId: id },
      data: { createdAt: new Date(now.getTime() - DAY) },
    });
    expect((await svc.runActivation(at(2))).enqueued).toBe(1);
    expect(await steps(id)).toEqual(['add-child', 'first-practice', 'next-steps']);

    // Day 6: the plain Premium explanation, with the price from the plan when there is one.
    await t.prisma.emailOutbox.updateMany({
      where: { userId: id },
      data: { createdAt: new Date(now.getTime() - DAY) },
    });
    expect((await svc.runActivation(at(5))).enqueued).toBe(1);
    expect(await steps(id)).toEqual(['add-child', 'first-practice', 'next-steps', 'premium']);
    const premium = (await outbox('activation')).find((r) => r.dedupeKey.includes(':premium:'))!;
    expect(premium.subject).toBe('What Premium adds, in plain words');

    // Nothing after day 7.
    await t.prisma.emailOutbox.updateMany({
      where: { userId: id },
      data: { createdAt: new Date(now.getTime() - DAY) },
    });
    expect((await svc.runActivation(at(7))).enqueued).toBe(0);
  });

  it('activation stops once the family pays (own plan or another parent of the child)', async () => {
    const a = await t.factory.academics();
    const p = await parent(1.5);
    await consent(p.user.id, true);
    await t.prisma.entitlement.create({
      data: {
        userId: p.user.id,
        featureKey: 'practice.unlimited',
        source: 'ADMIN',
        validFrom: new Date(now.getTime() - DAY),
      },
    });
    expect((await t.c.lifecycleEmails.runActivation(now)).enqueued).toBe(0);

    // Co-parent of a child whose other parent pays.
    const q = await parent(1.5);
    await consent(q.user.id, true);
    const kid = await t.factory.student(q.user.parentProfile!.id, q.user.id, a);
    const payer = await t.factory.parent();
    await t.prisma.parentStudentRelationship.create({
      data: { parentProfileId: payer.user.parentProfile!.id, studentProfileId: kid.student.id },
    });
    await t.prisma.entitlement.create({
      data: {
        userId: payer.user.id,
        featureKey: 'exams.mock',
        source: 'ADMIN',
        validFrom: new Date(now.getTime() - DAY),
      },
    });
    expect((await t.c.lifecycleEmails.runActivation(now)).enqueued).toBe(0);
    // An expired grant doesn't count.
    await t.prisma.entitlement.updateMany({
      where: { userId: payer.user.id },
      data: { validUntil: new Date(now.getTime() - 1000) },
    });
    expect((await t.c.lifecycleEmails.runActivation(now)).enqueued).toBe(1);
    expect(await steps(q.user.id)).toEqual(['first-practice']);
  });

  async function lead(
    email: string,
    opts: { optIn?: boolean; unsubscribed?: boolean; daysAgo?: number } = {},
  ) {
    const a = await t.factory.academics({ gradeLevel: 5 });
    const l = await t.prisma.lead.create({
      data: {
        email,
        gradeLevel: 5,
        subjectCode: a.subject.code,
        noticeVersion: '2026-11-15',
        marketingOptIn: opts.optIn ?? true,
        unsubscribedAt: opts.unsubscribed ? new Date() : null,
      },
    });
    await t.prisma.leadAssessment.create({
      data: {
        leadId: l.id,
        gradeId: a.grade.id,
        subjectId: a.subject.id,
        questionCount: 4,
        questionVersionIds: [],
        tokenHash: 'x',
        status: 'COMPLETED',
        correctCount: 2,
        scorePercent: 50,
        breakdown: {
          subjects: [{ code: a.subject.code, name: 'Mathematics', total: 4, correct: 2 }],
          topics: [
            {
              id: a.topic.id,
              title: 'Equivalent Fractions',
              subjectName: 'Mathematics',
              total: 2,
              correct: 2,
            },
            {
              id: a.topic2.id,
              title: 'Comparing Fractions',
              subjectName: 'Mathematics',
              total: 2,
              correct: 0,
            },
          ],
        },
        completedAt: new Date(now.getTime() - (opts.daysAgo ?? 1.1) * DAY),
      },
    });
    return l;
  }

  it('lead follow-ups: opted-in leads only, days 1/3/7, stop on sign-up or unsubscribe', async () => {
    const yes = await lead('yes@example.test');
    await lead('no@example.test', { optIn: false });
    await lead('gone@example.test', { unsubscribed: true });
    const joined = await lead('joined@example.test');
    // This address became a parent account (any case).
    await t.prisma.user.create({
      data: { id: randomUUID(), email: 'Joined@Example.test', name: 'J' },
    });
    const svc = t.c.lifecycleEmails;

    expect(await svc.runLeadFollowUps(now)).toEqual({ checked: 2, enqueued: 1 });
    const [one] = await outbox('lead-follow-up');
    expect(one).toMatchObject({
      leadId: yes.id,
      userId: null,
      to: 'yes@example.test',
      subject: 'Practice tips after the free SAT diagnostic',
      dedupeKey: `lead-follow-up:1:${yes.id}`,
    });
    expect((one!.payload as { focus: string[] }).focus).toEqual(['Comparing Fractions']);
    const text = t.c.email.render('lead-follow-up', one!.payload, null, yes.id).text;
    expect(text).toContain('/register/parent?from=assessment&grade=5');
    expect(text).toContain('#focus=Comparing+Fractions');
    expect(text).toContain('/api/v1/email/unsubscribe?token=');

    // Rerun the same day: deduped, nothing new. Day 2: not due yet. Day 3: step 2.
    expect((await svc.runLeadFollowUps(at(0.2))).enqueued).toBe(0);
    expect((await svc.runLeadFollowUps(at(1))).enqueued).toBe(0);
    expect((await svc.runLeadFollowUps(at(2))).enqueued).toBe(1);
    expect((await outbox('lead-follow-up')).map((r) => r.dedupeKey)).toEqual([
      `lead-follow-up:1:${yes.id}`,
      `lead-follow-up:2:${yes.id}`,
    ]);

    // Unsubscribing (the one-click link) stops the rest.
    await t.prisma.lead.update({
      where: { id: yes.id },
      data: { unsubscribedAt: new Date(), marketingOptIn: false },
    });
    expect((await svc.runLeadFollowUps(at(6))).enqueued).toBe(0);
    expect(joined.id).toBeTruthy();
  });

  it('lead follow-ups stop once the lead signs up', async () => {
    const l = await lead('later@example.test');
    expect((await t.c.lifecycleEmails.runLeadFollowUps(now)).enqueued).toBe(1);
    await t.prisma.user.create({
      data: { id: randomUUID(), email: 'later@example.test', name: 'L' },
    });
    expect((await t.c.lifecycleEmails.runLeadFollowUps(at(2))).enqueued).toBe(0);
    expect(
      await t.prisma.emailOutbox.count({ where: { leadId: l.id, template: 'lead-follow-up' } }),
    ).toBe(1);
  });

  it('cron route: 401 without the secret, runs both sequences with it', async () => {
    await lead('cron@example.test');
    expect((await cron(false)).status).toBe(401);
    const res = await cron();
    expect(await res.json()).toMatchObject({
      ok: true,
      result: { leads: { enqueued: 1 }, activation: { enqueued: 0 } },
    });
  });

  it('weekly summary adds "What Premium adds" for free families only', async () => {
    const a = await t.factory.academics();
    const free = await t.factory.parent();
    await t.factory.student(free.user.parentProfile!.id, free.user.id, a);
    const paid = await t.factory.parent();
    await t.factory.student(paid.user.parentProfile!.id, paid.user.id, a);
    await t.prisma.entitlement.create({
      data: {
        userId: paid.user.id,
        featureKey: 'practice.unlimited',
        source: 'ADMIN',
        validFrom: new Date(now.getTime() - DAY),
      },
    });
    await t.c.weeklySummary.runWeeklySummaries(now);
    const rows = await outbox('weekly-summary');
    const byUser = new Map(rows.map((r) => [r.userId, r.payload as { freePlan?: unknown }]));
    expect(byUser.get(free.user.id)?.freePlan).toEqual({ perMonth: null });
    expect(byUser.get(paid.user.id)?.freePlan).toBeNull();
  });
});
