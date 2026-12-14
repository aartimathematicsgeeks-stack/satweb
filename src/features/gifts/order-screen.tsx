'use client';

import { useQuery } from '@tanstack/react-query';
import {
  Check,
  CircleCheckBig,
  Copy,
  FlaskConical,
  Gift,
  Mail,
  MessageCircle,
  PartyPopper,
  Printer,
  Send,
} from 'lucide-react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { giftLengthLabel } from '@/shared/billing/gift';
import type { GiftOrderDto } from '@/shared/types';
import { Banner, Button, ButtonLink, Card, ErrorState, LoadingState } from '@/components/ui';
import { formatMoney } from '@/features/billing/format';
import { Confetti } from '@/features/student/celebrate';
import { api, errorMessage } from '@/lib/api';
import { brand } from '@/lib/config';
import { cn } from '@/lib/cn';
import { GiftCard } from './gift-card';
import styles from './gifts.module.css';

const DATE = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

/** /gift/order/<token>: the buyer's page after paying: status, the link to share, a printable card. */
export function GiftOrderScreen() {
  const { token } = useParams<{ token: string }>();
  const justPaid = useSearchParams().get('checkout') === 'success';
  const [openedAt] = useState(() => Date.now());
  const order = useQuery({
    queryKey: ['gift-order', token],
    queryFn: () => api.gifts.order(token),
    retry: false,
    // The payment provider confirms a moment after the redirect: check again for a minute.
    refetchInterval: (q) =>
      q.state.data?.status === 'PENDING' && Date.now() - openedAt < 60_000 ? 3000 : false,
  });

  if (order.error && !order.data)
    return (
      <div className="mx-auto max-w-xl">
        <ErrorState error={order.error} onRetry={() => void order.refetch()} />
      </div>
    );
  if (!order.data) return <LoadingState label="Loading your gift…" />;
  const d = order.data;

  if (d.status === 'PENDING')
    return (
      <Card className="mx-auto flex max-w-xl flex-col items-center gap-4 p-8 text-center">
        <GiftCard
          theme={d.theme}
          planName={d.planName}
          months={d.months}
          size="sm"
          className="max-w-56"
          float
        />
        <h1 className="text-2xl font-extrabold">
          {justPaid ? 'Confirming your payment…' : 'This gift hasn’t been paid for yet'}
        </h1>
        <p className="text-ink-secondary">
          {justPaid
            ? 'It usually takes a few seconds. This page updates by itself, and your receipt email has the link to this page.'
            : 'If you paid, it can take a moment to show here. Otherwise you can start again.'}
        </p>
        {!justPaid ? <ButtonLink href="/gift">Start a new gift</ButtonLink> : null}
      </Card>
    );

  return <PaidOrder d={d} celebrate={justPaid} />;
}

function PaidOrder({ d, celebrate }: { d: GiftOrderDto; celebrate: boolean }) {
  const [copied, setCopied] = useState<'link' | 'code' | null>(null);
  const url = d.claimUrl!;
  const copy = async (what: 'link' | 'code') => {
    try {
      await navigator.clipboard.writeText(what === 'link' ? url : d.code!);
      setCopied(what);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard blocked: the link is visible to copy by hand.
    }
  };
  const shareText = `🎁 I’ve sent you ${giftLengthLabel(d.months)} of ${brand.productName} ${d.planName}! Claim it here: ${url}`;
  const steps: { label: string; done: boolean; detail: string }[] = [
    { label: 'Paid', done: true, detail: d.paidAt ? DATE.format(new Date(d.paidAt)) : '' },
    {
      label: d.deliverAt && !d.emailSent ? 'Email scheduled' : 'Email sent',
      done: d.emailSent || !d.deliverAt,
      detail: d.deliverAt
        ? `${d.emailSent ? 'Sent' : 'Goes out'} ${DATE.format(new Date(d.deliverAt))}`
        : `To ${d.recipientEmail}`,
    },
    {
      label: 'Claimed',
      done: d.status === 'REDEEMED',
      detail: d.redeemedAt
        ? DATE.format(new Date(d.redeemedAt))
        : d.claimBy
          ? `Can be claimed until ${DATE.format(new Date(d.claimBy))}`
          : '',
    },
  ];

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      {d.status === 'REFUNDED' ? (
        <Banner tone="info" title="Refunded">
          This gift was refunded and can no longer be claimed.
        </Banner>
      ) : null}
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className={cn('relative', styles.noPrint)}>
          {celebrate ? <Confetti /> : null}
          <div className="flex flex-col gap-4">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-success-soft px-3 py-1 text-sm font-bold text-success-ink">
              <PartyPopper className="size-4" aria-hidden />
              {d.status === 'REDEEMED' ? 'Claimed!' : 'Payment received'}
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-balance">
              {d.status === 'REDEEMED'
                ? `${d.recipientName} has claimed your gift`
                : `Your gift for ${d.recipientName} is ready`}
            </h1>
            <p className="text-lg text-ink-secondary">
              {d.status === 'REDEEMED'
                ? 'It’s on their account now. Thank you for sharing it.'
                : d.deliverAt && !d.emailSent
                  ? `We’ll email ${d.recipientEmail} on ${DATE.format(new Date(d.deliverAt))}. You can also share the link yourself.`
                  : `We’ve emailed ${d.recipientEmail} a link to claim it. You can also share it yourself.`}
            </p>
            <p className="text-sm text-muted">
              Paid {formatMoney(d.amountMinor, d.currency)} once. Nothing renews. A receipt is on
              its way to your inbox.
            </p>
          </div>
        </div>
        <div className={cn('flex flex-col gap-4', styles.unwrap)}>
          <GiftCard
            theme={d.theme}
            planName={d.planName}
            months={d.months}
            to={d.recipientName}
            from={d.purchaserName}
            size="lg"
          />
          {d.message ? (
            <blockquote className="rounded-2xl border border-border bg-surface p-4 text-ink-secondary italic shadow-card">
              “{d.message}”
            </blockquote>
          ) : null}
          {/* Print-only: the code under the card */}
          <p className="hidden text-center text-lg font-bold print:block">
            Claim at {url.replace(/^https?:\/\//, '').replace(/\/gift\/redeem\/.*/, '/gift/redeem')}{' '}
            with code {d.code}
          </p>
        </div>
      </div>

      {d.status !== 'REFUNDED' ? (
        <div className={cn('grid gap-6 lg:grid-cols-2', styles.noPrint)}>
          <Card className="flex flex-col gap-4 p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <Send className="size-5 text-primary" aria-hidden /> Share it yourself
            </h2>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-surface-muted p-2 pl-4">
              <span className="min-w-0 flex-1 truncate font-mono text-sm">{url}</span>
              <Button
                size="sm"
                variant="secondary"
                icon={copied === 'link' ? Check : Copy}
                onClick={() => void copy('link')}
              >
                {copied === 'link' ? 'Copied' : 'Copy link'}
              </Button>
            </div>
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="text-muted">
                Gift code{' '}
                <strong className="font-mono text-base tracking-wider text-ink">{d.code}</strong>
              </span>
              <button
                type="button"
                className="inline-flex min-h-11 cursor-pointer items-center gap-1 font-bold text-primary hover:underline"
                onClick={() => void copy('code')}
              >
                {copied === 'code' ? 'Copied' : 'Copy code'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25d366] px-5 font-bold text-white transition hover:brightness-95"
                href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="size-[18px]" aria-hidden /> WhatsApp
              </a>
              <a
                className="inline-flex h-11 items-center gap-2 rounded-full border-[1.5px] border-border-strong bg-surface px-5 font-bold hover:bg-surface-muted"
                href={`mailto:?subject=${encodeURIComponent(`A gift for you from ${d.purchaserName}`)}&body=${encodeURIComponent(shareText)}`}
              >
                <Mail className="size-[18px]" aria-hidden /> Email
              </a>
              <Button variant="secondary" icon={Printer} onClick={() => window.print()}>
                Print the card
              </Button>
            </div>
          </Card>

          <Card className="flex flex-col gap-4 p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <Gift className="size-5 text-primary" aria-hidden /> Where it is now
            </h2>
            <ol className="flex flex-col">
              {steps.map((s, i) => (
                <li key={s.label} className="relative flex gap-4 pb-5 last:pb-0">
                  {i < steps.length - 1 ? (
                    <span
                      aria-hidden
                      className={cn(
                        'absolute top-8 bottom-0 left-[15px] w-0.5',
                        steps[i + 1]!.done ? 'bg-success' : 'bg-border',
                      )}
                    />
                  ) : null}
                  <span
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-full',
                      s.done
                        ? 'bg-success text-white'
                        : 'border-2 border-border bg-surface text-muted',
                    )}
                  >
                    {s.done ? <CircleCheckBig className="size-4" aria-hidden /> : i + 1}
                  </span>
                  <div className="flex flex-col pt-1">
                    <span className="font-bold">
                      {s.label}
                      <span className="sr-only">{s.done ? ' (done)' : ' (not yet)'}</span>
                    </span>
                    <span className="text-sm text-ink-secondary">{s.detail}</span>
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-sm text-muted">
              Keep this page’s address: it’s your private link to this gift (it’s in your receipt
              email too).
            </p>
          </Card>
        </div>
      ) : null}
    </div>
  );
}

/** /gift/mock-checkout: development stand-in for the payment page (mock provider only). */
export function GiftMockCheckoutScreen() {
  const router = useRouter();
  const params = useSearchParams();
  const checkoutId = params.get('checkoutId');
  const success = safePath(params.get('success')) ?? '/gift';
  const cancel = safePath(params.get('cancel')) ?? '/gift';
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  return (
    <Card className="mx-auto flex max-w-xl flex-col gap-5 p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-warning-soft text-warning-ink">
          <FlaskConical className="size-6" aria-hidden />
        </span>
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-extrabold">Test mode: no real payment is taken</h1>
          <p className="text-ink-secondary">
            This page stands in for the payment provider. Completing it pays for the gift exactly as
            a real payment would, without charging anything.
          </p>
        </div>
      </div>
      {problem ? <Banner tone="danger">{problem}</Banner> : null}
      <div className="flex flex-wrap gap-3">
        <Button
          variant="success"
          size="lg"
          disabled={!checkoutId}
          loading={busy}
          onClick={async () => {
            if (!checkoutId) return;
            setBusy(true);
            setProblem(null);
            try {
              await api.gifts.mockComplete(checkoutId);
              router.replace(success);
            } catch (e) {
              setBusy(false);
              setProblem(errorMessage(e));
            }
          }}
        >
          Complete test payment
        </Button>
        <Button variant="secondary" size="lg" onClick={() => router.replace(cancel)}>
          Cancel
        </Button>
      </div>
    </Card>
  );
}

/** Only our own gift pages (no open redirect). */
function safePath(p: string | null): string | null {
  return p && /^\/gift(\/[A-Za-z0-9/_-]*)?(\?[A-Za-z0-9=&_-]*)?$/.test(p) ? p : null;
}
