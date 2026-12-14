import {
  FREE_TIER,
  SubscriptionStatus,
  type BillingInterval,
  type FeatureKey,
  type PlanAudience,
} from '@/shared/constants';
import type { BillingOverview, CheckoutResponse, PlanDto, SubscriptionDto } from '@/shared/types';
import type { AdminPricesInput, CheckoutInput, z } from '@/shared/validation';
import { promoDiscountMinor, promoMismatch } from '@/shared/billing/promo';
import { planUpdateSchema } from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { Principal, UserPrincipal } from '@/server/auth/principal';
import { Errors } from '@/server/http/errors';
import { AppConfig } from '@/server/config/app-config';
import { PrismaService, type Prisma } from '@/server/db/prisma';
import { EmailService } from '@/server/email/email.service';
import { revalidatePublicPlans } from '@/server/lib/public-cache';
import { ACTIVE_STATUSES, EntitlementsService } from './entitlements.service';
import { addInterval, resolvePrice, resolvePrices } from './pricing';
import type { BillingProviderAdapter } from './providers/billing-provider';
import { MockBillingProvider } from './providers/mock-billing.provider';
import { StripeBillingProvider } from './providers/stripe-billing.provider';
import { markPaymentRequestPaid } from './payment-request-status';
import { markPromoRedeemed, PromoService, toPromoTerms } from './promo.service';

export type PlanUpdateInput = z.infer<typeof planUpdateSchema>;

/** The public plans endpoint only honours a well-formed 2-character country code (else defaults). */
export function publicCountryCode(countryCode: unknown): string | undefined {
  return typeof countryCode === 'string' && /^[A-Za-z0-9]{2}$/.test(countryCode)
    ? countryCode
    : undefined;
}

const PLAN_INCLUDE = {
  prices: { where: { isActive: true }, orderBy: { amountMinor: 'asc' } },
} as const satisfies Prisma.SubscriptionPlanInclude;
type PlanWithPrices = Prisma.SubscriptionPlanGetPayload<{ include: typeof PLAN_INCLUDE }>;

export class BillingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: AppConfig,
    private readonly entitlements: EntitlementsService,
    private readonly audit: AuditService,
    private readonly mock: MockBillingProvider,
    private readonly stripe: StripeBillingProvider,
    private readonly email: EmailService,
    private readonly promos: PromoService,
  ) {}

  /** Stripe is used only when configured; otherwise the dev-safe mock provider. Reported honestly. */
  get provider(): BillingProviderAdapter {
    return this.config.stripeEnabled ? this.stripe : this.mock;
  }

  get providerMode(): 'live' | 'mock' {
    return this.provider.mode;
  }

  // ------------------------------------------------------------------ plans
  async listPlans(countryCode?: string, audience: PlanAudience = 'PARENT'): Promise<PlanDto[]> {
    const country = countryCode
      ? await this.prisma.country.findUnique({
          where: { code: countryCode.toUpperCase() },
          select: { id: true },
        })
      : null;
    const plans = await this.prisma.subscriptionPlan.findMany({
      where: { isActive: true, audience },
      include: PLAN_INCLUDE,
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
    return plans.map((p) => this.toPlanDto(p, resolvePrices(p.prices, country?.id ?? null)));
  }

  async adminListPlans(): Promise<PlanDto[]> {
    const plans = await this.prisma.subscriptionPlan.findMany({
      include: PLAN_INCLUDE,
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
    return plans.map((p) => this.toPlanDto(p, p.prices, true));
  }

  /**
   * Sets one country's prices (or the default prices) for several plans/intervals. A country has
   * one currency per plan and interval: other currencies' prices for it are turned off. A null
   * amount removes the country's price so it falls back to the default. Existing subscribers keep
   * the price they signed up at; new checkouts use the new one.
   */
  async adminSetPrices(principal: UserPrincipal, input: AdminPricesInput): Promise<PlanDto[]> {
    const countryId = input.countryId;
    if (countryId && !(await this.prisma.country.findUnique({ where: { id: countryId } })))
      throw Errors.validation('Some fields are invalid', [
        { path: 'countryId', message: 'Unknown country' },
      ]);
    const planIds = [...new Set(input.prices.map((p) => p.planId))];
    const plans = await this.prisma.subscriptionPlan.findMany({ where: { id: { in: planIds } } });
    for (const id of planIds) {
      const plan = plans.find((p) => p.id === id);
      if (!plan) throw Errors.notFound('Plan');
      if (plan.isFree) throw Errors.conflict('The free plan has no prices');
    }
    if (!countryId && input.prices.some((p) => p.amountMinor === null))
      throw Errors.validation('Some fields are invalid', [
        { path: 'prices', message: 'Default prices can’t be removed, only changed' },
      ]);
    const currency = input.currency.toUpperCase();
    await this.prisma.$transaction(async (tx) => {
      for (const p of input.prices) {
        const scope = { planId: p.planId, countryId, interval: p.interval };
        if (p.amountMinor === null) {
          await tx.planPrice.updateMany({
            where: { ...scope, isActive: true },
            data: { isActive: false },
          });
          continue;
        }
        await tx.planPrice.updateMany({
          where: { ...scope, isActive: true, currency: { not: currency } },
          data: { isActive: false },
        });
        const existing = await tx.planPrice.findFirst({ where: { ...scope, currency } });
        if (existing)
          await tx.planPrice.update({
            where: { id: existing.id },
            data: {
              amountMinor: p.amountMinor,
              isActive: true,
              // A Stripe Price has a fixed amount: drop the link when the amount changes.
              ...(existing.amountMinor !== p.amountMinor ? { stripePriceId: null } : {}),
            },
          });
        else
          await tx.planPrice.create({ data: { ...scope, currency, amountMinor: p.amountMinor } });
      }
      await this.audit.record(
        principal,
        {
          action: 'plan.prices_update',
          entityType: 'PlanPrice',
          entityId: countryId ?? 'default',
          metadata: {
            currency,
            prices: input.prices.map((p) => ({
              planId: p.planId,
              interval: p.interval,
              amountMinor: p.amountMinor,
            })),
          },
        },
        tx,
      );
    });
    await revalidatePublicPlans();
    return this.adminListPlans();
  }

  async adminUpdatePlan(
    principal: UserPrincipal,
    id: string,
    input: PlanUpdateInput,
  ): Promise<PlanDto> {
    const existing = await this.prisma.subscriptionPlan.findUnique({ where: { id } });
    if (!existing) throw Errors.notFound('Plan');
    const plan = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.subscriptionPlan.update({
        where: { id },
        data: {
          name: input.name,
          description: input.description,
          isActive: input.isActive,
          featureKeys: input.featureKeys,
        },
        include: PLAN_INCLUDE,
      });
      await this.audit.record(
        principal,
        {
          action: 'plan.update',
          entityType: 'SubscriptionPlan',
          entityId: id,
          metadata: { changes: Object.keys(input) },
        },
        tx,
      );
      // Feature changes apply to existing subscribers' entitlements immediately.
      if (input.featureKeys) {
        const subs = await tx.subscription.findMany({
          where: { planId: id, status: { in: ACTIVE_STATUSES } },
          select: { id: true },
        });
        for (const s of subs) await this.entitlements.syncFromSubscription(tx, s.id);
      }
      return updated;
    });
    return this.toPlanDto(plan, plan.prices);
  }

  private toPlanDto(
    p: PlanWithPrices,
    prices: PlanWithPrices['prices'],
    withCountry = false,
  ): PlanDto {
    return {
      id: p.id,
      code: p.code,
      name: p.name,
      description: p.description,
      featureKeys: p.featureKeys as FeatureKey[],
      maxStudents: p.maxStudents,
      audience: p.audience as PlanAudience,
      isFree: p.isFree,
      highlighted: p.highlighted,
      isActive: p.isActive,
      prices: prices.map((pr) => ({
        id: pr.id,
        currency: pr.currency,
        amountMinor: pr.amountMinor,
        interval: pr.interval,
        ...(withCountry ? { countryId: pr.countryId } : {}),
      })),
    };
  }

  // ------------------------------------------------------------------ overview
  async overview(userId: string): Promise<BillingOverview> {
    await this.expireEndedSubscriptions(userId);
    const sub =
      (await this.prisma.subscription.findFirst({
        where: { userId, status: { in: ACTIVE_STATUSES } },
        include: { plan: { select: { code: true, name: true } } },
        orderBy: { createdAt: 'desc' },
      })) ??
      (await this.prisma.subscription.findFirst({
        where: { userId, status: { not: SubscriptionStatus.PENDING } },
        include: { plan: { select: { code: true, name: true } } },
        orderBy: { updatedAt: 'desc' },
      }));
    const now = new Date();
    const ents = await this.prisma.entitlement.findMany({
      where: {
        userId,
        revokedAt: null,
        validFrom: { lte: now },
        OR: [{ validUntil: null }, { validUntil: { gt: now } }],
      },
      select: { featureKey: true, validUntil: true },
    });
    // One row per feature, keeping the longest validity (null = no expiry).
    const merged = new Map<string, Date | null>();
    for (const e of ents) {
      const prev = merged.get(e.featureKey);
      if (prev === undefined) merged.set(e.featureKey, e.validUntil);
      else if (prev !== null && (e.validUntil === null || e.validUntil > prev))
        merged.set(e.featureKey, e.validUntil);
    }
    const payments = await this.prisma.payment.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
    const grant = await this.activeAdminGrant(userId, now);
    const gifts = await this.prisma.gift.findMany({
      where: { redeemedByUserId: userId, status: 'REDEEMED', endsAt: { gt: now } },
      include: { plan: { select: { code: true, name: true } } },
      orderBy: { startsAt: 'asc' },
    });
    return {
      subscription: sub ? this.toSubscriptionDto(sub) : null,
      entitlements: [...merged.entries()].map(([featureKey, validUntil]) => ({
        featureKey: featureKey as FeatureKey,
        validUntil: validUntil?.toISOString() ?? null,
      })),
      freeTier: {
        practiceQuestionsPerDay: FREE_TIER.practiceQuestionsPerDay,
        worksheetsPerDay: FREE_TIER.worksheetsPerDay,
        mockExamsPerMonth: FREE_TIER.mockExamsPerMonth,
        maxStudents: FREE_TIER.maxStudents,
      },
      payments: payments.map((p) => ({
        id: p.id,
        amountMinor: p.amountMinor,
        currency: p.currency,
        status: p.status,
        createdAt: p.createdAt.toISOString(),
        hasInvoice: p.provider === 'STRIPE' && p.providerPaymentId.startsWith('in_'),
      })),
      providerMode: this.providerMode,
      adminGrant: grant,
      gifts: gifts.map((g) => ({
        planCode: g.plan.code,
        planName: g.plan.name,
        purchaserName: g.purchaserName,
        months: g.months,
        startsAt: g.startsAt!.toISOString(),
        endsAt: g.endsAt!.toISOString(),
      })),
    };
  }

  /** The plan an admin gave this account by hand, if in force (longest-lasting grant). */
  private async activeAdminGrant(
    userId: string,
    now: Date,
  ): Promise<BillingOverview['adminGrant']> {
    const rows = await this.prisma.entitlement.findMany({
      where: {
        userId,
        source: 'ADMIN',
        planId: { not: null },
        revokedAt: null,
        validFrom: { lte: now },
        OR: [{ validUntil: null }, { validUntil: { gt: now } }],
      },
      select: { validUntil: true, plan: { select: { code: true, name: true } } },
    });
    let best: (typeof rows)[number] | null = null;
    for (const r of rows)
      if (
        !best ||
        (best.validUntil !== null && (r.validUntil === null || r.validUntil > best.validUntil))
      )
        best = r;
    return best?.plan
      ? { plan: best.plan, validUntil: best.validUntil?.toISOString() ?? null }
      : null;
  }

  /** A paid subscription that grants access now (a second checkout would charge twice). */
  async hasActivePaidSubscription(userId: string): Promise<boolean> {
    await this.expireEndedSubscriptions(userId);
    const active = await this.prisma.subscription.findFirst({
      where: { userId, status: { in: ACTIVE_STATUSES }, plan: { isFree: false } },
      select: { id: true },
    });
    return !!active;
  }

  private toSubscriptionDto(
    s: Prisma.SubscriptionGetPayload<{ include: { plan: { select: { code: true; name: true } } } }>,
  ): SubscriptionDto {
    return {
      id: s.id,
      plan: { code: s.plan.code, name: s.plan.name },
      status: s.status,
      provider: s.provider,
      interval: s.interval,
      currentPeriodEnd: s.currentPeriodEnd?.toISOString() ?? null,
      cancelAtPeriodEnd: s.cancelAtPeriodEnd,
    };
  }

  /**
   * Subscriptions set to cancel at period end become EXPIRED once the period is over. Stripe also
   * sends customer.subscription.deleted; this keeps the mock provider (and missed webhooks) consistent.
   */
  private async expireEndedSubscriptions(userId: string): Promise<void> {
    const now = new Date();
    const ended = await this.prisma.subscription.findMany({
      where: {
        userId,
        status: { in: ACTIVE_STATUSES },
        cancelAtPeriodEnd: true,
        currentPeriodEnd: { lte: now },
      },
      select: { id: true },
    });
    for (const s of ended) {
      await this.prisma.$transaction(async (tx) => {
        await tx.subscription.update({
          where: { id: s.id },
          data: { status: SubscriptionStatus.EXPIRED },
        });
        await this.entitlements.syncFromSubscription(tx, s.id, now);
      });
    }
  }

  /**
   * When a running gift covers the account for at least two more days (Stripe Checkout needs a
   * trial of 48 hours or more), the date it ends: a new subscription is first charged then.
   */
  async giftCoveredUntil(userId: string, now = new Date()): Promise<Date | null> {
    const last = await this.prisma.entitlement.findFirst({
      where: { userId, source: 'GIFT', revokedAt: null, validUntil: { gt: now } },
      orderBy: { validUntil: 'desc' },
      select: { validUntil: true },
    });
    const end = last?.validUntil ?? null;
    return end && end.getTime() - now.getTime() > 49 * 3_600_000 ? end : null;
  }

  // ------------------------------------------------------------------ checkout
  async checkout(principal: UserPrincipal, input: CheckoutInput): Promise<CheckoutResponse> {
    return this.startCheckout(principal.userId, input, { actor: principal });
  }

  /**
   * Starts a checkout for a parent account: the parent's own (billing page), or one opened from an
   * admin-sent payment link (`paymentRequestId`, no one signed in, so the actor is SYSTEM).
   */
  async startCheckout(
    userId: string,
    input: CheckoutInput,
    opts: {
      actor: Principal | 'SYSTEM';
      paymentRequestId?: string | null;
      returnPath?: string | null;
    },
  ): Promise<CheckoutResponse> {
    const plan = await this.prisma.subscriptionPlan.findFirst({
      // Institution plans are sold separately (never through a parent checkout).
      where: { code: input.planCode.toUpperCase(), isActive: true, audience: 'PARENT' },
      include: { prices: { where: { isActive: true } } },
    });
    if (!plan) throw Errors.notFound('Plan');
    if (plan.isFree) throw Errors.conflict('The free plan does not need a checkout');
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, countryId: true },
    });
    if (!user) throw Errors.notFound('User');
    const price = resolvePrice(plan.prices, user.countryId, input.interval);
    if (!price)
      throw Errors.conflict(
        `${plan.name} is not available with ${input.interval === 'YEAR' ? 'yearly' : 'monthly'} billing`,
      );
    const promo = input.promoCode ? await this.promos.findUsable(user.id, input.promoCode) : null;
    let discount: { code: string; stripeCouponId: string | null; amountMinor: number } | null =
      null;
    if (promo) {
      const terms = toPromoTerms(promo);
      const mismatch = promoMismatch(terms, {
        planCode: plan.code,
        interval: input.interval,
        currency: price.currency,
      });
      if (mismatch) throw Errors.validation(mismatch, [{ path: 'promoCode', message: mismatch }]);
      discount = {
        code: promo.code,
        stripeCouponId: promo.stripeCouponId,
        amountMinor: promoDiscountMinor(terms, price.amountMinor),
      };
    }

    const active = await this.prisma.subscription.findFirst({
      where: { userId: user.id, status: { in: ACTIVE_STATUSES }, plan: { isFree: false } },
      select: { id: true },
    });
    if (active)
      throw Errors.conflict(
        'You already have an active subscription. Manage it from the billing portal.',
      );

    const provider = this.provider;
    const giftEnd = await this.giftCoveredUntil(user.id);
    const customer = await this.prisma.subscription.findFirst({
      where: {
        userId: user.id,
        providerCustomerId: { not: null },
        provider: provider.mode === 'live' ? 'STRIPE' : 'MOCK',
      },
      select: { providerCustomerId: true },
      orderBy: { createdAt: 'desc' },
    });
    if (promo && discount && provider.mode === 'live' && !discount.stripeCouponId) {
      discount.stripeCouponId = await this.stripe.createCoupon(toPromoTerms(promo));
      await this.promos.saveStripeCoupon(promo.id, discount.stripeCouponId);
    }
    const sub = await this.prisma.subscription.create({
      data: {
        userId: user.id,
        planId: plan.id,
        status: SubscriptionStatus.PENDING,
        provider: provider.mode === 'live' ? 'STRIPE' : 'MOCK',
        interval: input.interval,
        paymentRequestId: opts.paymentRequestId ?? null,
        ...(promo && discount
          ? {
              promoRedemption: {
                create: {
                  promoCodeId: promo.id,
                  userId: user.id,
                  discountMinor: discount.amountMinor,
                  currency: price.currency,
                },
              },
            }
          : {}),
      },
    });
    try {
      const session = await provider.createCheckout({
        subscriptionId: sub.id,
        user: { id: user.id, email: user.email },
        plan: { id: plan.id, code: plan.code, name: plan.name, description: plan.description },
        price: {
          amountMinor: price.amountMinor,
          currency: price.currency,
          stripePriceId: price.stripePriceId,
        },
        interval: input.interval,
        customerId: customer?.providerCustomerId ?? null,
        discount,
        paymentRequestId: opts.paymentRequestId ?? null,
        returnPath: opts.returnPath ?? null,
        trialEnd: giftEnd,
      });
      await this.prisma.subscription.update({
        where: { id: sub.id },
        data: { providerCheckoutId: session.checkoutId },
      });
      await this.audit.record(opts.actor, {
        action: 'billing.checkout_started',
        entityType: 'Subscription',
        entityId: sub.id,
        metadata: {
          plan: plan.code,
          interval: input.interval,
          provider: provider.mode,
          ...(discount ? { promoCode: discount.code, discountMinor: discount.amountMinor } : {}),
          ...(opts.paymentRequestId ? { paymentRequestId: opts.paymentRequestId } : {}),
          ...(giftEnd ? { firstChargeOn: giftEnd.toISOString() } : {}),
        },
      });
      return {
        checkoutId: session.checkoutId,
        checkoutUrl: session.checkoutUrl,
        providerMode: provider.mode,
      };
    } catch (e) {
      await this.prisma.subscription.delete({ where: { id: sub.id } }).catch(() => undefined);
      throw e;
    }
  }

  /** Development only: completes a mock checkout. Idempotent. 404 when Stripe is live. */
  async completeMockCheckout(
    principal: UserPrincipal,
    checkoutId: string,
  ): Promise<BillingOverview> {
    if (this.config.stripeEnabled) throw Errors.notFound();
    const sub = await this.prisma.subscription.findFirst({
      where: { providerCheckoutId: checkoutId, userId: principal.userId, provider: 'MOCK' },
      include: {
        plan: { include: { prices: { where: { isActive: true } } } },
        user: { select: { countryId: true } },
        promoRedemption: { select: { discountMinor: true } },
      },
    });
    if (!sub) throw Errors.notFound('Checkout');
    if (sub.status === SubscriptionStatus.PENDING) {
      const now = new Date();
      const price = resolvePrice(
        sub.plan.prices,
        sub.user.countryId,
        sub.interval as BillingInterval,
      );
      // A running gift: like Stripe's trial, the paid period starts when the gift ends.
      const giftEnd = await this.giftCoveredUntil(principal.userId, now);
      await this.prisma.$transaction(async (tx) => {
        // Conditional update makes concurrent completes safe: only one moves PENDING → ACTIVE.
        const moved = await tx.subscription.updateMany({
          where: { id: sub.id, status: SubscriptionStatus.PENDING },
          data: {
            status: giftEnd ? SubscriptionStatus.TRIALING : SubscriptionStatus.ACTIVE,
            providerCustomerId: `mock_cus_${principal.userId}`,
            providerSubscriptionId: `mock_sub_${sub.id}`,
            currentPeriodStart: now,
            currentPeriodEnd: giftEnd ?? addInterval(now, sub.interval as BillingInterval),
          },
        });
        if (moved.count === 0) return;
        if (price && !giftEnd) {
          await tx.payment.create({
            data: {
              userId: principal.userId,
              subscriptionId: sub.id,
              provider: 'MOCK',
              providerPaymentId: `mock_pay_${sub.id}`,
              amountMinor: Math.max(
                0,
                price.amountMinor - (sub.promoRedemption?.discountMinor ?? 0),
              ),
              currency: price.currency,
              status: 'SUCCEEDED',
            },
          });
        }
        await markPromoRedeemed(tx, sub.id, now);
        await markPaymentRequestPaid(tx, sub.paymentRequestId, now);
        await this.entitlements.syncFromSubscription(tx, sub.id, now);
        await this.email.planStarted(tx, sub.id);
        await this.audit.record(
          principal,
          {
            action: 'billing.mock_checkout_completed',
            entityType: 'Subscription',
            entityId: sub.id,
            metadata: { plan: sub.plan.code },
          },
          tx,
        );
      });
    }
    return this.overview(principal.userId);
  }

  async portal(principal: UserPrincipal): Promise<{ url: string }> {
    const provider = this.provider;
    const withCustomer = await this.prisma.subscription.findFirst({
      where: {
        userId: principal.userId,
        providerCustomerId: { not: null },
        provider: provider.mode === 'live' ? 'STRIPE' : 'MOCK',
      },
      select: { providerCustomerId: true },
      orderBy: { createdAt: 'desc' },
    });
    return { url: await provider.createPortalSession(withCustomer?.providerCustomerId ?? null) };
  }

  /** Download URL of the invoice PDF for one of the parent's own payments. */
  async invoice(principal: UserPrincipal, paymentId: string): Promise<{ url: string }> {
    const payment = await this.prisma.payment.findFirst({
      where: { id: paymentId, userId: principal.userId, provider: 'STRIPE' },
      select: { providerPaymentId: true },
    });
    if (!payment || this.provider.mode !== 'live') throw Errors.notFound('Invoice');
    const url = await this.provider.invoicePdfUrl(payment.providerPaymentId);
    if (!url) throw Errors.notFound('Invoice');
    return { url };
  }

  /** Stops renewal; access (entitlements) continues until the current period ends. */
  async cancel(principal: UserPrincipal): Promise<BillingOverview> {
    return this.cancelFor(principal.userId, principal);
  }

  /** Cancel at period end for `userId` (the parent, or an admin acting for them). */
  async cancelFor(userId: string, actor: UserPrincipal): Promise<BillingOverview> {
    const sub = await this.prisma.subscription.findFirst({
      where: { userId, status: { in: ACTIVE_STATUSES } },
      orderBy: { createdAt: 'desc' },
    });
    if (!sub) throw Errors.notFound('Active subscription');
    if (!sub.cancelAtPeriodEnd) {
      if (sub.provider === 'STRIPE')
        await this.stripe.cancelAtPeriodEnd(sub.providerSubscriptionId);
      else if (sub.provider === 'MOCK')
        await this.mock.cancelAtPeriodEnd(sub.providerSubscriptionId);
      else
        throw Errors.conflict(
          'This subscription is managed in the app store where it was purchased',
        );
      await this.prisma.$transaction(async (tx) => {
        await tx.subscription.update({
          where: { id: sub.id },
          data: { cancelAtPeriodEnd: true, canceledAt: new Date() },
        });
        await this.entitlements.syncFromSubscription(tx, sub.id);
        await this.audit.record(
          actor,
          {
            action: 'billing.cancel',
            entityType: 'Subscription',
            entityId: sub.id,
            ...(actor.userId !== userId ? { metadata: { forUserId: userId } } : {}),
          },
          tx,
        );
      });
    }
    return this.overview(userId);
  }
}
