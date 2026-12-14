'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CircleCheckBig, CreditCard, FlaskConical, Lock } from 'lucide-react';
import { useParams, useSearchParams } from 'next/navigation';
import type { PaymentLinkDto } from '@/shared/types';
import { Banner, Button, Card, ErrorState, LoadingState } from '@/components/ui';
import { api, errorMessage } from '@/lib/api';
import { formatMoney } from './format';

const DATE = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

/** Why a link can't be used (mirrors the server's wording). */
const STATE_TEXT: Record<Exclude<PaymentLinkDto['state'], 'READY'>, () => string> = {
  PAID: () => 'This has been paid. Thank you! The plan is active.',
  CANCELLED: () =>
    'This payment link has been withdrawn. Reply to our email if you still want to pay.',
  EXPIRED: () => 'This payment link has expired. Reply to our email and we’ll send a new one.',
  ALREADY_ACTIVE: () => 'You already have an active paid plan, so there is nothing to pay.',
};

/** /pay/<token>: summary of what is being paid, then a fresh checkout (or the invoice page). */
export function PayScreen() {
  const { token } = useParams<{ token: string }>();
  const returned = useSearchParams().get('checkout');
  const qc = useQueryClient();
  const link = useQuery({
    queryKey: ['pay', token],
    queryFn: () => api.pay.get(token),
    retry: false,
  });
  const checkout = useMutation({
    mutationFn: () => api.pay.checkout(token),
    onSuccess: (r) => window.location.assign(r.checkoutUrl),
  });
  const mockPay = useMutation({
    mutationFn: () => api.pay.mockPay(token),
    onSuccess: (d) => qc.setQueryData(['pay', token], d),
  });

  if (link.error && !link.data)
    return (
      <div className="mx-auto max-w-xl">
        <ErrorState error={link.error} onRetry={() => void link.refetch()} />
      </div>
    );
  if (!link.data) return <LoadingState />;
  const d = link.data;
  const due = Math.max(0, d.amountMinor - d.discountMinor);
  const period = d.interval === 'YEAR' ? 'one year' : 'one month';

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-5">
      <h1 className="text-3xl font-extrabold">
        {d.method === 'INVOICE' ? 'Your invoice' : 'Pay for your plan'}
      </h1>
      {returned === 'success' && d.state !== 'PAID' ? (
        <Banner tone="success" title="Payment received">
          Thank you! We’re confirming it with the payment provider; the plan starts in a moment.
        </Banner>
      ) : returned === 'cancelled' ? (
        <Banner tone="info">No payment was taken. You can try again below.</Banner>
      ) : null}
      {d.providerMode === 'mock' ? (
        <Banner tone="warning" title="Test mode">
          Payments are simulated here. Nothing is charged to any card.
        </Banner>
      ) : null}

      <Card className="flex flex-col gap-4 p-6">
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-base">
          <dt className="text-muted">Plan</dt>
          <dd className="font-bold">{d.planName}</dd>
          <dt className="text-muted">Covers</dt>
          <dd className="font-bold">{period}, starting the day you pay</dd>
          {d.discountMinor > 0 && d.promoCode ? (
            <>
              <dt className="text-muted">Promo {d.promoCode}</dt>
              <dd className="font-bold">{formatMoney(d.discountMinor, d.currency)} off</dd>
            </>
          ) : null}
          <dt className="text-muted">To pay</dt>
          <dd className="text-xl font-extrabold">{formatMoney(due, d.currency)}</dd>
          {d.state === 'READY' ? (
            <>
              <dt className="text-muted">
                {d.method === 'INVOICE' ? 'Due by' : 'Link works until'}
              </dt>
              <dd>{DATE.format(new Date(d.expiresAt))}</dd>
            </>
          ) : null}
        </dl>

        {d.state !== 'READY' ? (
          <Banner tone={d.state === 'PAID' ? 'success' : 'info'}>{STATE_TEXT[d.state]()}</Banner>
        ) : d.method === 'LINK' ? (
          <>
            <Button
              size="lg"
              icon={Lock}
              loading={checkout.isPending || checkout.isSuccess}
              onClick={() => checkout.mutate()}
            >
              Pay securely online
            </Button>
            <p className="text-sm text-ink-secondary">
              You’ll go to a secure payment page (card payments through Stripe). The plan starts as
              soon as the payment goes through.
            </p>
          </>
        ) : d.invoiceUrl ? (
          <a
            href={d.invoiceUrl}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 font-bold text-white"
          >
            <CreditCard className="size-5" aria-hidden /> Pay invoice
          </a>
        ) : d.providerMode === 'mock' ? (
          <Button
            size="lg"
            variant="success"
            icon={FlaskConical}
            loading={mockPay.isPending}
            onClick={() => mockPay.mutate()}
          >
            Simulate paying this invoice
          </Button>
        ) : (
          <Banner tone="info">Pay this invoice from the link in our email.</Banner>
        )}
        <div aria-live="polite">
          {checkout.isError ? <Banner tone="danger">{errorMessage(checkout.error)}</Banner> : null}
          {mockPay.isError ? <Banner tone="danger">{errorMessage(mockPay.error)}</Banner> : null}
        </div>
      </Card>
      {d.state === 'PAID' ? (
        <p className="flex items-center gap-2 text-ink-secondary">
          <CircleCheckBig className="size-5 text-success-ink" aria-hidden />
          Sign in to your parent account to see your plan and add your students.
        </p>
      ) : (
        <p className="text-sm text-ink-secondary">
          Questions, or need a different plan? Reply to our email and we’ll help.
        </p>
      )}
    </div>
  );
}
