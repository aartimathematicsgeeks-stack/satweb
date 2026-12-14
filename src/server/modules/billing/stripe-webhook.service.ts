import { createLogger } from '@/server/lib/logger';
import { SubscriptionStatus, type BillingInterval } from '@/shared/constants';
import Stripe from 'stripe';
import { AuditService } from '@/server/audit/audit.service';
import { Errors } from '@/server/http/errors';
import { AppConfig } from '@/server/config/app-config';
import { Prisma, PrismaService, type Tx } from '@/server/db/prisma';
import { EmailService } from '@/server/email/email.service';
import { markPromoRedeemed } from './promo.service';
import { EntitlementsService } from './entitlements.service';
import { addInterval } from './pricing';
import { markPaymentRequestPaid } from './payment-request-status';
import type { PaymentRequestsService } from './payment-requests.service';
import type { GiftsService } from './gifts.service';

/** Stripe subscription status → our status. */
export function mapStripeStatus(status: Stripe.Subscription.Status): SubscriptionStatus {
  switch (status) {
    case 'active':
      return SubscriptionStatus.ACTIVE;
    case 'trialing':
      return SubscriptionStatus.TRIALING;
    case 'past_due':
    case 'unpaid':
      return SubscriptionStatus.PAST_DUE;
    case 'canceled':
      return SubscriptionStatus.CANCELED;
    case 'incomplete_expired':
      return SubscriptionStatus.EXPIRED;
    default:
      // incomplete, paused and unknown future values grant nothing.
      return SubscriptionStatus.PENDING;
  }
}

const idOf = (v: string | { id: string } | null | undefined): string | null =>
  v == null ? null : typeof v === 'string' ? v : v.id;

/**
 * Verifies and applies Stripe webhooks. Idempotency: the BillingWebhookEvent row (unique provider+eventId)
 * is inserted in the SAME transaction as the event's effects, so an event is applied exactly once; a
 * replay (or a concurrent duplicate delivery, which blocks on the unique index) becomes a no-op.
 */
export class StripeWebhookService {
  private readonly logger = createLogger(StripeWebhookService.name);
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: AppConfig,
    private readonly entitlements: EntitlementsService,
    private readonly audit: AuditService,
    private readonly email: EmailService,
    private readonly paymentRequests: PaymentRequestsService,
    private readonly gifts: GiftsService,
  ) {}

  verify(rawBody: string | Buffer | undefined, signature: string | undefined): Stripe.Event {
    const secret = this.config.env.STRIPE_WEBHOOK_SECRET;
    if (!secret) throw Errors.validation('Stripe webhooks are not configured');
    if (!rawBody || !signature) throw Errors.validation('Missing webhook signature');
    try {
      return Stripe.webhooks.constructEvent(rawBody, signature, secret);
    } catch {
      throw Errors.validation('Invalid webhook signature');
    }
  }

  async handle(
    rawBody: string | Buffer | undefined,
    signature: string | undefined,
  ): Promise<{ received: true; duplicate: boolean }> {
    const event = this.verify(rawBody, signature);
    const seen = await this.prisma.billingWebhookEvent.findUnique({
      where: { provider_eventId: { provider: 'STRIPE', eventId: event.id } },
    });
    if (seen) return { received: true, duplicate: true };
    try {
      await this.prisma.$transaction(async (tx) => {
        await tx.billingWebhookEvent.create({
          data: { provider: 'STRIPE', eventId: event.id, type: event.type },
        });
        await this.apply(tx, event);
      });
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
        const dup = await this.prisma.billingWebhookEvent.findUnique({
          where: { provider_eventId: { provider: 'STRIPE', eventId: event.id } },
        });
        if (dup) return { received: true, duplicate: true };
      }
      throw e;
    }
    return { received: true, duplicate: false };
  }

  private async apply(tx: Tx, event: Stripe.Event): Promise<void> {
    switch (event.type) {
      case 'checkout.session.completed':
      case 'checkout.session.async_payment_succeeded':
        // One-time gift payments (payment mode) never touch subscriptions.
        if (event.data.object.metadata?.kind === 'gift')
          return this.gifts.onCheckoutCompleted(tx, event.data.object);
        if (event.type === 'checkout.session.async_payment_succeeded') return;
        return this.onCheckoutCompleted(tx, event.data.object);
      case 'charge.refunded':
        return this.gifts.onChargeRefunded(tx, event.data.object);
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        return this.onSubscriptionChanged(
          tx,
          event.data.object,
          event.type === 'customer.subscription.deleted',
        );
      case 'invoice.paid':
        return this.onInvoice(tx, event.data.object, true);
      case 'invoice.payment_failed':
        return this.onInvoice(tx, event.data.object, false);
      case 'invoice.voided': {
        const requestId = event.data.object.metadata?.paymentRequestId;
        if (requestId) await this.paymentRequests.onInvoiceVoided(tx, requestId);
        return;
      }
      default:
        this.logger.debug(`Ignoring Stripe event ${event.type}`);
    }
  }

  private async onCheckoutCompleted(tx: Tx, session: Stripe.Checkout.Session): Promise<void> {
    if (session.mode !== 'subscription') return;
    const localId = session.client_reference_id ?? session.metadata?.subscriptionId ?? null;
    // Checkout opened from an admin-sent payment link: the request is now paid.
    if (session.payment_status === 'paid' || session.payment_status === 'no_payment_required')
      await markPaymentRequestPaid(tx, session.metadata?.paymentRequestId);
    const sub = await tx.subscription.findFirst({
      where: { OR: [{ providerCheckoutId: session.id }, ...(localId ? [{ id: localId }] : [])] },
    });
    if (!sub) {
      this.logger.warn(`checkout.session.completed for unknown checkout ${session.id}`);
      return;
    }
    const paid =
      session.payment_status === 'paid' || session.payment_status === 'no_payment_required';
    const now = new Date();
    await tx.subscription.update({
      where: { id: sub.id },
      data: {
        providerCheckoutId: session.id,
        providerCustomerId: idOf(session.customer) ?? sub.providerCustomerId,
        providerSubscriptionId: idOf(session.subscription) ?? sub.providerSubscriptionId,
        // Provisional period until customer.subscription.* delivers the exact one.
        ...(paid && sub.status === SubscriptionStatus.PENDING
          ? {
              status: SubscriptionStatus.ACTIVE,
              currentPeriodStart: sub.currentPeriodStart ?? now,
              currentPeriodEnd:
                sub.currentPeriodEnd ?? addInterval(now, sub.interval as BillingInterval),
            }
          : {}),
      },
    });
    if (paid) await markPromoRedeemed(tx, sub.id, now);
    await this.entitlements.syncFromSubscription(tx, sub.id, now);
    await this.email.planStarted(tx, sub.id);
    await this.audit.record(
      'SYSTEM',
      { action: 'billing.checkout_completed', entityType: 'Subscription', entityId: sub.id },
      tx,
    );
  }

  private async findLocalSubscription(
    tx: Tx,
    providerSubscriptionId: string,
    metadata: Stripe.Metadata | null | undefined,
  ) {
    const byProvider = await tx.subscription.findUnique({ where: { providerSubscriptionId } });
    if (byProvider) return byProvider;
    const localId = metadata?.subscriptionId;
    if (!localId || !/^[0-9a-f-]{36}$/i.test(localId)) return null;
    return tx.subscription.findUnique({ where: { id: localId } });
  }

  private async onSubscriptionChanged(
    tx: Tx,
    s: Stripe.Subscription,
    deleted: boolean,
  ): Promise<void> {
    const sub = await this.findLocalSubscription(tx, s.id, s.metadata);
    if (!sub) {
      this.logger.warn(`Stripe subscription ${s.id} has no local subscription`);
      return;
    }
    // Since API 2025-03-31 the billing period lives on subscription items.
    const item = s.items?.data?.[0];
    const periodStart = item?.current_period_start
      ? new Date(item.current_period_start * 1000)
      : sub.currentPeriodStart;
    const periodEnd = item?.current_period_end
      ? new Date(item.current_period_end * 1000)
      : sub.currentPeriodEnd;
    const status = deleted ? SubscriptionStatus.CANCELED : mapStripeStatus(s.status);
    await tx.subscription.update({
      where: { id: sub.id },
      data: {
        providerSubscriptionId: s.id,
        providerCustomerId: idOf(s.customer) ?? sub.providerCustomerId,
        status,
        // Cancelling from the Stripe dashboard or portal on current API versions sets `cancel_at`
        // (a date) and leaves `cancel_at_period_end` false — both mean "will not renew".
        cancelAtPeriodEnd: s.cancel_at_period_end || s.cancel_at != null,
        canceledAt: s.canceled_at ? new Date(s.canceled_at * 1000) : deleted ? new Date() : null,
        currentPeriodStart: periodStart,
        currentPeriodEnd: periodEnd,
      },
    });
    await this.entitlements.syncFromSubscription(tx, sub.id);
    // First activation of this subscription → one confirmation email (deduped per subscription).
    await this.email.planStarted(tx, sub.id);
  }

  private async onInvoice(tx: Tx, invoice: Stripe.Invoice, paid: boolean): Promise<void> {
    const providerSubId = idOf(invoice.parent?.subscription_details?.subscription);
    // A one-off invoice an admin sent (no subscription): paying it activates one period.
    const requestId = invoice.metadata?.paymentRequestId;
    if (!providerSubId && requestId) {
      if (paid && invoice.id)
        await this.paymentRequests.onInvoicePaid(tx, {
          paymentRequestId: requestId,
          invoiceId: invoice.id,
          amountPaid: invoice.amount_paid,
          currency: invoice.currency,
          customerId: idOf(invoice.customer),
          paidAt: invoice.status_transitions?.paid_at
            ? new Date(invoice.status_transitions.paid_at * 1000)
            : new Date(),
          provider: 'STRIPE',
        });
      return;
    }
    const sub = providerSubId
      ? await this.findLocalSubscription(
          tx,
          providerSubId,
          invoice.parent?.subscription_details?.metadata,
        )
      : null;
    if (!sub) {
      this.logger.warn(`Invoice ${invoice.id} is not linked to a known subscription`);
      return;
    }
    if (!invoice.id) return;
    const status = paid ? 'SUCCEEDED' : 'FAILED';
    await tx.payment.upsert({
      where: { providerPaymentId: invoice.id },
      update: { status, amountMinor: paid ? invoice.amount_paid : invoice.amount_due },
      create: {
        userId: sub.userId,
        subscriptionId: sub.id,
        provider: 'STRIPE',
        providerPaymentId: invoice.id,
        amountMinor: paid ? invoice.amount_paid : invoice.amount_due,
        currency: invoice.currency.toUpperCase(),
        status,
      },
    });
    const line = invoice.lines?.data?.[0];
    const periodEnd = paid && line?.period?.end ? new Date(line.period.end * 1000) : null;
    const nextStatus = paid
      ? sub.status === SubscriptionStatus.PAST_DUE || sub.status === SubscriptionStatus.PENDING
        ? SubscriptionStatus.ACTIVE
        : sub.status
      : sub.status === SubscriptionStatus.ACTIVE || sub.status === SubscriptionStatus.TRIALING
        ? SubscriptionStatus.PAST_DUE
        : sub.status;
    await tx.subscription.update({
      where: { id: sub.id },
      data: {
        status: nextStatus,
        ...(periodEnd && (!sub.currentPeriodEnd || periodEnd > sub.currentPeriodEnd)
          ? { currentPeriodEnd: periodEnd }
          : {}),
      },
    });
    if (paid) await markPaymentRequestPaid(tx, sub.paymentRequestId);
    await this.entitlements.syncFromSubscription(tx, sub.id);
    // First activation of this subscription → one confirmation email (deduped per subscription).
    await this.email.planStarted(tx, sub.id);
  }
}
