'use client';

import { Copy, FileText, Link2, RotateCw, X } from 'lucide-react';
import { useState } from 'react';
import type {
  BillingInterval,
  PaymentRequestMethod,
  PaymentRequestStatus,
} from '@/shared/constants';
import { promoDiscountMinor, promoMismatch } from '@/shared/billing/promo';
import type { PaymentRequestDto } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  ConfirmDialog,
  Dialog,
  SectionHeader,
  Select,
  type BadgeTone,
} from '@/components/ui';
import { formatMoney } from '@/features/billing/format';
import { errorMessage, fieldErrors } from '@/lib/api';
import { DataTable, type Column } from '../components/data-table';
import { formatDate } from '../lib/format';
import {
  usePaymentRequestAction,
  usePaymentRequests,
  usePromoCodes,
  useSendPaymentRequest,
  useTargetPlans,
  type PaymentTarget,
} from './hooks';

const STATUS: Record<PaymentRequestStatus, { label: string; tone: BadgeTone }> = {
  SENT: { label: 'Sent', tone: 'info' },
  OPENED: { label: 'Opened', tone: 'primary' },
  PAID: { label: 'Paid', tone: 'success' },
  EXPIRED: { label: 'Expired', tone: 'warning' },
  CANCELLED: { label: 'Canceled', tone: 'neutral' },
};
const OPEN: PaymentRequestStatus[] = ['SENT', 'OPENED', 'EXPIRED'];

function statusOf(r: PaymentRequestDto) {
  // A past-due invoice can still be paid: call it overdue rather than expired.
  if (r.method === 'INVOICE' && r.status === 'EXPIRED')
    return { label: 'Overdue', tone: 'warning' as BadgeTone };
  return STATUS[r.status];
}

/**
 * "Send payment link" / "Send invoice" and the list of requests sent, for a parent.
 * Paying activates the plan automatically; nothing to do here afterwards.
 */
export function PaymentRequestsPanel({
  target,
  onSaved,
}: {
  target: PaymentTarget;
  onSaved: (m: string) => void;
}) {
  const list = usePaymentRequests(target);
  const action = usePaymentRequestAction(target);
  const [sending, setSending] = useState<PaymentRequestMethod | null>(null);
  const [cancelling, setCancelling] = useState<PaymentRequestDto | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resend = async (r: PaymentRequestDto) => {
    setError(null);
    try {
      const dto = await action.mutateAsync({ id: r.id, action: 'resend' });
      onSaved(`Sent again to ${dto.recipients.join(', ')}.`);
    } catch (e) {
      setError(errorMessage(e));
    }
  };
  const runCancel = async () => {
    if (!cancelling) return;
    setError(null);
    try {
      await action.mutateAsync({ id: cancelling.id, action: 'cancel' });
      onSaved(
        cancelling.method === 'INVOICE'
          ? 'Invoice canceled (voided). It can no longer be paid.'
          : 'Payment link canceled. It no longer works.',
      );
      setCancelling(null);
    } catch (e) {
      setError(errorMessage(e));
      setCancelling(null);
    }
  };
  const copy = async (r: PaymentRequestDto) => {
    try {
      await navigator.clipboard.writeText(r.payUrl);
      onSaved('Link copied.');
    } catch {
      setError(`Copy this link: ${r.payUrl}`);
    }
  };

  const columns: Column<PaymentRequestDto>[] = [
    {
      key: 'what',
      header: 'Request',
      primary: true,
      cell: (r) => (
        <span className="flex flex-col">
          <span className="font-bold">
            {r.method === 'LINK' ? 'Payment link' : 'Invoice'} · {r.planName}
          </span>
          <span className="text-xs text-muted">
            {r.interval === 'YEAR' ? 'Yearly' : 'Monthly'} ·{' '}
            {formatMoney(Math.max(0, r.amountMinor - r.discountMinor), r.currency)}
            {r.promoCode ? ` (promo ${r.promoCode})` : ''}
          </span>
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      cell: (r) => {
        const s = statusOf(r);
        return <Badge tone={s.tone}>{s.label}</Badge>;
      },
    },
    {
      key: 'sentTo',
      header: 'Sent to',
      hideOnCard: true,
      cell: (r) => <span className="text-sm break-all">{r.sentTo.join(', ')}</span>,
    },
    {
      key: 'sentAt',
      header: 'Sent',
      cell: (r) => `${formatDate(r.sentAt)}${r.sendCount > 1 ? ` (${r.sendCount}×)` : ''}`,
    },
    {
      key: 'expires',
      header: 'Expires / due',
      cell: (r) =>
        r.status === 'PAID'
          ? `Paid ${formatDate(r.paidAt)}`
          : r.status === 'CANCELLED'
            ? `Canceled ${formatDate(r.cancelledAt)}`
            : `${r.method === 'INVOICE' ? 'Due' : 'Until'} ${formatDate(r.expiresAt)}`,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (r) => (
        <span className="flex flex-wrap justify-end gap-1">
          <Button
            size="sm"
            variant="ghost"
            icon={Copy}
            aria-label="Copy payment link"
            onClick={() => void copy(r)}
          />
          {OPEN.includes(r.status) ? (
            <>
              <Button
                size="sm"
                variant="secondary"
                icon={RotateCw}
                loading={action.isPending && action.variables?.id === r.id}
                onClick={() => void resend(r)}
              >
                Resend
              </Button>
              <Button
                size="sm"
                variant="ghost"
                icon={X}
                className="text-danger-ink hover:bg-danger-soft"
                onClick={() => setCancelling(r)}
              >
                Cancel
              </Button>
            </>
          ) : null}
        </span>
      ),
    },
  ];

  return (
    <section className="flex flex-col gap-4">
      <SectionHeader
        title="Payment requests"
        action={
          <span className="flex flex-wrap gap-2">
            <Button size="sm" icon={Link2} onClick={() => setSending('LINK')}>
              Send payment link
            </Button>
            <Button
              size="sm"
              variant="secondary"
              icon={FileText}
              onClick={() => setSending('INVOICE')}
            >
              Send invoice
            </Button>
          </span>
        }
      />
      {list.data?.providerMode === 'mock' ? (
        <Banner tone="warning">
          Test mode: links open the payment simulator and invoices are simulated (no Stripe).
        </Banner>
      ) : null}
      {error ? (
        <Banner tone="danger" onDismiss={() => setError(null)}>
          {error}
        </Banner>
      ) : null}
      <DataTable
        caption="Payment requests"
        columns={columns}
        rows={list.data?.requests}
        rowKey={(r) => r.id}
        isLoading={list.isLoading}
        error={list.error}
        onRetry={() => void list.refetch()}
        empty={{
          title: 'Nothing sent yet',
          message:
            'Send a payment link or an invoice. Paying it activates the plan automatically, with nothing to do here.',
        }}
      />
      {sending ? (
        <SendDialog
          target={target}
          method={sending}
          recipients={list.data?.recipients ?? []}
          onClose={() => setSending(null)}
          onSaved={onSaved}
        />
      ) : null}
      {cancelling ? (
        <ConfirmDialog
          open
          title={cancelling.method === 'INVOICE' ? 'Cancel this invoice?' : 'Cancel this link?'}
          message={
            cancelling.method === 'INVOICE'
              ? 'The invoice is voided and can no longer be paid. The recipients are not emailed.'
              : 'The link stops working straight away. The recipients are not emailed.'
          }
          confirmLabel="Cancel it"
          tone="danger"
          loading={action.isPending}
          onConfirm={() => void runCancel()}
          onCancel={() => setCancelling(null)}
        />
      ) : null}
    </section>
  );
}

function SendDialog({
  target,
  method,
  recipients,
  onClose,
  onSaved,
}: {
  target: PaymentTarget;
  method: PaymentRequestMethod;
  recipients: string[];
  onClose: () => void;
  onSaved: (m: string) => void;
}) {
  const plans = useTargetPlans(target);
  const promos = usePromoCodes();
  const send = useSendPaymentRequest(target);
  const [planCode, setPlanCode] = useState('');
  const [interval, setBillingInterval] = useState<BillingInterval>('MONTH');
  const [promoCode, setPromoCode] = useState('');
  // Parents' links: the plain payment-link email, or the finish-your-checkout reminder.
  const [emailStyle, setEmailStyle] = useState<'standard' | 'checkout-reminder'>('standard');
  const reminder = method === 'LINK' && emailStyle === 'checkout-reminder';
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  const available = (plans.data ?? []).filter((p) => !p.isFree && p.audience === 'PARENT');
  const plan = available.find((p) => p.code === planCode);
  const price = plan?.prices.find((p) => p.interval === interval);
  const promo = (promos.data ?? []).find((p) => p.code === promoCode);
  const mismatch =
    promo && plan && price
      ? promoMismatch(promo, { planCode: plan.code, interval, currency: price.currency })
      : null;
  const discount = promo && price && !mismatch ? promoDiscountMinor(promo, price.amountMinor) : 0;
  const [now] = useState(() => Date.now());
  const livePromos = (promos.data ?? []).filter(
    (p) =>
      p.isActive &&
      (!p.expiresAt || Date.parse(p.expiresAt) > now) &&
      (!p.startsAt || Date.parse(p.startsAt) <= now),
  );

  const submit = async () => {
    setError(null);
    const e: Record<string, string> = {};
    if (!planCode) e.planCode = 'Choose a plan';
    else if (!price)
      e.planCode = `No ${interval === 'YEAR' ? 'yearly' : 'monthly'} price for this plan`;
    if (mismatch) e.promoCode = mismatch;
    if (reminder && !promoCode) e.promoCode = 'Choose the promo code the reminder offers';
    setErrors(e);
    if (Object.keys(e).length) return;
    try {
      const dto = await send.mutateAsync({
        method,
        planCode,
        interval,
        ...(promoCode ? { promoCode } : {}),
        ...(reminder ? { email: 'checkout-reminder' as const } : {}),
      });
      onSaved(
        `${reminder ? 'Checkout reminder with a payment link' : method === 'LINK' ? 'Payment link' : 'Invoice'} sent to ${dto.recipients.join(', ')}.`,
      );
      onClose();
    } catch (err) {
      setErrors(fieldErrors(err));
      setError(errorMessage(err));
    }
  };

  return (
    <Dialog
      open
      onClose={onClose}
      size="lg"
      title={method === 'LINK' ? 'Send a payment link' : 'Send an invoice'}
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            loading={send.isPending}
            disabled={!recipients.length}
            onClick={() => void submit()}
          >
            {method === 'LINK' ? 'Send link' : 'Send invoice'}
          </Button>
        </>
      }
    >
      <p className="text-sm text-ink-secondary">
        {method === 'LINK'
          ? 'They get an email with a button to pay online by card. The link works for 14 days and the plan starts as soon as they pay.'
          : `They get a one-off invoice for one ${interval === 'YEAR' ? 'year' : 'month'}, due in 7 days, with a link to pay online and a PDF. The plan starts the day it is paid and doesn’t renew.`}
      </p>
      {plans.error ? <Banner tone="danger">{errorMessage(plans.error)}</Banner> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Plan"
          required
          placeholder={plans.isPending ? 'Loading plans…' : 'Choose a plan'}
          disabled={!plans.data}
          value={planCode}
          onChange={(e) => setPlanCode(e.target.value)}
          options={available.map((p) => {
            const pr = p.prices.find((x) => x.interval === interval);
            return {
              value: p.code,
              label: pr
                ? `${p.name} · ${formatMoney(pr.amountMinor, pr.currency)} / ${interval === 'YEAR' ? 'year' : 'month'}`
                : p.name,
            };
          })}
          error={errors.planCode}
        />
        <Select
          label="Billing"
          value={interval}
          onChange={(e) => setBillingInterval(e.target.value as BillingInterval)}
          options={[
            { value: 'MONTH', label: 'Monthly' },
            { value: 'YEAR', label: 'Yearly' },
          ]}
        />
        <Select
          label="Promo code (optional)"
          placeholder="No promo code"
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value)}
          options={livePromos.map((p) => ({
            value: p.code,
            label:
              p.discountType === 'PERCENT'
                ? `${p.code} · ${p.percentOff}% off`
                : `${p.code} · ${formatMoney(p.amountOffMinor ?? 0, p.currency ?? 'USD')} off`,
          }))}
          error={errors.promoCode ?? mismatch ?? undefined}
        />
        <div className="flex flex-col justify-end text-sm">
          {price ? (
            <p>
              To pay:{' '}
              <strong>
                {formatMoney(Math.max(0, price.amountMinor - discount), price.currency)}
              </strong>
              {discount ? (
                <span className="text-muted">
                  {' '}
                  (instead of {formatMoney(price.amountMinor, price.currency)})
                </span>
              ) : null}
            </p>
          ) : null}
        </div>
      </div>
      {method === 'LINK' ? (
        <Select
          label="Email"
          value={emailStyle}
          onChange={(e) => setEmailStyle(e.target.value as 'standard' | 'checkout-reminder')}
          options={[
            { value: 'standard', label: 'Payment link email' },
            {
              value: 'checkout-reminder',
              label: 'Checkout reminder: the offer, the price before and after, and the link',
            },
          ]}
          hint={
            reminder
              ? 'For a parent who started checkout and didn’t finish. Needs a promo code, and only goes to parents who agreed to offers and tips emails.'
              : undefined
          }
        />
      ) : null}
      <div className="flex flex-col gap-1">
        <p className="text-sm font-bold">Email goes to</p>
        {recipients.length ? (
          <ul className="list-disc pl-5 text-sm break-all">
            {recipients.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        ) : (
          <Banner tone="warning">This account can’t receive emails.</Banner>
        )}
      </div>
      {error ? <Banner tone="danger">{error}</Banner> : null}
    </Dialog>
  );
}
