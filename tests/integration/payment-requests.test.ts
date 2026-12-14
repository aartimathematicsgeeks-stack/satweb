import { formatDate } from '@/server/email/layout';
import Stripe from 'stripe';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { FeatureKey, RoleCode } from '@/shared/constants';
import type { PaymentRequestsDto } from '@/shared/types';
import type { AppConfig } from '@/server/config/app-config';
import { createTestApp, type TestApp } from './harness';

const WEBHOOK_SECRET = 'whsec_test_payment_requests';

describe('Admin payment requests (payment links and invoices)', () => {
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
    const all = [
      FeatureKey.UNLIMITED_PRACTICE,
      FeatureKey.MOCK_EXAMS,
      FeatureKey.AI_TUTOR,
      FeatureKey.DETAILED_ANALYTICS,
    ];
    await t.prisma.subscriptionPlan.create({
      data: {
        code: 'PREMIUM',
        name: 'Premium',
        description: 'x',
        featureKeys: all,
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
    await t.prisma.subscriptionPlan.create({
      data: {
        code: 'FAMILY',
        name: 'Family',
        description: 'x',
        featureKeys: [...all, FeatureKey.MULTI_CHILD],
        maxStudents: 4,
        prices: { create: [{ currency: 'USD', amountMinor: 1499, interval: 'MONTH' }] },
      },
    });
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const parent = await t.factory.parent({ name: 'Priya' });
    await t.prisma.user.update({
      where: { id: parent.user.id },
      data: { countryId: a.country.id },
    });

    // A staff account that is not a parent.
    const owner = await t.factory.staff([]);
    return { a, admin, parent, owner };
  }

  const send = (token: string, path: string, body: object) =>
    t.call('POST', `/api/v1/admin/${path}/payment-requests`, { token, body });

  async function tokenOf(id: string) {
    return (await t.prisma.paymentRequest.findUniqueOrThrow({ where: { id } })).token;
  }

  function postWebhook(payload: object) {
    const body = JSON.stringify(payload);
    return t.call('POST', '/api/v1/billing/webhooks/stripe', {
      rawBody: body,
      headers: {
        'content-type': 'application/json',
        'stripe-signature': Stripe.webhooks.generateTestHeaderString({
          payload: body,
          secret: WEBHOOK_SECRET,
        }),
      },
    });
  }

  it('a Stripe checkout completion with paymentRequestId marks the request paid', async () => {
    const f = await setup();
    Object.assign(config.env, { STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET });
    const res = await send(f.admin.token, `users/${f.parent.user.id}`, {
      method: 'LINK',
      planCode: 'PREMIUM',
      interval: 'MONTH',
    }).expect(201);
    const req = (res.body as PaymentRequestsDto).requests[0]!;
    const co = await t.call('POST', `/api/v1/pay/${await tokenOf(req.id)}/checkout`).expect(200);
    const sub = await t.prisma.subscription.findFirstOrThrow({
      where: { providerCheckoutId: co.body.checkoutId },
    });
    expect(sub.paymentRequestId).toBe(req.id);
    await postWebhook({
      id: 'evt_pr_checkout',
      object: 'event',
      type: 'checkout.session.completed',
      data: {
        object: {
          id: co.body.checkoutId,
          object: 'checkout.session',
          mode: 'subscription',
          payment_status: 'paid',
          client_reference_id: sub.id,
          customer: 'cus_pr',
          subscription: 'sub_pr',
          metadata: { subscriptionId: sub.id, paymentRequestId: req.id },
        },
      },
    }).expect(200);
    expect(
      (await t.prisma.paymentRequest.findUniqueOrThrow({ where: { id: req.id } })).status,
    ).toBe('PAID');
    expect(await t.c.entitlements.hasFeature(f.parent.user.id, 'exams.mock')).toBe(true);
  });

  it('parent payment link with a promo code; friendly page once a plan is active', async () => {
    const f = await setup();
    await t.prisma.promoCode.create({
      data: { code: 'HELP50', discountType: 'PERCENT', percentOff: 50 },
    });
    const res = await send(f.admin.token, `users/${f.parent.user.id}`, {
      method: 'LINK',
      planCode: 'PREMIUM',
      interval: 'MONTH',
      promoCode: 'help50',
    }).expect(201);
    const dto = res.body as PaymentRequestsDto;
    expect(dto.recipients).toEqual([f.parent.user.email]);
    const req = dto.requests[0]!;
    expect(req).toMatchObject({
      kind: 'PARENT',
      currency: 'INR',
      amountMinor: 29900,
      discountMinor: 14950,
      promoCode: 'HELP50',
    });
    const mail = await t.prisma.emailOutbox.findFirstOrThrow({
      where: { template: 'payment-link' },
    });
    expect(mail.userId).toBe(f.parent.user.id);
    const text = t.c.email.render('payment-link', mail.payload, mail.userId).text;
    expect(text).toContain('Hi Priya,');
    expect(text).toContain('Promo HELP50');

    // A second link sent before paying, used after the first one was paid.
    const second = await send(f.admin.token, `users/${f.parent.user.id}`, {
      method: 'LINK',
      planCode: 'FAMILY',
      interval: 'MONTH',
    }).expect(201);
    const secondId = (second.body as PaymentRequestsDto).requests[0]!.id;

    const token = await tokenOf(req.id);
    const co = await t.call('POST', `/api/v1/pay/${token}/checkout`).expect(200);
    expect(co.body.checkoutUrl).toContain('/parent/billing/mock-checkout?checkoutId=');
    const done = await t
      .call('POST', '/api/v1/billing/mock/complete', {
        token: f.parent.token,
        body: { checkoutId: co.body.checkoutId },
      })
      .expect(200);
    expect(done.body.subscription).toMatchObject({ status: 'ACTIVE', provider: 'MOCK' });
    expect(done.body.payments[0]).toMatchObject({ amountMinor: 14950, currency: 'INR' });
    expect(
      (await t.prisma.paymentRequest.findUniqueOrThrow({ where: { id: req.id } })).status,
    ).toBe('PAID');

    const other = await t.call('GET', `/api/v1/pay/${await tokenOf(secondId)}`).expect(200);
    expect(other.body.state).toBe('ALREADY_ACTIVE');
    const refused = await t
      .call('POST', `/api/v1/pay/${await tokenOf(secondId)}/checkout`)
      .expect(409);
    expect(refused.body.error.message).toContain('already have an active paid plan');
    // No new request while a paid plan runs.
    await send(f.admin.token, `users/${f.parent.user.id}`, {
      method: 'INVOICE',
      planCode: 'PREMIUM',
      interval: 'MONTH',
    }).expect(409);
  });

  it('checkout reminder: the offer email with a personal pay link, only with consent', async () => {
    const f = await setup();
    await t.prisma.promoCode.create({
      data: {
        code: 'EXAM25',
        discountType: 'PERCENT',
        percentOff: 25,
        description: 'Exam Season Sprint',
        expiresAt: new Date(Date.now() + 60 * 86_400_000),
      },
    });
    const body = {
      method: 'LINK',
      planCode: 'FAMILY',
      interval: 'MONTH',
      promoCode: 'EXAM25',
      email: 'checkout-reminder',
    };
    // No product-email consent: refused, nothing created.
    const refused = await send(f.admin.token, `users/${f.parent.user.id}`, body).expect(409);
    expect(refused.body.error.message).toContain('offers and tips');
    expect(await t.prisma.paymentRequest.count()).toBe(0);
    // A promo code is required.
    await send(f.admin.token, `users/${f.parent.user.id}`, {
      ...body,
      promoCode: undefined,
    }).expect(400);

    await t.prisma.consentRecord.create({
      data: {
        userId: f.parent.user.id,
        type: 'PRODUCT_EMAILS',
        version: '2026-11-16',
        granted: true,
      },
    });
    const dto = (await send(f.admin.token, `users/${f.parent.user.id}`, body).expect(201))
      .body as PaymentRequestsDto;
    const req = dto.requests[0]!;
    expect(req).toMatchObject({ promoCode: 'EXAM25', method: 'LINK' });
    expect(await t.prisma.emailOutbox.count({ where: { template: 'payment-link' } })).toBe(0);
    const mail = await t.prisma.emailOutbox.findFirstOrThrow({
      where: { template: 'checkout-reminder' },
    });
    expect(mail.userId).toBe(f.parent.user.id);
    const out = t.c.email.render('checkout-reminder', mail.payload, mail.userId);
    expect(out.subject).toBe('Priya, your Family plan is waiting, now 25% off');
    expect(out.text).toContain(`/pay/${await tokenOf(req.id)}`);
    expect(out.text).toContain('EXAM25');
    expect(out.text).toContain('Exam Season Sprint');
    // The offer ends when the 14-day link does (before the code expires).
    expect(out.text).toContain(`(ends ${formatDate(req.expiresAt)})`);
  });

  it('refuses expired, cancelled and unknown links; resend renews a link', async () => {
    const f = await setup();
    const res = await send(f.admin.token, `users/${f.parent.user.id}`, {
      method: 'LINK',
      planCode: 'PREMIUM',
      interval: 'MONTH',
    }).expect(201);
    const id = (res.body as PaymentRequestsDto).requests[0]!.id;
    const token = await tokenOf(id);

    await t.prisma.paymentRequest.update({
      where: { id },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });
    expect((await t.call('GET', `/api/v1/pay/${token}`).expect(200)).body.state).toBe('EXPIRED');
    await t.call('POST', `/api/v1/pay/${token}/checkout`).expect(409);
    const list = await t
      .call('GET', `/api/v1/admin/users/${f.parent.user.id}/payment-requests`, {
        token: f.admin.token,
      })
      .expect(200);
    expect(list.body.requests[0].status).toBe('EXPIRED');

    // Resend: emailed again and valid for another 14 days.
    const resent = await t
      .call('POST', `/api/v1/admin/payment-requests/${id}/resend`, { token: f.admin.token })
      .expect(200);
    expect(resent.body.requests[0]).toMatchObject({ status: 'SENT', sendCount: 2 });
    expect(await t.prisma.emailOutbox.count({ where: { template: 'payment-link' } })).toBe(2);
    expect((await t.call('GET', `/api/v1/pay/${token}`).expect(200)).body.state).toBe('READY');

    const cancelled = await t
      .call('POST', `/api/v1/admin/payment-requests/${id}/cancel`, { token: f.admin.token })
      .expect(200);
    expect(cancelled.body.requests[0].status).toBe('CANCELLED');
    expect((await t.call('GET', `/api/v1/pay/${token}`).expect(200)).body.state).toBe('CANCELLED');
    await t.call('POST', `/api/v1/pay/${token}/checkout`).expect(409);
    await t
      .call('POST', `/api/v1/admin/payment-requests/${id}/resend`, { token: f.admin.token })
      .expect(409);

    await t.call('GET', `/api/v1/pay/${'x'.repeat(32)}`).expect(404);
    await t.call('POST', '/api/v1/pay/short/checkout').expect(404);

    const audit = await t.prisma.auditLog.findMany({
      where: { action: { startsWith: 'payment_request.' } },
      orderBy: { createdAt: 'asc' },
    });
    expect(audit.map((x) => x.action)).toEqual([
      'payment_request.send_link',
      'payment_request.resend',
      'payment_request.cancel',
    ]);
  });

  it('parent invoice: invoice.paid activates one period, exactly once', async () => {
    const f = await setup();
    const res = await send(f.admin.token, `users/${f.parent.user.id}`, {
      method: 'INVOICE',
      planCode: 'PREMIUM',
      interval: 'MONTH',
    }).expect(201);
    const req = (res.body as PaymentRequestsDto).requests[0]!;
    expect(req).toMatchObject({ method: 'INVOICE', status: 'SENT' });
    const row = await t.prisma.paymentRequest.findUniqueOrThrow({ where: { id: req.id } });
    expect(row.stripeInvoiceId).toMatch(/^mock_in_/);
    const mail = await t.prisma.emailOutbox.findFirstOrThrow({ where: { template: 'invoice' } });
    const text = t.c.email.render('invoice', mail.payload, mail.userId).text;
    expect(text).toContain(`Pay invoice: `);
    expect(text).toContain('Due by');

    // An unpaid invoice grants nothing.
    expect(await t.c.entitlements.hasFeature(f.parent.user.id, 'exams.mock')).toBe(false);

    Object.assign(config.env, { STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET });
    const invoicePaid = (eventId: string) => ({
      id: eventId,
      object: 'event',
      type: 'invoice.paid',
      data: {
        object: {
          id: row.stripeInvoiceId,
          object: 'invoice',
          amount_paid: 29900,
          amount_due: 29900,
          currency: 'inr',
          customer: 'cus_inv',
          status: 'paid',
          status_transitions: { paid_at: Math.floor(Date.now() / 1000) },
          parent: null,
          metadata: { paymentRequestId: req.id, kind: 'parent' },
          lines: { object: 'list', data: [] },
        },
      },
    });
    await postWebhook(invoicePaid('evt_inv_1')).expect(200);
    const replay = await postWebhook(invoicePaid('evt_inv_1')).expect(200);
    expect(replay.body.duplicate).toBe(true);
    // A second, different delivery for the same invoice changes nothing either.
    await postWebhook(invoicePaid('evt_inv_2')).expect(200);

    const subs = await t.prisma.subscription.findMany({ where: { userId: f.parent.user.id } });
    expect(subs).toHaveLength(1);
    expect(subs[0]).toMatchObject({
      provider: 'INVOICE',
      status: 'ACTIVE',
      cancelAtPeriodEnd: true,
      paymentRequestId: req.id,
    });
    const days =
      (subs[0]!.currentPeriodEnd!.getTime() - subs[0]!.currentPeriodStart!.getTime()) / 86_400_000;
    expect(days).toBeGreaterThanOrEqual(28);
    expect(days).toBeLessThanOrEqual(31);
    expect(await t.prisma.payment.count({ where: { userId: f.parent.user.id } })).toBe(1);
    expect(await t.c.entitlements.hasFeature(f.parent.user.id, 'exams.mock')).toBe(true);
    expect(await t.c.entitlements.maxStudents(f.parent.user.id)).toBe(2);
    expect(
      (await t.prisma.paymentRequest.findUniqueOrThrow({ where: { id: req.id } })).status,
    ).toBe('PAID');
    expect(await t.prisma.emailOutbox.count({ where: { template: 'plan-started' } })).toBe(1);

    const ov = await t.call('GET', '/api/v1/billing', { token: f.parent.token }).expect(200);
    expect(ov.body.subscription).toMatchObject({ provider: 'INVOICE', cancelAtPeriodEnd: true });
    expect(ov.body.payments[0]).toMatchObject({ amountMinor: 29900, hasInvoice: false });

    // Paid requests can't be cancelled.
    await t
      .call('POST', `/api/v1/admin/payment-requests/${req.id}/cancel`, { token: f.admin.token })
      .expect(409);
  });

  it('enforces permissions; mock payment is unavailable when Stripe is live', async () => {
    const f = await setup();
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const body = { method: 'LINK', planCode: 'PREMIUM', interval: 'MONTH' };
    for (const tok of [f.parent.token, manager.token, f.owner.token]) {
      await send(tok, `users/${f.parent.user.id}`, body).expect(403);
      await t
        .call('GET', `/api/v1/admin/users/${f.parent.user.id}/payment-requests`, { token: tok })
        .expect(403);
      await t
        .call('GET', `/api/v1/admin/users/${f.parent.user.id}/billing`, { token: tok })
        .expect(403);
      await t
        .call('POST', `/api/v1/admin/users/${f.parent.user.id}/plan-grant`, {
          token: tok,
          body: { planCode: 'PREMIUM', until: '2099-01-01' },
        })
        .expect(403);
    }
    await send(f.admin.token, `users/${f.parent.user.id}`, { ...body, planCode: 'FREE' }).expect(
      400,
    );
    // Staff accounts aren't parents.
    await send(f.admin.token, `users/${f.owner.user.id}`, {
      method: 'LINK',
      planCode: 'PREMIUM',
    }).expect(409);

    const res = await send(f.admin.token, `users/${f.parent.user.id}`, {
      method: 'INVOICE',
      planCode: 'PREMIUM',
      interval: 'MONTH',
    }).expect(201);
    const token = await tokenOf((res.body as PaymentRequestsDto).requests[0]!.id);
    Object.assign(config.env, { STRIPE_SECRET_KEY: 'sk_test_not_a_real_key' });
    await t.call('POST', `/api/v1/pay/${token}/mock-pay`).expect(404);
  });

  it('gives a plan by hand (with its child limit), takes it back, and cancels a subscription', async () => {
    const f = await setup();
    const url = `/api/v1/admin/users/${f.parent.user.id}`;
    const granted = await t
      .call('POST', `${url}/plan-grant`, {
        token: f.admin.token,
        body: { planCode: 'FAMILY', until: '2099-12-31' },
      })
      .expect(200);
    expect(granted.body.overview.adminGrant).toMatchObject({
      plan: { code: 'FAMILY', name: 'Family' },
      validUntil: '2099-12-31T23:59:59.999Z',
    });
    expect(granted.body.user).toMatchObject({ isParent: true, email: f.parent.user.email });
    expect(await t.c.entitlements.hasFeature(f.parent.user.id, 'profiles.multi_child')).toBe(true);
    expect(await t.c.entitlements.maxStudents(f.parent.user.id)).toBe(4);
    const mine = await t.call('GET', '/api/v1/billing', { token: f.parent.token }).expect(200);
    expect(mine.body.adminGrant.plan.code).toBe('FAMILY');

    await t
      .call('POST', `${url}/plan-grant`, {
        token: f.admin.token,
        body: { planCode: 'PREMIUM', until: '2000-01-01' },
      })
      .expect(400);
    const revoked = await t
      .call('DELETE', `${url}/plan-grant`, { token: f.admin.token })
      .expect(200);
    expect(revoked.body.overview.adminGrant).toBeNull();
    expect(await t.c.entitlements.hasFeature(f.parent.user.id, 'exams.mock')).toBe(false);
    expect(await t.c.entitlements.maxStudents(f.parent.user.id)).toBe(1);

    // A running (mock) subscription: the admin stops its renewal.
    const co = await t
      .call('POST', '/api/v1/billing/checkout', {
        token: f.parent.token,
        body: { planCode: 'PREMIUM', interval: 'MONTH' },
      })
      .expect(200);
    await t
      .call('POST', '/api/v1/billing/mock/complete', {
        token: f.parent.token,
        body: { checkoutId: co.body.checkoutId },
      })
      .expect(200);
    const before = await t.call('GET', `${url}/billing`, { token: f.admin.token }).expect(200);
    expect(before.body.canCancelSubscription).toBe(true);
    const after = await t
      .call('POST', `${url}/cancel-subscription`, { token: f.admin.token })
      .expect(200);
    expect(after.body.overview.subscription.cancelAtPeriodEnd).toBe(true);
    expect(after.body.canCancelSubscription).toBe(false);

    const actions = (
      await t.prisma.auditLog.findMany({
        where: { action: { startsWith: 'billing.' }, actorUserId: f.admin.user.id },
        orderBy: { createdAt: 'asc' },
      })
    ).map((a) => a.action);
    expect(actions).toEqual([
      'billing.manual_grant',
      'billing.manual_grant_revoke',
      'billing.cancel',
    ]);
  });
});
