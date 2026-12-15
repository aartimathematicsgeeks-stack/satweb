import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { CURRENT_CONSENT_VERSION } from '@/shared/constants';
import { GET as sendEmailsCron } from '@/app/api/cron/send-emails/route';
import { GET as remindersCron } from '@/app/api/cron/subscription-reminders/route';
import type { OutgoingEmail } from '@/server/email/email-provider';
import { createTestApp, supabaseToken, type TestApp } from './harness';

// Cron route handlers await `connection()`, which only works inside a Next.js request scope.
vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  connection: async () => {},
}));

const DAY = 86_400_000;
const cron = (handler: (r: Request) => Promise<Response>, path: string, auth = true) =>
  handler(
    new Request(`http://localhost${path}`, {
      headers: auth ? { authorization: `Bearer ${process.env.CRON_SECRET}` } : {},
    }),
  );

describe('Transactional emails (outbox)', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(async () => {
    vi.restoreAllMocks();
    await t.reset();
  });

  const outbox = (where: Record<string, unknown> = {}) =>
    t.prisma.emailOutbox.findMany({ where, orderBy: { createdAt: 'asc' } });

  /** Replaces the container's provider for this test (the console provider otherwise). */
  function fakeProvider() {
    const sent: OutgoingEmail[] = [];
    vi.spyOn(t.c.emailProvider, 'send').mockImplementation(async (email) => {
      sent.push(email);
      return { messageId: `fake-${sent.length}` };
    });
    return sent;
  }

  async function family(childNames: string[] = ['Asha']) {
    const a = await t.factory.academics();
    const parent = await t.factory.parent({ name: 'Priya' });
    const kids = [];
    for (const name of childNames) {
      const kid = await t.factory.student(parent.user.parentProfile!.id, parent.user.id, a);
      await t.prisma.studentProfile.update({
        where: { id: kid.student.id },
        data: { displayName: name },
      });
      kids.push(kid);
    }
    return { a, parent, kids };
  }

  it('onboarding enqueues exactly one welcome email', async () => {
    const a = await t.factory.academics();
    const id = randomUUID();
    const token = await supabaseToken(id, 'priya@example.test');
    const body = {
      name: 'Priya Sharma',
      countryCode: a.country.code,
      consentVersion: CURRENT_CONSENT_VERSION,
      acceptTerms: true,
      acceptPrivacy: true,
      acceptChildDataProcessing: true,
      productEmails: false,
    };
    await t.call('POST', '/api/v1/account/parent-onboarding', { token, body }).expect(200);
    await t.call('POST', '/api/v1/account/parent-onboarding', { token, body }).expect(200);
    const rows = await outbox();
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      userId: id,
      to: 'priya@example.test',
      template: 'welcome',
      subject: 'Welcome to SATGenius',
      status: 'PENDING',
      dedupeKey: `welcome:${id}`,
    });
  });

  it('enqueues child added / removed emails to the parent (nickname only)', async () => {
    const a = await t.factory.academics();
    const p = await t.factory.parent({ name: 'Priya' });
    const created = await t
      .call('POST', '/api/v1/students', {
        token: p.token,
        body: {
          displayName: 'Asha',
          avatar: 'owl',
          gradeId: a.grade.id,
          countryId: a.country.id,
          curriculumId: a.curriculum.id,
          dailyGoalMinutes: 15,
        },
      })
      .expect(201);
    const id = created.body.id as string;
    let rows = await outbox();
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      to: p.user.email,
      template: 'child-added',
      subject: 'Asha’s profile is ready',
      dedupeKey: `child-added:${id}`,
    });
    expect(rows[0]!.payload).toMatchObject({ childName: 'Asha', dailyGoalMinutes: 15 });

    await t.call('DELETE', `/api/v1/students/${id}`, { token: p.token }).expect(204);
    rows = await outbox({ template: 'child-removed' });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      to: p.user.email,
      subject: 'Asha’s profile has been removed',
      dedupeKey: `child-removed:${id}`,
    });

    // A rolled-back event leaves no email behind (402: free tier allows one child).
    await t
      .call('POST', '/api/v1/students', {
        token: p.token,
        body: {
          displayName: 'One',
          avatar: 'owl',
          gradeId: a.grade.id,
          countryId: a.country.id,
          curriculumId: a.curriculum.id,
        },
      })
      .expect(201);
    await t
      .call('POST', '/api/v1/students', {
        token: p.token,
        body: {
          displayName: 'Two',
          avatar: 'owl',
          gradeId: a.grade.id,
          countryId: a.country.id,
          curriculumId: a.curriculum.id,
        },
      })
      .expect(402);
    expect(await t.prisma.emailOutbox.count({ where: { template: 'child-added' } })).toBe(2);
  });

  it('badge unlock: one email per unlocking event, none when nothing new or opted out', async () => {
    const { parent, kids } = await family(['Riya']);
    const studentId = kids[0]!.student.id;
    await t.prisma.achievement.create({
      data: {
        code: 'FIRST',
        name: 'First Steps',
        description: 'x',
        icon: 'a',
        criterion: 'QUESTIONS_CORRECT',
        threshold: 1,
        xpReward: 25,
      },
    });
    // Unlocked in the second evaluation round by the XP of the first badge: same event.
    await t.prisma.achievement.create({
      data: {
        code: 'XP20',
        name: 'XP Hunter',
        description: 'x',
        icon: 'b',
        criterion: 'XP_TOTAL',
        threshold: 20,
      },
    });
    await t.prisma.achievement.create({
      data: {
        code: 'TEN',
        name: 'Ten Right',
        description: 'x',
        icon: 'c',
        criterion: 'QUESTIONS_CORRECT',
        threshold: 10,
      },
    });
    const { gradeId } = await t.prisma.studentProfile.findUniqueOrThrow({
      where: { id: studentId },
    });
    await t.prisma.studentProgress.create({ data: { studentId, gradeId, questionsCorrect: 1 } });
    const evaluate = () =>
      t.prisma.$transaction((tx) => t.c.gamification.evaluateAchievements(tx, studentId));

    expect(await evaluate()).toHaveLength(2);
    let rows = await outbox({ template: 'badges' });
    expect(rows).toHaveLength(1);
    expect(rows[0]!.to).toBe(parent.user.email);
    expect(rows[0]!.subject).toBe('Riya earned 2 new badges');
    expect((rows[0]!.payload as { badges: { name: string }[] }).badges.map((b) => b.name)).toEqual([
      'First Steps',
      'XP Hunter',
    ]);

    expect(await evaluate()).toHaveLength(0);
    expect(await t.prisma.emailOutbox.count()).toBe(1);

    // Opted out: the next unlock is not emailed (the in-app notification still is).
    await t
      .call('PATCH', '/api/v1/me', { token: parent.token, body: { emailAchievements: false } })
      .expect(200);
    await t.prisma.studentProgress.update({
      where: { studentId_gradeId: { studentId, gradeId } },
      data: { questionsCorrect: 10 },
    });
    expect(await evaluate()).toHaveLength(1);
    rows = await outbox({ template: 'badges' });
    expect(rows).toHaveLength(1);
    expect(await t.prisma.notification.count({ where: { type: 'ACHIEVEMENT_EARNED' } })).toBe(3);
  });

  it('weekly summary: one email per parent covering all children; skips opted-out and childless parents', async () => {
    const now = new Date('2026-11-15T17:00:00Z');
    const day = new Date('2026-11-13T10:00:00Z');
    const { parent, kids } = await family(['Asha', 'Kabir']);
    const quiet = await family(['Meera']);
    await t.prisma.parentProfile.update({
      where: { id: quiet.parent.user.parentProfile!.id },
      data: { emailWeeklySummary: false },
    });
    await t.factory.parent(); // no children → no email
    await t.prisma.learningActivity.create({
      data: {
        studentId: kids[0]!.student.id,
        gradeId: kids[0]!.student.gradeId,
        type: 'PRACTICE_COMPLETED',
        title: 'Practice',
        durationSec: 1500,
        date: '2026-11-13',
        occurredAt: day,
      },
    });
    const ach = await t.prisma.achievement.create({
      data: {
        code: 'ROLL',
        name: 'On a Roll',
        description: 'x',
        icon: 'a',
        criterion: 'STREAK_DAYS',
        threshold: 3,
      },
    });
    await t.prisma.studentAchievement.create({
      data: {
        studentId: kids[0]!.student.id,
        gradeId: kids[0]!.student.gradeId,
        achievementId: ach.id,
        earnedAt: day,
      },
    });

    const res = await t.c.weeklySummary.runWeeklySummaries(now);
    expect(res).toEqual({ students: 3, emails: 1, week: '2026-W46' });
    const rows = await outbox({ template: 'weekly-summary' });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      to: parent.user.email,
      subject: 'Asha and Kabir’s week on SATGenius',
      dedupeKey: `weekly:2026-W46:${parent.user.id}`,
    });
    const payload = rows[0]!.payload as {
      children: { name: string; minutes: number; badges: string[] }[];
    };
    expect(payload.children.map((c) => [c.name, c.minutes, c.badges])).toEqual([
      ['Asha', 25, ['On a Roll']],
      ['Kabir', 0, []],
    ]);
    const html = t.c.email.render('weekly-summary', rows[0]!.payload, rows[0]!.userId).text;
    expect(html).toContain('Kabir didn’t practice this week');
    // In-app notifications are still created for every child, including the opted-out parent's.
    expect(await t.prisma.notification.count({ where: { type: 'WEEKLY_SUMMARY' } })).toBe(3);

    await t.c.weeklySummary.runWeeklySummaries(new Date(now.getTime() + 3_600_000));
    expect(await t.prisma.emailOutbox.count({ where: { template: 'weekly-summary' } })).toBe(1);
  });

  it('send-emails cron delivers due rows with the provider and marks them SENT', async () => {
    const sent = fakeProvider();
    const { parent } = await family(['Asha']);
    await t.prisma.$transaction((tx) => t.c.email.welcome(tx, parent.user.id));
    await t.prisma.$transaction((tx) =>
      t.c.email.enqueue(tx, {
        userId: parent.user.id,
        to: parent.user.email,
        template: 'welcome',
        data: { parentName: 'Later' },
        dedupeKey: 'later',
        sendAfter: new Date(Date.now() + 3_600_000),
      }),
    );

    expect((await cron(sendEmailsCron, '/api/cron/send-emails', false)).status).toBe(401);
    const res = await cron(sendEmailsCron, '/api/cron/send-emails');
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({
      ok: true,
      job: 'send-emails',
      result: { sent: 1, retried: 0, failed: 0, skipped: 0 },
    });
    expect(sent).toHaveLength(1);
    const [row] = await outbox({ dedupeKey: `welcome:${parent.user.id}` });
    expect(row).toMatchObject({ status: 'SENT', attempts: 1, providerMessageId: 'fake-1' });
    expect(sent[0]!.id).toBe(row!.id);
    expect(sent[0]!.from).toBe('SATGenius <satgenius@sat.mathematicsgeek.com>');
    expect(sent[0]!.text).toContain('Hi Priya,');
    expect((await outbox({ dedupeKey: 'later' }))[0]!.status).toBe('PENDING');

    // Re-running sends nothing new.
    await cron(sendEmailsCron, '/api/cron/send-emails');
    expect(sent).toHaveLength(1);
  });

  it('optional emails carry a working one-click unsubscribe link', async () => {
    const sent = fakeProvider();
    const { parent, kids } = await family(['Riya']);
    await t.prisma.$transaction((tx) =>
      t.c.email.badgesEarned(
        tx,
        kids[0]!.student.id,
        [{ id: randomUUID(), name: 'On a Roll', criterion: 'STREAK_DAYS', threshold: 3 }],
        kids[0]!.student.gradeId,
      ),
    );
    await t.c.emailOutbox.sendDue();
    expect(sent).toHaveLength(1);
    const header = sent[0]!.headers!['List-Unsubscribe']!;
    expect(sent[0]!.headers!['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
    const url = new URL(/<(https?:[^>]+)>/.exec(header)![1]!);
    expect(url.pathname).toBe('/api/v1/email/unsubscribe');
    expect(sent[0]!.html).toContain('/api/v1/email/unsubscribe?token=');

    // RFC 8058 one-click POST.
    const post = await t
      .call('POST', `/api/v1/email/unsubscribe${url.search}`, {
        rawBody: 'List-Unsubscribe=One-Click',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
      })
      .expect(200);
    expect(post.body).toEqual({ unsubscribed: 'achievements' });
    let prefs = await t.prisma.parentProfile.findUniqueOrThrow({
      where: { userId: parent.user.id },
    });
    expect(prefs).toMatchObject({ emailAchievements: false, emailWeeklySummary: true });

    // Footer link (GET) for the weekly email shows a confirmation page.
    const weeklyUrl = new URL(t.c.email.unsubscribeUrl(parent.user.id, 'weekly'));
    const get = await t.call('GET', `/api/v1/email/unsubscribe${weeklyUrl.search}`).expect(200);
    expect(get.headers.get('content-type')).toContain('text/html');
    expect(get.body).toContain('You’re unsubscribed');
    prefs = await t.prisma.parentProfile.findUniqueOrThrow({ where: { userId: parent.user.id } });
    expect(prefs.emailWeeklySummary).toBe(false);

    // /me reflects it and Settings can switch it back on.
    const me = await t
      .call('PATCH', '/api/v1/me', { token: parent.token, body: { emailWeeklySummary: true } })
      .expect(200);
    expect(me.body.parent).toMatchObject({ emailAchievements: false, emailWeeklySummary: true });

    // Tampered tokens change nothing.
    await t.call('GET', '/api/v1/email/unsubscribe?token=abc.def').expect(400);
    await t.call('POST', '/api/v1/email/unsubscribe?token=abc.def').expect(400);
  });

  it('emails for deleted accounts are never sent', async () => {
    const { parent } = await family([]);
    await t.prisma.$transaction((tx) => t.c.email.welcome(tx, parent.user.id));
    await t.prisma.user.delete({ where: { id: parent.user.id } });
    const rows = await outbox();
    // FK is SET NULL (kept rows are never sent: no recipient account) …
    expect(rows[0]!.userId).toBeNull();
    const res = await t.c.emailOutbox.sendDue();
    expect(res.skipped).toBe(1);
  });

  // ------------------------------------------------------------------ billing emails

  async function billingSetup() {
    const a = await t.factory.academics();
    const premium = await t.prisma.subscriptionPlan.create({
      data: {
        code: 'PREMIUM',
        name: 'Premium',
        description: 'All features',
        featureKeys: ['practice.unlimited', 'exams.mock'],
        maxStudents: 2,
        prices: {
          create: [
            { currency: 'USD', amountMinor: 999, interval: 'MONTH' },
            { currency: 'INR', amountMinor: 49900, interval: 'MONTH', countryId: a.country.id },
          ],
        },
      },
    });
    const free = await t.prisma.subscriptionPlan.create({
      data: { code: 'FREE', name: 'Free', description: 'Free', isFree: true },
    });
    const parent = await t.factory.parent({ name: 'Priya' });
    await t.prisma.user.update({
      where: { id: parent.user.id },
      data: { countryId: a.country.id },
    });
    return { a, premium, free, parent };
  }

  it('mock checkout completion enqueues exactly one plan-started email', async () => {
    const { parent } = await billingSetup();
    const co = await t
      .call('POST', '/api/v1/billing/checkout', {
        token: parent.token,
        body: { planCode: 'PREMIUM', interval: 'MONTH' },
      })
      .expect(200);
    for (let i = 0; i < 2; i++)
      await t
        .call('POST', '/api/v1/billing/mock/complete', {
          token: parent.token,
          body: { checkoutId: co.body.checkoutId },
        })
        .expect(200);
    const rows = await outbox({ template: 'plan-started' });
    expect(rows).toHaveLength(1);
    const sub = await t.prisma.subscription.findFirstOrThrow({ where: { userId: parent.user.id } });
    expect(rows[0]).toMatchObject({
      to: parent.user.email,
      subject: 'Your Premium plan is active',
      dedupeKey: `plan-started:${sub.id}`,
    });
    expect(rows[0]!.payload).toMatchObject({
      planName: 'Premium',
      interval: 'MONTH',
      price: { amountMinor: 49900, currency: 'INR' },
      provider: 'MOCK',
      featureKeys: ['practice.unlimited', 'exams.mock'],
    });
    const text = t.c.email.render('plan-started', rows[0]!.payload, rows[0]!.userId).text;
    expect(text).not.toContain('Stripe');
  });

  it('Stripe webhooks (and their replays) produce one plan-started email', async () => {
    const { premium, parent } = await billingSetup();
    const secret = 'whsec_email_test';
    const config = t.c.config;
    const original = config.env.STRIPE_WEBHOOK_SECRET;
    Object.assign(config.env, { STRIPE_WEBHOOK_SECRET: secret });
    try {
      const Stripe = (await import('stripe')).default;
      const local = await t.prisma.subscription.create({
        data: {
          userId: parent.user.id,
          planId: premium.id,
          status: 'PENDING',
          provider: 'STRIPE',
          interval: 'MONTH',
          providerCheckoutId: 'cs_mail_1',
        },
      });
      const post = (event: object) => {
        const body = JSON.stringify(event);
        return t.call('POST', '/api/v1/billing/webhooks/stripe', {
          rawBody: body,
          headers: {
            'content-type': 'application/json',
            'stripe-signature': Stripe.webhooks.generateTestHeaderString({ payload: body, secret }),
          },
        });
      };
      const checkout = {
        id: 'evt_mail_checkout',
        object: 'event',
        type: 'checkout.session.completed',
        data: {
          object: {
            id: 'cs_mail_1',
            object: 'checkout.session',
            mode: 'subscription',
            payment_status: 'paid',
            client_reference_id: local.id,
            customer: 'cus_mail',
            subscription: 'sub_mail',
            metadata: { subscriptionId: local.id },
          },
        },
      };
      await post(checkout).expect(200);
      await post(checkout).expect(200); // replay
      await post({
        id: 'evt_mail_sub_updated',
        object: 'event',
        type: 'customer.subscription.updated',
        data: {
          object: {
            id: 'sub_mail',
            object: 'subscription',
            status: 'active',
            customer: 'cus_mail',
            cancel_at_period_end: false,
            canceled_at: null,
            metadata: { subscriptionId: local.id },
            items: {
              data: [
                {
                  current_period_start: Math.floor(Date.now() / 1000),
                  current_period_end: Math.floor(Date.now() / 1000) + 30 * 86400,
                },
              ],
            },
          },
        },
      }).expect(200);
      const rows = await outbox({ template: 'plan-started' });
      expect(rows).toHaveLength(1);
      expect(rows[0]!.payload).toMatchObject({ provider: 'STRIPE', planName: 'Premium' });
      expect(t.c.email.render('plan-started', rows[0]!.payload, rows[0]!.userId).text).toContain(
        'Stripe will email your payment receipt separately.',
      );
    } finally {
      Object.assign(config.env, { STRIPE_WEBHOOK_SECRET: original });
    }
  });

  it('subscription reminders: only the 7-day window, both variants, no duplicates on rerun', async () => {
    const { premium, free, parent } = await billingSetup();
    const other = await t.factory.parent({ name: 'Ravi' });
    const third = await t.factory.parent({ name: 'Sam' });
    const now = new Date();
    const sub = (
      userId: string,
      over: {
        planId?: string;
        status?: 'ACTIVE' | 'CANCELED' | 'PAST_DUE';
        end: number;
        cancel?: boolean;
      },
    ) =>
      t.prisma.subscription.create({
        data: {
          userId,
          planId: over.planId ?? premium.id,
          status: over.status ?? 'ACTIVE',
          provider: 'STRIPE',
          interval: 'MONTH',
          currentPeriodStart: new Date(now.getTime() - 23 * DAY),
          currentPeriodEnd: new Date(now.getTime() + over.end),
          cancelAtPeriodEnd: over.cancel ?? false,
        },
      });
    const renews = await sub(parent.user.id, { end: 7 * DAY });
    const ends = await sub(other.user.id, { end: 7 * DAY + 3 * 3_600_000, cancel: true });
    await sub(third.user.id, { end: 3 * DAY }); // outside the window
    await sub(third.user.id, { end: 7 * DAY, status: 'CANCELED' }); // not active
    await sub(third.user.id, { end: 7 * DAY, planId: free.id }); // free plan
    await sub(third.user.id, { end: 8 * DAY }); // tomorrow's run

    expect((await cron(remindersCron, '/api/cron/subscription-reminders', false)).status).toBe(401);
    const res = await cron(remindersCron, '/api/cron/subscription-reminders');
    expect(await res.json()).toMatchObject({ ok: true, result: { checked: 2, enqueued: 2 } });

    const rows = await outbox({ template: 'plan-reminder' });
    expect(rows).toHaveLength(2);
    const byUser = new Map(rows.map((r) => [r.userId, r]));
    const day = (d: Date) =>
      d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', timeZone: 'UTC' });
    expect(byUser.get(parent.user.id)).toMatchObject({
      subject: `Your Premium plan renews on ${day(renews.currentPeriodEnd!)}`,
      dedupeKey: `plan-reminder:${renews.id}:${renews.currentPeriodEnd!.toISOString().slice(0, 10)}`,
    });
    expect(byUser.get(parent.user.id)!.payload).toMatchObject({
      ending: false,
      price: { amountMinor: 49900, currency: 'INR' },
    });
    expect(byUser.get(other.user.id)).toMatchObject({
      subject: `Your Premium plan ends on ${day(ends.currentPeriodEnd!)}`,
    });

    // Rerun (or an overlapping window) adds nothing.
    await t.c.subscriptionReminders.run(new Date(now.getTime() + 3_600_000));
    expect(await t.prisma.emailOutbox.count({ where: { template: 'plan-reminder' } })).toBe(2);
  });
});
