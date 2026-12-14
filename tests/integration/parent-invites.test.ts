import { randomUUID } from 'node:crypto';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { CURRENT_CONSENT_VERSION, FeatureKey, RoleCode } from '@/shared/constants';
import type { ParentInvitesDto, ParentInviteViewDto } from '@/shared/types';
import type { AppConfig } from '@/server/config/app-config';
import { createTestApp, supabaseToken, type TestApp } from './harness';

const DAY = 86_400_000;
const day = (offset: number) => new Date(Date.now() + offset * DAY).toISOString().slice(0, 10);

describe('Admin parent invitations', () => {
  let t: TestApp;
  let config: AppConfig;
  const original = { key: '', secret: '' };
  beforeAll(async () => {
    t = await createTestApp();
    config = t.c.config;
    original.key = config.env.STRIPE_SECRET_KEY;
    original.secret = config.env.STRIPE_WEBHOOK_SECRET;
  });
  afterAll(() => t.close());
  beforeEach(async () => {
    // Mock billing provider only: no Stripe calls.
    Object.assign(config.env, { STRIPE_SECRET_KEY: '', STRIPE_WEBHOOK_SECRET: '' });
    await t.reset();
  });
  afterEach(() => {
    Object.assign(config.env, {
      STRIPE_SECRET_KEY: original.key,
      STRIPE_WEBHOOK_SECRET: original.secret,
    });
  });

  async function setup() {
    const a = await t.factory.academics();
    await t.prisma.subscriptionPlan.create({
      data: {
        code: 'PREMIUM',
        name: 'Premium',
        description: 'x',
        featureKeys: [FeatureKey.UNLIMITED_PRACTICE, FeatureKey.MOCK_EXAMS],
        maxStudents: 2,
        prices: {
          create: [
            { currency: 'USD', amountMinor: 999, interval: 'MONTH' },
            { currency: 'USD', amountMinor: 9900, interval: 'YEAR' },
            { currency: 'INR', amountMinor: 29900, interval: 'MONTH', countryId: a.country.id },
          ],
        },
      },
    });
    await t.prisma.promoCode.create({
      data: { code: 'QUARTER', discountType: 'PERCENT', percentOff: 25 },
    });
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    // Users only (no billing.manage): a custom role with users.manage.
    const usersOnlyRole = await t.prisma.role.create({
      data: {
        code: 'USERS_ONLY',
        name: 'Users only',
        permissions: {
          create: [
            {
              permission: { connect: { code: 'users.manage' } },
            },
          ],
        },
      },
    });
    const usersAdmin = await t.factory.staff([]);
    await t.prisma.userRole.create({
      data: { userId: usersAdmin.user.id, roleId: usersOnlyRole.id },
    });
    t.c.permissions.invalidate();
    const reviewer = await t.factory.staff([RoleCode.CONTENT_REVIEWER]);
    return { a, admin, usersAdmin, reviewer };
  }

  const invite = (token: string, body: object) =>
    t.call('POST', '/api/v1/admin/parent-invites', { token, body });

  const onboarding = (countryCode: string, inviteToken?: string) => ({
    name: 'Priya Sharma',
    countryCode,
    consentVersion: CURRENT_CONSENT_VERSION,
    acceptTerms: true,
    acceptPrivacy: true,
    acceptChildDataProcessing: true,
    productEmails: false,
    ...(inviteToken ? { inviteToken } : {}),
  });

  async function inviteToken(email: string) {
    return (await t.prisma.parentInvite.findFirstOrThrow({ where: { email } })).token;
  }

  it('creates an invitation (no account up front), emails it, and shows the public page', async () => {
    const f = await setup();
    const res = await invite(f.admin.token, {
      email: 'Priya@Example.test',
      name: 'Priya',
    }).expect(201);
    const dto = res.body as ParentInvitesDto;
    expect(dto.invites).toHaveLength(1);
    expect(dto.invites[0]).toMatchObject({
      email: 'priya@example.test',
      name: 'Priya',
      status: 'PENDING',
      sendCount: 1,
      arrangement: { kind: 'NONE' },
    });
    expect(dto.invites[0]!.url).toMatch(/\/invite\/[A-Za-z0-9_-]{32}$/);
    const expires = Date.parse(dto.invites[0]!.expiresAt);
    expect(expires - Date.now()).toBeGreaterThan(13.9 * DAY);
    expect(expires - Date.now()).toBeLessThan(14.1 * DAY);

    // Nothing is created for the parent: consent has to come from them.
    expect(await t.prisma.user.count({ where: { email: 'priya@example.test' } })).toBe(0);

    const mail = await t.prisma.emailOutbox.findFirstOrThrow({
      where: { template: 'parent-invite' },
    });
    expect(mail).toMatchObject({ to: 'priya@example.test', userId: null });
    const rendered = t.c.email.render('parent-invite', mail.payload, null);
    expect(rendered.text).toContain('Hi Priya,');
    expect(rendered.text).toContain(`Finish creating your account: ${dto.invites[0]!.url}`);
    expect(rendered.text).toContain('invited this email address to create a parent account');
    // Delivered even though there is no account yet.
    await t.c.emailOutbox.sendDue();
    expect((await t.prisma.emailOutbox.findUniqueOrThrow({ where: { id: mail.id } })).status).toBe(
      'SENT',
    );

    const token = await inviteToken('priya@example.test');
    const view = await t.call('GET', `/api/v1/invite/${token}`).expect(200);
    expect(view.body as ParentInviteViewDto).toMatchObject({
      state: 'READY',
      email: 'priya@example.test',
      name: 'Priya',
      arrangement: { kind: 'NONE' },
    });
    await t.call('GET', '/api/v1/invite/not-a-real-token-at-all-xyz').expect(404);

    expect(
      await t.prisma.auditLog.count({
        where: { action: 'parent_invite.create', actorUserId: f.admin.user.id },
      }),
    ).toBe(1);
  });

  it('refuses an address that already has an account, and a second waiting invitation', async () => {
    const f = await setup();
    const parent = await t.factory.parent();
    const res = await invite(f.admin.token, { email: parent.user.email.toUpperCase() }).expect(409);
    expect(res.body.error.message).toBe(
      'This parent already has an account: use Send payment link on their page instead.',
    );
    expect(res.body.error.details).toMatchObject({ userId: parent.user.id });
    // Staff accounts count too.
    await invite(f.admin.token, { email: f.reviewer.user.email }).expect(409);

    await invite(f.admin.token, { email: 'new@example.test' }).expect(201);
    const again = await invite(f.admin.token, { email: 'new@example.test' }).expect(409);
    expect(again.body.error.message).toMatch(/already waiting/);
    expect(await t.prisma.emailOutbox.count({ where: { template: 'parent-invite' } })).toBe(1);
  });

  it('permissions: users.manage to invite; plan arrangements also need billing.manage', async () => {
    const f = await setup();
    const parent = await t.factory.parent();
    await invite(f.reviewer.token, { email: 'a@example.test' }).expect(403);
    await invite(parent.token, { email: 'a@example.test' }).expect(403);
    await t.call('GET', '/api/v1/admin/parent-invites', { token: f.reviewer.token }).expect(403);

    await invite(f.usersAdmin.token, {
      email: 'a@example.test',
      arrangement: { kind: 'GRANT', planCode: 'PREMIUM', until: day(30) },
    }).expect(403);
    await invite(f.usersAdmin.token, {
      email: 'a@example.test',
      arrangement: { kind: 'PAYMENT_LINK', planCode: 'PREMIUM', interval: 'MONTH' },
    }).expect(403);
    await invite(f.usersAdmin.token, { email: 'a@example.test' }).expect(201);
    await t.call('GET', '/api/v1/admin/parent-invites', { token: f.usersAdmin.token }).expect(200);
  });

  it('validates arrangements', async () => {
    const f = await setup();
    await invite(f.admin.token, {
      email: 'a@example.test',
      arrangement: { kind: 'GRANT', planCode: 'NOPE', until: day(30) },
    }).expect(400);
    await invite(f.admin.token, {
      email: 'a@example.test',
      arrangement: { kind: 'GRANT', planCode: 'PREMIUM', until: day(-1) },
    }).expect(400);
    await invite(f.admin.token, {
      email: 'a@example.test',
      arrangement: {
        kind: 'PAYMENT_LINK',
        planCode: 'PREMIUM',
        interval: 'MONTH',
        promoCode: 'MISSING',
      },
    }).expect(400);
    expect(await t.prisma.parentInvite.count()).toBe(0);
  });

  it('resend gives 14 new days (also after expiry) and cancel stops the link', async () => {
    const f = await setup();
    await invite(f.admin.token, { email: 'b@example.test' }).expect(201);
    const row = await t.prisma.parentInvite.findFirstOrThrow({
      where: { email: 'b@example.test' },
    });
    // Let it expire.
    await t.prisma.parentInvite.update({
      where: { id: row.id },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });
    const listed = await t.call('GET', '/api/v1/admin/parent-invites', { token: f.admin.token });
    expect(listed.body.invites[0].status).toBe('EXPIRED');
    expect((await t.call('GET', `/api/v1/invite/${row.token}`).expect(200)).body.state).toBe(
      'EXPIRED',
    );

    const resent = await t
      .call('POST', `/api/v1/admin/parent-invites/${row.id}/resend`, { token: f.admin.token })
      .expect(200);
    expect(resent.body.invites[0]).toMatchObject({ status: 'PENDING', sendCount: 2 });
    expect(Date.parse(resent.body.invites[0].expiresAt) - Date.now()).toBeGreaterThan(13.9 * DAY);
    expect(await t.prisma.emailOutbox.count({ where: { template: 'parent-invite' } })).toBe(2);
    expect((await t.call('GET', `/api/v1/invite/${row.token}`).expect(200)).body.state).toBe(
      'READY',
    );

    await t
      .call('POST', `/api/v1/admin/parent-invites/${row.id}/cancel`, { token: f.admin.token })
      .expect(200);
    expect((await t.call('GET', `/api/v1/invite/${row.token}`).expect(200)).body.state).toBe(
      'CANCELLED',
    );
    await t
      .call('POST', `/api/v1/admin/parent-invites/${row.id}/resend`, { token: f.admin.token })
      .expect(409);
    await t
      .call('POST', `/api/v1/admin/parent-invites/${row.id}/cancel`, { token: f.admin.token })
      .expect(409);
    const actions = await t.prisma.auditLog.findMany({
      where: { entityType: 'ParentInvite', entityId: row.id },
      select: { action: true },
    });
    expect(actions.map((x) => x.action).sort()).toEqual([
      'parent_invite.cancel',
      'parent_invite.create',
      'parent_invite.resend',
    ]);

    // Onboarding with a cancelled invitation's link accepts nothing.
    const id = randomUUID();
    const token = await supabaseToken(id, 'b@example.test');
    const res = await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token,
        body: onboarding(f.a.country.code, row.token),
      })
      .expect(200);
    expect(res.body.invite).toBeNull();
    expect(res.body.onboardingRequired).toBe(false);
  });

  it('GRANT: onboarding with the invited email accepts and gives the plan until the date', async () => {
    const f = await setup();
    await invite(f.admin.token, {
      email: 'grant@example.test',
      arrangement: { kind: 'GRANT', planCode: 'PREMIUM', until: day(60) },
    }).expect(201);
    const mail = await t.prisma.emailOutbox.findFirstOrThrow({
      where: { template: 'parent-invite' },
    });
    expect(t.c.email.render('parent-invite', mail.payload, null).text).toContain(
      'We’ve arranged Premium for your family until',
    );
    const inviteTok = await inviteToken('grant@example.test');
    const view = await t.call('GET', `/api/v1/invite/${inviteTok}`).expect(200);
    expect(view.body.arrangement).toMatchObject({ kind: 'GRANT', planName: 'Premium' });

    const id = randomUUID();
    const token = await supabaseToken(id, 'Grant@Example.test');
    const res = await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token,
        body: onboarding(f.a.country.code, inviteTok),
      })
      .expect(200);
    expect(res.body.invite).toEqual({ accepted: true, payPath: null });
    expect(res.body.user.roles).toEqual(['PARENT']);

    const row = await t.prisma.parentInvite.findUniqueOrThrow({ where: { token: inviteTok } });
    expect(row).toMatchObject({ status: 'ACCEPTED', acceptedUserId: id });
    expect(row.acceptedAt).not.toBeNull();
    expect(await t.c.entitlements.hasFeature(id, 'exams.mock')).toBe(true);
    const grants = await t.prisma.entitlement.findMany({ where: { userId: id, source: 'ADMIN' } });
    expect(grants.length).toBe(2);
    expect(grants[0]!.validUntil!.toISOString()).toBe(`${day(60)}T23:59:59.999Z`);
    expect(await t.c.entitlements.hasFeature(id, 'exams.mock')).toBe(true);
    expect(
      await t.c.entitlements
        .activeFeatures(id, new Date(Date.now() + 61 * DAY))
        .then((s) => s.has('exams.mock')),
    ).toBe(false);

    // Idempotent: a repeated onboarding call applies nothing twice.
    const again = await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token,
        body: onboarding(f.a.country.code, inviteTok),
      })
      .expect(200);
    expect(again.body.invite).toEqual({ accepted: true, payPath: null });
    expect(await t.prisma.entitlement.count({ where: { userId: id, source: 'ADMIN' } })).toBe(2);
    expect(await t.prisma.auditLog.count({ where: { action: 'parent_invite.accept' } })).toBe(1);

    // The public page now says it has been used; the admin can't resend it.
    expect((await t.call('GET', `/api/v1/invite/${inviteTok}`).expect(200)).body.state).toBe(
      'ACCEPTED',
    );
    await t
      .call('POST', `/api/v1/admin/parent-invites/${row.id}/resend`, { token: f.admin.token })
      .expect(409);
  });

  it('PAYMENT_LINK: onboarding creates a payment link (not emailed) and returns its /pay path', async () => {
    const f = await setup();
    await invite(f.admin.token, {
      email: 'pay@example.test',
      arrangement: {
        kind: 'PAYMENT_LINK',
        planCode: 'PREMIUM',
        interval: 'MONTH',
        promoCode: 'quarter',
      },
    }).expect(201);
    const mail = await t.prisma.emailOutbox.findFirstOrThrow({
      where: { template: 'parent-invite' },
    });
    const text = t.c.email.render('parent-invite', mail.payload, null).text;
    expect(text).toContain('Premium (monthly) for your family with 25% off');
    const inviteTok = await inviteToken('pay@example.test');

    const id = randomUUID();
    const token = await supabaseToken(id, 'pay@example.test');
    const res = await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token,
        body: onboarding(f.a.country.code, inviteTok),
      })
      .expect(200);
    expect(res.body.invite.accepted).toBe(true);
    expect(res.body.invite.payPath).toMatch(/^\/pay\/[A-Za-z0-9_-]{32}$/);

    const request = await t.prisma.paymentRequest.findFirstOrThrow({ where: { userId: id } });
    expect(request).toMatchObject({
      kind: 'PARENT',
      method: 'LINK',
      status: 'SENT',
      interval: 'MONTH',
      // Priced for the parent's country, with the promo.
      currency: 'INR',
      amountMinor: 29900,
      discountMinor: 7475,
      createdById: f.admin.user.id,
    });
    expect(res.body.invite.payPath).toBe(`/pay/${request.token}`);
    // Not emailed: the parent goes straight to it.
    expect(await t.prisma.emailOutbox.count({ where: { template: 'payment-link' } })).toBe(0);
    const invited = await t.prisma.parentInvite.findUniqueOrThrow({ where: { token: inviteTok } });
    expect(invited).toMatchObject({ status: 'ACCEPTED', paymentRequestId: request.id });

    const pay = await t.call('GET', `/api/v1/pay/${request.token}`).expect(200);
    expect(pay.body).toMatchObject({ state: 'READY', planName: 'Premium', promoCode: 'QUARTER' });

    // Retrying onboarding returns the same link and creates no second request.
    const again = await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token,
        body: onboarding(f.a.country.code),
      })
      .expect(200);
    expect(again.body.invite).toEqual({ accepted: true, payPath: `/pay/${request.token}` });
    expect(await t.prisma.paymentRequest.count({ where: { userId: id } })).toBe(1);
  });

  it('accepts by email without the token (normal sign-up page)', async () => {
    const f = await setup();
    await invite(f.admin.token, {
      email: 'plain@example.test',
      arrangement: { kind: 'GRANT', planCode: 'PREMIUM', until: day(10) },
    }).expect(201);
    const id = randomUUID();
    const res = await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token: await supabaseToken(id, 'plain@example.test'),
        body: onboarding(f.a.country.code),
      })
      .expect(200);
    expect(res.body.invite).toEqual({ accepted: true, payPath: null });
    expect(await t.c.entitlements.hasFeature(id, 'exams.mock')).toBe(true);
    const row = await t.prisma.parentInvite.findFirstOrThrow({
      where: { email: 'plain@example.test' },
    });
    expect(row.status).toBe('ACCEPTED');
    const audit = await t.prisma.auditLog.findFirstOrThrow({
      where: { action: 'parent_invite.accept' },
    });
    expect(audit.metadata).toMatchObject({ via: 'email', arrangement: 'GRANT' });
  });

  it('a different email using the link does not accept it (and gets a normal account)', async () => {
    const f = await setup();
    await invite(f.admin.token, {
      email: 'owner@example.test',
      arrangement: { kind: 'GRANT', planCode: 'PREMIUM', until: day(30) },
    }).expect(201);
    const inviteTok = await inviteToken('owner@example.test');
    const id = randomUUID();
    const res = await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token: await supabaseToken(id, 'someone-else@example.test'),
        body: onboarding(f.a.country.code, inviteTok),
      })
      .expect(200);
    expect(res.body.invite).toBeNull();
    expect(res.body.onboardingRequired).toBe(false);
    expect(await t.c.entitlements.hasFeature(id, 'exams.mock')).toBe(false);
    const row = await t.prisma.parentInvite.findUniqueOrThrow({ where: { token: inviteTok } });
    expect(row.status).toBe('PENDING');
    expect(row.acceptedUserId).toBeNull();
  });

  it('an expired invitation is not accepted', async () => {
    const f = await setup();
    await invite(f.admin.token, {
      email: 'late@example.test',
      arrangement: { kind: 'GRANT', planCode: 'PREMIUM', until: day(30) },
    }).expect(201);
    const inviteTok = await inviteToken('late@example.test');
    await t.prisma.parentInvite.updateMany({
      where: { token: inviteTok },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });
    const id = randomUUID();
    const res = await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token: await supabaseToken(id, 'late@example.test'),
        body: onboarding(f.a.country.code, inviteTok),
      })
      .expect(200);
    expect(res.body.invite).toBeNull();
    expect(await t.c.entitlements.hasFeature(id, 'exams.mock')).toBe(false);
  });

  it('without any invitation, onboarding is unchanged (invite: null, nothing granted)', async () => {
    const f = await setup();
    // An invitation for someone else must not matter.
    await invite(f.admin.token, {
      email: 'other@example.test',
      arrangement: { kind: 'GRANT', planCode: 'PREMIUM', until: day(30) },
    }).expect(201);
    const id = randomUUID();
    const res = await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token: await supabaseToken(id, 'nobody-invited@example.test'),
        body: onboarding(f.a.country.code),
      })
      .expect(200);
    expect(res.body).toMatchObject({
      onboardingRequired: false,
      invite: null,
      user: { id, email: 'nobody-invited@example.test', roles: ['PARENT'] },
    });
    expect(await t.prisma.entitlement.count({ where: { userId: id } })).toBe(0);
    expect(await t.prisma.paymentRequest.count({ where: { userId: id } })).toBe(0);
    expect(
      await t.prisma.auditLog.count({ where: { action: { startsWith: 'parent_invite.accept' } } }),
    ).toBe(0);
    expect(await t.prisma.emailOutbox.count({ where: { template: 'welcome' } })).toBe(1);
  });

  it('a failure while accepting an invitation never fails onboarding', async () => {
    const f = await setup();
    await invite(f.admin.token, { email: 'boom@example.test' }).expect(201);
    const svc = t.c.parentInvites;
    const original = svc.acceptOnOnboarding.bind(svc);
    svc.acceptOnOnboarding = () => Promise.reject(new Error('database hiccup'));
    try {
      const id = randomUUID();
      const res = await t
        .call('POST', '/api/v1/account/parent-onboarding', {
          token: await supabaseToken(id, 'boom@example.test'),
          body: onboarding(f.a.country.code),
        })
        .expect(200);
      expect(res.body).toMatchObject({ onboardingRequired: false, invite: null });
      expect(await t.prisma.parentProfile.count({ where: { userId: id } })).toBe(1);
    } finally {
      svc.acceptOnOnboarding = original;
    }
  });
});
