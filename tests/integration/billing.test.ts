import Stripe from 'stripe';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { FEATURE_KEYS, RoleCode, type FeatureKey } from '@/shared/constants';
import type { BillingOverview, CheckoutResponse, PlanDto } from '@/shared/types';
import type { AppConfig } from '@/server/config/app-config';
import { createTestApp, type TestApp } from './harness';

const WEBHOOK_SECRET = 'whsec_test_secret_for_b_billing';

describe('Billing (Workstream B)', () => {
  let t: TestApp;
  let config: AppConfig;
  const originalStripe = { key: '', secret: '' };

  beforeAll(async () => {
    t = await createTestApp();
    config = t.c.config;
    originalStripe.key = config.env.STRIPE_SECRET_KEY;
    originalStripe.secret = config.env.STRIPE_WEBHOOK_SECRET;
  });
  afterAll(() => t.close());
  beforeEach(async () => {
    Object.assign(config.env, { STRIPE_SECRET_KEY: '', STRIPE_WEBHOOK_SECRET: '' });
    await t.reset();
  });
  afterEach(() => {
    Object.assign(config.env, {
      STRIPE_SECRET_KEY: originalStripe.key,
      STRIPE_WEBHOOK_SECRET: originalStripe.secret,
    });
  });

  async function setup() {
    const a = await t.factory.academics();
    const premium = await t.prisma.subscriptionPlan.create({
      data: {
        code: 'PREMIUM',
        name: 'Premium',
        description: 'All features',
        featureKeys: ['practice.unlimited', 'exams.mock', 'ai.tutor', 'analytics.detailed'],
        maxStudents: 2,
        highlighted: true,
        order: 1,
        prices: {
          create: [
            { currency: 'USD', amountMinor: 999, interval: 'MONTH' },
            { currency: 'USD', amountMinor: 9900, interval: 'YEAR' },
            { currency: 'INR', amountMinor: 49900, interval: 'MONTH', countryId: a.country.id },
          ],
        },
      },
    });
    await t.prisma.subscriptionPlan.create({
      data: { code: 'FREE', name: 'Free', description: 'Free', isFree: true, order: 0 },
    });
    await t.prisma.subscriptionPlan.create({
      data: { code: 'RETIRED', name: 'Retired', description: 'Old', isActive: false, order: 9 },
    });
    const parent = await t.factory.parent();
    await t.prisma.user.update({
      where: { id: parent.user.id },
      data: { countryId: a.country.id },
    });
    const kid = await t.factory.student(parent.user.parentProfile!.id, parent.user.id, a);
    return { a, premium, parent, kid };
  }

  function signed(payload: object) {
    const body = JSON.stringify(payload);
    return {
      body,
      header: Stripe.webhooks.generateTestHeaderString({ payload: body, secret: WEBHOOK_SECRET }),
    };
  }

  function postWebhook(payload: object, header?: string) {
    const s = signed(payload);
    return t.call('POST', '/api/v1/billing/webhooks/stripe', {
      rawBody: s.body,
      headers: { 'content-type': 'application/json', 'stripe-signature': header ?? s.header },
    });
  }

  it('lists active plans publicly with per-country prices and default fallback', async () => {
    const { a } = await setup();
    const def = await t.call('GET', '/api/v1/plans').expect(200);
    const plans = def.body as PlanDto[];
    expect(plans.map((p) => p.code)).toEqual(['FREE', 'PREMIUM']);
    const premium = plans.find((p) => p.code === 'PREMIUM')!;
    expect(premium.prices.map((p) => [p.interval, p.currency, p.amountMinor])).toEqual([
      ['MONTH', 'USD', 999],
      ['YEAR', 'USD', 9900],
    ]);
    const local = await t.call('GET', `/api/v1/plans?countryCode=${a.country.code}`).expect(200);
    const localPremium = (local.body as PlanDto[]).find((p) => p.code === 'PREMIUM')!;
    expect(localPremium.prices.map((p) => [p.interval, p.currency, p.amountMinor])).toEqual([
      ['MONTH', 'INR', 49900],
      ['YEAR', 'USD', 9900],
    ]);
  });

  it('mock checkout → complete grants entitlements (idempotent), visible to the child', async () => {
    const { parent, kid } = await setup();
    const empty = await t.call('GET', '/api/v1/billing', { token: parent.token }).expect(200);
    expect((empty.body as BillingOverview).subscription).toBeNull();
    expect(empty.body.providerMode).toBe('mock');
    expect(empty.body.freeTier.practiceQuestionsPerDay).toBe(30);

    const co = await t
      .call('POST', '/api/v1/billing/checkout', {
        token: parent.token,
        body: { planCode: 'PREMIUM', interval: 'MONTH' },
      })
      .expect(200);
    const checkout = co.body as CheckoutResponse;
    expect(checkout.providerMode).toBe('mock');
    expect(checkout.checkoutUrl).toContain('/parent/billing/mock-checkout?checkoutId=');

    const ents = t.c.entitlements;
    expect(await ents.studentHasFeature(kid.student.id, 'exams.mock')).toBe(false);

    const done = await t
      .call('POST', '/api/v1/billing/mock/complete', {
        token: parent.token,
        body: { checkoutId: checkout.checkoutId },
      })
      .expect(200);
    const ov = done.body as BillingOverview;
    expect(ov.subscription).toMatchObject({
      status: 'ACTIVE',
      provider: 'MOCK',
      interval: 'MONTH',
      cancelAtPeriodEnd: false,
    });
    expect(ov.subscription!.plan.code).toBe('PREMIUM');
    expect(ov.entitlements.map((e) => e.featureKey).sort()).toEqual(
      (
        ['ai.tutor', 'analytics.detailed', 'exams.mock', 'practice.unlimited'] as FeatureKey[]
      ).sort(),
    );
    expect(ov.entitlements.every((e) => e.validUntil === ov.subscription!.currentPeriodEnd)).toBe(
      true,
    );
    expect(ov.payments).toHaveLength(1);
    expect(ov.payments[0]).toMatchObject({
      amountMinor: 49900,
      currency: 'INR',
      status: 'SUCCEEDED',
      hasInvoice: false,
    });
    // Simulated payments have no invoice document; malformed ids are a 404 too.
    await t
      .call('GET', `/api/v1/billing/payments/${ov.payments[0]!.id}/invoice`, {
        token: parent.token,
      })
      .expect(404);
    await t
      .call('GET', '/api/v1/billing/payments/nope/invoice', { token: parent.token })
      .expect(404);

    // Replay is a no-op.
    const again = await t
      .call('POST', '/api/v1/billing/mock/complete', {
        token: parent.token,
        body: { checkoutId: checkout.checkoutId },
      })
      .expect(200);
    expect(again.body.payments).toHaveLength(1);
    expect(await t.prisma.entitlement.count({ where: { userId: parent.user.id } })).toBe(4);

    expect(await ents.studentHasFeature(kid.student.id, 'exams.mock')).toBe(true);
    expect(await ents.maxStudents(parent.user.id)).toBe(2);

    // A second paid checkout is refused, as is a free-plan checkout.
    await t
      .call('POST', '/api/v1/billing/checkout', {
        token: parent.token,
        body: { planCode: 'PREMIUM', interval: 'YEAR' },
      })
      .expect(409);
    await t
      .call('POST', '/api/v1/billing/checkout', {
        token: parent.token,
        body: { planCode: 'FREE', interval: 'MONTH' },
      })
      .expect(409);
  });

  it("another parent cannot complete someone else's checkout; children cannot use billing", async () => {
    const { parent, kid } = await setup();
    const other = await t.factory.parent();
    const co = await t
      .call('POST', '/api/v1/billing/checkout', {
        token: parent.token,
        body: { planCode: 'PREMIUM', interval: 'MONTH' },
      })
      .expect(200);
    await t
      .call('POST', '/api/v1/billing/mock/complete', {
        token: other.token,
        body: { checkoutId: co.body.checkoutId },
      })
      .expect(404);
    await t.call('GET', '/api/v1/billing', { token: kid.token }).expect(403);
  });

  it('cancel keeps access until period end, then expires', async () => {
    const { parent, kid } = await setup();
    const co = await t
      .call('POST', '/api/v1/billing/checkout', {
        token: parent.token,
        body: { planCode: 'PREMIUM', interval: 'MONTH' },
      })
      .expect(200);
    await t
      .call('POST', '/api/v1/billing/mock/complete', {
        token: parent.token,
        body: { checkoutId: co.body.checkoutId },
      })
      .expect(200);

    const cancelled = await t
      .call('POST', '/api/v1/billing/cancel', { token: parent.token })
      .expect(200);
    expect(cancelled.body.subscription).toMatchObject({
      status: 'ACTIVE',
      cancelAtPeriodEnd: true,
    });
    expect(cancelled.body.entitlements).toHaveLength(4);
    const ents = t.c.entitlements;
    expect(await ents.studentHasFeature(kid.student.id, 'practice.unlimited')).toBe(true);

    // Period ends.
    const past = new Date(Date.now() - 60_000);
    await t.prisma.subscription.updateMany({
      where: { userId: parent.user.id },
      data: { currentPeriodEnd: past },
    });
    await t.prisma.entitlement.updateMany({
      where: { userId: parent.user.id },
      data: { validUntil: past },
    });
    const after = await t.call('GET', '/api/v1/billing', { token: parent.token }).expect(200);
    expect(after.body.subscription.status).toBe('EXPIRED');
    expect(after.body.entitlements).toHaveLength(0);
    expect(await ents.studentHasFeature(kid.student.id, 'practice.unlimited')).toBe(false);

    await t.call('POST', '/api/v1/billing/cancel', { token: parent.token }).expect(404);
  });

  it('mock completion is unavailable (404) and mode is live when Stripe is configured', async () => {
    const { parent } = await setup();
    const co = await t
      .call('POST', '/api/v1/billing/checkout', {
        token: parent.token,
        body: { planCode: 'PREMIUM', interval: 'MONTH' },
      })
      .expect(200);
    Object.assign(config.env, { STRIPE_SECRET_KEY: 'sk_test_not_a_real_key' });
    await t
      .call('POST', '/api/v1/billing/mock/complete', {
        token: parent.token,
        body: { checkoutId: co.body.checkoutId },
      })
      .expect(404);
    const ov = await t.call('GET', '/api/v1/billing', { token: parent.token }).expect(200);
    expect(ov.body.providerMode).toBe('live');
  });

  it('webhooks: rejects unconfigured and badly signed requests', async () => {
    await setup();
    await postWebhook(
      { id: 'evt_x', object: 'event', type: 'invoice.paid', data: { object: {} } },
      't=1,v1=abc',
    ).expect(400);
    Object.assign(config.env, { STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET });
    const res = await postWebhook(
      { id: 'evt_x', object: 'event', type: 'invoice.paid', data: { object: {} } },
      't=1,v1=deadbeef',
    ).expect(400);
    expect(res.body.error.code).toBe('VALIDATION_FAILED');
    expect(await t.prisma.billingWebhookEvent.count()).toBe(0);
  });

  it('webhooks: checkout → subscription updates → invoice → deletion, each applied exactly once', async () => {
    const { parent, premium, kid } = await setup();
    Object.assign(config.env, { STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET });
    const local = await t.prisma.subscription.create({
      data: {
        userId: parent.user.id,
        planId: premium.id,
        status: 'PENDING',
        provider: 'STRIPE',
        interval: 'MONTH',
        providerCheckoutId: 'cs_test_1',
      },
    });

    const checkoutEvent = {
      id: 'evt_checkout_1',
      object: 'event',
      type: 'checkout.session.completed',
      data: {
        object: {
          id: 'cs_test_1',
          object: 'checkout.session',
          mode: 'subscription',
          payment_status: 'paid',
          client_reference_id: local.id,
          customer: 'cus_123',
          subscription: 'sub_123',
          metadata: { subscriptionId: local.id },
        },
      },
    };
    const first = await postWebhook(checkoutEvent).expect(200);
    expect(first.body).toEqual({ received: true, duplicate: false });
    let sub = await t.prisma.subscription.findUniqueOrThrow({ where: { id: local.id } });
    expect(sub).toMatchObject({
      status: 'ACTIVE',
      providerCustomerId: 'cus_123',
      providerSubscriptionId: 'sub_123',
    });
    expect(
      await t.prisma.entitlement.count({ where: { subscriptionId: local.id, revokedAt: null } }),
    ).toBe(4);

    // Replay (Stripe retries) is a no-op.
    const replay = await postWebhook(checkoutEvent).expect(200);
    expect(replay.body).toEqual({ received: true, duplicate: true });
    expect(await t.prisma.billingWebhookEvent.count()).toBe(1);
    expect(await t.prisma.entitlement.count({ where: { subscriptionId: local.id } })).toBe(4);

    const periodEnd = Math.floor(Date.now() / 1000) + 30 * 86400;
    await postWebhook({
      id: 'evt_sub_updated_1',
      object: 'event',
      type: 'customer.subscription.updated',
      data: {
        object: {
          id: 'sub_123',
          object: 'subscription',
          status: 'active',
          customer: 'cus_123',
          cancel_at_period_end: false,
          canceled_at: null,
          metadata: { subscriptionId: local.id },
          items: {
            object: 'list',
            data: [
              {
                id: 'si_1',
                current_period_start: periodEnd - 30 * 86400,
                current_period_end: periodEnd,
              },
            ],
          },
        },
      },
    }).expect(200);
    sub = await t.prisma.subscription.findUniqueOrThrow({ where: { id: local.id } });
    expect(sub.currentPeriodEnd!.getTime()).toBe(periodEnd * 1000);
    const ent = await t.prisma.entitlement.findFirstOrThrow({
      where: { subscriptionId: local.id, featureKey: 'exams.mock' },
    });
    expect(ent.validUntil!.getTime()).toBe(periodEnd * 1000);
    expect(sub.cancelAtPeriodEnd).toBe(false);

    // Cancelled from the Stripe dashboard/portal (current API): cancel_at is set while
    // cancel_at_period_end stays false. It must still show as "won't renew".
    await postWebhook({
      id: 'evt_sub_cancel_at_1',
      object: 'event',
      type: 'customer.subscription.updated',
      data: {
        object: {
          id: 'sub_123',
          object: 'subscription',
          status: 'active',
          customer: 'cus_123',
          cancel_at_period_end: false,
          cancel_at: periodEnd,
          canceled_at: periodEnd - 29 * 86400,
          metadata: { subscriptionId: local.id },
          items: {
            object: 'list',
            data: [
              {
                id: 'si_1',
                current_period_start: periodEnd - 30 * 86400,
                current_period_end: periodEnd,
              },
            ],
          },
        },
      },
    }).expect(200);
    sub = await t.prisma.subscription.findUniqueOrThrow({ where: { id: local.id } });
    expect(sub.cancelAtPeriodEnd).toBe(true);
    expect(sub.status).toBe('ACTIVE');

    const invoice = {
      id: 'evt_invoice_paid_1',
      object: 'event',
      type: 'invoice.paid',
      data: {
        object: {
          id: 'in_1',
          object: 'invoice',
          amount_paid: 999,
          amount_due: 999,
          currency: 'usd',
          parent: {
            type: 'subscription_details',
            subscription_details: { subscription: 'sub_123', metadata: {} },
          },
          lines: { object: 'list', data: [] },
        },
      },
    };
    await postWebhook(invoice).expect(200);
    await postWebhook(invoice).expect(200);
    const payments = await t.prisma.payment.findMany({ where: { userId: parent.user.id } });
    expect(payments).toHaveLength(1);
    expect(payments[0]).toMatchObject({
      providerPaymentId: 'in_1',
      amountMinor: 999,
      currency: 'USD',
      status: 'SUCCEEDED',
      provider: 'STRIPE',
    });
    const withInvoice = await t.call('GET', '/api/v1/billing', { token: parent.token }).expect(200);
    expect((withInvoice.body as BillingOverview).payments[0]).toMatchObject({ hasInvoice: true });
    // Another parent cannot fetch this parent's invoice.
    const stranger = await t.factory.parent();
    await t
      .call('GET', `/api/v1/billing/payments/${payments[0]!.id}/invoice`, {
        token: stranger.token,
      })
      .expect(404);

    await postWebhook({
      id: 'evt_invoice_failed_1',
      object: 'event',
      type: 'invoice.payment_failed',
      data: {
        object: {
          id: 'in_2',
          object: 'invoice',
          amount_paid: 0,
          amount_due: 999,
          currency: 'usd',
          parent: {
            type: 'subscription_details',
            subscription_details: { subscription: 'sub_123', metadata: {} },
          },
          lines: { object: 'list', data: [] },
        },
      },
    }).expect(200);
    sub = await t.prisma.subscription.findUniqueOrThrow({ where: { id: local.id } });
    expect(sub.status).toBe('PAST_DUE');
    // Grace period: access continues while Stripe retries.
    expect(await t.c.entitlements.studentHasFeature(kid.student.id, 'exams.mock')).toBe(true);

    await postWebhook({
      id: 'evt_sub_deleted_1',
      object: 'event',
      type: 'customer.subscription.deleted',
      data: {
        object: {
          id: 'sub_123',
          object: 'subscription',
          status: 'canceled',
          customer: 'cus_123',
          cancel_at_period_end: false,
          canceled_at: Math.floor(Date.now() / 1000),
          metadata: {},
          items: { object: 'list', data: [] },
        },
      },
    }).expect(200);
    sub = await t.prisma.subscription.findUniqueOrThrow({ where: { id: local.id } });
    expect(sub.status).toBe('CANCELED');
    expect(
      await t.prisma.entitlement.count({ where: { subscriptionId: local.id, revokedAt: null } }),
    ).toBe(0);
    expect(await t.c.entitlements.studentHasFeature(kid.student.id, 'exams.mock')).toBe(false);
    expect(await t.prisma.billingWebhookEvent.count()).toBe(6);
  });

  it('admin plans require billing.manage', async () => {
    const { parent, premium } = await setup();
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    await t.call('GET', '/api/v1/admin/plans', { token: parent.token }).expect(403);
    await t.call('GET', '/api/v1/admin/plans', { token: manager.token }).expect(403);
    const list = await t.call('GET', '/api/v1/admin/plans', { token: admin.token }).expect(200);
    expect((list.body as PlanDto[]).map((p) => p.code)).toEqual(['FREE', 'PREMIUM', 'RETIRED']);
    const upd = await t
      .call('PATCH', `/api/v1/admin/plans/${premium.id}`, {
        token: admin.token,
        body: { name: 'Premium Plus', featureKeys: ['practice.unlimited'] },
      })
      .expect(200);
    expect(upd.body).toMatchObject({ name: 'Premium Plus', featureKeys: ['practice.unlimited'] });
    await t
      .call('PATCH', `/api/v1/admin/plans/${premium.id}`, {
        token: admin.token,
        body: { featureKeys: ['nope'] },
      })
      .expect(400);
    expect(
      await t.prisma.auditLog.count({ where: { action: 'plan.update', entityId: premium.id } }),
    ).toBe(1);
  });

  describe('with payments switched off', () => {
    beforeEach(() => vi.stubEnv('NEXT_PUBLIC_PAYMENTS_ENABLED', 'false'));
    afterEach(() => vi.unstubAllEnvs());

    it('unlocks every feature and the largest plan’s student limit for free families', async () => {
      const { parent, kid } = await setup();
      const ents = t.c.entitlements;
      expect([...(await ents.activeFeatures(parent.user.id))].sort()).toEqual(
        [...FEATURE_KEYS].sort(),
      );
      expect(await ents.studentHasFeature(kid.student.id, 'exams.mock')).toBe(true);
      expect(await ents.maxStudents(parent.user.id)).toBe(2);
    });

    it('refuses checkout, promo and gift purchases with 403', async () => {
      const { parent } = await setup();
      await t
        .call('POST', '/api/v1/billing/checkout', {
          token: parent.token,
          body: { planCode: 'PREMIUM', interval: 'MONTH' },
        })
        .expect(403);
      await t.call('GET', '/api/v1/gifts/SOMECODE', { token: parent.token }).expect(403);
      // Read-only views still answer, so a family with a past plan sees it.
      await t.call('GET', '/api/v1/billing', { token: parent.token }).expect(200);
    });
  });
});
