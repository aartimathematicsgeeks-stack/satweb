import { randomBytes, randomInt } from 'node:crypto';
import type Stripe from 'stripe';
import { UserStatus, type FeatureKey } from '@/shared/constants';
import {
  GIFT,
  GIFT_CODE_ALPHABET,
  GIFT_THEMES,
  type GiftTheme,
  giftLengthLabel,
  giftPrice,
  normalizeGiftCode,
} from '@/shared/billing/gift';
import type {
  GiftCheckoutResponse,
  GiftOrderDto,
  GiftPromoPreviewDto,
  GiftRedeemResponse,
  GiftSummaryDto,
  GiftViewDto,
  SentGiftDto,
} from '@/shared/types';
import { promoDiscountMinor, promoMismatch } from '@/shared/billing/promo';
import type { GiftCheckoutInput, GiftPromoPreviewInput } from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { Principal, UserPrincipal } from '@/server/auth/principal';
import { AppConfig } from '@/server/config/app-config';
import { Prisma, PrismaService, type Tx } from '@/server/db/prisma';
import { EmailService } from '@/server/email/email.service';
import { giftCardImageUrl, giftCardKey } from '@/server/email/gift-card-image';
import { Errors } from '@/server/http/errors';
import { createLogger } from '@/server/lib/logger';
import { ACTIVE_STATUSES, EntitlementsService } from './entitlements.service';
import { resolvePrices } from './pricing';
import { PromoService, toPromoTerms } from './promo.service';
import type { BillingProviderAdapter } from './providers/billing-provider';
import { MockBillingProvider } from './providers/mock-billing.provider';
import { StripeBillingProvider } from './providers/stripe-billing.provider';
import { reminderWindow } from './subscription-reminders.service';

const DAY_MS = 86_400_000;
/** A stored theme as a known design (older or unknown values show the first design). */
const giftThemeStyleKey = (theme: string): GiftTheme =>
  (GIFT_THEMES as readonly string[]).includes(theme) ? (theme as GiftTheme) : 'medal';
/** Smallest gift payment after a promo code (Stripe's minimum charge is about 50 cents). */
const MIN_CHARGE_MINOR = 100;
const INCLUDE = {
  plan: { select: { id: true, code: true, name: true, featureKeys: true, maxStudents: true } },
  promoCode: { select: { code: true } },
} as const satisfies Prisma.GiftInclude;
type GiftRow = Prisma.GiftGetPayload<{ include: typeof INCLUDE }>;
interface RenewalMove {
  sub: { id: string; provider: string; providerSubscriptionId: string | null };
  to: Date;
}

/** A random code in the gift alphabet: XXXX-XXXX-XXXX-XXXX (80 bits). */
export function newGiftCode(): string {
  let raw = '';
  for (let i = 0; i < 16; i++) raw += GIFT_CODE_ALPHABET[randomInt(GIFT_CODE_ALPHABET.length)];
  return raw.match(/.{4}/g)!.join('-');
}

/** Calendar months later (UTC), clamped to the month's last day (31 Jan + 1 month = 28/29 Feb). */
export function addMonths(from: Date, months: number): Date {
  const d = new Date(from);
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + months);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return d;
}

/** The moment a gift email goes out on a chosen day: 13:00 UTC (9 am Eastern, 6 am Pacific). */
export function deliveryMoment(day: string): Date {
  return new Date(`${day}T13:00:00.000Z`);
}

/**
 * Gifts: anyone (a guest or a signed-in parent) pays once for a plan for someone else. Nothing
 * renews and no subscription is created. The recipient gets an email (straight away, or on the
 * day the buyer chose) and claims the gift from a parent account, which adds GIFT entitlements
 * for the gifted months. Gifts on one account follow each other; a running subscription's next
 * payment moves back by the gift's length so nobody pays twice for the same time. When the gift
 * ends the account is on the free plan again unless the parent chose to continue (their first
 * payment is then due the day the gift ends, see BillingService.startCheckout).
 */
export class GiftsService {
  private readonly logger = createLogger(GiftsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: AppConfig,
    private readonly entitlements: EntitlementsService,
    private readonly audit: AuditService,
    private readonly email: EmailService,
    private readonly mock: MockBillingProvider,
    private readonly stripe: StripeBillingProvider,
    private readonly promos: PromoService,
  ) {}

  private get provider(): BillingProviderAdapter {
    return this.config.stripeEnabled ? this.stripe : this.mock;
  }

  private get webUrl(): string {
    return this.config.env.PUBLIC_WEB_URL.replace(/\/+$/, '');
  }

  claimUrl(code: string): string {
    return `${this.webUrl}/gift/redeem/${code}`;
  }

  orderUrl(token: string): string {
    return `${this.webUrl}/gift/order/${token}`;
  }

  // ------------------------------------------------------------------ buying

  /** Starts a one-time checkout for a gift. Guests give their name and email. */
  async checkout(
    principal: Principal | undefined,
    input: GiftCheckoutInput,
  ): Promise<GiftCheckoutResponse> {
    if (principal?.type === 'STUDENT') throw Errors.forbidden();
    // Gifts are a family thing: school and institute accounts don't buy them.
    if (principal && !principal.parentProfileId)
      throw Errors.forbidden('Gifts are bought from a parent account, or without signing in.');
    const buyer = principal
      ? await this.prisma.user.findUnique({
          where: { id: principal.userId },
          select: { id: true, name: true, email: true, country: { select: { code: true } } },
        })
      : null;
    const purchaserName = (input.purchaserName ?? buyer?.name ?? '').trim();
    const purchaserEmail = (buyer?.email ?? input.purchaserEmail ?? '').trim().toLowerCase();
    const missing: { path: string; message: string }[] = [];
    if (!purchaserName) missing.push({ path: 'purchaserName', message: 'Enter your name' });
    if (!purchaserEmail) missing.push({ path: 'purchaserEmail', message: 'Enter your email' });
    if (missing.length) throw Errors.validation('Some fields are invalid', missing);

    const { plan, country, price, promo, discountMinor, totalMinor } = await this.quote(
      input,
      buyer?.country?.code ?? null,
    );

    let deliverAt: Date | null = null;
    if (input.deliverOn) {
      const today = new Date().toISOString().slice(0, 10);
      const latest = new Date(Date.now() + GIFT.maxDeliveryDays * DAY_MS)
        .toISOString()
        .slice(0, 10);
      const at = deliveryMoment(input.deliverOn);
      if (Number.isNaN(at.getTime()) || input.deliverOn < today)
        throw invalid('deliverOn', 'Choose today or a later day');
      if (input.deliverOn > latest)
        throw invalid('deliverOn', `Choose a day in the next ${GIFT.maxDeliveryDays} days`);
      // Today (or a time that has passed today): send straight after payment.
      deliverAt = at > new Date() ? at : null;
    }

    const provider = this.provider;
    const gift = await this.createWithUniqueCode({
      orderToken: randomBytes(24).toString('base64url'),
      status: 'PENDING',
      planId: plan.id,
      months: input.months,
      currency: price.currency,
      amountMinor: totalMinor,
      discountMinor,
      promoCodeId: promo?.id ?? null,
      countryCode: country?.code ?? null,
      theme: input.theme,
      purchaserUserId: buyer?.id ?? null,
      purchaserName,
      purchaserEmail,
      recipientName: input.recipientName,
      recipientEmail: input.recipientEmail,
      message: input.message?.trim() || null,
      deliverAt,
      provider: provider.mode === 'live' ? 'STRIPE' : 'MOCK',
    });
    try {
      const session = await provider.createOneTimeCheckout({
        giftId: gift.id,
        email: purchaserEmail,
        name: `Gift: ${plan.name} for ${giftLengthLabel(input.months)}${promo ? ` (${promo.code} applied)` : ''}`,
        description: `A one-time gift for ${input.recipientName}. Nothing renews.`,
        price: { amountMinor: totalMinor, currency: price.currency },
        successPath: `/gift/order/${gift.orderToken}?checkout=success`,
        cancelPath: '/gift?checkout=cancelled',
      });
      await this.prisma.gift.update({
        where: { id: gift.id },
        data: { providerCheckoutId: session.checkoutId },
      });
      await this.audit.record(principal ?? 'SYSTEM', {
        action: 'gift.checkout_started',
        entityType: 'Gift',
        entityId: gift.id,
        metadata: {
          plan: plan.code,
          months: input.months,
          amountMinor: totalMinor,
          currency: price.currency,
          ...(promo ? { promoCode: promo.code, discountMinor } : {}),
          provider: provider.mode,
          guest: !buyer,
        },
      });
      return {
        checkoutId: session.checkoutId,
        checkoutUrl: session.checkoutUrl,
        providerMode: provider.mode,
        orderToken: gift.orderToken,
      };
    } catch (e) {
      await this.prisma.gift.delete({ where: { id: gift.id } }).catch(() => undefined);
      throw e;
    }
  }

  /** Checks a promo code against a gift before paying: the discount and the new total. */
  async previewPromo(
    principal: Principal | undefined,
    input: GiftPromoPreviewInput,
  ): Promise<GiftPromoPreviewDto> {
    const buyerCountry =
      principal && principal.type !== 'STUDENT'
        ? ((
            await this.prisma.user.findUnique({
              where: { id: principal.userId },
              select: { country: { select: { code: true } } },
            })
          )?.country?.code ?? null)
        : null;
    const q = await this.quote({ ...input, promoCode: input.code }, buyerCountry, 'code');
    return {
      ...toPromoTerms(q.promo!),
      priceMinor: q.price.amountMinor,
      discountMinor: q.discountMinor,
      totalMinor: q.totalMinor,
      currency: q.price.currency,
    };
  }

  /**
   * The gift's price for the buyer's country, less a promo code when one is given (it must be
   * switched on for gifts and fit the plan, length and currency). Throws a field error otherwise.
   */
  private async quote(
    input: { planCode: string; months: number; countryCode?: string; promoCode?: string },
    buyerCountry: string | null,
    promoField = 'promoCode',
  ) {
    const plan = await this.prisma.subscriptionPlan.findFirst({
      where: {
        code: input.planCode.toUpperCase(),
        audience: 'PARENT',
        isFree: false,
        isActive: true,
      },
      include: { prices: { where: { isActive: true } } },
    });
    if (!plan) throw invalid('planCode', 'Choose one of the plans on sale');
    const countryCode = input.countryCode ?? buyerCountry;
    const country = countryCode
      ? await this.prisma.country.findUnique({
          where: { code: countryCode },
          select: { id: true, code: true },
        })
      : null;
    const price = giftPrice(resolvePrices(plan.prices, country?.id ?? null), input.months);
    if (!price)
      throw Errors.conflict(`${plan.name} can’t be given for ${giftLengthLabel(input.months)}.`);
    if (!input.promoCode)
      return { plan, country, price, promo: null, discountMinor: 0, totalMinor: price.amountMinor };

    const promo = await this.promos.findUsableForGift(
      input.promoCode,
      country?.code ?? null,
      promoField,
    );
    const terms = toPromoTerms(promo);
    // A 12-month gift is sold at the yearly price, shorter ones at the monthly price.
    const mismatch = promoMismatch(terms, {
      planCode: plan.code,
      interval: input.months === 12 ? 'YEAR' : 'MONTH',
      currency: price.currency,
    });
    if (mismatch) throw invalid(promoField, mismatch);
    const discountMinor = promoDiscountMinor(terms, price.amountMinor);
    const totalMinor = price.amountMinor - discountMinor;
    // Card payments have a minimum, so a code can't make a gift free (or nearly).
    if (totalMinor < MIN_CHARGE_MINOR)
      throw invalid(promoField, 'This promo code can’t be used on this gift.');
    return { plan, country, price, promo, discountMinor, totalMinor };
  }

  private async createWithUniqueCode(
    data: Omit<Prisma.GiftUncheckedCreateInput, 'code'>,
  ): Promise<{ id: string; orderToken: string }> {
    for (let attempt = 0; ; attempt++) {
      try {
        return await this.prisma.gift.create({
          data: { ...data, code: newGiftCode() },
          select: { id: true, orderToken: true },
        });
      } catch (e) {
        // 80-bit codes practically never collide; retry a couple of times if one does.
        if (attempt < 3 && e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002')
          continue;
        throw e;
      }
    }
  }

  /** Development only: completes a simulated gift payment. 404 when Stripe is live. */
  async completeMockCheckout(checkoutId: string): Promise<{ orderToken: string }> {
    if (this.config.stripeEnabled) throw Errors.notFound();
    const gift = await this.prisma.gift.findFirst({
      where: { providerCheckoutId: checkoutId, provider: 'MOCK' },
      select: { id: true, orderToken: true },
    });
    if (!gift) throw Errors.notFound('Checkout');
    await this.prisma.$transaction((tx) => this.markPaid(tx, gift.id, `mock_pi_${gift.id}`));
    return { orderToken: gift.orderToken };
  }

  /** Stripe: checkout.session.completed / async_payment_succeeded for a gift. */
  async onCheckoutCompleted(tx: Tx, session: Stripe.Checkout.Session): Promise<void> {
    // Only a confirmed payment sends the gift. Bank and wallet payments that confirm later come
    // back as async_payment_succeeded with payment_status 'paid'.
    if (session.payment_status !== 'paid') return;
    const giftId = session.metadata?.giftId ?? session.client_reference_id ?? null;
    const gift = await tx.gift.findFirst({
      where: {
        OR: [
          { providerCheckoutId: session.id },
          ...(giftId && /^[0-9a-f-]{36}$/i.test(giftId) ? [{ id: giftId }] : []),
        ],
      },
      select: { id: true },
    });
    if (!gift) {
      this.logger.warn(`Gift checkout ${session.id} has no gift`);
      return;
    }
    const pi =
      typeof session.payment_intent === 'string'
        ? session.payment_intent
        : (session.payment_intent?.id ?? null);
    await this.markPaid(tx, gift.id, pi);
  }

  /**
   * PENDING → PAID once: the recipient's email (now or on the chosen day) and the buyer's
   * receipt. Repeated deliveries of the same payment change nothing.
   */
  private async markPaid(tx: Tx, giftId: string, providerPaymentId: string | null) {
    const now = new Date();
    const { count } = await tx.gift.updateMany({
      where: { id: giftId, status: 'PENDING' },
      data: {
        status: 'PAID',
        paidAt: now,
        claimBy: new Date(now.getTime() + GIFT.claimDays * DAY_MS),
        providerPaymentId,
      },
    });
    if (!count) return;
    const gift = await tx.gift.findUniqueOrThrow({ where: { id: giftId }, include: INCLUDE });
    const claimBy = gift.claimBy!.toISOString();
    await this.email.enqueue(tx, {
      userId: null,
      to: gift.recipientEmail,
      template: 'gift-received',
      data: {
        ...this.emailGift(gift),
        code: gift.code,
        url: this.claimUrl(gift.code),
        claimBy,
      },
      dedupeKey: `gift-received:${gift.id}`,
      sendAfter: gift.deliverAt ?? now,
      deliverNow: !gift.deliverAt,
    });
    await this.email.enqueue(tx, {
      userId: gift.purchaserUserId,
      to: gift.purchaserEmail,
      template: 'gift-receipt',
      data: {
        ...this.emailGift(gift),
        recipientEmail: gift.recipientEmail,
        amountMinor: gift.amountMinor,
        discountMinor: gift.discountMinor,
        promoCode: gift.promoCode?.code ?? null,
        currency: gift.currency,
        deliverAt: gift.deliverAt?.toISOString() ?? null,
        orderUrl: this.orderUrl(gift.orderToken),
        claimUrl: this.claimUrl(gift.code),
        claimBy,
      },
      dedupeKey: `gift-receipt:${gift.id}`,
    });
    await this.audit.record(
      'SYSTEM',
      {
        action: 'gift.paid',
        entityType: 'Gift',
        entityId: gift.id,
        metadata: { amountMinor: gift.amountMinor, currency: gift.currency },
      },
      tx,
    );
  }

  /** Stripe charge.refunded: a fully refunded gift can't be claimed, and is taken back if it was. */
  async onChargeRefunded(tx: Tx, charge: Stripe.Charge): Promise<void> {
    if (!charge.refunded) return; // partial refunds keep the gift
    const pi =
      typeof charge.payment_intent === 'string'
        ? charge.payment_intent
        : (charge.payment_intent?.id ?? null);
    if (!pi) return;
    const gift = await tx.gift.findUnique({ where: { providerPaymentId: pi } });
    if (!gift || gift.status === 'REFUNDED') return;
    const now = new Date();
    await tx.gift.update({
      where: { id: gift.id },
      data: { status: 'REFUNDED', refundedAt: now },
    });
    await tx.entitlement.updateMany({
      where: { giftId: gift.id, revokedAt: null },
      data: { revokedAt: now },
    });
    // A gift email still waiting for its day is no longer true.
    await tx.emailOutbox.updateMany({
      where: { dedupeKey: `gift-received:${gift.id}`, status: 'PENDING' },
      data: { status: 'SKIPPED', lastError: 'gift refunded' },
    });
    await this.audit.record(
      'SYSTEM',
      {
        action: 'gift.refunded',
        entityType: 'Gift',
        entityId: gift.id,
        metadata: { wasClaimed: gift.status === 'REDEEMED' },
      },
      tx,
    );
  }

  // ------------------------------------------------------------------ the buyer's view

  async order(token: string): Promise<GiftOrderDto> {
    if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) throw Errors.notFound('Gift');
    const gift = await this.prisma.gift.findUnique({
      where: { orderToken: token },
      include: INCLUDE,
    });
    if (!gift) throw Errors.notFound('Gift');
    const paid = gift.status !== 'PENDING';
    const mail = paid
      ? await this.prisma.emailOutbox.findUnique({
          where: { dedupeKey: `gift-received:${gift.id}` },
          select: { status: true },
        })
      : null;
    return {
      ...this.summary(gift),
      status: gift.status,
      amountMinor: gift.amountMinor,
      discountMinor: gift.discountMinor,
      promoCode: gift.promoCode?.code ?? null,
      currency: gift.currency,
      recipientEmail: gift.recipientEmail,
      code: paid ? gift.code : null,
      claimUrl: paid ? this.claimUrl(gift.code) : null,
      deliverAt: gift.deliverAt?.toISOString() ?? null,
      emailSent: mail?.status === 'SENT',
      paidAt: gift.paidAt?.toISOString() ?? null,
      claimBy: gift.claimBy?.toISOString() ?? null,
      redeemedAt: gift.redeemedAt?.toISOString() ?? null,
      providerMode: this.provider.mode,
    };
  }

  /** Gifts a signed-in parent has bought (paid ones), newest first. */
  async sent(userId: string): Promise<SentGiftDto[]> {
    const rows = await this.prisma.gift.findMany({
      where: { purchaserUserId: userId, status: { not: 'PENDING' } },
      include: INCLUDE,
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    return rows.map((g) => ({
      orderToken: g.orderToken,
      status: g.status,
      planName: g.plan.name,
      months: g.months,
      theme: g.theme,
      recipientName: g.recipientName,
      amountMinor: g.amountMinor,
      currency: g.currency,
      paidAt: g.paidAt?.toISOString() ?? null,
      redeemedAt: g.redeemedAt?.toISOString() ?? null,
    }));
  }

  // ------------------------------------------------------------------ the recipient

  async view(code: string, principal: Principal | undefined): Promise<GiftViewDto> {
    const gift = await this.byCode(code);
    const mine = principal?.type === 'USER' && gift.redeemedByUserId === principal.userId;
    return {
      ...this.summary(gift),
      code: gift.code,
      state: this.state(gift),
      claimBy: gift.claimBy?.toISOString() ?? null,
      claimedByYou: mine,
      startsAt: mine ? (gift.startsAt?.toISOString() ?? null) : null,
      endsAt: mine ? (gift.endsAt?.toISOString() ?? null) : null,
    };
  }

  /**
   * Adds the gift to the signed-in parent's account. The gifted months start now, or when the
   * account's earlier gifts (or a paid plan that won't renew) end. A subscription that renews
   * has its next payment moved back by the gift's length. Claiming again is harmless.
   */
  async redeem(principal: UserPrincipal, code: string): Promise<GiftRedeemResponse> {
    const gift = await this.byCode(code);
    if (gift.status === 'REDEEMED' && gift.redeemedByUserId === principal.userId)
      return {
        planName: gift.plan.name,
        months: gift.months,
        startsAt: gift.startsAt!.toISOString(),
        endsAt: gift.endsAt!.toISOString(),
        renewalPushedTo: null,
      };
    const state = this.state(gift);
    if (state === 'CLAIMED') throw Errors.conflict('This gift has already been claimed.');
    if (state === 'EXPIRED')
      throw Errors.conflict('This gift can no longer be claimed: its claim date has passed.');
    if (state === 'REFUNDED')
      throw Errors.conflict('This gift was refunded, so it can’t be claimed.');
    if (state === 'UNPAID') throw Errors.conflict('This gift hasn’t been paid for yet.');
    if (!gift.plan.featureKeys.length) throw Errors.conflict('This plan has no features to give.');

    const now = new Date();
    const moved: { renewal: RenewalMove | null } = { renewal: null };
    const result = await this.prisma.$transaction(async (tx) => {
      const [laterGift, sub] = await Promise.all([
        tx.entitlement.findFirst({
          where: {
            userId: principal.userId,
            source: 'GIFT',
            revokedAt: null,
            validUntil: { gt: now },
          },
          orderBy: { validUntil: 'desc' },
          select: { validUntil: true },
        }),
        tx.subscription.findFirst({
          where: {
            userId: principal.userId,
            status: { in: ACTIVE_STATUSES },
            plan: { isFree: false },
          },
          orderBy: { createdAt: 'desc' },
        }),
      ]);
      const renews =
        !!sub &&
        !sub.cancelAtPeriodEnd &&
        (sub.provider === 'STRIPE' || sub.provider === 'MOCK') &&
        !!sub.currentPeriodEnd &&
        sub.currentPeriodEnd > now;
      // Paid time that ends without renewing is used first; the gift follows it.
      const paidUntil = sub && !renews && sub.currentPeriodEnd ? sub.currentPeriodEnd : null;
      const start = new Date(
        Math.max(now.getTime(), laterGift?.validUntil?.getTime() ?? 0, paidUntil?.getTime() ?? 0),
      );
      const end = addMonths(start, gift.months);

      const { count } = await tx.gift.updateMany({
        where: { id: gift.id, status: 'PAID', claimBy: { gt: now } },
        data: {
          status: 'REDEEMED',
          redeemedByUserId: principal.userId,
          redeemedAt: now,
          startsAt: start,
          endsAt: end,
        },
      });
      if (!count) throw Errors.conflict('This gift has already been claimed.');
      await tx.entitlement.createMany({
        data: gift.plan.featureKeys.map((featureKey) => ({
          userId: principal.userId,
          featureKey,
          source: 'GIFT' as const,
          planId: gift.plan.id,
          giftId: gift.id,
          validFrom: start,
          validUntil: end,
        })),
      });
      if (renews && sub) {
        const to = addMonths(sub.currentPeriodEnd!, gift.months);
        moved.renewal = { sub, to };
        if (sub.provider === 'MOCK') {
          await tx.subscription.update({
            where: { id: sub.id },
            data: { currentPeriodEnd: to },
          });
          await this.entitlements.syncFromSubscription(tx, sub.id, now);
        }
      }
      const recipient = await tx.user.findUnique({
        where: { id: principal.userId },
        select: { name: true },
      });
      await this.email.enqueue(tx, {
        userId: gift.purchaserUserId,
        to: gift.purchaserEmail,
        template: 'gift-claimed',
        data: {
          ...this.emailGift(gift),
          claimedBy: recipient?.name ?? gift.recipientName,
          startsAt: start.toISOString(),
          endsAt: end.toISOString(),
        },
        dedupeKey: `gift-claimed:${gift.id}`,
      });
      await this.audit.record(
        principal,
        {
          action: 'gift.redeemed',
          entityType: 'Gift',
          entityId: gift.id,
          metadata: {
            plan: gift.plan.code,
            months: gift.months,
            startsAt: start.toISOString(),
            endsAt: end.toISOString(),
            ...(moved.renewal ? { renewalMovedTo: moved.renewal.to.toISOString() } : {}),
          },
        },
        tx,
      );
      return { start, end };
    });

    // Stripe is told after the gift is safely on the account; the webhook then syncs the row.
    const r = moved.renewal;
    if (r && r.sub.provider === 'STRIPE') {
      try {
        await this.stripe.deferRenewal(r.sub.providerSubscriptionId, r.to);
      } catch (e) {
        this.logger.error('Moving the renewal for a gift failed', { err: e, giftId: gift.id });
        await this.audit.record('SYSTEM', {
          action: 'gift.renewal_move_failed',
          entityType: 'Subscription',
          entityId: r.sub.id,
          metadata: { giftId: gift.id, to: r.to.toISOString(), error: (e as Error).message },
        });
      }
    }
    return {
      planName: gift.plan.name,
      months: gift.months,
      startsAt: result.start.toISOString(),
      endsAt: result.end.toISOString(),
      renewalPushedTo: r ? r.to.toISOString() : null,
    };
  }

  // ------------------------------------------------------------------ reminders

  /**
   * Daily (subscription-reminders cron): "your gift ends in 7 days" to recipients who have
   * nothing lined up after it (no renewing subscription, no later gift).
   */
  async endingReminders(now = new Date()): Promise<{ checked: number; enqueued: number }> {
    const gifts = await this.prisma.gift.findMany({
      where: {
        status: 'REDEEMED',
        endsAt: reminderWindow(now),
        redeemedBy: { status: UserStatus.ACTIVE },
      },
      include: { ...INCLUDE, redeemedBy: { select: { id: true, email: true, name: true } } },
    });
    let enqueued = 0;
    for (const g of gifts) {
      const user = g.redeemedBy!;
      const [continues, later] = await Promise.all([
        this.prisma.subscription.findFirst({
          where: {
            userId: user.id,
            status: { in: ACTIVE_STATUSES },
            cancelAtPeriodEnd: false,
            plan: { isFree: false },
          },
          select: { id: true },
        }),
        this.prisma.gift.findFirst({
          where: {
            redeemedByUserId: user.id,
            status: 'REDEEMED',
            id: { not: g.id },
            endsAt: { gt: g.endsAt! },
          },
          select: { id: true },
        }),
      ]);
      if (continues || later) continue;
      const id = await this.email.enqueue(this.prisma, {
        userId: user.id,
        to: user.email,
        template: 'gift-ending',
        data: {
          parentName: user.name,
          purchaserName: g.purchaserName,
          planName: g.plan.name,
          endsAt: g.endsAt!.toISOString(),
        },
        dedupeKey: `gift-ending:${g.id}`,
      });
      if (id) enqueued++;
    }
    return { checked: gifts.length, enqueued };
  }

  // ------------------------------------------------------------------ helpers

  private state(g: GiftRow): GiftViewDto['state'] {
    if (g.status === 'PENDING') return 'UNPAID';
    if (g.status === 'REFUNDED') return 'REFUNDED';
    if (g.status === 'REDEEMED') return 'CLAIMED';
    if (g.claimBy && g.claimBy <= new Date()) return 'EXPIRED';
    return 'READY';
  }

  private summary(g: GiftRow): GiftSummaryDto {
    return {
      planCode: g.plan.code,
      planName: g.plan.name,
      maxStudents: g.plan.maxStudents,
      featureKeys: g.plan.featureKeys as FeatureKey[],
      months: g.months,
      theme: g.theme,
      purchaserName: g.purchaserName,
      recipientName: g.recipientName,
      message: g.message,
    };
  }

  private emailGift(g: GiftRow) {
    return {
      planName: g.plan.name,
      months: g.months,
      theme: g.theme,
      purchaserName: g.purchaserName,
      recipientName: g.recipientName,
      message: g.message,
      cardUrl: giftCardImageUrl(
        this.webUrl,
        {
          theme: giftThemeStyleKey(g.theme),
          planName: g.plan.name,
          months: g.months,
          to: g.recipientName,
          from: g.purchaserName,
        },
        giftCardKey(this.config.env),
      ),
    };
  }

  private async byCode(input: string): Promise<GiftRow> {
    const code = normalizeGiftCode(input);
    if (!code) throw Errors.notFound('Gift');
    const gift = await this.prisma.gift.findUnique({ where: { code }, include: INCLUDE });
    if (!gift) throw Errors.notFound('Gift');
    return gift;
  }
}

function invalid(path: string, message: string) {
  return Errors.validation('Some fields are invalid', [{ path, message }]);
}
