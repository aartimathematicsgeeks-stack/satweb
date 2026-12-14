import { paymentsEnabled, Permission } from '@/shared/constants';
import {
  adminManualPlanSchema,
  adminPaymentRequestSchema,
  adminPricesSchema,
  checkoutSchema,
  giftCheckoutSchema,
  giftPromoPreviewSchema,
  mockCheckoutCompleteSchema,
  planUpdateSchema,
  promoCodeCreateSchema,
  promoCodeUpdateSchema,
  promoPreviewSchema,
  revenueQuerySchema,
} from '@/shared/validation';
import { c } from '@/server/container';
import { Errors } from '@/server/http/errors';
import type { Router } from '@/server/http/router';
import { publicCountryCode } from './billing.service';

/**
 * Wraps a handler that takes or moves money (checkout, gifts, payment links, promo checks): it
 * answers 403 FEATURE_DISABLED while payments are switched off (see paymentsEnabled()). Read-only
 * plan data, admin plan setup and the Stripe webhook stay available.
 */
function paid<H extends (...args: never[]) => unknown>(handler: H): H {
  return ((...args: Parameters<H>) => {
    if (!paymentsEnabled()) throw Errors.featureDisabled('Payments');
    return handler(...args);
  }) as H;
}

/** Plans (public), parent billing (checkout, portal, cancel, mock completion), Stripe webhooks, admin plans. */
export function billingRoutes(route: Router) {
  // ---------------------------------------------------------------- /plans
  /** Active plans with prices for a country (falls back to default prices). */
  route.get('/plans', { auth: 'public' }, ({ query }) =>
    c().billing.listPlans(publicCountryCode(query.countryCode)),
  );
  /** Seat plans for schools and institutes (shown on the pricing page; sold via sales for now). */

  // ---------------------------------------------------------------- /billing
  /** Subscription, entitlements, free-tier limits and payments of the signed-in parent. */
  route.get('/billing', { auth: 'parent' }, ({ principal }) =>
    c().billing.overview(principal.userId),
  );

  /** Start a checkout (Stripe when configured, otherwise the mock provider). */
  route.post(
    '/billing/checkout',
    { auth: 'parent', body: checkoutSchema, status: 200 },
    paid(({ principal, body }) => c().billing.checkout(principal, body)),
  );

  /** Checks a promo code for the signed-in parent and returns its terms (rate limited). */
  route.post(
    '/billing/promo',
    {
      auth: 'parent',
      body: promoPreviewSchema,
      status: 200,
      rateLimit: { key: 'billing.promo', limit: 10, windowSec: 60 },
    },
    paid(({ principal, body }) => c().promos.preview(principal.userId, body.code)),
  );

  /** URL of the billing management portal. */
  route.post(
    '/billing/portal',
    { auth: 'parent', status: 200 },
    paid(({ principal }) => c().billing.portal(principal)),
  );

  /** Fresh download URL of a payment's invoice PDF (Stripe payments only). */
  route.get(
    '/billing/payments/:id/invoice',
    { auth: 'parent', params: { id: { notFound: 'Invoice' } } },
    ({ principal, params }) => c().billing.invoice(principal, params.id),
  );

  /** Cancel at period end (access continues until then). */
  route.post(
    '/billing/cancel',
    { auth: 'parent', status: 200 },
    paid(({ principal }) => c().billing.cancel(principal)),
  );

  /** Development only: complete a mock checkout (404 when Stripe is configured). */
  route.post(
    '/billing/mock/complete',
    { auth: 'parent', body: mockCheckoutCompleteSchema, status: 200 },
    paid(({ principal, body }) => c().billing.completeMockCheckout(principal, body.checkoutId)),
  );

  /** Stripe webhook endpoint (signature-verified against the untouched body, idempotent). */
  route.post(
    '/billing/webhooks/stripe',
    { auth: 'public', raw: true, status: 200 },
    async ({ req }) =>
      c().stripeWebhooks.handle(await req.text(), req.headers.get('stripe-signature') ?? undefined),
  );

  // ---------------------------------------------------------------- /gifts
  /** Buy a gift (one payment, no subscription): guests and signed-in parents. */
  route.post(
    '/gifts/checkout',
    {
      auth: 'public',
      body: giftCheckoutSchema,
      status: 200,
      rateLimit: { key: 'gifts.checkout', limit: 10, windowSec: 600 },
    },
    paid(({ principal, body }) => c().gifts.checkout(principal, body)),
  );
  /** Checks a promo code against a gift before paying (guests too). */
  route.post(
    '/gifts/promo',
    {
      auth: 'public',
      body: giftPromoPreviewSchema,
      status: 200,
      rateLimit: { key: 'gifts.promo', limit: 20, windowSec: 600 },
    },
    paid(({ principal, body }) => c().gifts.previewPromo(principal, body)),
  );
  /** Development only: completes a simulated gift payment (404 when Stripe is configured). */
  route.post(
    '/gifts/mock/complete',
    {
      auth: 'public',
      body: mockCheckoutCompleteSchema,
      status: 200,
      rateLimit: { key: 'gifts.mock', limit: 10, windowSec: 60 },
    },
    paid(({ body }) => c().gifts.completeMockCheckout(body.checkoutId)),
  );
  /** The buyer's private page: status, and the link to share once paid. */
  route.get(
    '/gifts/orders/:token',
    { auth: 'public', rateLimit: { key: 'gifts.order', limit: 30, windowSec: 60 } },
    paid(({ params }) => c().gifts.order(params.token)),
  );
  /** Gifts the signed-in parent has bought. */
  route.get('/gifts/sent', { auth: 'parent' }, ({ principal }) => c().gifts.sent(principal.userId));
  /** The recipient's page (the code is the key; unguessable, rate limited). */
  route.get(
    '/gifts/:code',
    { auth: 'public', rateLimit: { key: 'gifts.view', limit: 20, windowSec: 60 } },
    paid(({ params, principal }) => c().gifts.view(params.code, principal)),
  );
  /** Adds the gift to the signed-in parent's account. */
  route.post(
    '/gifts/:code/redeem',
    {
      auth: 'parent',
      status: 200,
      rateLimit: { key: 'gifts.redeem', limit: 10, windowSec: 600 },
    },
    paid(({ params, principal }) => c().gifts.redeem(principal, params.code)),
  );

  // ---------------------------------------------------------------- /admin/plans
  route.get('/admin/plans', { auth: 'user', permissions: [Permission.BILLING_MANAGE] }, () =>
    c().billing.adminListPlans(),
  );

  route.patch(
    '/admin/plans/:id',
    {
      auth: 'user',
      permissions: [Permission.BILLING_MANAGE],
      params: { id: 'uuid' },
      body: planUpdateSchema,
    },
    ({ principal, params, body }) => c().billing.adminUpdatePlan(principal, params.id, body),
  );

  /** Sets one country's (or the default) prices across plans. */
  route.put(
    '/admin/prices',
    { auth: 'user', permissions: [Permission.BILLING_MANAGE], body: adminPricesSchema },
    ({ principal, body }) => c().billing.adminSetPrices(principal, body),
  );

  // ---------------------------------------------------------------- /admin/promo-codes
  route.get('/admin/promo-codes', { auth: 'user', permissions: [Permission.BILLING_MANAGE] }, () =>
    c().promos.list(),
  );

  route.post(
    '/admin/promo-codes',
    { auth: 'user', permissions: [Permission.BILLING_MANAGE], body: promoCodeCreateSchema },
    ({ principal, body }) => c().promos.create(principal, body),
  );

  route.patch(
    '/admin/promo-codes/:id',
    {
      auth: 'user',
      permissions: [Permission.BILLING_MANAGE],
      params: { id: 'uuid' },
      body: promoCodeUpdateSchema,
    },
    ({ principal, params, body }) => c().promos.update(principal, params.id, body),
  );

  // ---------------------------------------------------------------- /pay (admin-sent payment requests)
  /** The public payment page for a payment link or invoice (no sign-in; the token is the key). */
  route.get(
    '/pay/:token',
    { auth: 'public', rateLimit: { key: 'pay.view', limit: 30, windowSec: 60 } },
    paid(({ params }) => c().paymentRequests.publicView(params.token)),
  );
  /** A fresh checkout for a payment link (each visit); refused when paid, expired or already active. */
  route.post(
    '/pay/:token/checkout',
    { auth: 'public', status: 200, rateLimit: { key: 'pay.checkout', limit: 10, windowSec: 60 } },
    paid(({ params }) => c().paymentRequests.openCheckout(params.token)),
  );
  /** Development only: pays a simulated invoice (404 when Stripe is configured). */
  route.post(
    '/pay/:token/mock-pay',
    { auth: 'public', status: 200, rateLimit: { key: 'pay.mock', limit: 10, windowSec: 60 } },
    paid(({ params }) => c().paymentRequests.mockPay(params.token)),
  );

  const billingAdmin = { auth: 'user', permissions: [Permission.BILLING_MANAGE] } as const;
  route.get(
    '/admin/users/:id/payment-requests',
    { ...billingAdmin, params: { id: { notFound: 'User' } } },
    ({ params }) => c().paymentRequests.listForUser(params.id),
  );
  route.post(
    '/admin/users/:id/payment-requests',
    { ...billingAdmin, params: { id: { notFound: 'User' } }, body: adminPaymentRequestSchema },
    paid(({ principal, params, body }) =>
      c().paymentRequests.createForUser(principal, params.id, body),
    ),
  );
  route.post(
    '/admin/payment-requests/:id/resend',
    { ...billingAdmin, params: { id: { notFound: 'Payment request' } }, status: 200 },
    paid(({ principal, params }) => c().paymentRequests.resend(principal, params.id)),
  );
  route.post(
    '/admin/payment-requests/:id/cancel',
    { ...billingAdmin, params: { id: { notFound: 'Payment request' } }, status: 200 },
    ({ principal, params }) => c().paymentRequests.cancel(principal, params.id),
  );

  /** Admin → Users → one account's plan, payments and hand-given plan. */
  route.get(
    '/admin/users/:id/billing',
    { ...billingAdmin, params: { id: { notFound: 'User' } } },
    ({ params }) => c().adminAccountBilling.get(params.id),
  );
  route.post(
    '/admin/users/:id/plan-grant',
    {
      ...billingAdmin,
      params: { id: { notFound: 'User' } },
      body: adminManualPlanSchema,
      status: 200,
    },
    ({ principal, params, body }) => c().adminAccountBilling.grant(principal, params.id, body),
  );
  route.delete(
    '/admin/users/:id/plan-grant',
    { ...billingAdmin, params: { id: { notFound: 'User' } } },
    ({ principal, params }) => c().adminAccountBilling.revokeGrant(principal, params.id),
  );
  route.post(
    '/admin/users/:id/cancel-subscription',
    { ...billingAdmin, params: { id: { notFound: 'User' } }, status: 200 },
    ({ principal, params }) => c().adminAccountBilling.cancelSubscription(principal, params.id),
  );

  /** Admin → Revenue: free vs paid, plan mix, money per currency, monthly revenue and growth. */
  route.get(
    '/admin/revenue',
    { auth: 'user', permissions: [Permission.BILLING_MANAGE], query: revenueQuerySchema },
    ({ query }) => c().revenue.dashboard(query.months),
  );
}
