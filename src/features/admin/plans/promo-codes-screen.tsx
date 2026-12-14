'use client';

import { Megaphone, Pencil, Plus, Power, PowerOff, TicketPercent } from 'lucide-react';
import { useState } from 'react';
import { BillingInterval } from '@/shared/constants';
import { promoDurationLabel, toMajor, toMinor } from '@/shared/billing/promo';
import type { PlanDto, PromoCodeDto } from '@/shared/types';
import { promoCodeCreateSchema, promoCodeUpdateSchema } from '@/shared/validation';
import {
  Badge,
  Banner,
  Button,
  ConfirmDialog,
  Dialog,
  Page,
  PageHeader,
  Select,
  Switch,
  TextField,
} from '@/components/ui';
import { formatMoney } from '@/features/billing/format';
import { errorMessage, fieldErrors } from '@/lib/api';
import { CheckList, FlashBanner } from '../components/admin-ui';
import { DataTable, type Column } from '../components/data-table';
import { useCatalog } from '../hooks/use-academics';
import { useFlash, useResetOnHide } from '../hooks/use-editor-guards';
import { useCreatePromoCode, usePlans, usePromoCodes, useUpdatePromoCode } from '../hooks/use-ops';

/** "20% off" / "$10 off". */
export function discountLabel(p: PromoCodeDto): string {
  return p.discountType === 'PERCENT'
    ? `${p.percentOff}% off`
    : `${formatMoney(p.amountOffMinor ?? 0, p.currency ?? 'USD')} off`;
}

function statusOf(p: PromoCodeDto): { label: string; tone: 'success' | 'neutral' | 'warning' } {
  const now = Date.now();
  if (!p.isActive) return { label: 'Inactive', tone: 'neutral' };
  if (p.expiresAt && Date.parse(p.expiresAt) <= now) return { label: 'Expired', tone: 'neutral' };
  if (p.startsAt && Date.parse(p.startsAt) > now) return { label: 'Scheduled', tone: 'warning' };
  if (p.maxRedemptions != null && p.redeemedCount >= p.maxRedemptions)
    return { label: 'Used up', tone: 'neutral' };
  return { label: 'Active', tone: 'success' };
}

/** ISO → value for <input type="datetime-local"> (local time), and back. */
function toLocalInput(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function fromLocalInput(v: string): string | null {
  return v ? new Date(v).toISOString() : null;
}

/** /admin/promo-codes */
export function PromoCodesScreen() {
  const promos = usePromoCodes();
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<PromoCodeDto | null>(null);
  const [toggle, setToggle] = useState<PromoCodeDto | null>(null);
  const [toggleError, setToggleError] = useState<string | null>(null);
  const update = useUpdatePromoCode();
  const { flash, success, error: flashError, clear } = useFlash();
  useResetOnHide(() => {
    setCreating(false);
    setEditing(null);
    setToggle(null);
  });

  const columns: Column<PromoCodeDto>[] = [
    {
      key: 'code',
      header: 'Code',
      primary: true,
      cell: (p) => (
        <span className="flex flex-col">
          <code className="font-bold">{p.code}</code>
          {p.description ? <span className="text-xs text-muted">{p.description}</span> : null}
        </span>
      ),
    },
    {
      key: 'discount',
      header: 'Discount',
      cell: (p) => `${discountLabel(p)} ${promoDurationLabel(p)}`,
    },
    {
      key: 'limits',
      header: 'Applies to',
      cell: (p) =>
        [
          p.planCodes.length ? p.planCodes.join(', ') : 'All plans',
          p.intervals.length === 1 ? (p.intervals[0] === 'YEAR' ? 'yearly' : 'monthly') : null,
          p.countryCodes.length ? p.countryCodes.join(', ') : null,
        ]
          .filter(Boolean)
          .join(' · '),
    },
    {
      key: 'uses',
      header: 'Used',
      align: 'right',
      cell: (p) => (
        <span title={p.pendingCount ? `${p.pendingCount} checkout(s) not paid yet` : undefined}>
          {p.redeemedCount}
          {p.maxRedemptions != null ? ` / ${p.maxRedemptions}` : ''}
        </span>
      ),
    },
    {
      key: 'expires',
      header: 'Expires',
      cell: (p) => (p.expiresAt ? new Date(p.expiresAt).toLocaleDateString() : 'Never'),
    },
    {
      key: 'status',
      header: 'Status',
      cell: (p) => {
        const s = statusOf(p);
        return (
          <span className="flex flex-wrap gap-1">
            <Badge tone={s.tone}>{s.label}</Badge>
            {p.featured ? <Badge tone="warning">On website</Badge> : null}
            {p.allowGifts ? <Badge tone="info">Gifts too</Badge> : null}
          </span>
        );
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (p) => (
        <span className="flex justify-end gap-1">
          <Button size="sm" variant="secondary" icon={Pencil} onClick={() => setEditing(p)}>
            Edit
          </Button>
          <Button
            size="sm"
            variant="ghost"
            icon={Megaphone}
            loading={
              update.isPending &&
              update.variables?.id === p.id &&
              'featured' in (update.variables?.body ?? {})
            }
            onClick={() => void runFeature(p)}
            title={
              p.featured
                ? 'Stop showing this code in the site top bar and on the pricing page'
                : 'Show this code in the site top bar and on the pricing page (replaces any other)'
            }
          >
            {p.featured ? 'Hide from website' : 'Show on website'}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            icon={p.isActive ? PowerOff : Power}
            className={p.isActive ? 'text-danger-ink hover:bg-danger-soft' : undefined}
            onClick={() => setToggle(p)}
          >
            {p.isActive ? 'Deactivate' : 'Activate'}
          </Button>
        </span>
      ),
    },
  ];

  const runFeature = async (p: PromoCodeDto) => {
    clear();
    try {
      await update.mutateAsync({ id: p.id, body: { featured: !p.featured } });
      success(
        p.featured
          ? `${p.code} is no longer shown on the website.`
          : `${p.code} now shows in the site top bar and on the pricing page (while it is active and within its dates).`,
      );
    } catch (e) {
      flashError(errorMessage(e));
    }
  };

  const runToggle = async () => {
    if (!toggle) return;
    setToggleError(null);
    try {
      await update.mutateAsync({ id: toggle.id, body: { isActive: !toggle.isActive } });
      success(`${toggle.code} ${toggle.isActive ? 'deactivated' : 'activated'}.`);
      setToggle(null);
    } catch (e) {
      setToggleError(errorMessage(e));
    }
  };

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Commercial"
        title="Promo codes"
        subtitle="Discount codes parents can enter on the Plan & billing page. Each parent can use a code once."
        actions={
          <Button icon={Plus} onClick={() => setCreating(true)}>
            New promo code
          </Button>
        }
      />
      <FlashBanner flash={flash} onDismiss={clear} />
      <DataTable
        caption="Promo codes"
        columns={columns}
        rows={promos.data}
        rowKey={(p) => p.id}
        isLoading={promos.isLoading}
        error={promos.error}
        onRetry={() => void promos.refetch()}
        empty={{
          title: 'No promo codes yet',
          message: 'Create one to offer a discount at checkout.',
        }}
      />
      <p className="text-sm text-muted">
        “Used” counts paid checkouts. A code’s discount can’t be changed after it’s created; make a
        new code instead.
      </p>

      {creating ? <PromoDialog onClose={() => setCreating(false)} onSaved={success} /> : null}
      {editing ? (
        <PromoDialog
          key={editing.id}
          promo={editing}
          onClose={() => setEditing(null)}
          onSaved={success}
        />
      ) : null}
      {toggle ? (
        <ConfirmDialog
          open
          title={`${toggle.isActive ? 'Deactivate' : 'Activate'} ${toggle.code}?`}
          message={
            toggle.isActive
              ? 'Parents won’t be able to use this code any more. Discounts already given stay.'
              : 'Parents will be able to use this code again (within its dates and limits).'
          }
          confirmLabel={toggle.isActive ? 'Deactivate' : 'Activate'}
          tone={toggle.isActive ? 'danger' : 'primary'}
          loading={update.isPending}
          onConfirm={() => void runToggle()}
          onCancel={() => {
            setToggle(null);
            setToggleError(null);
          }}
        >
          {toggleError ? <Banner tone="danger">{toggleError}</Banner> : null}
        </ConfirmDialog>
      ) : null}
    </Page>
  );
}

/** Create (no `promo`) or edit a promo code. Discount terms are read-only when editing. */
function PromoDialog({
  promo,
  onClose,
  onSaved,
}: {
  promo?: PromoCodeDto;
  onClose: () => void;
  onSaved: (m: string) => void;
}) {
  const plans = usePlans();
  const catalog = useCatalog();
  const create = useCreatePromoCode();
  const update = useUpdatePromoCode();
  const editing = !!promo;
  const [code, setCode] = useState(promo?.code ?? '');
  const [description, setDescription] = useState(promo?.description ?? '');
  const [discountType, setDiscountType] = useState<'PERCENT' | 'FIXED'>(
    promo?.discountType ?? 'PERCENT',
  );
  const [percentOff, setPercentOff] = useState(promo?.percentOff ? String(promo.percentOff) : '');
  const [currency, setCurrency] = useState(promo?.currency ?? 'USD');
  const [amountOff, setAmountOff] = useState(
    promo?.amountOffMinor ? String(toMajor(promo.amountOffMinor, promo.currency ?? 'USD')) : '',
  );
  const [duration, setDuration] = useState<'ONCE' | 'REPEATING' | 'FOREVER'>(
    promo?.duration ?? 'ONCE',
  );
  const [durationMonths, setDurationMonths] = useState(
    promo?.durationMonths ? String(promo.durationMonths) : '3',
  );
  const [planCodes, setPlanCodes] = useState<string[]>(promo?.planCodes ?? []);
  const [intervals, setIntervals] = useState<string[]>(promo?.intervals ?? []);
  const [countryCodes, setCountryCodes] = useState<string[]>(promo?.countryCodes ?? []);
  const [maxRedemptions, setMaxRedemptions] = useState(
    promo?.maxRedemptions ? String(promo.maxRedemptions) : '',
  );
  const [allowGifts, setAllowGifts] = useState(promo?.allowGifts ?? false);
  const [startsAt, setStartsAt] = useState(toLocalInput(promo?.startsAt ?? null));
  const [expiresAt, setExpiresAt] = useState(toLocalInput(promo?.expiresAt ?? null));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  const paidPlans: PlanDto[] = (plans.data ?? []).filter((p) => !p.isFree);
  const countries = [...(catalog.data?.countries ?? [])].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  const intNum = (v: string) => (v.trim() === '' ? null : Number(v));

  const save = async () => {
    setError(null);
    const limits = {
      description: description.trim() || null,
      planCodes,
      intervals: intervals as BillingInterval[],
      countryCodes,
      maxRedemptions: intNum(maxRedemptions),
      allowGifts,
      startsAt: fromLocalInput(startsAt),
      expiresAt: fromLocalInput(expiresAt),
    };
    const parsed = editing
      ? promoCodeUpdateSchema.safeParse(limits)
      : promoCodeCreateSchema.safeParse({
          ...limits,
          code,
          discountType,
          percentOff: discountType === 'PERCENT' ? intNum(percentOff) : null,
          amountOffMinor:
            discountType === 'FIXED' && amountOff.trim()
              ? toMinor(Number(amountOff), currency)
              : null,
          currency: discountType === 'FIXED' ? currency : null,
          duration,
          durationMonths: duration === 'REPEATING' ? intNum(durationMonths) : null,
        });
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const i of parsed.error.issues) e[String(i.path[0])] ??= i.message;
      setErrors(e);
      return;
    }
    setErrors({});
    try {
      if (promo) {
        await update.mutateAsync({ id: promo.id, body: parsed.data });
        onSaved(`${promo.code} saved.`);
      } else {
        const created = await create.mutateAsync(
          parsed.data as Parameters<typeof create.mutateAsync>[0],
        );
        onSaved(`${created.code} created.`);
      }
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
      title={promo ? `Edit ${promo.code}` : 'New promo code'}
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button loading={create.isPending || update.isPending} onClick={() => void save()}>
            {promo ? 'Save changes' : 'Create code'}
          </Button>
        </>
      }
    >
      {promo ? (
        <p className="flex items-center gap-2 text-sm text-ink-secondary">
          <TicketPercent className="size-4 text-primary" aria-hidden />
          <span>
            <strong className="text-ink">{discountLabel(promo)}</strong> {promoDurationLabel(promo)}
            . The discount can’t be changed.
          </span>
        </p>
      ) : (
        <>
          <TextField
            label="Code"
            required
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            error={errors.code}
            hint="What parents type, e.g. WELCOME20. Not case-sensitive."
          />
          <Select
            label="Discount type"
            value={discountType}
            onChange={(e) => setDiscountType(e.target.value as 'PERCENT' | 'FIXED')}
            options={[
              { value: 'PERCENT', label: 'Percentage off' },
              { value: 'FIXED', label: 'Fixed amount off' },
            ]}
          />
          {discountType === 'PERCENT' ? (
            <TextField
              label="Percent off"
              required
              inputMode="numeric"
              value={percentOff}
              onChange={(e) => setPercentOff(e.target.value)}
              error={errors.percentOff}
              hint="1 to 100. 100 makes the payment free."
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField
                label="Currency"
                required
                maxLength={3}
                value={currency}
                onChange={(e) => setCurrency(e.target.value.toUpperCase())}
                error={errors.currency}
                hint="Only prices in this currency get the discount."
              />
              <TextField
                label="Amount off"
                required
                inputMode="decimal"
                value={amountOff}
                onChange={(e) => setAmountOff(e.target.value)}
                error={errors.amountOffMinor}
              />
            </div>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <Select
              label="Discount lasts"
              value={duration}
              onChange={(e) => setDuration(e.target.value as 'ONCE' | 'REPEATING' | 'FOREVER')}
              options={[
                { value: 'ONCE', label: 'First payment only' },
                { value: 'REPEATING', label: 'A number of months' },
                { value: 'FOREVER', label: 'Every payment' },
              ]}
            />
            {duration === 'REPEATING' ? (
              <TextField
                label="Months"
                required
                inputMode="numeric"
                value={durationMonths}
                onChange={(e) => setDurationMonths(e.target.value)}
                error={errors.durationMonths}
                hint="On yearly plans this covers the first payment."
              />
            ) : null}
          </div>
        </>
      )}
      <TextField
        label="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={errors.description}
        hint="Shown to parents when they apply the code."
      />
      <CheckList
        label="Plans"
        options={paidPlans.map((p) => ({ value: p.code, label: p.name }))}
        value={planCodes}
        onChange={setPlanCodes}
        error={errors.planCodes}
        hint="None selected = every paid plan."
      />
      <CheckList
        label="Billing period"
        options={[
          { value: BillingInterval.MONTH, label: 'Monthly' },
          { value: BillingInterval.YEAR, label: 'Yearly' },
        ]}
        value={intervals}
        onChange={setIntervals}
        error={errors.intervals}
        hint="None selected = monthly and yearly."
      />
      <CheckList
        label="Countries"
        options={countries.map((c) => ({ value: c.code, label: c.name }))}
        value={countryCodes}
        onChange={setCountryCodes}
        error={errors.countryCodes}
        hint="None selected = every country (based on the parent’s account country)."
      />
      <TextField
        label="Maximum uses (optional)"
        inputMode="numeric"
        value={maxRedemptions}
        onChange={(e) => setMaxRedemptions(e.target.value)}
        error={errors.maxRedemptions}
        hint="Total paid checkouts across all parents, gifts included. Empty = unlimited."
      />
      <Switch
        label="Can be used on gifts"
        checked={allowGifts}
        onChange={setAllowGifts}
        description="Anyone buying a gift can use it, guests too, and as many times as they like (within the maximum uses). It takes the discount off the gift price once. Plans, billing (a 1-year gift counts as yearly) and countries above still apply."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          label="Starts (optional)"
          type="datetime-local"
          value={startsAt}
          onChange={(e) => setStartsAt(e.target.value)}
          error={errors.startsAt}
        />
        <TextField
          label="Expires (optional)"
          type="datetime-local"
          value={expiresAt}
          onChange={(e) => setExpiresAt(e.target.value)}
          error={errors.expiresAt}
        />
      </div>
      {error ? <Banner tone="danger">{error}</Banner> : null}
    </Dialog>
  );
}
