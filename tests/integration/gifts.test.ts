import type { Prisma } from '@/server/db/prisma';
import Stripe from 'stripe';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import type {
  BillingOverview,
  GiftCheckoutResponse,
  GiftOrderDto,
  GiftPromoPreviewDto,
  GiftRedeemResponse,
  GiftViewDto,
  SentGiftDto,
} from '@/shared/types';
import type { AppConfig } from '@/server/config/app-config';
import { giftCardKey, verifyGiftCard } from '@/server/email/gift-card-image';
import { addMonths } from '@/server/modules/billing/gifts.service';
import { createTestApp, type TestApp } from './harness';

const WEBHOOK_SECRET = 'whsec_test_secret_for_gifts';
const DAY = 86_400_000;

describe('Gifts', () => {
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
            { currency: 'USD', amountMinor: 9900, interval: 'YEAR' },
            { currency: 'INR', amountMinor: 29900, interval: 'MONTH', countryId: a.country.id },
            { currency: 'INR', amountMinor: 299900, interval: 'YEAR', countryId: a.country.id },
          ],
        },
      },
    });
    await t.prisma.subscriptionPlan.create({
      data: {
        code: 'FAMILY',
        name: 'Family',
        description: 'More children',
        featureKeys: ['practice.unlimited', 'exams.mock', 'family.multi_child'],
        maxStudents: 4,
        prices: { create: [{ currency: 'USD', amountMinor: 1499, interval: 'MONTH' }] },
      },
    });
    const recipient = await t.factory.parent({ name: 'Meera Iyer' });
    const buyer = await t.factory.parent({ name: 'Ravi Kumar' });
    return { a, premium, recipient, buyer };
  }

  const buy = (body: object, token?: string) =>
    t.call('POST', '/api/v1/gifts/checkout', { body, ...(token ? { token } : {}) });

  const guestGift = {
    planCode: 'PREMIUM',
    months: 12,
    theme: 'rocket',
    recipientName: 'Meera',
    recipientEmail: 'Meera@Example.test',
    message: 'Happy birthday!',
    purchaserName: 'Asha Rao',
    purchaserEmail: 'asha@example.test',
  };

  async function paidGift(body: object = guestGift, token?: string) {
    const res = await buy(body, token).expect(200);
    const r = res.body as GiftCheckoutResponse;
    await t
      .call('POST', '/api/v1/gifts/mock/complete', { body: { checkoutId: r.checkoutId } })
      .expect(200);
    const order = (await t.call('GET', `/api/v1/gifts/orders/${r.orderToken}`).expect(200))
      .body as GiftOrderDto;
    return { ...r, order, code: order.code! };
  }

  it('lets a guest buy a gift once (no subscription), emails the recipient and the buyer', async () => {
    await setup();
    const res = await buy(guestGift).expect(200);
    const r = res.body as GiftCheckoutResponse;
    expect(r.providerMode).toBe('mock');
    expect(r.checkoutUrl).toContain('/gift/mock-checkout?checkoutId=');

    // Not paid yet: no code shown, no email.
    let order = (await t.call('GET', `/api/v1/gifts/orders/${r.orderToken}`).expect(200))
      .body as GiftOrderDto;
    expect(order).toMatchObject({
      status: 'PENDING',
      code: null,
      amountMinor: 9900,
      currency: 'USD',
    });
    expect(await t.prisma.emailOutbox.count()).toBe(0);

    await t
      .call('POST', '/api/v1/gifts/mock/complete', { body: { checkoutId: r.checkoutId } })
      .expect(200);
    // Completing twice changes nothing.
    await t
      .call('POST', '/api/v1/gifts/mock/complete', { body: { checkoutId: r.checkoutId } })
      .expect(200);
    order = (await t.call('GET', `/api/v1/gifts/orders/${r.orderToken}`).expect(200))
      .body as GiftOrderDto;
    expect(order.status).toBe('PAID');
    expect(order.code).toMatch(/^[2-9A-HJKMNP-Z]{4}(-[2-9A-HJKMNP-Z]{4}){3}$/);
    expect(order.claimUrl).toMatch(new RegExp(`/gift/redeem/${order.code}$`));
    expect(await t.prisma.subscription.count()).toBe(0);

    const received = await t.prisma.emailOutbox.findFirstOrThrow({
      where: { template: 'gift-received' },
    });
    expect(received).toMatchObject({ to: 'meera@example.test', userId: null });
    const mail = t.c.email.render('gift-received', received.payload, null);
    expect(mail.subject).toContain('Asha Rao sent you a gift: 1 year of');
    expect(mail.text).toContain(`Claim your gift: ${order.claimUrl}`);
    expect(mail.text).toContain('Happy birthday!');
    expect(mail.text).toContain('bought a');
    // The card is a picture of the design the buyer picked (rocket), signed so only real
    // gifts can be drawn.
    const cardUrl = (received.payload as { cardUrl: string }).cardUrl;
    expect(mail.html).toContain(`src="${cardUrl}"`);
    const token = cardUrl.split('/api/gift-card/')[1]!;
    const key = giftCardKey(t.c.config.env);
    expect(verifyGiftCard(token, key)).toEqual({
      theme: 'rocket',
      planName: 'Premium',
      months: 12,
      to: 'Meera',
      from: 'Asha Rao',
    });
    expect(verifyGiftCard(token.replace('.', 'x.'), key)).toBeNull();
    const receipt = await t.prisma.emailOutbox.findFirstOrThrow({
      where: { template: 'gift-receipt' },
    });
    expect(receipt).toMatchObject({ to: 'asha@example.test', userId: null });
    // Both go out although neither address has an account.
    await t.c.emailOutbox.sendDue();
    expect(await t.prisma.emailOutbox.count({ where: { status: 'SENT' } })).toBe(2);
  });

  it('prices by country and length, and needs the buyer’s details from guests', async () => {
    const { a } = await setup();
    const r = (await buy({ ...guestGift, months: 3, countryCode: a.country.code }).expect(200))
      .body as GiftCheckoutResponse;
    const gift = await t.prisma.gift.findUniqueOrThrow({ where: { orderToken: r.orderToken } });
    expect(gift).toMatchObject({ amountMinor: 3 * 29900, currency: 'INR', months: 3 });

    const { purchaserName: _n, purchaserEmail: _e, ...noBuyer } = guestGift;
    const bad = await buy(noBuyer).expect(400);
    expect(JSON.stringify(bad.body)).toContain('purchaserEmail');
    await buy({ ...guestGift, months: 2 }).expect(400);
    // Family has no yearly price: 12 months falls back to 12 × monthly.
    const fam = (await buy({ ...guestGift, planCode: 'FAMILY' }).expect(200))
      .body as GiftCheckoutResponse;
    expect(
      (await t.prisma.gift.findUniqueOrThrow({ where: { orderToken: fam.orderToken } }))
        .amountMinor,
    ).toBe(12 * 1499);
  });

  it('refuses school and institute accounts', async () => {
    await setup();
    const staff = await t.factory.staff([RoleCode.CONTENT_REVIEWER]);
    await buy(guestGift, staff.token).expect(403);
  });

  it('a signed-in parent buys with their account details and sees it in sent gifts', async () => {
    const { buyer } = await setup();
    const { purchaserName: _n, purchaserEmail: _e, ...body } = guestGift;
    await paidGift(body, buyer.token);
    const gift = await t.prisma.gift.findFirstOrThrow();
    expect(gift).toMatchObject({
      purchaserUserId: buyer.user.id,
      purchaserName: 'Ravi Kumar',
      purchaserEmail: buyer.user.email.toLowerCase(),
    });
    const sent = (await t.call('GET', '/api/v1/gifts/sent', { token: buyer.token }).expect(200))
      .body as SentGiftDto[];
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ status: 'PAID', recipientName: 'Meera' });
  });

  it('schedules the recipient email for the chosen day', async () => {
    await setup();
    const day = new Date(Date.now() + 5 * DAY).toISOString().slice(0, 10);
    await paidGift({ ...guestGift, deliverOn: day });
    const mail = await t.prisma.emailOutbox.findFirstOrThrow({
      where: { template: 'gift-received' },
    });
    expect(mail.sendAfter.toISOString()).toBe(`${day}T13:00:00.000Z`);
    await t.c.emailOutbox.sendDue();
    expect((await t.prisma.emailOutbox.findUniqueOrThrow({ where: { id: mail.id } })).status).toBe(
      'PENDING',
    );
    const yesterday = new Date(Date.now() - DAY).toISOString().slice(0, 10);
    await buy({ ...guestGift, deliverOn: yesterday }).expect(400);
  });

  it('the recipient claims it: GIFT entitlements for the months, once, then the buyer hears', async () => {
    const { recipient, buyer } = await setup();
    const g = await paidGift();
    const view = (await t.call('GET', `/api/v1/gifts/${g.code.toLowerCase()}`).expect(200))
      .body as GiftViewDto;
    expect(view).toMatchObject({
      state: 'READY',
      planName: 'Premium',
      months: 12,
      purchaserName: 'Asha Rao',
      message: 'Happy birthday!',
      claimedByYou: false,
    });
    expect(view).not.toHaveProperty('recipientEmail');

    const before = Date.now();
    const res = (
      await t.call('POST', `/api/v1/gifts/${g.code}/redeem`, { token: recipient.token }).expect(200)
    ).body as GiftRedeemResponse;
    expect(res.renewalPushedTo).toBeNull();
    const ends = new Date(res.endsAt).getTime();
    expect(ends).toBeGreaterThan(addMonths(new Date(before), 12).getTime() - 5000);
    expect(ends).toBeLessThan(addMonths(new Date(), 12).getTime() + 5000);

    const ents = await t.prisma.entitlement.findMany({ where: { userId: recipient.user.id } });
    expect(ents.map((e) => e.featureKey).sort()).toEqual(['exams.mock', 'practice.unlimited']);
    expect(ents.every((e) => e.source === 'GIFT' && e.giftId)).toBe(true);
    expect(await t.c.entitlements.hasFeature(recipient.user.id, 'exams.mock')).toBe(true);
    expect(await t.c.entitlements.maxStudents(recipient.user.id)).toBe(2);
    expect(await t.prisma.subscription.count()).toBe(0);

    const overview = (
      await t.call('GET', '/api/v1/billing', { token: recipient.token }).expect(200)
    ).body as BillingOverview;
    expect(overview.gifts).toEqual([
      expect.objectContaining({ planName: 'Premium', purchaserName: 'Asha Rao', months: 12 }),
    ]);

    // Claiming again is harmless; anyone else is refused.
    await t.call('POST', `/api/v1/gifts/${g.code}/redeem`, { token: recipient.token }).expect(200);
    expect(await t.prisma.entitlement.count({ where: { userId: recipient.user.id } })).toBe(2);
    const other = await t
      .call('POST', `/api/v1/gifts/${g.code}/redeem`, { token: buyer.token })
      .expect(409);
    expect(JSON.stringify(other.body)).toContain('already been claimed');

    const mine = (
      await t.call('GET', `/api/v1/gifts/${g.code}`, { token: recipient.token }).expect(200)
    ).body as GiftViewDto;
    expect(mine).toMatchObject({ state: 'CLAIMED', claimedByYou: true });
    const claimed = await t.prisma.emailOutbox.findFirstOrThrow({
      where: { template: 'gift-claimed' },
    });
    expect(claimed.to).toBe('asha@example.test');
    expect(t.c.email.render('gift-claimed', claimed.payload, null).subject).toBe(
      'Meera Iyer claimed your gift',
    );
  });

  it('a second gift starts when the first ends', async () => {
    const { recipient } = await setup();
    const one = await paidGift({ ...guestGift, months: 3 });
    const two = await paidGift({ ...guestGift, months: 1 });
    const r1 = (
      await t
        .call('POST', `/api/v1/gifts/${one.code}/redeem`, { token: recipient.token })
        .expect(200)
    ).body as GiftRedeemResponse;
    const r2 = (
      await t
        .call('POST', `/api/v1/gifts/${two.code}/redeem`, { token: recipient.token })
        .expect(200)
    ).body as GiftRedeemResponse;
    expect(r2.startsAt).toBe(r1.endsAt);
    expect(r2.endsAt).toBe(addMonths(new Date(r1.endsAt), 1).toISOString());
  });

  it('moves a renewing subscription’s next payment back by the gift', async () => {
    const { recipient } = await setup();
    const co = await t
      .call('POST', '/api/v1/billing/checkout', {
        token: recipient.token,
        body: { planCode: 'PREMIUM', interval: 'MONTH' },
      })
      .expect(200);
    await t
      .call('POST', '/api/v1/billing/mock/complete', {
        token: recipient.token,
        body: { checkoutId: co.body.checkoutId },
      })
      .expect(200);
    const sub = await t.prisma.subscription.findFirstOrThrow();
    const g = await paidGift({ ...guestGift, months: 3 });
    const r = (
      await t.call('POST', `/api/v1/gifts/${g.code}/redeem`, { token: recipient.token }).expect(200)
    ).body as GiftRedeemResponse;
    const to = addMonths(sub.currentPeriodEnd!, 3);
    expect(r.renewalPushedTo).toBe(to.toISOString());
    expect(
      (await t.prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } })).currentPeriodEnd,
    ).toEqual(to);
  });

  it('continuing during a gift starts the paid plan when the gift ends (no charge now)', async () => {
    const { recipient } = await setup();
    const g = await paidGift({ ...guestGift, months: 3 });
    const r = (
      await t.call('POST', `/api/v1/gifts/${g.code}/redeem`, { token: recipient.token }).expect(200)
    ).body as GiftRedeemResponse;
    const co = await t
      .call('POST', '/api/v1/billing/checkout', {
        token: recipient.token,
        body: { planCode: 'PREMIUM', interval: 'YEAR' },
      })
      .expect(200);
    await t
      .call('POST', '/api/v1/billing/mock/complete', {
        token: recipient.token,
        body: { checkoutId: co.body.checkoutId },
      })
      .expect(200);
    const sub = await t.prisma.subscription.findFirstOrThrow();
    expect(sub.status).toBe('TRIALING');
    expect(sub.currentPeriodEnd!.toISOString()).toBe(r.endsAt);
    expect(await t.prisma.payment.count()).toBe(0);
    const audit = await t.prisma.auditLog.findFirstOrThrow({
      where: { action: 'billing.checkout_started' },
    });
    expect(audit.metadata).toMatchObject({ firstChargeOn: r.endsAt });
  });

  it('reminds the recipient 7 days before a gift ends, unless something follows it', async () => {
    const { recipient } = await setup();
    const g = await paidGift({ ...guestGift, months: 1 });
    await t.call('POST', `/api/v1/gifts/${g.code}/redeem`, { token: recipient.token }).expect(200);
    const gift = await t.prisma.gift.findFirstOrThrow({ where: { status: 'REDEEMED' } });
    const at = new Date(gift.endsAt!.getTime() - 7 * DAY);
    expect(await t.c.gifts.endingReminders(at)).toEqual({ checked: 1, enqueued: 1 });
    const mail = await t.prisma.emailOutbox.findFirstOrThrow({
      where: { template: 'gift-ending' },
    });
    expect(mail.userId).toBe(recipient.user.id);
    expect(t.c.email.render('gift-ending', mail.payload, recipient.user.id).text).toContain(
      'your first payment is only taken on',
    );
    // A later gift lined up: no reminder for the first.
    await t.prisma.emailOutbox.deleteMany();
    const next = await paidGift({ ...guestGift, months: 1 });
    await t
      .call('POST', `/api/v1/gifts/${next.code}/redeem`, { token: recipient.token })
      .expect(200);
    expect(await t.c.gifts.endingReminders(at)).toMatchObject({ enqueued: 0 });
  });

  it('Stripe: a paid session pays the gift; a full refund takes it back', async () => {
    const { recipient } = await setup();
    Object.assign(config.env, { STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET });
    const gift = await t.prisma.gift.create({
      data: {
        code: 'ABCD-EFGH-JKMN-PQRS',
        orderToken: 'order_token_for_stripe_test_0001',
        planId: (await t.prisma.subscriptionPlan.findFirstOrThrow({ where: { code: 'PREMIUM' } }))
          .id,
        months: 6,
        currency: 'USD',
        amountMinor: 5994,
        theme: 'stars',
        purchaserName: 'Asha',
        purchaserEmail: 'asha@example.test',
        recipientName: 'Meera',
        recipientEmail: 'meera@example.test',
        provider: 'STRIPE',
        providerCheckoutId: 'cs_test_gift_1',
      },
    });
    const post = (payload: object) => {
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
    };
    const session = (status: string) => ({
      id: 'cs_test_gift_1',
      object: 'checkout.session',
      mode: 'payment',
      payment_status: status,
      payment_intent: 'pi_gift_1',
      client_reference_id: gift.id,
      metadata: { kind: 'gift', giftId: gift.id },
    });
    // Checkout finished but the payment hasn't confirmed yet (e.g. a bank payment): nothing is
    // sent, and a failed payment never sends anything.
    await post({
      id: 'evt_gift_pending',
      type: 'checkout.session.completed',
      data: { object: session('unpaid') },
    }).expect(200);
    await post({
      id: 'evt_gift_failed',
      type: 'checkout.session.async_payment_failed',
      data: { object: session('unpaid') },
    }).expect(200);
    expect((await t.prisma.gift.findUniqueOrThrow({ where: { id: gift.id } })).status).toBe(
      'PENDING',
    );
    expect(await t.prisma.emailOutbox.count()).toBe(0);

    await post({
      id: 'evt_gift_paid',
      type: 'checkout.session.async_payment_succeeded',
      data: {
        object: {
          id: 'cs_test_gift_1',
          object: 'checkout.session',
          mode: 'payment',
          payment_status: 'paid',
          payment_intent: 'pi_gift_1',
          client_reference_id: gift.id,
          metadata: { kind: 'gift', giftId: gift.id },
        },
      },
    }).expect(200);
    expect(await t.prisma.gift.findUniqueOrThrow({ where: { id: gift.id } })).toMatchObject({
      status: 'PAID',
      providerPaymentId: 'pi_gift_1',
    });
    expect(await t.prisma.subscription.count()).toBe(0);
    // Paid: now the recipient's email goes out, with the chosen design (stars).
    const received = await t.prisma.emailOutbox.findFirstOrThrow({
      where: { template: 'gift-received' },
    });
    expect(
      verifyGiftCard(
        (received.payload as { cardUrl: string }).cardUrl.split('/api/gift-card/')[1]!,
        giftCardKey(t.c.config.env),
      )?.theme,
    ).toBe('stars');

    await t
      .call('POST', `/api/v1/gifts/${gift.code}/redeem`, { token: recipient.token })
      .expect(200);
    expect(await t.c.entitlements.hasFeature(recipient.user.id, 'exams.mock')).toBe(true);

    await post({
      id: 'evt_gift_refund',
      type: 'charge.refunded',
      data: {
        object: { id: 'ch_1', object: 'charge', refunded: true, payment_intent: 'pi_gift_1' },
      },
    }).expect(200);
    expect((await t.prisma.gift.findUniqueOrThrow({ where: { id: gift.id } })).status).toBe(
      'REFUNDED',
    );
    expect(await t.c.entitlements.hasFeature(recipient.user.id, 'exams.mock')).toBe(false);
  });

  describe('promo codes', () => {
    const promo = (data: Partial<Prisma.PromoCodeUncheckedCreateInput> = {}) =>
      t.prisma.promoCode.create({
        data: {
          code: 'GIFT20',
          discountType: 'PERCENT',
          percentOff: 20,
          duration: 'ONCE',
          allowGifts: true,
          ...data,
        },
      });
    const preview = (body: object) => t.call('POST', '/api/v1/gifts/promo', { body });

    it('takes the discount off the gift, shows it to the buyer and counts the use', async () => {
      await setup();
      await promo();
      const q = (await preview({ code: 'gift20', planCode: 'PREMIUM', months: 12 }).expect(200))
        .body as GiftPromoPreviewDto;
      expect(q).toMatchObject({
        code: 'GIFT20',
        priceMinor: 9900,
        discountMinor: 1980,
        totalMinor: 7920,
        currency: 'USD',
      });

      const { order } = await paidGift({ ...guestGift, promoCode: 'gift20' });
      expect(order).toMatchObject({ amountMinor: 7920, discountMinor: 1980, promoCode: 'GIFT20' });
      const receipt = await t.prisma.emailOutbox.findFirstOrThrow({
        where: { template: 'gift-receipt' },
      });
      expect(t.c.email.render('gift-receipt', receipt.payload, null).text).toContain(
        'Promo code: GIFT20',
      );
      // Counted with the code's uses; a guest can use it again (no once-per-parent rule).
      expect((await t.c.promos.list())[0]).toMatchObject({ redeemedCount: 1, allowGifts: true });
      await paidGift({ ...guestGift, promoCode: 'GIFT20' });
      expect((await t.c.promos.list())[0]!.redeemedCount).toBe(2);
    });

    it('refuses codes not switched on for gifts, or that don’t fit the gift', async () => {
      const { buyer } = await setup();
      await promo({ code: 'SELFONLY', allowGifts: false });
      await promo({ code: 'MONTHLY', intervals: ['MONTH'] });
      await promo({ code: 'FAMONLY', planCodes: ['FAMILY'] });
      await promo({ code: 'FREEGIFT', percentOff: 100 });
      await promo({ code: 'OLD', expiresAt: new Date(Date.now() - 1000) });
      const reason = async (code: string, months = 12) =>
        JSON.stringify((await preview({ code, planCode: 'PREMIUM', months }).expect(400)).body);
      expect(await reason('SELFONLY')).toContain('can’t be used on gifts');
      // A 1-year gift is sold at the yearly price, so a monthly-only code doesn't fit it...
      expect(await reason('MONTHLY')).toContain('only valid for monthly');
      // ...but fits a 3-month gift.
      await preview({ code: 'MONTHLY', planCode: 'PREMIUM', months: 3 }).expect(200);
      expect(await reason('FAMONLY')).toContain('isn’t valid for this plan');
      expect(await reason('FREEGIFT')).toContain('can’t be used on this gift');
      expect(await reason('OLD')).toContain('expired');
      expect(await reason('NOPE')).toContain('isn’t valid');

      // Checkout checks it too, and nothing is created.
      await buy({ ...guestGift, promoCode: 'SELFONLY' }, buyer.token).expect(400);
      expect(await t.prisma.gift.count()).toBe(0);
    });

    it('stops at the maximum uses, and a gift doesn’t use up the buyer’s own redemption', async () => {
      const { buyer } = await setup();
      await promo({ maxRedemptions: 1 });
      await paidGift({ ...guestGift, promoCode: 'GIFT20' }, buyer.token);
      const full = await preview({ code: 'GIFT20', planCode: 'PREMIUM', months: 12 }).expect(400);
      expect(JSON.stringify(full.body)).toContain('reached its limit');

      await t.prisma.promoCode.update({
        where: { code: 'GIFT20' },
        data: { maxRedemptions: null },
      });
      // The buyer can still use the code on their own plan.
      await t.c.promos.findUsable(buyer.user.id, 'GIFT20');
    });
  });

  it('unknown or malformed codes are not found', async () => {
    await setup();
    await t.call('GET', '/api/v1/gifts/not-a-code').expect(404);
    await t.call('GET', '/api/v1/gifts/ABCD-EFGH-JKMN-PQRS').expect(404);
  });
});
