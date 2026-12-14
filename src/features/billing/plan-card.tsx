import { Check, Star } from 'lucide-react';
import type { ReactNode } from 'react';
import { BillingInterval } from '@/shared/constants';
import type { PlanDto } from '@/shared/types';
import { Badge } from '@/components/ui';
import { cn } from '@/lib/cn';
import {
  FEATURE_LABELS,
  findPrice,
  formatMoney,
  intervalLabel,
  monthlyEquivalent,
  studentLimitLabel,
  yearlySavingPercent,
} from './format';

export interface PlanCardProps {
  plan: PlanDto;
  interval: BillingInterval;
  currency: string | null;
  current?: boolean;
  /** Call-to-action (a link on the public site, a checkout button in the parent area). */
  action?: ReactNode;
  /** Free-tier limits shown for the free plan. */
  freeLimits?: {
    practiceQuestionsPerDay: number;
    mockExamsPerMonth: number;
    worksheetsPerDay?: number;
  };
  /** An applied promo code: the discounted first payment, or why it doesn't apply here. */
  promo?:
    { code: string; amountMinor: number; note: string } | { code: string; unavailable: string };
}

/** Presentational plan card (server- and client-compatible). Never invents a price: missing prices say so. */
export function PlanCard({
  plan,
  interval,
  currency,
  current,
  action,
  freeLimits,
  promo,
}: PlanCardProps) {
  const price = findPrice(plan, interval, currency);
  const saving = interval === BillingInterval.YEAR ? yearlySavingPercent(plan, currency) : null;
  const perMonth =
    interval === BillingInterval.YEAR && !plan.isFree ? monthlyEquivalent(plan, currency) : null;
  const highlighted = plan.highlighted && !current;
  return (
    <article
      aria-label={`${plan.name} plan`}
      className={cn(
        'flex h-full flex-col gap-5 rounded-card border bg-surface p-6',
        highlighted
          ? 'border-primary shadow-raised ring-1 ring-primary'
          : current
            ? 'border-success'
            : 'border-border shadow-card',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-extrabold">{plan.name}</h3>
        {current ? (
          <Badge tone="success" icon={Check}>
            Current plan
          </Badge>
        ) : plan.highlighted ? (
          <Badge tone="primary" icon={Star}>
            Most popular
          </Badge>
        ) : null}
      </div>
      <p className="text-ink-secondary">{plan.description}</p>
      <div className="min-h-16">
        {plan.isFree ? (
          <p className="text-4xl font-extrabold tracking-tight">Free</p>
        ) : price && currency ? (
          <div className="flex flex-col gap-1">
            {promo && 'amountMinor' in promo ? (
              <>
                <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-4xl font-extrabold tracking-tight text-success-ink">
                    {formatMoney(promo.amountMinor, currency)}
                  </span>
                  <s className="font-semibold text-muted">
                    {formatMoney(price.amountMinor, currency)}
                  </s>
                  <span className="font-semibold text-muted">{intervalLabel(interval)}</span>
                </p>
                <p className="text-sm font-bold text-success-ink">
                  {promo.code}: {promo.note}
                </p>
              </>
            ) : (
              <p className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold tracking-tight">
                  {formatMoney(price.amountMinor, currency)}
                </span>
                <span className="font-semibold text-muted">{intervalLabel(interval)}</span>
              </p>
            )}
            {promo && 'unavailable' in promo ? (
              <p className="text-sm text-muted">{promo.unavailable}</p>
            ) : null}
            <p className="text-sm text-muted">
              {perMonth ? `${perMonth} · ` : ''}
              {intervalLabel(interval, 'long')}
              {saving ? (
                <span className="font-bold text-success-ink"> · save {saving}%</span>
              ) : null}
            </p>
          </div>
        ) : (
          <p className="text-muted">
            Not available {interval === BillingInterval.YEAR ? 'yearly' : 'monthly'}
            {currency ? ` in ${currency}` : ''}.
          </p>
        )}
      </div>
      <ul className="flex flex-1 flex-col gap-2.5 text-sm">
        <PlanFeature>{studentLimitLabel(plan.maxStudents)}</PlanFeature>
        {plan.isFree && freeLimits ? (
          <>
            <PlanFeature>{freeLimits.practiceQuestionsPerDay} practice questions a day</PlanFeature>
            {freeLimits.worksheetsPerDay ? (
              <PlanFeature>
                {freeLimits.worksheetsPerDay} printable worksheets or papers a day
              </PlanFeature>
            ) : null}
            <PlanFeature>
              {freeLimits.mockExamsPerMonth} mock{' '}
              {freeLimits.mockExamsPerMonth === 1 ? 'test' : 'tests'} a month
            </PlanFeature>
            <PlanFeature>Concept lessons and progress overview</PlanFeature>
          </>
        ) : null}
        {plan.featureKeys.map((k) => (
          <PlanFeature key={k} hint={FEATURE_LABELS[k]?.description}>
            {FEATURE_LABELS[k]?.label ?? k}
          </PlanFeature>
        ))}
      </ul>
      {action ? <div className="pt-1">{action}</div> : null}
    </article>
  );
}

function PlanFeature({ children, hint }: { children: ReactNode; hint?: string }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success-soft">
        <Check className="size-3.5 text-success-ink" aria-hidden />
      </span>
      <span>
        <span className="font-semibold text-ink">{children}</span>
        {hint ? <span className="block text-muted">{hint}</span> : null}
      </span>
    </li>
  );
}
