import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import type {
  BillingOverview,
  CheckoutResponse,
  PlanDto,
  PromoCodeDto,
  PromoPreviewDto,
} from '@/shared/types';
import type { AppConfig } from '@/server/config/app-config';
import { createTestApp, type TestApp } from './harness';

describe('Admin pricing and promo codes', () => {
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
        featureKeys: ['practice.unlimited', 'exams.mock'],
        maxStudents: 2,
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
    const free = await t.prisma.subscriptionPlan.create({
      data: { code: 'FREE', name: 'Free', description: 'Free', isFree: true, order: 0 },
    });
    const parent = await t.factory.parent();
    await t.prisma.user.update({
      where: { id: parent.user.id },
      data: { countryId: a.country.id },
    });
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    return { a, premium, free, parent, admin, manager };
  }

  const localPrices = async (countryCode: string) => {
    const res = await t.call('GET', `/api/v1/plans?countryCode=${countryCode}`).expect(200);
    const premium = (res.body as PlanDto[]).find((p) => p.code === 'PREMIUM')!;
    return premium.prices.map((p) => [p.interval, p.currency, p.amountMinor]);
  };

  it('super admins set, change and remove country prices; others cannot', async () => {
    const { a, premium, free, parent, admin, manager } = await setup();
    const body = {
      countryId: a.country.id,
      currency: 'inr',
      prices: [
        { planId: premium.id, interval: 'MONTH', amountMinor: 39900 },
        { planId: premium.id, interval: 'YEAR', amountMinor: 299900 },
      ],
    };
    await t.call('PUT', '/api/v1/admin/prices', { token: parent.token, body }).expect(403);
    await t.call('PUT', '/api/v1/admin/prices', { token: manager.token, body }).expect(403);
    const res = await t
      .call('PUT', '/api/v1/admin/prices', { token: admin.token, body })
      .expect(200);
    const adminPremium = (res.body as PlanDto[]).find((p) => p.code === 'PREMIUM')!;
    expect(adminPremium.prices.filter((p) => p.countryId === a.country.id)).toHaveLength(2);
    expect(await localPrices(a.country.code)).toEqual([
      ['MONTH', 'INR', 39900],
      ['YEAR', 'INR', 299900],
    ]);

    // Switching the country's currency turns the old currency's prices off.
    await t
      .call('PUT', '/api/v1/admin/prices', {
        token: admin.token,
        body: { ...body, currency: 'EUR', prices: [{ ...body.prices[0], amountMinor: 899 }] },
      })
      .expect(200);
    expect(await localPrices(a.country.code)).toEqual([
      ['MONTH', 'EUR', 899],
      ['YEAR', 'INR', 299900],
    ]);

    // Removing falls back to the default prices.
    await t
      .call('PUT', '/api/v1/admin/prices', {
        token: admin.token,
        body: {
          countryId: a.country.id,
          currency: 'EUR',
          prices: [
            { planId: premium.id, interval: 'MONTH', amountMinor: null },
            { planId: premium.id, interval: 'YEAR', amountMinor: null },
          ],
        },
      })
      .expect(200);
    expect(await localPrices(a.country.code)).toEqual([
      ['MONTH', 'USD', 999],
      ['YEAR', 'USD', 9900],
    ]);

    // Default prices can be changed but not removed; free plans and 3-decimal currencies refused.
    await t
      .call('PUT', '/api/v1/admin/prices', {
        token: admin.token,
        body: {
          countryId: null,
          currency: 'USD',
          prices: [{ planId: premium.id, interval: 'MONTH', amountMinor: null }],
        },
      })
      .expect(400);
    await t
      .call('PUT', '/api/v1/admin/prices', {
        token: admin.token,
        body: {
          countryId: null,
          currency: 'USD',
          prices: [{ planId: free.id, interval: 'MONTH', amountMinor: 100 }],
        },
      })
      .expect(409);
    await t
      .call('PUT', '/api/v1/admin/prices', {
        token: admin.token,
        body: { ...body, currency: 'KWD' },
      })
      .expect(400);
    expect(await t.prisma.auditLog.count({ where: { action: 'plan.prices_update' } })).toBe(3);
  });

  it('promo codes: admin CRUD, preview, discounted checkout, one use per parent, limits', async () => {
    const { a, parent, admin, manager } = await setup();
    const create = {
      code: 'welcome20',
      discountType: 'PERCENT',
      percentOff: 20,
      duration: 'ONCE',
      description: 'Launch offer',
    };
    await t
      .call('POST', '/api/v1/admin/promo-codes', { token: manager.token, body: create })
      .expect(403);
    const created = await t
      .call('POST', '/api/v1/admin/promo-codes', { token: admin.token, body: create })
      .expect(201);
    expect(created.body).toMatchObject({ code: 'WELCOME20', percentOff: 20, redeemedCount: 0 });
    await t
      .call('POST', '/api/v1/admin/promo-codes', { token: admin.token, body: create })
      .expect(400);
    await t
      .call('POST', '/api/v1/admin/promo-codes', {
        token: admin.token,
        body: { code: 'BADPCT', discountType: 'PERCENT', duration: 'ONCE' },
      })
      .expect(400);

    // Preview (case-insensitive) and unknown codes.
    const preview = await t
      .call('POST', '/api/v1/billing/promo', { token: parent.token, body: { code: 'Welcome20' } })
      .expect(200);
    expect(preview.body as PromoPreviewDto).toMatchObject({ code: 'WELCOME20', percentOff: 20 });
    const bad = await t
      .call('POST', '/api/v1/billing/promo', { token: parent.token, body: { code: 'NOPE123' } })
      .expect(400);
    expect(bad.body.error.details[0]).toMatchObject({ path: 'code' });

    // Checkout with the code: the first payment is discounted and the redemption recorded.
    const co = await t
      .call('POST', '/api/v1/billing/checkout', {
        token: parent.token,
        body: { planCode: 'PREMIUM', interval: 'MONTH', promoCode: 'welcome20' },
      })
      .expect(200);
    const checkout = co.body as CheckoutResponse;
    expect(await t.prisma.promoRedemption.findFirst()).toMatchObject({
      status: 'PENDING',
      discountMinor: 9980,
      currency: 'INR',
    });
    const done = await t
      .call('POST', '/api/v1/billing/mock/complete', {
        token: parent.token,
        body: { checkoutId: checkout.checkoutId },
      })
      .expect(200);
    expect((done.body as BillingOverview).payments[0]).toMatchObject({
      amountMinor: 39920,
      currency: 'INR',
    });
    expect(await t.prisma.promoRedemption.findFirst()).toMatchObject({ status: 'REDEEMED' });

    const list = await t
      .call('GET', '/api/v1/admin/promo-codes', { token: admin.token })
      .expect(200);
    expect((list.body as PromoCodeDto[])[0]).toMatchObject({ redeemedCount: 1, pendingCount: 0 });

    // The same parent can't use it again.
    await t
      .call('POST', '/api/v1/billing/promo', { token: parent.token, body: { code: 'WELCOME20' } })
      .expect(400);

    // Limits: plan / interval restrictions, country, max uses, expiry and deactivation.
    const other = await t.factory.parent();
    await t.prisma.user.update({ where: { id: other.user.id }, data: { countryId: a.country.id } });
    const yearly = await t
      .call('POST', '/api/v1/admin/promo-codes', {
        token: admin.token,
        body: {
          code: 'YEARONLY',
          discountType: 'FIXED',
          amountOffMinor: 5000,
          currency: 'INR',
          duration: 'ONCE',
          intervals: ['YEAR'],
          countryCodes: [a.country.code],
          maxRedemptions: 1,
        },
      })
      .expect(201);
    const monthly = await t
      .call('POST', '/api/v1/billing/checkout', {
        token: other.token,
        body: { planCode: 'PREMIUM', interval: 'MONTH', promoCode: 'YEARONLY' },
      })
      .expect(400);
    expect(monthly.body.error.message).toMatch(/yearly/);
    // Yearly is priced in USD (no local yearly price), so a fixed INR discount doesn't apply.
    const currencyMismatch = await t
      .call('POST', '/api/v1/billing/checkout', {
        token: other.token,
        body: { planCode: 'PREMIUM', interval: 'YEAR', promoCode: 'YEARONLY' },
      })
      .expect(400);
    expect(currencyMismatch.body.error.message).toMatch(/INR/);

    await t
      .call('PATCH', `/api/v1/admin/promo-codes/${(yearly.body as PromoCodeDto).id}`, {
        token: admin.token,
        body: { countryCodes: ['ZZ'] },
      })
      .expect(200);
    const country = await t
      .call('POST', '/api/v1/billing/promo', { token: other.token, body: { code: 'YEARONLY' } })
      .expect(400);
    expect(country.body.error.message).toMatch(/country/);

    const id = (created.body as PromoCodeDto).id;
    await t
      .call('PATCH', `/api/v1/admin/promo-codes/${id}`, {
        token: admin.token,
        body: { maxRedemptions: 1 },
      })
      .expect(200);
    const used = await t
      .call('POST', '/api/v1/billing/promo', { token: other.token, body: { code: 'WELCOME20' } })
      .expect(400);
    expect(used.body.error.message).toMatch(/limit/);

    await t
      .call('PATCH', `/api/v1/admin/promo-codes/${id}`, {
        token: admin.token,
        body: { maxRedemptions: null, expiresAt: new Date(Date.now() - 1000).toISOString() },
      })
      .expect(200);
    const expired = await t
      .call('POST', '/api/v1/billing/promo', { token: other.token, body: { code: 'WELCOME20' } })
      .expect(400);
    expect(expired.body.error.message).toMatch(/expired/);

    await t
      .call('PATCH', `/api/v1/admin/promo-codes/${id}`, {
        token: admin.token,
        body: { expiresAt: null, isActive: false },
      })
      .expect(200);
    await t
      .call('POST', '/api/v1/billing/promo', { token: other.token, body: { code: 'WELCOME20' } })
      .expect(400);
    expect(await t.prisma.auditLog.count({ where: { action: { startsWith: 'promo.' } } })).toBe(6);
  });

  it('the website offer: one featured code at a time, only while it can be redeemed', async () => {
    const { admin, premium } = await setup();
    const make = async (code: string, extra: Record<string, unknown> = {}) =>
      (
        await t
          .call('POST', '/api/v1/admin/promo-codes', {
            token: admin.token,
            body: { code, discountType: 'PERCENT', percentOff: 25, duration: 'ONCE', ...extra },
          })
          .expect(201)
      ).body as PromoCodeDto;
    const offer = () => t.c.promos.featuredOffer();

    expect(await offer()).toBeNull();
    const a = await make('EXAMA', {
      featured: true,
      expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
    });
    expect(a.featured).toBe(true);
    expect(await offer()).toMatchObject({ code: 'EXAMA', percentOff: 25, countryCodes: [] });

    // Featuring another code replaces the first.
    const b = await make('EXAMB');
    await t
      .call('PATCH', `/api/v1/admin/promo-codes/${b.id}`, {
        token: admin.token,
        body: { featured: true },
      })
      .expect(200);
    expect((await offer())?.code).toBe('EXAMB');
    expect((await t.prisma.promoCode.findUniqueOrThrow({ where: { id: a.id } })).featured).toBe(
      false,
    );

    // Inactive, not started, expired or used up: no offer is shown.
    const patch = (body: Record<string, unknown>) =>
      t
        .call('PATCH', `/api/v1/admin/promo-codes/${b.id}`, { token: admin.token, body })
        .expect(200);
    await patch({ isActive: false });
    expect(await offer()).toBeNull();
    await patch({ isActive: true, startsAt: new Date(Date.now() + 60_000).toISOString() });
    expect(await offer()).toBeNull();
    await patch({ startsAt: null, expiresAt: new Date(Date.now() - 1000).toISOString() });
    expect(await offer()).toBeNull();
    await patch({ expiresAt: null, maxRedemptions: 1 });
    expect((await offer())?.code).toBe('EXAMB');
    const parent = await t.factory.parent();
    const sub = await t.prisma.subscription.create({
      data: { userId: parent.user.id, planId: premium.id, provider: 'MOCK', interval: 'MONTH' },
    });
    await t.prisma.promoRedemption.create({
      data: {
        promoCodeId: b.id,
        userId: parent.user.id,
        subscriptionId: sub.id,
        status: 'REDEEMED',
        redeemedAt: new Date(),
        discountMinor: 250,
        currency: 'USD',
      },
    });
    expect(await offer()).toBeNull();
    await patch({ featured: false });
    expect(await offer()).toBeNull();
  });
});
