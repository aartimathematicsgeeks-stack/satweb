import { randomUUID } from 'node:crypto';
import { AppConfig } from '@/server/config/app-config';
import type {
  BillingProviderAdapter,
  CheckoutRequest,
  CheckoutSession,
  InvoiceRequest,
  InvoiceResult,
  OneTimeCheckoutRequest,
  PlanChangeRequest,
} from './billing-provider';

/**
 * Development-safe provider used when Stripe is not configured. No money moves:
 * the "checkout page" is a page in our own web app that calls POST /billing/mock/complete.
 */
export class MockBillingProvider implements BillingProviderAdapter {
  readonly mode = 'mock' as const;
  constructor(private readonly config: AppConfig) {}

  async createCheckout(req: CheckoutRequest): Promise<CheckoutSession> {
    const checkoutId = `mock_cs_${randomUUID()}`;
    const base = this.config.env.PUBLIC_WEB_URL.replace(/\/$/, '');
    const page = req.institution
      ? '/institution/billing/mock-checkout'
      : '/parent/billing/mock-checkout';
    return {
      checkoutId,
      checkoutUrl: `${base}${page}?checkoutId=${encodeURIComponent(checkoutId)}`,
    };
  }

  async createPortalSession(
    _customerId: string | null,
    returnPath = '/parent/billing',
  ): Promise<string> {
    return `${this.config.env.PUBLIC_WEB_URL.replace(/\/$/, '')}${returnPath}`;
  }

  async resumeRenewal(_providerSubscriptionId: string | null): Promise<void> {
    // Local rows only.
  }

  async changePlan(_req: PlanChangeRequest): Promise<void> {
    // Local rows only (InstitutionBillingService updates the plan and seats).
  }

  async cancelAtPeriodEnd(_providerSubscriptionId: string | null): Promise<void> {
    // Nothing to tell a remote provider; the local row is updated by BillingService.
  }

  async invoicePdfUrl(): Promise<string | null> {
    return null; // Simulated payments have no invoice document.
  }

  /** No document: the "invoice page" is our /pay page, which can simulate the payment. */
  async createInvoice(req: InvoiceRequest): Promise<InvoiceResult> {
    return {
      invoiceId: `mock_in_${randomUUID()}`,
      customerId: req.customerId ?? `mock_cus_${req.paymentRequestId}`,
      hostedUrl: req.payPageUrl,
      pdfUrl: null,
      dueDate: new Date(Date.now() + req.daysUntilDue * 86_400_000),
      paid: false,
    };
  }

  async voidInvoice(_invoiceId: string): Promise<void> {
    // Nothing to tell a remote provider; the payment request is cancelled locally.
  }

  /** The "payment page" is /gift/mock-checkout, which anyone holding the link can complete. */
  async createOneTimeCheckout(req: OneTimeCheckoutRequest): Promise<CheckoutSession> {
    const checkoutId = `mock_cs_${randomUUID()}`;
    const base = this.config.env.PUBLIC_WEB_URL.replace(/\/$/, '');
    const q = new URLSearchParams({
      checkoutId,
      success: req.successPath,
      cancel: req.cancelPath,
    });
    return { checkoutId, checkoutUrl: `${base}/gift/mock-checkout?${q.toString()}` };
  }

  async deferRenewal(_providerSubscriptionId: string | null, _until: Date): Promise<void> {
    // Local rows only (the gift service moves the period end).
  }
}
