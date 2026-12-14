'use client';

import {
  AlertTriangle,
  Banknote,
  CalendarClock,
  CircleSlash,
  Coins,
  Receipt,
  RefreshCw,
  RotateCcw,
  TrendingUp,
  Undo2,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import type { RevenueDashboardDto } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  Card,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
  Segmented,
  Select,
  Stat,
} from '@/components/ui';
import { BarChart, ChartCard, DataTable, Donut, Legend, LineChart } from './charts';
import { SERIES, SERIES_1_LIGHT, compactMoney, money, monthLabel, percent } from './format';
import { useRevenue } from './hooks';

const MONTHS = [
  { value: '6', label: '6 months' },
  { value: '12', label: '12 months' },
  { value: '24', label: '24 months' },
] as const;

/** Admin → Revenue: payouts in USD (from Stripe), customers free vs paid, growth, per-currency detail. */
export function RevenueScreen() {
  const [months, setMonths] = useState<'6' | '12' | '24'>('12');
  const q = useRevenue(Number(months));
  return (
    <Page width="wide">
      <PageHeader
        title="Revenue"
        subtitle="Real payments only. Money you receive is shown in US dollars, as Stripe paid it out."
        actions={
          <>
            <Segmented label="Period" options={[...MONTHS]} value={months} onChange={setMonths} />
            <Button
              variant="secondary"
              size="sm"
              icon={RefreshCw}
              loading={q.isFetching}
              onClick={() => void q.refetch()}
            >
              Refresh
            </Button>
          </>
        }
      />
      {q.isPending ? (
        <LoadingState />
      ) : q.isError ? (
        <ErrorState error={q.error} onRetry={() => void q.refetch()} />
      ) : (
        <Dashboard d={q.data} />
      )}
    </Page>
  );
}

function Dashboard({ d }: { d: RevenueDashboardDto }) {
  const cats = d.growth.map((g) => monthLabel(g.month));
  return (
    <div className="flex flex-col gap-8">
      <p className="-mt-4 text-xs text-muted">
        Updated{' '}
        {new Date(d.generatedAt).toLocaleString('en-US', {
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        })}
      </p>
      <Payouts d={d} />
      <Parents d={d} />
      <Growth d={d} cats={cats} />
      <ByCurrency d={d} />
      <Recent d={d} />
      <footer className="flex flex-col gap-1 text-xs text-muted">
        <p>Money figures exclude test-mode payments ({d.testPaymentsExcluded}).</p>
        <p>
          US dollar figures are Stripe’s payouts after currency conversion and fees. Amounts per
          currency are paid invoices.
        </p>
      </footer>
    </div>
  );
}

// ------------------------------------------------------------------ 1–2. payouts in USD

function Payouts({ d }: { d: RevenueDashboardDto }) {
  const s = d.settlement;
  if (!s)
    return (
      <Banner tone="info" title="Stripe isn’t connected">
        Stripe isn’t connected, so payouts in USD can’t be shown. Customer numbers below still work.
      </Banner>
    );
  const c = s.currency;
  const m = (v: number) => money(v, c);
  const hasMoney = s.monthly.some((x) => x.grossMinor || x.refundsMinor);
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-extrabold">Money received ({c})</h2>
      {s.error ? (
        <Banner tone="warning" title="Couldn’t read everything from Stripe">
          {s.error}
        </Banner>
      ) : null}
      <Card className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-7">
        <Stat icon={Wallet} tone="success" value={m(s.thisMonth.netMinor)} label="Net this month" />
        <Stat icon={Banknote} value={m(s.last30Days.netMinor)} label="Net last 30 days" />
        <Stat icon={Coins} value={m(s.period.grossMinor)} label={`Gross, ${d.months} months`} />
        <Stat icon={Receipt} tone="info" value={m(s.period.feeMinor)} label="Stripe fees" />
        <Stat icon={Undo2} tone="warning" value={m(s.period.refundsMinor)} label="Refunds" />
        <Stat icon={TrendingUp} value={m(s.mrrMinor)} label="Monthly recurring (MRR)" />
        <Stat icon={CalendarClock} value={m(s.mrrMinor * 12)} label="Yearly run rate (ARR)" />
      </Card>
      {s.unconverted.length ? (
        <p className="text-sm text-muted">
          Not in MRR yet (no payment in these currencies to take Stripe’s rate from):{' '}
          {s.unconverted.map((u) => `${money(u.mrrMinor, u.currency)} a month`).join(', ')}.
        </p>
      ) : null}
      <ChartCard
        title={`Monthly payouts (${c})`}
        subtitle="Each bar is gross: net received plus Stripe fees."
        empty={hasMoney ? null : 'No payments yet in this period.'}
        legend={
          <Legend
            items={[
              { label: 'Net received', color: SERIES[0] },
              { label: 'Stripe fees', color: SERIES_1_LIGHT },
            ]}
          />
        }
        chart={
          <BarChart
            categories={s.monthly.map((x) => monthLabel(x.month))}
            series={[
              { label: 'Net received', color: SERIES[0], values: s.monthly.map((x) => x.netMinor) },
              {
                label: 'Stripe fees',
                color: SERIES_1_LIGHT,
                values: s.monthly.map((x) => x.feeMinor),
              },
            ]}
            axis={(v) => compactMoney(v, c)}
            value={m}
            title={(i) => monthLabel(s.monthly[i]!.month, true)}
            extra={(i) => [
              { label: 'Gross', value: m(s.monthly[i]!.grossMinor) },
              { label: 'Refunds', value: m(s.monthly[i]!.refundsMinor) },
              { label: 'Payments', value: String(s.monthly[i]!.payments) },
            ]}
          />
        }
        table={
          <DataTable
            head={['Month', 'Gross', 'Fees', 'Refunds', 'Net', 'Payments']}
            rows={s.monthly.map((x) => [
              monthLabel(x.month, true),
              m(x.grossMinor),
              m(x.feeMinor),
              m(x.refundsMinor),
              m(x.netMinor),
              x.payments,
            ])}
          />
        }
      />
      {s.rates.length ? (
        <p className="text-xs text-muted">
          Stripe’s average conversion rates used:{' '}
          {s.rates
            .map((r) => `1 ${r.currency} ≈ ${r.rate.toPrecision(3)} ${c} (${r.payments} payments)`)
            .join(' · ')}
        </p>
      ) : null}
    </section>
  );
}

// ------------------------------------------------------------------ 3. customers

function Parents({ d }: { d: RevenueDashboardDto }) {
  const p = d.parents;
  return (
    <Card className="flex min-w-0 flex-col gap-5">
      <div>
        <h2 className="text-xl font-extrabold">Parents</h2>
        <p className="text-sm text-muted">
          {p.paid} of {p.total} paying ({percent(p.paid, p.total)})
        </p>
      </div>
      <Donut
        centre="parents"
        slices={[
          { label: 'Paid', count: p.paid, color: SERIES[0] },
          { label: 'Free', count: p.free, color: SERIES[1] },
        ]}
      />
      <StatusRow
        items={[
          { icon: CalendarClock, label: 'Trial', value: p.trialing, tone: 'info' },
          { icon: AlertTriangle, label: 'Payment failed', value: p.pastDue, tone: 'danger' },
          { icon: CircleSlash, label: 'Renewal off', value: p.cancelling, tone: 'warning' },
        ]}
      />
      {p.paid ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-bold">Paid plans</h3>
            <Donut
              centre="paid"
              slices={p.byPlan
                .slice(0, 4)
                .map((s, i) => ({ label: s.label, count: s.count, color: SERIES[i]! }))}
            />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-bold">Billing</h3>
            <Donut
              centre="paid"
              slices={p.byInterval
                .slice(0, 4)
                .map((s, i) => ({ label: s.label, count: s.count, color: SERIES[i]! }))}
            />
          </div>
        </div>
      ) : (
        <p className="text-sm text-muted">No paid customers yet.</p>
      )}
    </Card>
  );
}

function StatusRow({
  items,
}: {
  items: {
    icon: typeof AlertTriangle;
    label: string;
    value: number;
    tone: 'info' | 'danger' | 'warning';
  }[];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => (
        <Badge key={i.label} tone={i.value ? i.tone : 'neutral'} icon={i.icon}>
          {i.label}: {i.value}
        </Badge>
      ))}
    </div>
  );
}

// ------------------------------------------------------------------ 4. growth

function Growth({ d, cats }: { d: RevenueDashboardDto; cats: string[] }) {
  const g = d.growth;
  const series = [
    { label: 'New parents', color: SERIES[0], values: g.map((x) => x.newParents) },
    { label: 'New paying parents', color: SERIES[1], values: g.map((x) => x.newPaidParents) },
  ];
  const any = series.some((s) => s.values.some(Boolean));
  const cancels = g.some((x) => x.cancellations);
  return (
    <section className="grid gap-4 xl:grid-cols-3">
      <div className="min-w-0 xl:col-span-2">
        <ChartCard
          title="Growth"
          subtitle="New sign-ups and new paying customers each month."
          empty={any ? null : 'No sign-ups in this period yet.'}
          legend={
            <Legend shape="line" items={series.map((s) => ({ label: s.label, color: s.color }))} />
          }
          chart={
            <LineChart
              categories={cats}
              series={series}
              title={(i) => monthLabel(g[i]!.month, true)}
            />
          }
          table={
            <DataTable
              head={['Month', ...series.map((s) => s.label)]}
              rows={g.map((x) => [monthLabel(x.month, true), x.newParents, x.newPaidParents])}
            />
          }
        />
      </div>
      <ChartCard
        title="Cancellations"
        subtitle="Paid plans canceled by parents."
        empty={cancels ? null : 'No cancellations in this period.'}
        chart={
          <BarChart
            categories={cats}
            series={[
              { label: 'Cancellations', color: SERIES[0], values: g.map((x) => x.cancellations) },
            ]}
            axis={(v) => String(v)}
            value={(v) => String(v)}
            title={(i) => monthLabel(g[i]!.month, true)}
          />
        }
        table={
          <DataTable
            head={['Month', 'Cancellations']}
            rows={g.map((x) => [monthLabel(x.month, true), x.cancellations])}
          />
        }
      />
    </section>
  );
}

// ------------------------------------------------------------------ 5. by original currency

function ByCurrency({ d }: { d: RevenueDashboardDto }) {
  const currencies = d.revenue.map((r) => r.currency);
  const [picked, setPicked] = useState<string | null>(null);
  const currency = picked ?? currencies[0] ?? null;
  const months = d.monthly.filter((m) => m.currency === currency);
  if (!d.revenue.length)
    return (
      <Card>
        <h2 className="text-xl font-extrabold">By currency</h2>
        <p className="mt-2 text-sm text-muted">No paid customers yet.</p>
      </Card>
    );
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-extrabold">By currency charged</h2>
      <Card className="overflow-x-auto">
        <DataTable
          head={['Currency', 'This month', 'Last 30 days', 'All time', 'MRR']}
          rows={d.revenue.map((r) => [
            <strong key="c">{r.currency}</strong>,
            money(r.thisMonthMinor, r.currency),
            money(r.last30DaysMinor, r.currency),
            money(r.allTimeMinor, r.currency),
            money(r.mrrParentsMinor, r.currency),
          ])}
        />
      </Card>
      {currency ? (
        <ChartCard
          title={`Monthly revenue in ${currency}`}
          subtitle="Paid parent invoices, in the currency charged."
          empty={
            months.some((m) => m.parentsMinor)
              ? null
              : 'Nothing charged in this currency in this period.'
          }
          legend={
            <div className="flex flex-wrap items-end justify-between gap-3">
              <Legend items={[{ label: 'Parents', color: SERIES[0] }]} />
              {currencies.length > 1 ? (
                <div className="w-36">
                  <Select
                    label="Currency"
                    options={currencies.map((c) => ({ value: c, label: c }))}
                    value={currency}
                    onChange={(e) => setPicked(e.target.value)}
                  />
                </div>
              ) : null}
            </div>
          }
          chart={
            <BarChart
              categories={months.map((m) => monthLabel(m.month))}
              series={[
                { label: 'Parents', color: SERIES[0], values: months.map((m) => m.parentsMinor) },
              ]}
              axis={(v) => compactMoney(v, currency)}
              value={(v) => money(v, currency)}
              title={(i) => monthLabel(months[i]!.month, true)}
            />
          }
          table={
            <DataTable
              head={['Month', 'Parents']}
              rows={months.map((m) => [monthLabel(m.month, true), money(m.parentsMinor, currency)])}
            />
          }
        />
      ) : null}
    </section>
  );
}

// ------------------------------------------------------------------ 6. recent payments

function Recent({ d }: { d: RevenueDashboardDto }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-extrabold">Recent payments</h2>
      <Card className="overflow-x-auto">
        {d.recent.length ? (
          <table className="w-full text-sm tabular-nums">
            <thead>
              <tr className="text-left text-xs font-bold tracking-wide text-muted uppercase">
                <th className="px-2 py-2">Date</th>
                <th className="px-2 py-2">Type</th>
                <th className="px-2 py-2">Customer</th>
                <th className="px-2 py-2">Plan</th>
                <th className="px-2 py-2 text-right">Amount</th>
                <th className="px-2 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {d.recent.map((r, i) => (
                <tr key={i} className="border-t border-border">
                  <td className="px-2 py-2 whitespace-nowrap">
                    {new Date(r.at).toLocaleDateString('en-US', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="px-2 py-2">
                    <Badge tone="primary">Parent</Badge>
                  </td>
                  <td className="max-w-56 truncate px-2 py-2">{r.who}</td>
                  <td className="px-2 py-2">{r.plan}</td>
                  <td className="px-2 py-2 text-right whitespace-nowrap">
                    {r.currency ? money(r.amountMinor, r.currency) : '–'}
                  </td>
                  <td className="px-2 py-2">
                    <PaymentStatus status={r.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="py-4 text-center text-sm text-muted">No payments yet.</p>
        )}
      </Card>
    </section>
  );
}

function PaymentStatus({ status }: { status: string }) {
  const s = status.toUpperCase();
  if (s === 'SUCCEEDED' || s === 'ACTIVE') return <Badge tone="success">Paid</Badge>;
  if (s === 'FAILED' || s === 'PAST_DUE')
    return (
      <Badge tone="danger" icon={AlertTriangle}>
        Failed
      </Badge>
    );
  if (s === 'REFUNDED')
    return (
      <Badge tone="warning" icon={RotateCcw}>
        Refunded
      </Badge>
    );
  if (s === 'CANCELED' || s === 'EXPIRED') return <Badge tone="neutral">Ended</Badge>;
  return <Badge tone="neutral">{status.toLowerCase()}</Badge>;
}
