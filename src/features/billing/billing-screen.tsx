'use client';

import {
  CreditCard,
  ExternalLink,
  FileDown,
  FlaskConical,
  Gift,
  Receipt,
  XCircle,
} from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BillingInterval, FREE_TIER } from '@/shared/constants';
import type { BillingOverview, PlanDto, PromoPreviewDto } from '@/shared/types';
import { promoDiscountMinor, promoDurationLabel, promoMismatch } from '@/shared/billing/promo';
import {
  Badge,
  Banner,
  Button,
  Card,
  ConfirmDialog,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
  Segmented,
} from '@/components/ui';
import { forgetOffer, rememberedOffer } from './offer';
import { formatDate } from '@/features/parent/format';
import { useCatalog, usePublicTestimonials } from '@/features/public/hooks';
import { countryByCode } from '@/features/public/catalog';
import { api, errorMessage } from '@/lib/api';
import { brand } from '@/lib/config';
import { useSession } from '@/store/session';
import {
  bestSaving,
  featureLabel,
  formatMoney,
  intervalLabel,
  paymentStatusTone,
  pickCurrency,
  sortPlans,
  SUBSCRIPTION_STATUS,
  titleCase,
} from './format';
import {
  useBillingOverview,
  useBillingPlans,
  useBillingPortal,
  useCancelSubscription,
  useCheckout,
  useCompleteMockCheckout,
} from './hooks';
import { TestimonialQuotes } from '@/components/marketing/testimonials';
import { GiftsPanel } from '@/features/gifts/gifts-panel';
import { PlanCard, type PlanCardProps } from './plan-card';
import { PromoCodeField } from './promo-code-field';

const LIVE_STATUSES = new Set(['ACTIVE', 'TRIALING', 'PAST_DUE']);

/**
 * Whether `plan` is what the parent currently has. Billing interval does not matter: a monthly
 * Premium subscriber is on Premium whichever toggle is shown.
 */
export function isCurrentPlan(overview: BillingOverview, plan: PlanDto): boolean {
  const sub = overview.subscription;
  const live = !!sub && LIVE_STATUSES.has(sub.status);
  if (plan.isFree) return !live;
  return live && sub!.plan.code === plan.code;
}

/** /parent/billing */
export function BillingScreen() {
  const router = useRouter();
  const params = useSearchParams();
  const checkoutState = params.get('checkout');
  const countryCode = useSession((s) => s.me?.user.countryCode ?? null);
  const overview = useBillingOverview();
  const plans = useBillingPlans(countryCode);
  const catalog = useCatalog();
  const testimonials = usePublicTestimonials();
  const checkout = useCheckout();
  const portal = useBillingPortal();
  const cancel = useCancelSubscription();
  const [chosenInterval, setBillingInterval] = useState<BillingInterval | null>(null);
  const [invoiceError, setInvoiceError] = useState<string | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [promo, setPromo] = useState<PromoPreviewDto | null>(null);
  const [now] = useState(() => Date.now());
  // A code from the site's offer (the ?promo= link, or one copied on the public site) is applied
  // automatically; an unusable one is forgotten silently (the parent can still type any code).
  const promoParam = params.get('promo');
  useEffect(() => {
    const code = promoParam ?? rememberedOffer();
    if (!code) return;
    let cancelled = false;
    api.billing
      .promo(code)
      .then((p) => {
        if (!cancelled) setPromo((cur) => cur ?? p);
      })
      .catch(() => forgetOffer());
    return () => {
      cancelled = true;
    };
  }, [promoParam]);

  if (overview.isError)
    return (
      <ErrorState
        error={new Error(errorMessage(overview.error))}
        onRetry={() => void overview.refetch()}
      />
    );
  if (!overview.data) return <LoadingState label="Loading your plan…" />;

  const o = overview.data;
  const sub = o.subscription;
  const live = !!sub && LIVE_STATUSES.has(sub.status);
  // Show the parent's own billing interval first; new customers see yearly (the better deal).
  const interval =
    chosenInterval ?? (live ? (sub!.interval as BillingInterval) : BillingInterval.YEAR);
  const openInvoice = async (paymentId: string) => {
    setInvoiceError(null);
    // Open the tab synchronously so pop-up blockers allow it, then point it at the PDF.
    const tab = window.open('', '_blank');
    try {
      const { url } = await api.billing.invoice(paymentId);
      if (tab) tab.location.href = url;
      else window.location.assign(url);
    } catch (e) {
      tab?.close();
      setInvoiceError(errorMessage(e));
    }
  };
  const preferredCurrency = catalog.data
    ? (countryByCode(catalog.data.countries, countryCode)?.currency ?? null)
    : null;
  const currency = plans.data ? pickCurrency(plans.data, preferredCurrency) : null;
  const saving = plans.data ? bestSaving(plans.data, currency) : null;
  const dismissCheckout = () => router.replace('/parent/billing');
  const giftNow = o.gifts.find((g) => new Date(g.startsAt).getTime() <= now) ?? null;
  // The last gifted day: a new subscription is first charged then.
  const giftsEnd = o.gifts.length ? o.gifts[o.gifts.length - 1]!.endsAt : null;

  return (
    <Page>
      <PageHeader
        eyebrow="Plan"
        title="Plan & billing"
        subtitle="Manage your subscription, see what’s included and download receipts."
      />

      {o.providerMode === 'mock' ? (
        <Banner tone="warning" title="Test mode: no real payment is taken">
          Payments are simulated in this environment. Nothing is charged to any card.
        </Banner>
      ) : null}
      {checkoutState === 'success' ? (
        <Banner tone="success" title="Payment complete" onDismiss={dismissCheckout}>
          Thank you! Your plan is active and your students can use the new features right away.
        </Banner>
      ) : checkoutState === 'cancelled' ? (
        <Banner tone="info" title="Checkout canceled" onDismiss={dismissCheckout}>
          No payment was taken. You can choose a plan whenever you’re ready.
        </Banner>
      ) : null}

      <Card as="section" aria-labelledby="current-h" className="flex flex-col gap-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-bold text-muted">Current plan</p>
            <h2
              id="current-h"
              className="flex flex-wrap items-center gap-2 text-2xl font-extrabold"
            >
              {live ? sub!.plan.name : (giftNow?.planName ?? o.adminGrant?.plan.name ?? 'Free')}
              {!live && giftNow ? (
                <Badge tone="warning" icon={Gift}>
                  Gift
                </Badge>
              ) : null}
              {sub ? (
                <Badge
                  tone={
                    SUBSCRIPTION_STATUS[sub.status].tone === 'neutral'
                      ? 'neutral'
                      : SUBSCRIPTION_STATUS[sub.status].tone
                  }
                >
                  {SUBSCRIPTION_STATUS[sub.status].label}
                </Badge>
              ) : null}
            </h2>
            {!live && giftNow ? (
              <p className="text-ink-secondary">
                From {giftNow.purchaserName} · until {formatDate(giftNow.endsAt)} · no payment
                needed
              </p>
            ) : sub ? (
              <p className="text-ink-secondary">
                {intervalLabel(sub.interval, 'long')}
                {sub.currentPeriodEnd
                  ? sub.cancelAtPeriodEnd || !live
                    ? ` · access until ${formatDate(sub.currentPeriodEnd)}`
                    : ` · renews ${formatDate(sub.currentPeriodEnd)}`
                  : ''}
              </p>
            ) : (
              <p className="text-ink-secondary">
                {o.freeTier.practiceQuestionsPerDay} practice questions a day ·{' '}
                {o.freeTier.worksheetsPerDay} printable downloads a day ·{' '}
                {o.freeTier.mockExamsPerMonth} mock{' '}
                {o.freeTier.mockExamsPerMonth === 1 ? 'test' : 'tests'} a month ·{' '}
                {o.freeTier.maxStudents} student{' '}
                {o.freeTier.maxStudents === 1 ? 'profile' : 'profiles'}
              </p>
            )}
          </div>
          {live ? (
            <div className="flex flex-wrap gap-2">
              {sub!.provider === 'STRIPE' && o.providerMode === 'live' ? (
                <Button
                  variant="secondary"
                  icon={ExternalLink}
                  loading={portal.isPending}
                  onClick={() => portal.mutate()}
                >
                  Manage payment method
                </Button>
              ) : null}
              {!sub!.cancelAtPeriodEnd ? (
                <Button variant="ghost" icon={XCircle} onClick={() => setConfirmCancel(true)}>
                  Cancel subscription
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
        {sub?.cancelAtPeriodEnd && live ? (
          <Banner tone="info">
            {sub.provider === 'INVOICE'
              ? 'Paid by invoice for one period; it doesn’t renew automatically.'
              : 'Your subscription is canceled and won’t renew.'}{' '}
            You keep access until {formatDate(sub.currentPeriodEnd)}.
          </Banner>
        ) : null}
        {!live && o.adminGrant ? (
          <Banner tone="info">
            {o.adminGrant.plan.name} was given to your account by {brand.productName}
            {o.adminGrant.validUntil ? ` until ${formatDate(o.adminGrant.validUntil)}` : ''}. No
            payment is needed for it.
          </Banner>
        ) : null}
        {o.gifts.length > 0 ? (
          <div className="flex flex-col gap-2 rounded-field bg-[linear-gradient(120deg,#FFFBEB,#ECFEFF)] p-4">
            {o.gifts.map((g) => (
              <p key={`${g.startsAt}-${g.endsAt}`} className="flex items-start gap-2 text-sm">
                <span aria-hidden>🎁</span>
                <span>
                  <strong>{g.planName}</strong>, a gift from {g.purchaserName}:{' '}
                  {new Date(g.startsAt).getTime() > now ? `starts ${formatDate(g.startsAt)}, ` : ''}
                  until {formatDate(g.endsAt)}.
                </span>
              </p>
            ))}
            <p className="text-sm text-ink-secondary">
              {live && sub!.status === 'TRIALING'
                ? `Your subscription starts when your gift ends: the first payment is on ${formatDate(sub!.currentPeriodEnd)}.`
                : live
                  ? 'Your subscription’s payments have moved back by the length of your gift.'
                  : `Nothing renews. Want to keep going after ${formatDate(giftsEnd!)}? Choose a plan below: you won’t be charged until your gift ends.`}
            </p>
          </div>
        ) : null}
        {sub?.status === 'PAST_DUE' ? (
          <Banner tone="danger" title="Payment overdue">
            We couldn’t take the last payment. Update your payment method to keep premium features.
          </Banner>
        ) : null}
        <div aria-live="polite">
          {portal.isError ? <Banner tone="danger">{errorMessage(portal.error)}</Banner> : null}
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-4">
          <h3 className="text-sm font-bold text-muted">Included features</h3>
          {o.entitlements.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {o.entitlements.map((e) => (
                <li key={e.featureKey}>
                  <Badge tone="success">
                    {featureLabel(e.featureKey)}
                    {e.validUntil ? ` · until ${formatDate(e.validUntil)}` : ''}
                  </Badge>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-secondary">
              Free-plan features only. Upgrade for unlimited practice, full mock tests and detailed
              reports.
            </p>
          )}
        </div>
      </Card>

      <section aria-labelledby="plans-h" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="plans-h" className="text-xl font-extrabold">
            {live ? 'Change plan' : 'Choose a plan'}
          </h2>
          <Segmented<BillingInterval>
            label="Billing interval"
            value={interval}
            onChange={setBillingInterval}
            options={[
              { value: BillingInterval.MONTH, label: 'Monthly' },
              {
                value: BillingInterval.YEAR,
                label: saving ? `Yearly · save up to ${saving}%` : 'Yearly',
              },
            ]}
          />
        </div>
        {live ? null : (
          <PromoCodeField applied={promo} onApply={setPromo} onClear={() => setPromo(null)} />
        )}
        <div aria-live="polite">
          {checkout.isError ? <Banner tone="danger">{errorMessage(checkout.error)}</Banner> : null}
        </div>
        {plans.isError ? (
          <ErrorState
            error={new Error(errorMessage(plans.error))}
            onRetry={() => void plans.refetch()}
          />
        ) : !plans.data ? (
          <LoadingState label="Loading plans…" />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sortPlans(plans.data, currency).map((plan) => {
              const current = isCurrentPlan(o, plan);
              const hasPrice = plan.prices.some(
                (p) => p.interval === interval && p.currency.toUpperCase() === currency,
              );
              const pending = checkout.isPending && checkout.variables?.planCode === plan.code;
              const price = plan.prices.find(
                (p) => p.interval === interval && p.currency.toUpperCase() === currency,
              );
              const mismatch =
                promo && price && !plan.isFree
                  ? promoMismatch(promo, {
                      planCode: plan.code,
                      interval,
                      currency: price.currency,
                    })
                  : null;
              const promoView: PlanCardProps['promo'] =
                !promo || !price || plan.isFree || current
                  ? undefined
                  : mismatch
                    ? { code: promo.code, unavailable: mismatch }
                    : {
                        code: promo.code,
                        amountMinor:
                          price.amountMinor - promoDiscountMinor(promo, price.amountMinor),
                        note:
                          promo.duration === 'FOREVER'
                            ? 'discount on every payment'
                            : `discounted price ${promoDurationLabel(promo)}`,
                      };
              return (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  interval={interval}
                  currency={currency}
                  current={current}
                  freeLimits={FREE_TIER}
                  promo={promoView}
                  action={
                    plan.isFree ? null : current ? (
                      <Button variant="secondary" fullWidth disabled>
                        {sub!.interval === interval
                          ? 'Your current plan'
                          : `Your current plan (${intervalLabel(sub!.interval as BillingInterval, 'long').toLowerCase()})`}
                      </Button>
                    ) : live ? null : (
                      <Button
                        variant={plan.highlighted ? 'primary' : 'secondary'}
                        fullWidth
                        icon={CreditCard}
                        disabled={!hasPrice || checkout.isPending}
                        loading={pending}
                        onClick={() =>
                          checkout.mutate({
                            planCode: plan.code,
                            interval,
                            ...(promo && !mismatch ? { promoCode: promo.code } : {}),
                          })
                        }
                      >
                        {giftsEnd ? `Continue with ${plan.name}` : `Upgrade to ${plan.name}`}
                      </Button>
                    )
                  }
                />
              );
            })}
          </div>
        )}
        {live ? (
          <p className="text-sm text-ink-secondary">
            Want a different plan or billing period? Write to{' '}
            <a
              className="font-bold text-primary hover:underline"
              href={`mailto:${brand.supportEmail}`}
            >
              {brand.supportEmail}
            </a>{' '}
            and we’ll switch it for you.
          </p>
        ) : null}
        <p className="text-sm text-muted">
          {o.providerMode === 'mock'
            ? 'Test mode: checkout opens a payment simulator.'
            : 'You’ll be taken to our secure payment provider to pay. Cancel any time.'}
        </p>
      </section>

      {!sub ? <TestimonialQuotes items={testimonials} /> : null}

      <GiftsPanel />

      <Card as="section" aria-labelledby="payments-h" className="flex flex-col gap-4 p-5 sm:p-6">
        <h2 id="payments-h" className="flex items-center gap-2 text-lg font-extrabold">
          <Receipt className="size-5 text-muted" aria-hidden /> Payment history
        </h2>
        {invoiceError ? (
          <Banner tone="danger" onDismiss={() => setInvoiceError(null)}>
            {invoiceError}
          </Banner>
        ) : null}
        {o.payments.length === 0 ? (
          <p className="text-muted">No payments yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th scope="col" className="py-2 font-bold">
                    Date
                  </th>
                  <th scope="col" className="py-2 font-bold">
                    Amount
                  </th>
                  <th scope="col" className="py-2 font-bold">
                    Status
                  </th>
                  <th scope="col" className="py-2 text-right font-bold">
                    Receipt
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {o.payments.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3">{formatDate(p.createdAt)}</td>
                    <td className="py-3 font-semibold">{formatMoney(p.amountMinor, p.currency)}</td>
                    <td className="py-3">
                      <Badge tone={paymentStatusTone(p.status)}>{titleCase(p.status)}</Badge>
                    </td>
                    <td className="py-3 text-right">
                      {p.hasInvoice ? (
                        <button
                          type="button"
                          onClick={() => void openInvoice(p.id)}
                          className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 font-bold text-primary hover:bg-primary-soft"
                          aria-label={`${paid(p.status) ? 'Receipt' : 'Invoice'} for ${formatDate(p.createdAt)}`}
                          title={
                            paid(p.status)
                              ? 'Receipt: the amount paid (can be saved as PDF)'
                              : 'Invoice (PDF)'
                          }
                        >
                          <FileDown className="size-5" aria-hidden />
                          <span className="hidden sm:inline">
                            {paid(p.status) ? 'Receipt' : 'Invoice'}
                          </span>
                        </button>
                      ) : (
                        <span className="text-muted">No invoice</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <ConfirmDialog
        open={confirmCancel}
        title="Cancel your subscription?"
        tone="danger"
        confirmLabel="Cancel subscription"
        loading={cancel.isPending}
        onCancel={() => setConfirmCancel(false)}
        onConfirm={() => cancel.mutate(undefined, { onSuccess: () => setConfirmCancel(false) })}
        message={
          <p>
            Your plan won’t renew. You keep premium features until{' '}
            {sub?.currentPeriodEnd
              ? formatDate(sub.currentPeriodEnd)
              : 'the end of the current period'}
            , then your account moves to the free plan. Your students’ progress is kept.
          </p>
        }
      >
        <div aria-live="polite">
          {cancel.isError ? <Banner tone="danger">{errorMessage(cancel.error)}</Banner> : null}
        </div>
      </ConfirmDialog>
    </Page>
  );
}

/** /parent/billing/mock-checkout — development payment simulator (mock provider only). */
export function MockCheckoutScreen() {
  const router = useRouter();
  const checkoutId = useSearchParams().get('checkoutId');
  const complete = useCompleteMockCheckout();

  return (
    <Page width="reading">
      <PageHeader eyebrow="Development only" title="Payment simulator" />
      <Card className="flex flex-col gap-5 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-warning-soft text-warning-ink">
            <FlaskConical className="size-6" aria-hidden />
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-extrabold">Test mode: no real payment is taken</h2>
            <p className="text-ink-secondary">
              This page stands in for the payment provider while billing runs in mock mode.
              Completing it activates the plan exactly as a real payment would, without charging
              anything.
            </p>
          </div>
        </div>
        {checkoutId ? (
          <p className="rounded-xl bg-surface-muted p-3 font-mono text-xs break-all text-ink-secondary">
            Checkout reference: {checkoutId}
          </p>
        ) : (
          <Banner tone="danger" title="Missing checkout reference">
            Start again from the Plan page.
          </Banner>
        )}
        <div aria-live="polite">
          {complete.isError ? <Banner tone="danger">{errorMessage(complete.error)}</Banner> : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="success"
            size="lg"
            disabled={!checkoutId}
            loading={complete.isPending}
            onClick={() =>
              checkoutId &&
              complete.mutate(checkoutId, {
                onSuccess: () => router.replace('/parent/billing?checkout=success'),
              })
            }
          >
            Complete test payment
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => router.replace('/parent/billing?checkout=cancelled')}
          >
            Cancel
          </Button>
        </div>
      </Card>
    </Page>
  );
}

const paid = (status: string) => status.toUpperCase() === 'SUCCEEDED';
