'use client';

import { ArrowLeft, Gift, Undo2, XCircle } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import type { AdminUserBillingDto } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  Card,
  ConfirmDialog,
  Dialog,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
  SectionHeader,
  Select,
  TextField,
} from '@/components/ui';
import {
  SUBSCRIPTION_STATUS,
  featureLabel,
  formatMoney,
  paymentStatusTone,
  titleCase,
} from '@/features/billing/format';
import { errorMessage, fieldErrors } from '@/lib/api';
import { PaymentRequestsPanel } from '../billing/payment-requests-panel';
import { useTargetPlans, useUserBilling, useUserBillingActions } from '../billing/hooks';
import { FlashBanner, Meta } from '../components/admin-ui';
import { DataTable, type Column } from '../components/data-table';
import { useFlash } from '../hooks/use-editor-guards';
import { formatDate } from '../lib/format';

const PROVIDER_LABEL: Record<string, string> = {
  STRIPE: 'Stripe',
  MOCK: 'Test mode',
  MANUAL: 'Manual',
  INVOICE: 'Paid by invoice',
  APPLE_IAP: 'App Store',
  GOOGLE_PLAY: 'Google Play',
};

/** /admin/users/[id] – one account's plan, payments, hand-given plan and payment requests. */
export function UserBillingScreen() {
  const { id } = useParams<{ id: string }>();
  const billing = useUserBilling(id);
  const { flash, success, clear } = useFlash();
  const d = billing.data;

  return (
    <Page width="wide">
      <Link
        href="/admin/users"
        className="inline-flex min-h-11 items-center gap-1 self-start text-sm font-bold text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden /> Users
      </Link>
      {billing.error && !d ? (
        <ErrorState error={billing.error} onRetry={() => void billing.refetch()} />
      ) : !d ? (
        <LoadingState />
      ) : (
        <>
          <PageHeader
            eyebrow={d.user.isParent ? 'Parent account' : 'Account'}
            title={d.user.name ?? d.user.email}
            subtitle={`${d.user.email} · ${d.user.country?.name ?? 'No country'} · joined ${formatDate(d.user.createdAt)}`}
          />
          <FlashBanner flash={flash} onDismiss={clear} />
          {d.user.isParent ? (
            <>
              <SubscriptionPanel data={d} onSaved={success} />
              <PaymentRequestsPanel
                target={{ kind: 'PARENT', id: d.user.id, countryCode: d.user.country?.code }}
                onSaved={success}
              />
            </>
          ) : (
            <Banner tone="info">
              This is a staff account. Plans and payments are only for parent accounts.
            </Banner>
          )}
        </>
      )}
    </Page>
  );
}

function SubscriptionPanel({
  data,
  onSaved,
}: {
  data: AdminUserBillingDto;
  onSaved: (m: string) => void;
}) {
  const { overview: o } = data;
  const sub = o.subscription;
  const actions = useUserBillingActions(data.user.id);
  const [granting, setGranting] = useState(false);
  const [confirm, setConfirm] = useState<'revoke' | 'cancel' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = async () => {
    setError(null);
    try {
      if (confirm === 'revoke') {
        await actions.revoke.mutateAsync();
        onSaved('Hand-given plan taken back.');
      } else if (confirm === 'cancel') {
        await actions.cancel.mutateAsync();
        onSaved('Subscription set to end at the end of the paid period.');
      }
    } catch (e) {
      setError(errorMessage(e));
    }
    setConfirm(null);
  };

  const payments: Column<AdminUserBillingDto['overview']['payments'][number]>[] = [
    { key: 'date', header: 'Date', primary: true, cell: (p) => formatDate(p.createdAt) },
    { key: 'amount', header: 'Amount', cell: (p) => formatMoney(p.amountMinor, p.currency) },
    {
      key: 'status',
      header: 'Status',
      cell: (p) => <Badge tone={paymentStatusTone(p.status)}>{titleCase(p.status)}</Badge>,
    },
  ];

  return (
    <section className="flex flex-col gap-4">
      <SectionHeader
        title="Subscription"
        action={
          <span className="flex flex-wrap gap-2">
            <Button size="sm" variant="secondary" icon={Gift} onClick={() => setGranting(true)}>
              Give a plan by hand
            </Button>
            {o.adminGrant ? (
              <Button size="sm" variant="ghost" icon={Undo2} onClick={() => setConfirm('revoke')}>
                Take back
              </Button>
            ) : null}
            {data.canCancelSubscription ? (
              <Button
                size="sm"
                variant="ghost"
                icon={XCircle}
                className="text-danger-ink hover:bg-danger-soft"
                onClick={() => setConfirm('cancel')}
              >
                Cancel at period end
              </Button>
            ) : null}
          </span>
        }
      />
      {error ? (
        <Banner tone="danger" onDismiss={() => setError(null)}>
          {error}
        </Banner>
      ) : null}
      <Card className="flex flex-col gap-5">
        <dl className="grid gap-4 sm:grid-cols-4">
          <Meta label="Plan">
            {sub ? (
              <span className="flex flex-col gap-1">
                <span className="font-bold">{sub.plan.name}</span>
                <span className="text-xs text-muted">
                  {sub.interval === 'YEAR' ? 'Yearly' : 'Monthly'} ·{' '}
                  {PROVIDER_LABEL[sub.provider] ?? sub.provider}
                </span>
              </span>
            ) : (
              'Free'
            )}
          </Meta>
          <Meta label="Status">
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
            ) : (
              <span className="text-muted">No subscription</span>
            )}
          </Meta>
          <Meta label={sub?.cancelAtPeriodEnd ? 'Ends' : 'Renews'}>
            {sub?.currentPeriodEnd ? formatDate(sub.currentPeriodEnd) : '–'}
          </Meta>
          <Meta label="Given by hand">
            {o.adminGrant ? (
              <span className="flex flex-col">
                <span className="font-bold">{o.adminGrant.plan.name}</span>
                <span className="text-xs text-muted">
                  until {o.adminGrant.validUntil ? formatDate(o.adminGrant.validUntil) : 'no end'}
                </span>
              </span>
            ) : (
              '–'
            )}
          </Meta>
        </dl>
        <div className="flex flex-col gap-2 border-t border-border pt-4">
          <h3 className="text-sm font-bold text-muted">Features in force</h3>
          {o.entitlements.length ? (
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
            <p className="text-sm text-ink-secondary">Free-plan features only.</p>
          )}
        </div>
      </Card>
      <DataTable
        caption="Payment history"
        columns={payments}
        rows={o.payments}
        rowKey={(p) => p.id}
        empty={{ title: 'No payments yet', message: 'Payments appear here once made.' }}
      />
      {granting ? (
        <GrantDialog data={data} onClose={() => setGranting(false)} onSaved={onSaved} />
      ) : null}
      {confirm ? (
        <ConfirmDialog
          open
          title={confirm === 'revoke' ? 'Take back the hand-given plan?' : 'Cancel at period end?'}
          message={
            confirm === 'revoke'
              ? 'The features it gave stop straight away. Anything paid for is not affected.'
              : `The subscription won’t renew. ${data.user.name ?? 'The parent'} keeps everything until ${formatDate(sub?.currentPeriodEnd)}.`
          }
          confirmLabel={confirm === 'revoke' ? 'Take back' : 'Cancel at period end'}
          tone="danger"
          loading={actions.revoke.isPending || actions.cancel.isPending}
          onConfirm={() => void run()}
          onCancel={() => setConfirm(null)}
        />
      ) : null}
    </section>
  );
}

function GrantDialog({
  data,
  onClose,
  onSaved,
}: {
  data: AdminUserBillingDto;
  onClose: () => void;
  onSaved: (m: string) => void;
}) {
  const plans = useTargetPlans({
    kind: 'PARENT',
    id: data.user.id,
    countryCode: data.user.country?.code,
  });
  const { grant } = useUserBillingActions(data.user.id);
  const [planCode, setPlanCode] = useState('PREMIUM');
  // Default: a month from today.
  const [until, setUntil] = useState(() =>
    new Date(Date.now() + 30 * 86_400_000).toISOString().slice(0, 10),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const available = (plans.data ?? []).filter((p) => !p.isFree);

  const save = async () => {
    setError(null);
    try {
      await grant.mutateAsync({ planCode, until });
      onSaved(`Plan given until ${formatDate(`${until}T00:00:00Z`)}.`);
      onClose();
    } catch (e) {
      setErrors(fieldErrors(e));
      setError(errorMessage(e));
    }
  };

  return (
    <Dialog
      open
      onClose={onClose}
      title="Give a plan by hand"
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button loading={grant.isPending} onClick={() => void save()}>
            Give plan
          </Button>
        </>
      }
    >
      <p className="text-sm text-ink-secondary">
        Free of charge, with no payment. The plan’s features (and child-profile limit) apply until
        the end of the last day, then stop by themselves. It replaces any earlier hand-given plan.
      </p>
      <Select
        label="Plan"
        value={planCode}
        disabled={!plans.data}
        onChange={(e) => setPlanCode(e.target.value)}
        options={available.map((p) => ({ value: p.code, label: p.name }))}
        error={errors.planCode}
      />
      <TextField
        label="Last day"
        type="date"
        value={until}
        onChange={(e) => setUntil(e.target.value)}
        error={errors.until}
        hint="Access ends at the end of this day (UTC)."
      />
      {error ? <Banner tone="danger">{error}</Banner> : null}
    </Dialog>
  );
}
