import type { BillingInterval } from '@/shared/constants';

export interface CheckoutRequest {
  /** Local Subscription row id (PENDING) — linked back from webhooks via metadata/client_reference_id. */
  subscriptionId: string;
  user: { id: string; email: string };
  plan: { id: string; code: string; name: string; description: string };
  price: { amountMinor: number; currency: string; stripePriceId: string | null };
  interval: BillingInterval;
  /** Existing provider customer to reuse, if any. */
  customerId: string | null;
  /** Promo-code discount (Stripe applies its coupon; `amountMinor` is off the first payment). */
  discount?: { code: string; stripeCouponId: string | null; amountMinor: number } | null;
  /**
   * Institution seat plans: the local row is an InstitutionSubscription, metadata carries
   * `kind: 'institution'` so webhooks route it, and the buyer returns to the school area.
   */
  institution?: { id: string; seats: number } | null;
  /** Checkout opened from an admin-sent payment link (metadata.paymentRequestId). */
  paymentRequestId?: string | null;
  /** Where the payer returns after paying or cancelling (defaults to the billing page). */
  returnPath?: string | null;
  /**
   * First charge on this date instead of today (the parent's gift runs until then): the
   * subscription starts in a free trial that ends when the gift does.
   */
  trialEnd?: Date | null;
}

/** A one-time payment (a gift): no subscription, no saved card. */
export interface OneTimeCheckoutRequest {
  /** Our Gift id: metadata.giftId links the payment back from webhooks. */
  giftId: string;
  email: string;
  /** Line shown on the payment page, e.g. "Gift: Premium for 1 year". */
  name: string;
  description: string;
  price: { amountMinor: number; currency: string };
  /** Pages the buyer returns to (paths on our site). */
  successPath: string;
  cancelPath: string;
}

/** A one-off invoice for one period of a plan (admin-sent; never a subscription). */
export interface InvoiceRequest {
  paymentRequestId: string;
  /** Existing provider customer to bill, else one is created for `customer`. */
  customerId: string | null;
  customer: { email: string; name: string | null };
  /** Invoice line, e.g. "Premium (monthly), one month". */
  description: string;
  price: { amountMinor: number; currency: string };
  /** Provider coupon applied to the invoice (promo code). */
  couponId: string | null;
  daysUntilDue: number;
  /** Copied to the invoice so the paid webhook can activate the plan. */
  metadata: Record<string, string>;
  /** Our /pay page; the mock provider uses it as the "hosted invoice" page. */
  payPageUrl: string;
}

export interface InvoiceResult {
  invoiceId: string;
  customerId: string;
  /** Page where the invoice is paid. */
  hostedUrl: string;
  pdfUrl: string | null;
  dueDate: Date;
  /** Already paid on finalising (fully discounted). */
  paid: boolean;
}

/** Switches a running institution subscription to another seat tier (prorated by the provider). */
export interface PlanChangeRequest {
  providerSubscriptionId: string;
  plan: { id: string; name: string; description: string };
  price: { amountMinor: number; currency: string };
  seats: number;
}

export interface CheckoutSession {
  checkoutId: string;
  checkoutUrl: string;
}

/**
 * Payment provider abstraction. Implementations:
 *  - StripeBillingProvider: web checkout via Stripe Checkout + Customer Portal (live when STRIPE_SECRET_KEY is set).
 *  - MockBillingProvider: development-safe; checkouts are completed through POST /billing/mock/complete.
 *
 * Extension points (not implemented): native in-app purchases.
 *  - APPLE_IAP / GOOGLE_PLAY would NOT use createCheckout (the purchase happens on device). Instead add a
 *    `verifyPurchase(receipt)` flow + App Store Server Notifications / Google RTDN webhooks that upsert a
 *    Subscription with provider APPLE_IAP/GOOGLE_PLAY and then call EntitlementsService.syncFromSubscription(),
 *    exactly like the Stripe webhook does. Entitlements are provider-agnostic, so nothing else changes.
 */
export interface BillingProviderAdapter {
  readonly mode: 'live' | 'mock';
  createCheckout(req: CheckoutRequest): Promise<CheckoutSession>;
  /** `returnPath` defaults to the parent billing page. */
  createPortalSession(customerId: string | null, returnPath?: string): Promise<string>;
  /** Asks the provider to stop renewing at period end. */
  cancelAtPeriodEnd(providerSubscriptionId: string | null): Promise<void>;
  /** Undoes cancelAtPeriodEnd (renews again). */
  resumeRenewal(providerSubscriptionId: string | null): Promise<void>;
  changePlan(req: PlanChangeRequest): Promise<void>;
  /**
   * Fresh URL of the payment's document: the receipt (amount paid, date, card) for a paid
   * payment, otherwise the invoice PDF; null when the provider has none.
   */
  invoicePdfUrl(providerPaymentId: string): Promise<string | null>;
  /** Creates, finalises and returns a one-off invoice (collection by the payer, not charged). */
  createInvoice(req: InvoiceRequest): Promise<InvoiceResult>;
  /** Voids an open invoice so it can no longer be paid. */
  voidInvoice(invoiceId: string): Promise<void>;
  /** Checkout for a single payment (gifts). */
  createOneTimeCheckout(req: OneTimeCheckoutRequest): Promise<CheckoutSession>;
  /**
   * Moves a running subscription's next charge to `until` without charging or crediting
   * anything in between (a gift covers the time).
   */
  deferRenewal(providerSubscriptionId: string | null, until: Date): Promise<void>;
}
