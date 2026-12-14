'use client';

import { Pencil, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BillingInterval, type PlanAudience } from '@/shared/constants';
import { currencyDecimals, toMajor, toMinor } from '@/shared/billing/promo';
import type { CountryDto, PlanDto, PlanPriceDto } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  ConfirmDialog,
  Dialog,
  Page,
  PageHeader,
  TextField,
} from '@/components/ui';
import { formatMoney } from '@/features/billing/format';
import { errorMessage, fieldErrors } from '@/lib/api';
import { FlashBanner } from '../components/admin-ui';
import { DataTable, type Column } from '../components/data-table';
import { useCatalog } from '../hooks/use-academics';
import { useFlash, useResetOnHide } from '../hooks/use-editor-guards';
import { usePlans, useSetPrices } from '../hooks/use-ops';

const INTERVALS = [BillingInterval.MONTH, BillingInterval.YEAR] as const;
type Interval = (typeof INTERVALS)[number];
const intervalsFor = (_audience: PlanAudience): readonly Interval[] => INTERVALS;

/** A pricing row: the default prices, or one country. */
interface PriceRow {
  key: string;
  country: CountryDto | null;
  /** Prices set for exactly this row (not inherited from the default). */
  own: PlanPriceDto[];
}

function priceFor(plan: PlanDto, countryId: string | null, interval: BillingInterval) {
  return plan.prices.find((p) => (p.countryId ?? null) === countryId && p.interval === interval);
}

/** /admin/pricing — every plan's price per country, editable by billing managers. */
export function PricingScreen() {
  const plans = usePlans();
  const catalog = useCatalog();
  const [editing, setEditing] = useState<PriceRow | null>(null);
  const [removing, setRemoving] = useState<PriceRow | null>(null);
  const [removeError, setRemoveError] = useState<string | null>(null);
  const audience: PlanAudience = 'PARENT';
  const setPrices = useSetPrices();
  const { flash, success, clear } = useFlash();
  useResetOnHide(() => {
    setEditing(null);
    setRemoving(null);
  });
  const intervals = intervalsFor(audience);

  const paid = useMemo(
    () => (plans.data ?? []).filter((p) => !p.isFree && p.audience === audience),
    [plans.data, audience],
  );
  const rows = useMemo<PriceRow[] | undefined>(() => {
    if (!plans.data || !catalog.data) return undefined;
    const ownOf = (countryId: string | null) =>
      paid.flatMap((p) => p.prices.filter((pr) => (pr.countryId ?? null) === countryId));
    const countries = [...catalog.data.countries].sort((a, b) => a.name.localeCompare(b.name));
    return [
      { key: 'default', country: null, own: ownOf(null) },
      ...countries.map((c) => ({ key: c.id, country: c, own: ownOf(c.id) })),
    ];
  }, [plans.data, catalog.data, paid]);

  const columns: Column<PriceRow>[] = [
    {
      key: 'country',
      header: 'Country',
      primary: true,
      cell: (r) =>
        r.country ? (
          <span className="flex flex-wrap items-center gap-2">
            {r.country.name}
            {r.own.length ? null : <Badge tone="neutral">Uses default</Badge>}
          </span>
        ) : (
          <span className="flex flex-wrap items-center gap-2">
            Default <Badge tone="primary">All other countries</Badge>
          </span>
        ),
    },
    ...paid.flatMap((plan) =>
      intervals.map((interval): Column<PriceRow> => ({
        key: `${plan.id}-${interval}`,
        header: `${plan.name} / ${interval === 'MONTH' ? 'month' : 'year'}`,
        align: 'right',
        cell: (r) => {
          const own = priceFor(plan, r.country?.id ?? null, interval);
          const shown = own ?? priceFor(plan, null, interval);
          if (!shown) return <span className="text-muted">Not set</span>;
          return (
            <span className={own ? 'font-semibold' : 'text-muted'}>
              {formatMoney(shown.amountMinor, shown.currency)}
            </span>
          );
        },
      })),
    ),
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (r) => (
        <span className="flex justify-end gap-1">
          <Button size="sm" variant="secondary" icon={Pencil} onClick={() => setEditing(r)}>
            {r.own.length || !r.country ? 'Edit' : 'Set local prices'}
          </Button>
          {r.country && r.own.length ? (
            <Button
              size="sm"
              variant="ghost"
              icon={Trash2}
              className="text-danger-ink hover:bg-danger-soft"
              aria-label={`Remove ${r.country.name} prices`}
              onClick={() => setRemoving(r)}
            />
          ) : null}
        </span>
      ),
    },
  ];

  const runRemove = async () => {
    if (!removing?.country) return;
    setRemoveError(null);
    try {
      await setPrices.mutateAsync({
        countryId: removing.country.id,
        currency: removing.own[0]?.currency ?? 'USD',
        prices: paid.flatMap((p) =>
          intervals.map((interval) => ({ planId: p.id, interval, amountMinor: null })),
        ),
      });
      success(`${removing.country.name} now uses the default prices.`);
      setRemoving(null);
    } catch (e) {
      setRemoveError(errorMessage(e));
    }
  };

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Commercial"
        title="Pricing"
        subtitle="What each plan costs in each country. Countries without their own prices pay the default."
      />
      <FlashBanner flash={flash} onDismiss={clear} />
      <DataTable
        caption="Prices by country"
        columns={columns}
        rows={rows}
        rowKey={(r) => r.key}
        isLoading={plans.isLoading || catalog.isLoading}
        error={plans.error ?? catalog.error}
        onRetry={() => {
          void plans.refetch();
          void catalog.refetch();
        }}
        empty={{ title: 'No paid plans', message: 'Create a paid plan before setting prices.' }}
      />
      <p className="text-sm text-muted">
        New prices apply to new checkouts straight away. Parents already subscribed keep the price
        they signed up at.
      </p>

      {editing ? (
        <EditPricesDialog
          key={editing.key}
          row={editing}
          plans={paid}
          intervals={intervals}
          onClose={() => setEditing(null)}
          onSaved={success}
        />
      ) : null}
      {removing?.country ? (
        <ConfirmDialog
          open
          title={`Remove ${removing.country.name} prices?`}
          message={`Parents in ${removing.country.name} will pay the default prices.`}
          confirmLabel="Remove local prices"
          tone="danger"
          loading={setPrices.isPending}
          onConfirm={() => void runRemove()}
          onCancel={() => {
            setRemoving(null);
            setRemoveError(null);
          }}
        >
          {removeError ? <Banner tone="danger">{removeError}</Banner> : null}
        </ConfirmDialog>
      ) : null}
    </Page>
  );
}

function EditPricesDialog({
  row,
  plans,
  intervals,
  onClose,
  onSaved,
}: {
  row: PriceRow;
  plans: PlanDto[];
  intervals: readonly Interval[];
  onClose: () => void;
  onSaved: (m: string) => void;
}) {
  const countryId = row.country?.id ?? null;
  const [currency, setCurrency] = useState(
    row.own[0]?.currency ?? (row.country ? row.country.currency : 'USD'),
  );
  // Amounts in major units as typed; '' = no price (the country uses the default).
  const [amounts, setAmounts] = useState<Record<string, string>>(() => {
    const out: Record<string, string> = {};
    for (const p of plans)
      for (const interval of intervals) {
        const own = priceFor(p, countryId, interval);
        out[`${p.id}:${interval}`] = own ? String(toMajor(own.amountMinor, own.currency)) : '';
      }
    return out;
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const setPrices = useSetPrices();
  const decimals = currencyDecimals(currency || 'USD');
  const label = row.country ? row.country.name : 'Default prices';

  const save = async () => {
    setError(null);
    const e: Record<string, string> = {};
    const code = currency.trim().toUpperCase();
    if (!/^[A-Z]{3}$/.test(code)) e.currency = 'Use a 3-letter currency code, e.g. USD';
    const prices = plans.flatMap((p) =>
      intervals.map((interval) => {
        const key = `${p.id}:${interval}`;
        const raw = (amounts[key] ?? '').trim();
        if (raw === '') {
          if (!row.country) e[key] = 'Required for the default';
          return { planId: p.id, interval, amountMinor: null };
        }
        const n = Number(raw);
        if (!Number.isFinite(n) || n <= 0) e[key] = 'Enter an amount above 0';
        return {
          planId: p.id,
          interval,
          amountMinor: Number.isFinite(n) ? toMinor(n, code) : null,
        };
      }),
    );
    setErrors(e);
    if (Object.keys(e).length) return;
    try {
      await setPrices.mutateAsync({ countryId, currency: code, prices });
      onSaved(`${label} saved.`);
      onClose();
    } catch (err) {
      const f = fieldErrors(err);
      if (f.currency) setErrors({ currency: f.currency });
      setError(errorMessage(err));
    }
  };

  return (
    <Dialog
      open
      onClose={onClose}
      title={row.country ? `Prices in ${row.country.name}` : 'Default prices'}
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button loading={setPrices.isPending} onClick={() => void save()}>
            Save prices
          </Button>
        </>
      }
    >
      <p className="text-sm text-ink-secondary">
        {row.country
          ? 'Leave a price empty to use the default for that plan and billing period.'
          : 'Charged in every country that has no prices of its own.'}
      </p>
      <TextField
        label="Currency"
        required
        maxLength={3}
        value={currency}
        onChange={(e) => setCurrency(e.target.value.toUpperCase())}
        error={errors.currency}
        hint="3-letter code (e.g. USD, CAD, EUR)."
      />
      {plans.map((p) => (
        <fieldset key={p.id} className="grid gap-3 sm:grid-cols-2">
          <legend className="mb-2 text-sm font-bold">
            {p.name}
            {p.isActive ? null : <span className="font-semibold text-muted"> · inactive</span>}
          </legend>
          {intervals.map((interval) => {
            const key = `${p.id}:${interval}`;
            return (
              <TextField
                key={key}
                label={interval === 'MONTH' ? 'Monthly' : 'Yearly'}
                inputMode="decimal"
                placeholder={row.country ? 'Default' : undefined}
                value={amounts[key] ?? ''}
                onChange={(e) => setAmounts((a) => ({ ...a, [key]: e.target.value }))}
                error={errors[key]}
                hint={
                  decimals === 0 ? 'Whole amount (no decimals)' : `In ${currency || 'currency'}`
                }
              />
            );
          })}
        </fieldset>
      ))}
      {error ? <Banner tone="danger">{error}</Banner> : null}
    </Dialog>
  );
}
