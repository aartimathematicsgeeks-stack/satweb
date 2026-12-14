'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Copy, RotateCw, Send, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type { BillingInterval, ParentInviteStatus } from '@/shared/constants';
import type { ParentInviteDto, ParentInvitesDto } from '@/shared/types';
import { adminParentInviteSchema, type AdminParentInviteInput } from '@/shared/validation';
import {
  Badge,
  Banner,
  Button,
  ConfirmDialog,
  Dialog,
  SectionHeader,
  Select,
  TextField,
  type BadgeTone,
} from '@/components/ui';
import { formatMoney } from '@/features/billing/format';
import { api, ApiError, errorMessage, fieldErrors } from '@/lib/api';
import { usePromoCodes, useTargetPlans } from '../billing/hooks';
import { DataTable, type Column } from '../components/data-table';
import { formatDate } from '../lib/format';

const KEY = ['admin', 'parent-invites'] as const;
const STATUS: Record<ParentInviteStatus, { label: string; tone: BadgeTone }> = {
  PENDING: { label: 'Pending', tone: 'info' },
  ACCEPTED: { label: 'Accepted', tone: 'success' },
  EXPIRED: { label: 'Expired', tone: 'warning' },
  CANCELLED: { label: 'Canceled', tone: 'neutral' },
};
const OPEN: ParentInviteStatus[] = ['PENDING', 'EXPIRED'];

export function useParentInvites() {
  return useQuery({ queryKey: KEY, queryFn: () => api.admin.parentInvites.list() });
}

function useParentInviteMutations() {
  const qc = useQueryClient();
  const set = (dto: ParentInvitesDto) => qc.setQueryData(KEY, dto);
  return {
    create: useMutation({
      mutationFn: (body: AdminParentInviteInput) => api.admin.parentInvites.create(body),
      onSuccess: set,
    }),
    action: useMutation({
      mutationFn: ({ id, action }: { id: string; action: 'resend' | 'cancel' }) =>
        action === 'resend'
          ? api.admin.parentInvites.resend(id)
          : api.admin.parentInvites.cancel(id),
      onSuccess: set,
    }),
  };
}

export function arrangementLabel(a: ParentInviteDto['arrangement']): string {
  if (a.kind === 'GRANT') return `${a.planName} given until ${formatDate(a.until)}`;
  if (a.kind === 'PAYMENT_LINK')
    return `Payment link: ${a.planName}, ${a.interval === 'YEAR' ? 'yearly' : 'monthly'}${a.promoCode ? ` (promo ${a.promoCode})` : ''}`;
  return 'No plan arranged';
}

/** Admin → Users → Parent invitations: who was invited, where each stands, resend / cancel / copy. */
export function ParentInvitesPanel({ onSaved }: { onSaved: (m: string) => void }) {
  const list = useParentInvites();
  const { action } = useParentInviteMutations();
  const [cancelling, setCancelling] = useState<ParentInviteDto | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resend = async (r: ParentInviteDto) => {
    setError(null);
    try {
      await action.mutateAsync({ id: r.id, action: 'resend' });
      onSaved(`Invitation sent again to ${r.email}. It works for another 14 days.`);
    } catch (e) {
      setError(errorMessage(e));
    }
  };
  const runCancel = async () => {
    if (!cancelling) return;
    setError(null);
    try {
      await action.mutateAsync({ id: cancelling.id, action: 'cancel' });
      onSaved(`Invitation to ${cancelling.email} canceled. The link no longer works.`);
    } catch (e) {
      setError(errorMessage(e));
    }
    setCancelling(null);
  };
  const copy = async (r: ParentInviteDto) => {
    try {
      await navigator.clipboard.writeText(r.url);
      onSaved('Invitation link copied.');
    } catch {
      setError(`Copy this link: ${r.url}`);
    }
  };

  const columns: Column<ParentInviteDto>[] = [
    {
      key: 'who',
      header: 'Sent to',
      primary: true,
      cell: (r) => (
        <span className="flex flex-col">
          <span className="font-bold break-all">{r.email}</span>
          <span className="text-xs text-muted">{r.name ?? 'No name given'}</span>
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      cell: (r) =>
        r.status === 'ACCEPTED' && r.acceptedUserId ? (
          <Link href={`/admin/users/${r.acceptedUserId}`} className="hover:underline">
            <Badge tone={STATUS[r.status].tone}>{STATUS[r.status].label}</Badge>
          </Link>
        ) : (
          <Badge tone={STATUS[r.status].tone}>{STATUS[r.status].label}</Badge>
        ),
    },
    {
      key: 'arrangement',
      header: 'Arrangement',
      cell: (r) => <span className="text-sm">{arrangementLabel(r.arrangement)}</span>,
    },
    {
      key: 'sentAt',
      header: 'Sent',
      cell: (r) => `${formatDate(r.sentAt)}${r.sendCount > 1 ? ` (${r.sendCount}×)` : ''}`,
    },
    {
      key: 'expires',
      header: 'Expires',
      cell: (r) =>
        r.status === 'ACCEPTED'
          ? `Accepted ${formatDate(r.acceptedAt)}`
          : r.status === 'CANCELLED'
            ? `Canceled ${formatDate(r.cancelledAt)}`
            : formatDate(r.expiresAt),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (r) => (
        <span className="flex flex-wrap justify-end gap-1">
          {OPEN.includes(r.status) ? (
            <>
              <Button
                size="sm"
                variant="ghost"
                icon={Copy}
                aria-label={`Copy invitation link for ${r.email}`}
                onClick={() => void copy(r)}
              />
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
      <SectionHeader title="Parent invitations" />
      {error ? (
        <Banner tone="danger" onDismiss={() => setError(null)}>
          {error}
        </Banner>
      ) : null}
      <DataTable
        caption="Parent invitations"
        columns={columns}
        rows={list.data?.invites}
        rowKey={(r) => r.id}
        isLoading={list.isLoading}
        error={list.error}
        onRetry={() => void list.refetch()}
        empty={{
          title: 'No invitations yet',
          message:
            'Invite a parent by email. They create the account themselves, and anything you arrange starts when they finish.',
        }}
      />
      {cancelling ? (
        <ConfirmDialog
          open
          title="Cancel this invitation?"
          message={`The link sent to ${cancelling.email} stops working straight away. They are not emailed.`}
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

type Arrangement = 'NONE' | 'GRANT' | 'PAYMENT_LINK';

/** Invite parent: email, optional name, and (with billing access) a plan arranged for the family. */
export function InviteParentDialog({
  canBill,
  onClose,
  onSaved,
}: {
  canBill: boolean;
  onClose: () => void;
  onSaved: (m: string) => void;
}) {
  const { create } = useParentInviteMutations();
  const plans = useTargetPlans({ kind: 'PARENT', id: 'invite', countryCode: undefined });
  const promos = usePromoCodes(canBill);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [kind, setKind] = useState<Arrangement>('NONE');
  const [planCode, setPlanCode] = useState('PREMIUM');
  const [until, setUntil] = useState(() =>
    new Date(Date.now() + 30 * 86_400_000).toISOString().slice(0, 10),
  );
  const [interval, setBillingInterval] = useState<BillingInterval>('MONTH');
  const [promoCode, setPromoCode] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [existingUser, setExistingUser] = useState<string | null>(null);
  const [now] = useState(() => Date.now());

  const available = (plans.data ?? []).filter((p) => !p.isFree && p.audience === 'PARENT');
  const livePromos = canBill
    ? (promos.data ?? []).filter(
        (p) =>
          p.isActive &&
          (!p.expiresAt || Date.parse(p.expiresAt) > now) &&
          (!p.startsAt || Date.parse(p.startsAt) <= now),
      )
    : [];

  const submit = async () => {
    setError(null);
    setExistingUser(null);
    const arrangement =
      kind === 'GRANT'
        ? { kind, planCode, until }
        : kind === 'PAYMENT_LINK'
          ? { kind, planCode, interval, ...(promoCode ? { promoCode } : {}) }
          : { kind };
    const parsed = adminParentInviteSchema.safeParse({
      email: email.trim(),
      ...(name.trim() ? { name: name.trim() } : {}),
      arrangement,
    });
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const i of parsed.error.issues) {
        const key = i.path.join('.');
        e[key] ??=
          key === 'email'
            ? 'Enter a valid email address'
            : key === 'name'
              ? 'Use 2 to 80 characters, or leave it empty'
              : i.message;
      }
      setErrors(e);
      return;
    }
    setErrors({});
    try {
      await create.mutateAsync(parsed.data);
      onSaved(`Invitation sent to ${parsed.data.email}.`);
      onClose();
    } catch (e) {
      setErrors(fieldErrors(e));
      setError(errorMessage(e));
      const details = e instanceof ApiError ? (e.details as { userId?: unknown } | null) : null;
      if (details && typeof details.userId === 'string') setExistingUser(details.userId);
    }
  };

  return (
    <Dialog
      open
      onClose={onClose}
      size="lg"
      title="Invite a parent"
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button icon={Send} loading={create.isPending} onClick={() => void submit()}>
            Send invitation
          </Button>
        </>
      }
    >
      <p className="text-sm text-ink-secondary">
        They get an email with a link to create their own parent account (a password, or Google with
        this address). Nothing is created until they finish and give consent. The link works for 14
        days.
      </p>
      <form
        className="flex flex-col gap-4"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Email"
            type="email"
            required
            autoComplete="off"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
          <TextField
            label="Name (optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
            hint="Used to greet them in the email."
          />
        </div>
        <Select
          label="Plan for the family"
          value={kind}
          onChange={(e) => setKind(e.target.value as Arrangement)}
          options={[
            { value: 'NONE', label: 'Nothing arranged (free account)' },
            ...(canBill
              ? [
                  { value: 'GRANT', label: 'Give a plan until a date (free of charge)' },
                  { value: 'PAYMENT_LINK', label: 'Payment link after sign-up' },
                ]
              : []),
          ]}
          hint={canBill ? undefined : 'Arranging a plan needs billing access.'}
        />
        {kind !== 'NONE' ? (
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
                  label:
                    kind === 'PAYMENT_LINK' && pr
                      ? `${p.name} · ${formatMoney(pr.amountMinor, pr.currency)} / ${interval === 'YEAR' ? 'year' : 'month'}`
                      : p.name,
                };
              })}
              error={errors['arrangement.planCode']}
            />
            {kind === 'GRANT' ? (
              <TextField
                label="Last day"
                type="date"
                value={until}
                onChange={(e) => setUntil(e.target.value)}
                error={errors['arrangement.until']}
                hint="Starts when they finish sign-up; ends at the end of this day (UTC)."
              />
            ) : (
              <>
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
                  error={errors['arrangement.promoCode']}
                />
                <p className="self-end text-sm text-muted">
                  Priced for their country when they sign up. They go straight to the payment page;
                  no second email is sent.
                </p>
              </>
            )}
          </div>
        ) : null}
        <button type="submit" className="sr-only">
          Send invitation
        </button>
      </form>
      {error ? (
        <Banner tone="danger">
          {error}
          {existingUser ? (
            <>
              {' '}
              <Link
                href={`/admin/users/${existingUser}`}
                className="font-bold underline"
                onClick={onClose}
              >
                Open their page
              </Link>
            </>
          ) : null}
        </Banner>
      ) : null}
    </Dialog>
  );
}
