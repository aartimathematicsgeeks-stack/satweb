import type { PromoTerms } from '@/shared/billing/promo';
import Stripe from 'stripe';
import { AppConfig } from '@/server/config/app-config';
import { Errors } from '@/server/http/errors';
import type {
  BillingProviderAdapter,
  CheckoutRequest,
  CheckoutSession,
  InvoiceRequest,
  InvoiceResult,
  OneTimeCheckoutRequest,
  PlanChangeRequest,
} from './billing-provider';

/** Balance-transaction types that are customer payments or refunds of them. */
const SETTLEMENT_TYPES = new Set([
  'charge',
  'payment',
  'refund',
  'payment_refund',
  'payment_failure_refund',
]);

export interface StripeSettlement {
  created: Date;
  type: string;
  /** Payout-currency minor units; negative for refunds. */
  amount: number;
  fee: number;
  net: number;
  currency: string;
  chargedAmount: number | null;
  chargedCurrency: string | null;
}

/** Stripe Checkout (subscription mode) + Customer Portal. Used only when STRIPE_SECRET_KEY is set. */
export class StripeBillingProvider implements BillingProviderAdapter {
  readonly mode = 'live' as const;
  private client: Stripe | null = null;
  private clientKey = '';

  constructor(private readonly config: AppConfig) {}

  private stripe(): Stripe {
    const key = this.config.env.STRIPE_SECRET_KEY;
    if (!key) throw Errors.conflict('Payments are not configured');
    if (!this.client || this.clientKey !== key) {
      this.client = new Stripe(key);
      this.clientKey = key;
    }
    return this.client;
  }

  private webUrl(path: string) {
    return `${this.config.env.PUBLIC_WEB_URL.replace(/\/$/, '')}${path}`;
  }

  async createCheckout(req: CheckoutRequest): Promise<CheckoutSession> {
    const metadata: Record<string, string> = {
      subscriptionId: req.subscriptionId,
      userId: req.user.id,
      planId: req.plan.id,
      interval: req.interval,
      ...(req.institution
        ? {
            kind: 'institution',
            institutionId: req.institution.id,
            seats: String(req.institution.seats),
          }
        : {}),
      ...(req.paymentRequestId ? { paymentRequestId: req.paymentRequestId } : {}),
    };
    const back = req.returnPath ?? (req.institution ? '/institution/billing' : '/parent/billing');
    const lineItem: Stripe.Checkout.SessionCreateParams.LineItem = req.price.stripePriceId
      ? { price: req.price.stripePriceId, quantity: 1 }
      : {
          quantity: 1,
          price_data: {
            currency: req.price.currency.toLowerCase(),
            unit_amount: req.price.amountMinor,
            recurring: { interval: req.interval === 'YEAR' ? 'year' : 'month' },
            product_data: { name: req.plan.name, description: req.plan.description || undefined },
          },
        };
    const coupon = req.discount?.stripeCouponId;
    const session = await this.stripe().checkout.sessions.create({
      mode: 'subscription',
      line_items: [lineItem],
      ...(coupon ? { discounts: [{ coupon }] } : {}),
      // A fully discounted first payment shouldn't demand a card up front.
      ...(coupon && req.discount!.amountMinor >= req.price.amountMinor
        ? { payment_method_collection: 'if_required' as const }
        : {}),
      client_reference_id: req.subscriptionId,
      ...(req.customerId ? { customer: req.customerId } : { customer_email: req.user.email }),
      metadata,
      subscription_data: {
        metadata,
        // A gift is running: no charge until it ends (Checkout needs at least 48 hours).
        ...(req.trialEnd ? { trial_end: Math.floor(req.trialEnd.getTime() / 1000) } : {}),
      },
      success_url: this.webUrl(`${back}?checkout=success`),
      cancel_url: this.webUrl(`${back}?checkout=cancelled`),
    });
    if (!session.url) throw Errors.conflict('Could not start checkout, please try again');
    return { checkoutId: session.id, checkoutUrl: session.url };
  }

  /** Creates the Stripe coupon that mirrors a promo code's discount terms. */
  async createCoupon(promo: PromoTerms): Promise<string> {
    const duration =
      promo.duration === 'ONCE' ? 'once' : promo.duration === 'REPEATING' ? 'repeating' : 'forever';
    const coupon = await this.stripe().coupons.create({
      name: promo.code,
      duration,
      ...(promo.duration === 'REPEATING' ? { duration_in_months: promo.durationMonths ?? 1 } : {}),
      ...(promo.discountType === 'PERCENT'
        ? { percent_off: promo.percentOff ?? 0 }
        : {
            amount_off: promo.amountOffMinor ?? 0,
            currency: (promo.currency ?? 'usd').toLowerCase(),
          }),
      metadata: { promoCode: promo.code },
    });
    return coupon.id;
  }

  async createPortalSession(
    customerId: string | null,
    returnPath = '/parent/billing',
  ): Promise<string> {
    if (!customerId) throw Errors.conflict('There is no billing account to manage yet');
    const portal = await this.stripe().billingPortal.sessions.create({
      customer: customerId,
      return_url: this.webUrl(returnPath),
    });
    return portal.url;
  }

  /**
   * Charges and refunds that moved money in the Stripe balance since `since`, in the payout
   * currency (Stripe has already converted them). `charged*` is the original charge/refund.
   * Read-only; used by Admin → Revenue.
   */
  async balanceTransactions(since: Date, max = 10_000): Promise<StripeSettlement[]> {
    const out: StripeSettlement[] = [];
    const list = this.stripe().balanceTransactions.list({
      created: { gte: Math.floor(since.getTime() / 1000) },
      limit: 100,
      expand: ['data.source'],
    });
    for await (const bt of list) {
      if (!SETTLEMENT_TYPES.has(bt.type)) continue;
      const src =
        bt.source && typeof bt.source === 'object'
          ? (bt.source as { amount?: number; currency?: string })
          : null;
      out.push({
        created: new Date(bt.created * 1000),
        type: bt.type,
        amount: bt.amount,
        fee: bt.fee,
        net: bt.net,
        currency: bt.currency.toUpperCase(),
        chargedAmount: typeof src?.amount === 'number' ? src.amount : null,
        chargedCurrency: typeof src?.currency === 'string' ? src.currency.toUpperCase() : null,
      });
      if (out.length >= max) break;
    }
    return out;
  }

  async resumeRenewal(providerSubscriptionId: string | null): Promise<void> {
    if (!providerSubscriptionId)
      throw Errors.conflict('This subscription has not been confirmed by the payment provider yet');
    await this.stripe().subscriptions.update(providerSubscriptionId, {
      cancel_at_period_end: false,
    });
  }

  /**
   * New seat tier on the same yearly subscription: a fresh product + inline price replaces the
   * item, Stripe prorates the rest of the year and invoices the difference straight away.
   * The webhook (customer.subscription.updated) reads planId/seats back from the metadata.
   */
  async changePlan(req: PlanChangeRequest): Promise<void> {
    const stripe = this.stripe();
    const current = await stripe.subscriptions.retrieve(req.providerSubscriptionId);
    const item = current.items.data[0];
    if (!item) throw Errors.conflict('This subscription has no plan to change');
    const product = await stripe.products.create({
      name: req.plan.name,
      description: req.plan.description || undefined,
    });
    await stripe.subscriptions.update(req.providerSubscriptionId, {
      items: [
        {
          id: item.id,
          price_data: {
            currency: req.price.currency.toLowerCase(),
            unit_amount: req.price.amountMinor,
            recurring: { interval: 'year' },
            product: product.id,
          },
        },
      ],
      proration_behavior: 'always_invoice',
      metadata: { ...current.metadata, planId: req.plan.id, seats: String(req.seats) },
    });
  }

  async invoicePdfUrl(providerPaymentId: string): Promise<string | null> {
    // Payments from Stripe are keyed by invoice id. Fetch on demand: PDF links are not permanent.
    if (!providerPaymentId.startsWith('in_')) return null;
    const invoice = await this.stripe().invoices.retrieve(providerPaymentId);
    // A paid invoice's PDF still reads "Amount due" with a "Pay online" link (it is the bill as
    // issued): for a paid one, show the receipt, which records the amount paid.
    if (invoice.status === 'paid') {
      const payments = await this.stripe().invoicePayments.list({
        invoice: invoice.id,
        expand: ['data.payment.charge', 'data.payment.payment_intent.latest_charge'],
      });
      for (const p of payments.data) {
        if (p.status !== 'paid') continue;
        const charge =
          (typeof p.payment.charge === 'object' ? p.payment.charge : null) ??
          (typeof p.payment.payment_intent === 'object' &&
          typeof p.payment.payment_intent?.latest_charge === 'object'
            ? p.payment.payment_intent.latest_charge
            : null);
        if (charge?.receipt_url)
          return (await receiptPdf(charge.receipt_url)) ?? charge.receipt_url;
      }
      // A fully discounted invoice has no charge: its hosted page shows it as paid.
      if (invoice.hosted_invoice_url) return invoice.hosted_invoice_url;
    }
    return invoice.invoice_pdf ?? null;
  }

  /**
   * One-off invoice (no subscription: a send_invoice subscription would count as active before
   * it is paid). Finalised straight away so it has a payment page and a PDF; we email it
   * ourselves, so Stripe's own invoice email is not sent.
   */
  async createInvoice(req: InvoiceRequest): Promise<InvoiceResult> {
    const stripe = this.stripe();
    const customerId =
      req.customerId ??
      (
        await stripe.customers.create({
          email: req.customer.email,
          name: req.customer.name ?? undefined,
          metadata: { paymentRequestId: req.paymentRequestId },
        })
      ).id;
    const currency = req.price.currency.toLowerCase();
    const draft = await stripe.invoices.create({
      customer: customerId,
      currency,
      collection_method: 'send_invoice',
      days_until_due: req.daysUntilDue,
      auto_advance: false,
      pending_invoice_items_behavior: 'exclude',
      ...(req.couponId ? { discounts: [{ coupon: req.couponId }] } : {}),
      metadata: req.metadata,
      description: req.description,
    });
    try {
      await stripe.invoiceItems.create({
        customer: customerId,
        invoice: draft.id,
        amount: req.price.amountMinor,
        currency,
        description: req.description,
        metadata: req.metadata,
      });
      const invoice = await stripe.invoices.finalizeInvoice(draft.id!, { auto_advance: false });
      if (!invoice.hosted_invoice_url)
        throw Errors.conflict('Stripe did not return a payment page for the invoice');
      return {
        invoiceId: invoice.id!,
        customerId,
        hostedUrl: invoice.hosted_invoice_url,
        pdfUrl: invoice.invoice_pdf ?? null,
        dueDate: invoice.due_date
          ? new Date(invoice.due_date * 1000)
          : new Date(Date.now() + req.daysUntilDue * 86_400_000),
        paid: invoice.status === 'paid',
      };
    } catch (e) {
      // Don't leave a half-built draft behind.
      await stripe.invoices.del(draft.id!).catch(() => undefined);
      throw e;
    }
  }

  /** Checkout in payment mode: one charge, no subscription, the card isn't kept. */
  async createOneTimeCheckout(req: OneTimeCheckoutRequest): Promise<CheckoutSession> {
    const metadata = { kind: 'gift', giftId: req.giftId };
    const session = await this.stripe().checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: req.price.currency.toLowerCase(),
            unit_amount: req.price.amountMinor,
            product_data: { name: req.name, description: req.description || undefined },
          },
        },
      ],
      customer_email: req.email,
      client_reference_id: req.giftId,
      metadata,
      payment_intent_data: { metadata, receipt_email: req.email },
      success_url: this.webUrl(req.successPath),
      cancel_url: this.webUrl(req.cancelPath),
    });
    if (!session.url) throw Errors.conflict('Could not start checkout, please try again');
    return { checkoutId: session.id, checkoutUrl: session.url };
  }

  /**
   * A trial until `until` with no proration: the paid time left is kept (it ends before
   * `until`), nothing is charged before then, and billing resumes on that date.
   */
  async deferRenewal(providerSubscriptionId: string | null, until: Date): Promise<void> {
    if (!providerSubscriptionId)
      throw Errors.conflict('This subscription has not been confirmed by the payment provider yet');
    await this.stripe().subscriptions.update(providerSubscriptionId, {
      trial_end: Math.floor(until.getTime() / 1000),
      proration_behavior: 'none',
    });
  }

  async voidInvoice(invoiceId: string): Promise<void> {
    const invoice = await this.stripe().invoices.retrieve(invoiceId);
    if (invoice.status === 'paid') throw Errors.conflict('This invoice has already been paid');
    if (invoice.status === 'void') return;
    if (invoice.status === 'draft') await this.stripe().invoices.del(invoiceId);
    else await this.stripe().invoices.voidInvoice(invoiceId);
  }

  async cancelAtPeriodEnd(providerSubscriptionId: string | null): Promise<void> {
    if (!providerSubscriptionId)
      throw Errors.conflict('This subscription has not been confirmed by the payment provider yet');
    await this.stripe().subscriptions.update(providerSubscriptionId, {
      cancel_at_period_end: true,
    });
  }
}

/**
 * The receipt as a PDF: Stripe's receipt page offers it at the same address with `/pdf` before
 * the query (the page's own "Download receipt" link). Not a documented API, so it is used only
 * when Stripe answers with a PDF; otherwise the caller falls back to the receipt page.
 */
async function receiptPdf(receiptUrl: string): Promise<string | null> {
  try {
    const u = new URL(receiptUrl);
    if (u.hostname !== 'pay.stripe.com') return null;
    u.pathname = `${u.pathname.replace(/\/$/, '')}/pdf`;
    const res = await fetch(u, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });
    const type = res.headers.get('content-type') ?? '';
    await res.body?.cancel();
    return res.ok && type.includes('application/pdf') ? u.toString() : null;
  } catch {
    return null;
  }
}
