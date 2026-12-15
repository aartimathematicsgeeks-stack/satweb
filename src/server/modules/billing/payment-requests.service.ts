import { randomBytes } from 'node:crypto';
import {
  PAYMENT_REQUEST,
  PaymentRequestStatus,
  SubscriptionStatus,
  UserStatus,
  type BillingInterval,
  type PaymentRequestKind,
  type PaymentRequestMethod,
} from '@/shared/constants';
import { promoDiscountMinor, promoMismatch } from '@/shared/billing/promo';
import { FeatureKey } from '@/shared/constants';
import { FEATURE_LABELS } from '@/features/billing/format';
import type {
  CheckoutResponse,
  PaymentLinkDto,
  PaymentRequestDto,
  PaymentRequestsDto,
} from '@/shared/types';
import type { AdminPaymentRequestInput } from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { AppConfig } from '@/server/config/app-config';
import { PrismaService, type Prisma, type Tx } from '@/server/db/prisma';
import { EmailService } from '@/server/email/email.service';
import { Errors } from '@/server/http/errors';
import { createLogger } from '@/server/lib/logger';
import { BillingService } from './billing.service';
import { EntitlementsService } from './entitlements.service';
import { markPaymentRequestPaid, PAYABLE_REQUEST_STATUSES } from './payment-request-status';
import { addInterval, resolvePrice } from './pricing';
import type { BillingProviderAdapter } from './providers/billing-provider';
import { MockBillingProvider } from './providers/mock-billing.provider';
import { StripeBillingProvider } from './providers/stripe-billing.provider';
import { PromoService, toPromoTerms } from './promo.service';

const DAY_MS = 86_400_000;
const REQUEST_INCLUDE = {
  plan: { select: { id: true, code: true, name: true, featureKeys: true, maxStudents: true } },
  promoCode: true,
  user: { select: { id: true, email: true, name: true, status: true, countryId: true } },
} as const satisfies Prisma.PaymentRequestInclude;
type RequestRow = Prisma.PaymentRequestGetPayload<{ include: typeof REQUEST_INCLUDE }>;

/** Requests an admin can still resend or cancel. */
const OPEN: PaymentRequestStatus[] = PAYABLE_REQUEST_STATUSES;

interface Recipient {
  email: string;
  userId: string | null;
  name: string | null;
}

type Target = { kind: 'PARENT'; userId: string };

/** What a paid invoice tells us (Stripe webhook, or the mock simulation). */
export interface PaidInvoice {
  paymentRequestId: string;
  invoiceId: string;
  amountPaid: number;
  currency: string;
  customerId: string | null;
  paidAt: Date;
  /** STRIPE for real invoices, MOCK for simulated ones (payment rows). */
  provider: 'STRIPE' | 'MOCK';
}

/**
 * Admin-sent payment requests: a payment link (/pay/<token>, a fresh checkout on each use) or a
 * one-off invoice, emailed to a parent. Paying activates the
 * plan without any staff step: links through the normal checkout webhooks, invoices through
 * `invoice.paid` (onInvoicePaid). Stripe when configured, else the dev-safe mock provider.
 */
export class PaymentRequestsService {
  private readonly logger = createLogger(PaymentRequestsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: AppConfig,
    private readonly billing: BillingService,
    private readonly entitlements: EntitlementsService,
    private readonly promos: PromoService,
    private readonly mock: MockBillingProvider,
    private readonly stripe: StripeBillingProvider,
    private readonly email: EmailService,
    private readonly audit: AuditService,
  ) {}

  private get provider(): BillingProviderAdapter {
    return this.config.stripeEnabled ? this.stripe : this.mock;
  }

  private get webUrl(): string {
    return this.config.env.PUBLIC_WEB_URL.replace(/\/+$/, '');
  }

  // ------------------------------------------------------------------ admin

  async listForUser(userId: string): Promise<PaymentRequestsDto> {
    await this.parent(userId);
    return this.list({ kind: 'PARENT', userId });
  }

  async createForUser(
    principal: UserPrincipal,
    userId: string,
    input: AdminPaymentRequestInput,
  ): Promise<PaymentRequestsDto> {
    await this.create(principal, { kind: 'PARENT', userId }, input);
    return this.listForUser(userId);
  }

  /** Emails the request again. A link gets another 14 days. */
  async resend(principal: UserPrincipal, id: string): Promise<PaymentRequestsDto> {
    const row = await this.row(id);
    if (!OPEN.includes(row.status as PaymentRequestStatus))
      throw Errors.conflict('This request has been paid or canceled, so it can’t be sent again.');
    const recipients = await this.recipients(this.targetOf(row));
    const now = new Date();
    await this.prisma.$transaction(async (tx) => {
      const updated = await tx.paymentRequest.update({
        where: { id },
        data: {
          sentTo: recipients.map((r) => r.email),
          lastSentAt: now,
          sendCount: { increment: 1 },
          ...(row.method === 'LINK'
            ? {
                expiresAt: new Date(now.getTime() + PAYMENT_REQUEST.linkValidDays * DAY_MS),
                ...(row.status === PaymentRequestStatus.EXPIRED
                  ? { status: PaymentRequestStatus.SENT }
                  : {}),
              }
            : {}),
        },
        include: REQUEST_INCLUDE,
      });
      await this.sendEmails(tx, updated, recipients);
      await this.audit.record(
        principal,
        {
          action: 'payment_request.resend',
          entityType: 'PaymentRequest',
          entityId: id,
          metadata: { method: row.method, sentTo: recipients.map((r) => r.email) },
        },
        tx,
      );
    });
    return this.list(this.targetOf(row));
  }

  /** Stops the request: the link no longer works, and an invoice is voided at the provider. */
  async cancel(principal: UserPrincipal, id: string): Promise<PaymentRequestsDto> {
    const row = await this.row(id);
    if (!OPEN.includes(row.status as PaymentRequestStatus))
      throw Errors.conflict('This request has already been paid or canceled.');
    if (row.method === 'INVOICE' && row.stripeInvoiceId && row.stripeInvoiceId.startsWith('in_'))
      await this.stripe.voidInvoice(row.stripeInvoiceId);
    await this.prisma.$transaction(async (tx) => {
      const { count } = await tx.paymentRequest.updateMany({
        where: { id, status: { in: OPEN } },
        data: { status: PaymentRequestStatus.CANCELLED, cancelledAt: new Date() },
      });
      if (!count) throw Errors.conflict('This request has already been paid or canceled.');
      await this.audit.record(
        principal,
        {
          action: 'payment_request.cancel',
          entityType: 'PaymentRequest',
          entityId: id,
          metadata: { method: row.method },
        },
        tx,
      );
    });
    return this.list(this.targetOf(row));
  }

  // ------------------------------------------------------------------ public (/pay/<token>)

  async publicView(token: string): Promise<PaymentLinkDto> {
    const row = await this.byToken(token);
    return {
      state: await this.state(row),
      kind: row.kind as PaymentRequestKind,
      method: row.method as PaymentRequestMethod,
      planName: row.plan.name,
      interval: row.interval as BillingInterval,
      currency: row.currency,
      amountMinor: row.amountMinor,
      discountMinor: row.discountMinor,
      promoCode: row.promoCode?.code ?? null,
      expiresAt: row.expiresAt.toISOString(),
      invoiceUrl:
        row.method === 'INVOICE' && this.provider.mode === 'live' ? row.hostedInvoiceUrl : null,
      providerMode: this.provider.mode,
    };
  }

  /**
   * A fresh checkout for a payment link, through the same path as self-serve buying. Refused
   * (with a friendly message) when the link can't be used or a paid plan is already running.
   */
  async openCheckout(token: string): Promise<CheckoutResponse> {
    const row = await this.byToken(token);
    if (row.method !== 'LINK')
      throw Errors.conflict('This is an invoice. Pay it from the invoice.');
    const state = await this.state(row);
    if (state !== 'READY') throw Errors.conflict(stateMessage(state));
    const now = new Date();
    await this.prisma.paymentRequest.updateMany({
      where: {
        id: row.id,
        status: { in: [PaymentRequestStatus.SENT, PaymentRequestStatus.OPENED] },
      },
      data: { status: PaymentRequestStatus.OPENED, openedAt: row.openedAt ?? now },
    });
    const returnPath = `/pay/${row.token}`;
    return this.billing.startCheckout(
      row.userId!,
      {
        planCode: row.plan.code,
        interval: row.interval as BillingInterval,
        promoCode: row.promoCode?.code,
      },
      { actor: 'SYSTEM', paymentRequestId: row.id, returnPath },
    );
  }

  /** Development only: pays a simulated invoice as Stripe's invoice.paid would. 404 when live. */
  async mockPay(token: string): Promise<PaymentLinkDto> {
    if (this.config.stripeEnabled) throw Errors.notFound();
    const row = await this.byToken(token);
    if (row.method !== 'INVOICE') throw Errors.conflict('Only invoices are paid this way.');
    if (!PAYABLE_REQUEST_STATUSES.includes(row.status as PaymentRequestStatus))
      throw Errors.conflict(stateMessage(await this.state(row)));
    await this.prisma.$transaction((tx) =>
      this.onInvoicePaid(tx, {
        paymentRequestId: row.id,
        invoiceId: row.stripeInvoiceId ?? `mock_in_${row.id}`,
        amountPaid: Math.max(0, row.amountMinor - row.discountMinor),
        currency: row.currency,
        customerId: row.stripeCustomerId,
        paidAt: new Date(),
        provider: 'MOCK',
      }),
    );
    return this.publicView(token);
  }

  // ------------------------------------------------------------------ webhooks

  /**
   * A one-off invoice was paid: one period of the plan from the payment date. Idempotent:
   * only the call that moves the request to PAID activates anything.
   */
  async onInvoicePaid(tx: Tx, paid: PaidInvoice): Promise<void> {
    const row = await tx.paymentRequest.findUnique({
      where: { id: paid.paymentRequestId },
      include: REQUEST_INCLUDE,
    });
    if (!row || row.method !== 'INVOICE') {
      this.logger.warn(`Paid invoice ${paid.invoiceId} has no invoice payment request`);
      return;
    }
    if (row.stripeInvoiceId && row.stripeInvoiceId !== paid.invoiceId) {
      this.logger.warn(`Invoice ${paid.invoiceId} does not match payment request ${row.id}`);
      return;
    }
    if (!(await markPaymentRequestPaid(tx, row.id, paid.paidAt))) return;
    const currency = paid.currency.toUpperCase();

    const interval = row.interval as BillingInterval;
    const sub = await tx.subscription.create({
      data: {
        userId: row.userId!,
        planId: row.planId,
        status: SubscriptionStatus.ACTIVE,
        provider: 'INVOICE',
        interval,
        providerCustomerId: paid.customerId,
        currentPeriodStart: paid.paidAt,
        currentPeriodEnd: addInterval(paid.paidAt, interval),
        // One period only: never renews.
        cancelAtPeriodEnd: true,
        paymentRequestId: row.id,
      },
    });
    await tx.payment.upsert({
      where: { providerPaymentId: paid.invoiceId },
      update: { status: 'SUCCEEDED', amountMinor: paid.amountPaid, subscriptionId: sub.id },
      create: {
        userId: row.userId!,
        subscriptionId: sub.id,
        provider: paid.provider,
        providerPaymentId: paid.invoiceId,
        amountMinor: paid.amountPaid,
        currency,
        status: 'SUCCEEDED',
      },
    });
    if (row.promoCodeId)
      await tx.promoRedemption.create({
        data: {
          promoCodeId: row.promoCodeId,
          userId: row.userId!,
          subscriptionId: sub.id,
          status: 'REDEEMED',
          discountMinor: row.discountMinor,
          currency: row.currency,
          redeemedAt: paid.paidAt,
        },
      });
    await this.entitlements.syncFromSubscription(tx, sub.id);
    await this.email.planStarted(tx, sub.id);
    await this.audit.record(
      'SYSTEM',
      {
        action: 'billing.invoice_paid',
        entityType: 'Subscription',
        entityId: sub.id,
        metadata: { plan: row.plan.code, paymentRequestId: row.id, invoiceId: paid.invoiceId },
      },
      tx,
    );
  }

  /** invoice.voided (e.g. from the Stripe dashboard): the request can no longer be paid. */
  async onInvoiceVoided(tx: Tx, paymentRequestId: string): Promise<void> {
    if (!/^[0-9a-f-]{36}$/i.test(paymentRequestId)) return;
    await tx.paymentRequest.updateMany({
      where: { id: paymentRequestId, method: 'INVOICE', status: { in: OPEN } },
      data: { status: PaymentRequestStatus.CANCELLED, cancelledAt: new Date() },
    });
  }

  // ------------------------------------------------------------------ create

  /**
   * A payment link for a parent who just accepted a SATGenius invitation (Admin → Users →
   * Invite parent): created like "Send payment link" but not emailed, since the parent is sent
   * straight to it. Returns the /pay/<token> path.
   */
  async createInvitedParentLink(
    userId: string,
    input: { planCode: string; interval: BillingInterval; promoCode?: string },
    meta: { createdById: string | null; parentInviteId: string },
  ): Promise<{ id: string; payPath: string }> {
    const { id, token } = await this.create(
      'SYSTEM',
      { kind: 'PARENT', userId },
      { method: 'LINK', ...input },
      {
        sendEmail: false,
        createdById: meta.createdById,
        audit: { parentInviteId: meta.parentInviteId },
      },
    );
    return { id, payPath: `/pay/${token}` };
  }

  /** The /pay/<token> path of a payment request while it can still be paid, else null. */
  async payPathIfOpen(paymentRequestId: string): Promise<string | null> {
    const row = await this.prisma.paymentRequest.findUnique({
      where: { id: paymentRequestId },
      select: { token: true, status: true, expiresAt: true },
    });
    if (!row || !OPEN.includes(row.status as PaymentRequestStatus) || row.expiresAt <= new Date())
      return null;
    return `/pay/${row.token}`;
  }

  private async create(
    principal: UserPrincipal | 'SYSTEM',
    target: Target,
    input: AdminPaymentRequestInput,
    opts: {
      sendEmail?: boolean;
      createdById?: string | null;
      audit?: Record<string, unknown>;
    } = {},
  ): Promise<{ id: string; token: string }> {
    const sendEmail = opts.sendEmail ?? true;
    const createdById =
      opts.createdById !== undefined
        ? opts.createdById
        : principal === 'SYSTEM'
          ? null
          : principal.userId;
    const interval: BillingInterval = input.interval ?? 'MONTH';
    const quote = await this.quote(target, input.planCode, interval, input.promoCode);

    // Never ask anyone to pay twice for a plan that is already running.
    if (await this.billing.hasActivePaidSubscription(target.userId))
      throw Errors.conflict(
        'This parent already has a paid plan running. Cancel it or wait until it ends first.',
      );

    const reminder = input.email === 'checkout-reminder';
    if (reminder) {
      if (input.method !== 'LINK')
        throw Errors.validation('Some fields are invalid', [
          { path: 'email', message: 'The checkout reminder is for parents’ payment links only' },
        ]);
      if (!input.promoCode)
        throw Errors.validation('Some fields are invalid', [
          { path: 'promoCode', message: 'Choose the promo code the reminder offers' },
        ]);
      // It carries an offer: only for parents who agreed to product emails.
      if (sendEmail && !(await this.email.productEmailsAllowed(this.prisma, target.userId)))
        throw Errors.conflict(
          'This parent hasn’t agreed to offers and tips emails, so the checkout reminder can’t be sent. Send the standard payment link email instead.',
        );
    }

    const recipients = await this.recipients(target);
    if (!recipients.length) throw Errors.conflict('This account can’t receive emails.');

    const now = new Date();
    const token = randomBytes(24).toString('base64url');
    const created = await this.prisma.paymentRequest.create({
      data: {
        kind: target.kind,
        userId: target.userId,
        planId: quote.plan.id,
        interval,
        promoCodeId: quote.promo?.id ?? null,
        method: input.method,
        token,
        status: PaymentRequestStatus.SENT,
        sentTo: recipients.map((r) => r.email),
        expiresAt: new Date(
          now.getTime() +
            (input.method === 'LINK'
              ? PAYMENT_REQUEST.linkValidDays
              : PAYMENT_REQUEST.invoiceDueDays) *
              DAY_MS,
        ),
        currency: quote.price.currency,
        amountMinor: quote.price.amountMinor,
        discountMinor: quote.discountMinor,
        createdById,
        lastSentAt: now,
        ...(sendEmail ? {} : { sentTo: [], sendCount: 0 }),
      },
    });

    let invoice: Prisma.PaymentRequestUpdateInput = {};
    if (input.method === 'INVOICE') {
      try {
        const customerId = await this.existingCustomer(target);
        const payer = recipients[0]!;
        const res = await this.provider.createInvoice({
          paymentRequestId: created.id,
          customerId,
          customer: {
            email: payer.email,
            name: payer.name,
          },
          description: `${quote.plan.name} (${interval === 'YEAR' ? 'yearly' : 'monthly'}), one ${interval === 'YEAR' ? 'year' : 'month'}`,
          price: quote.price,
          couponId: quote.promo ? await this.couponFor(quote.promo) : null,
          daysUntilDue: PAYMENT_REQUEST.invoiceDueDays,
          metadata: {
            paymentRequestId: created.id,
            kind: 'parent',
            userId: target.userId,
            planId: quote.plan.id,
            interval,
          },
          payPageUrl: `${this.webUrl}/pay/${token}`,
        });
        invoice = {
          stripeInvoiceId: res.invoiceId,
          stripeCustomerId: res.customerId,
          hostedInvoiceUrl: res.hostedUrl,
          invoicePdfUrl: res.pdfUrl,
          expiresAt: res.dueDate,
        };
      } catch (e) {
        await this.prisma.paymentRequest.delete({ where: { id: created.id } }).catch(() => {});
        throw e;
      }
    }

    await this.prisma.$transaction(async (tx) => {
      const row = await tx.paymentRequest.update({
        where: { id: created.id },
        data: invoice,
        include: REQUEST_INCLUDE,
      });
      if (sendEmail && reminder) await this.sendCheckoutReminder(tx, row, recipients);
      else if (sendEmail) await this.sendEmails(tx, row, recipients);
      await this.audit.record(
        principal,
        {
          action:
            input.method === 'LINK' ? 'payment_request.send_link' : 'payment_request.send_invoice',
          entityType: 'PaymentRequest',
          entityId: row.id,
          metadata: {
            kind: target.kind,
            userId: target.userId,
            plan: quote.plan.code,
            interval,
            amountMinor: quote.price.amountMinor,
            currency: quote.price.currency,
            ...(quote.promo
              ? { promoCode: quote.promo.code, discountMinor: quote.discountMinor }
              : {}),
            sentTo: sendEmail ? recipients.map((r) => r.email) : [],
            ...(reminder ? { email: 'checkout-reminder' } : {}),
            ...opts.audit,
          },
        },
        tx,
      );
    });
    return { id: created.id, token };
  }

  /** Plan, price in the payer's currency (as checkout resolves it) and promo discount. */
  private async quote(
    target: Target,
    planCode: string,
    interval: BillingInterval,
    promoCode: string | undefined,
  ) {
    const user = await this.parent(target.userId);
    const plan = await this.prisma.subscriptionPlan.findFirst({
      where: {
        code: planCode.toUpperCase(),
        isActive: true,
        isFree: false,
        audience: 'PARENT',
      },
      include: { prices: { where: { isActive: true } } },
    });
    if (!plan)
      throw Errors.validation('Some fields are invalid', [
        { path: 'planCode', message: 'Choose one of the plans on sale' },
      ]);
    const price = resolvePrice(plan.prices, user.countryId ?? null, interval);
    if (!price)
      throw Errors.conflict(
        `${plan.name} has no ${interval === 'YEAR' ? 'yearly' : 'monthly'} price for this country`,
      );
    let promo: Prisma.PromoCodeGetPayload<object> | null = null;
    let discountMinor = 0;
    if (promoCode) {
      promo = await this.promos.findUsable(user.id, promoCode);
      const terms = toPromoTerms(promo);
      const mismatch = promoMismatch(terms, {
        planCode: plan.code,
        interval,
        currency: price.currency,
      });
      if (mismatch) throw Errors.validation(mismatch, [{ path: 'promoCode', message: mismatch }]);
      discountMinor = promoDiscountMinor(terms, price.amountMinor);
    }
    return {
      plan,
      price: { amountMinor: price.amountMinor, currency: price.currency },
      promo,
      discountMinor,
    };
  }

  /** The promo's Stripe coupon (created on first live use), null in mock mode. */
  private async couponFor(promo: Prisma.PromoCodeGetPayload<object>): Promise<string | null> {
    if (this.provider.mode !== 'live') return promo.stripeCouponId;
    if (promo.stripeCouponId) return promo.stripeCouponId;
    const id = await this.stripe.createCoupon(toPromoTerms(promo));
    await this.promos.saveStripeCoupon(promo.id, id);
    return id;
  }

  /** A provider customer this family already has (so invoices group together). */
  private async existingCustomer(target: Target): Promise<string | null> {
    const live = this.provider.mode === 'live';
    const ok = (id: string | null | undefined) =>
      id && (live ? id.startsWith('cus_') : !id.startsWith('cus_')) ? id : null;
    const sub = await this.prisma.subscription.findFirst({
      where: { userId: target.userId, providerCustomerId: { not: null } },
      orderBy: { createdAt: 'desc' },
      select: { providerCustomerId: true },
    });
    if (ok(sub?.providerCustomerId)) return sub!.providerCustomerId;
    const prev = await this.prisma.paymentRequest.findFirst({
      where: {
        userId: target.userId,
        stripeCustomerId: { not: null },
      },
      orderBy: { createdAt: 'desc' },
      select: { stripeCustomerId: true },
    });
    return ok(prev?.stripeCustomerId) ?? null;
  }

  // ------------------------------------------------------------------ helpers

  /** Who is emailed: the parent's own address (while the account is active). */
  private async recipients(target: Target): Promise<Recipient[]> {
    const user = await this.prisma.user.findUnique({
      where: { id: target.userId },
      select: { id: true, email: true, name: true, status: true, deletedAt: true },
    });
    return user && user.status === UserStatus.ACTIVE && !user.deletedAt
      ? [{ email: user.email, userId: user.id, name: user.name }]
      : [];
  }

  /**
   * The finish-your-checkout email for a parent's payment link: the offer, the price before and
   * after the promo, what the plan includes and the link. The offer "ends" when the link or the
   * code stops working, whichever is first.
   */
  private async sendCheckoutReminder(tx: Tx, row: RequestRow, recipients: Recipient[]) {
    const promo = row.promoCode;
    const promoEnd = promo?.expiresAt ?? null;
    const endsAt = promoEnd && promoEnd < row.expiresAt ? promoEnd : row.expiresAt;
    const keys = (row.plan.featureKeys as string[]).filter((k) => k !== FeatureKey.MULTI_CHILD);
    const features = [
      ...(row.plan.maxStudents > 1
        ? [`Up to ${row.plan.maxStudents} students, each with their own study profile`]
        : []),
      ...keys.map((k) => {
        const f = (FEATURE_LABELS as Record<string, { label: string; description: string }>)[k];
        if (!f) return k;
        const d = f.description.replace(/\.$/, '');
        return `${f.label}: ${d.charAt(0).toLowerCase()}${d.slice(1)}`;
      }),
    ];
    for (const r of recipients)
      await this.email.enqueue(tx, {
        userId: r.userId,
        to: r.email,
        template: 'checkout-reminder',
        data: {
          parentName: r.name,
          planName: row.plan.name,
          interval: row.interval as 'MONTH' | 'YEAR',
          maxStudents: row.plan.maxStudents,
          features,
          currency: row.currency,
          priceMinor: row.amountMinor,
          discountMinor: promo ? row.discountMinor : 0,
          promoCode: promo?.code ?? '',
          percentOff: promo?.discountType === 'PERCENT' ? promo.percentOff : null,
          offerName: promo?.description ?? null,
          promoEndsAt: endsAt.toISOString(),
          payUrl: `${this.webUrl}/pay/${row.token}`,
        },
        dedupeKey: `checkout-reminder:${row.id}:${r.email}`,
      });
  }

  private async sendEmails(tx: Tx, row: RequestRow, recipients: Recipient[]) {
    const base = {
      kind: row.kind as PaymentRequestKind,
      planName: row.plan.name,
      interval: row.interval as BillingInterval,
      price: { amountMinor: row.amountMinor, currency: row.currency },
      discount:
        row.promoCode && row.discountMinor > 0
          ? { code: row.promoCode.code, amountMinor: row.discountMinor }
          : null,
    };
    for (const r of recipients) {
      const dedupeKey = `payment-request:${row.id}:${row.sendCount}:${r.email}`;
      if (row.method === 'LINK')
        await this.email.enqueue(tx, {
          userId: r.userId,
          to: r.email,
          template: 'payment-link',
          data: {
            ...base,
            recipientName: r.name,
            url: `${this.webUrl}/pay/${row.token}`,
            expiresAt: row.expiresAt.toISOString(),
          },
          dedupeKey,
        });
      else
        await this.email.enqueue(tx, {
          userId: r.userId,
          to: r.email,
          template: 'invoice',
          data: {
            ...base,
            recipientName: r.name,
            payUrl: row.hostedInvoiceUrl ?? `${this.webUrl}/pay/${row.token}`,
            pdfUrl: row.invoicePdfUrl,
            dueDate: row.expiresAt.toISOString(),
          },
          dedupeKey,
        });
    }
  }

  private async list(target: Target): Promise<PaymentRequestsDto> {
    const where = { userId: target.userId };
    await this.expire(where);
    const [rows, recipients] = await Promise.all([
      this.prisma.paymentRequest.findMany({
        where,
        include: REQUEST_INCLUDE,
        orderBy: { createdAt: 'desc' },
        take: 50,
      }),
      this.recipients(target),
    ]);
    return {
      recipients: recipients.map((r) => r.email),
      requests: rows.map((r) => this.toDto(r)),
      providerMode: this.provider.mode,
    };
  }

  /** Links and invoices past their date become EXPIRED (an expired invoice can still be paid). */
  private async expire(where: Prisma.PaymentRequestWhereInput) {
    await this.prisma.paymentRequest.updateMany({
      where: {
        ...where,
        status: { in: [PaymentRequestStatus.SENT, PaymentRequestStatus.OPENED] },
        expiresAt: { lte: new Date() },
      },
      data: { status: PaymentRequestStatus.EXPIRED },
    });
  }

  private async state(row: RequestRow): Promise<PaymentLinkDto['state']> {
    if (row.status === PaymentRequestStatus.PAID) return 'PAID';
    if (row.status === PaymentRequestStatus.CANCELLED) return 'CANCELLED';
    // An invoice stays payable after its due date (the provider keeps it open).
    if (row.method === 'LINK' && (row.status === 'EXPIRED' || row.expiresAt <= new Date())) {
      await this.expire({ id: row.id });
      return 'EXPIRED';
    }
    if (row.method === 'INVOICE') return 'READY';
    const active = await this.billing.hasActivePaidSubscription(row.userId!);
    return active ? 'ALREADY_ACTIVE' : 'READY';
  }

  private toDto(r: RequestRow): PaymentRequestDto {
    return {
      id: r.id,
      kind: r.kind as PaymentRequestKind,
      method: r.method as PaymentRequestMethod,
      status: r.status as PaymentRequestStatus,
      planCode: r.plan.code,
      planName: r.plan.name,
      interval: r.interval as BillingInterval,
      currency: r.currency,
      amountMinor: r.amountMinor,
      discountMinor: r.discountMinor,
      promoCode: r.promoCode?.code ?? null,
      sentTo: r.sentTo,
      sentAt: r.lastSentAt.toISOString(),
      sendCount: r.sendCount,
      expiresAt: r.expiresAt.toISOString(),
      openedAt: r.openedAt?.toISOString() ?? null,
      paidAt: r.paidAt?.toISOString() ?? null,
      cancelledAt: r.cancelledAt?.toISOString() ?? null,
      createdAt: r.createdAt.toISOString(),
      payUrl:
        r.method === 'INVOICE' && r.hostedInvoiceUrl
          ? r.hostedInvoiceUrl
          : `${this.webUrl}/pay/${r.token}`,
      invoicePdfUrl: r.invoicePdfUrl,
    };
  }

  private targetOf(r: { userId: string | null }): Target {
    return { kind: 'PARENT', userId: r.userId! };
  }

  private async row(id: string): Promise<RequestRow> {
    const row = await this.prisma.paymentRequest.findUnique({
      where: { id },
      include: REQUEST_INCLUDE,
    });
    if (!row) throw Errors.notFound('Payment request');
    return row;
  }

  private async byToken(token: string): Promise<RequestRow> {
    if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) throw Errors.notFound('Payment link');
    const row = await this.prisma.paymentRequest.findUnique({
      where: { token },
      include: REQUEST_INCLUDE,
    });
    if (!row) throw Errors.notFound('Payment link');
    return row;
  }

  /** A parent account (payment requests and plans are for parents only). */
  private async parent(userId: string) {
    const u = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        countryId: true,
        parentProfile: { select: { id: true } },
      },
    });
    if (!u) throw Errors.notFound('User');
    if (!u.parentProfile) throw Errors.conflict('This account is not a parent account.');
    return u;
  }
}

/** Why a link can't be used, in words for the payer. */
export function stateMessage(state: PaymentLinkDto['state']): string {
  switch (state) {
    case 'PAID':
      return 'This has already been paid. Thank you!';
    case 'CANCELLED':
      return 'This payment link has been withdrawn. Reply to our email if you still want to pay.';
    case 'EXPIRED':
      return 'This payment link has expired. Reply to our email and we’ll send a new one.';
    case 'ALREADY_ACTIVE':
      return 'You already have an active paid plan, so there is nothing to pay.';
    default:
      return 'This payment link can’t be used right now.';
  }
}
