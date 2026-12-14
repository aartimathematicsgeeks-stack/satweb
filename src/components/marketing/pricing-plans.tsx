'use client';

import { useMemo, useState } from 'react';
import { BillingInterval, FREE_TIER } from '@/shared/constants';
import type { PlanDto, PublicOfferDto } from '@/shared/types';
import { promoDiscountMinor, promoDurationLabel, promoMismatch } from '@/shared/billing/promo';
import type { CountryPlans } from '@/features/public/data';
import { ButtonLink, Segmented, Select } from '@/components/ui';
import { bestSaving, pickCurrency, planCurrencies, sortPlans } from '@/features/billing/format';
import { PlanCard, type PlanCardProps } from '@/features/billing/plan-card';
import { pickPriceCountry, useCtaTarget, useVisitorCountry } from '@/features/public/hooks';

/** Picker value for "a country without its own prices" (the default USD prices). */
const OTHER = 'OTHER';

/**
 * Interactive plan list for the public pricing page: interval toggle plus a country picker
 * (prices differ by country), or a currency picker when per-country prices aren't loaded.
 */
export function PricingPlans({
  plans: defaultPlans,
  byCountry,
  defaultCountry = 'US',
  defaultCurrency = 'USD',
  offer = null,
}: {
  plans: PlanDto[];
  byCountry?: CountryPlans | null;
  defaultCountry?: string;
  defaultCurrency?: string;
  /** The site's featured promo code: plan cards show the price with it where it applies. */
  offer?: PublicOfferDto | null;
}) {
  const [interval, setBillingInterval] = useState<BillingInterval>(BillingInterval.YEAR);
  const visitor = useVisitorCountry();
  const [chosenCountry, setCountry] = useState<string | null>(null);
  const hasOther = !!byCountry?.other?.length;
  const priced = (code: string) => !!byCountry?.plans[code];
  // The visitor's own prices when we have them, else the default USD prices; until the
  // country is known (and on the server), the site's default country.
  const country =
    chosenCountry ??
    pickPriceCountry(
      visitor ?? null,
      priced,
      priced(defaultCountry) ? defaultCountry : (byCountry?.countries[0]?.code ?? ''),
      visitor === undefined || !hasOther ? defaultCountry : OTHER,
    );
  const plans = (country === OTHER ? byCountry?.other : byCountry?.plans[country]) ?? defaultPlans;
  const currencies = useMemo(() => planCurrencies(plans), [plans]);
  const [chosenCurrency, setCurrency] = useState<string | null>(null);
  const currency = pickCurrency(plans, chosenCurrency ?? defaultCurrency);
  const saving = bestSaving(plans, currency);
  const ordered = sortPlans(plans, currency);
  const { signedIn } = useCtaTarget();
  const offerHere =
    offer && (!offer.countryCodes.length || offer.countryCodes.includes(country)) ? offer : null;
  /** The card's price with the offer, the same calculation checkout uses; none if it doesn't apply. */
  const offerView = (plan: PlanDto): PlanCardProps['promo'] => {
    const price = plan.prices.find(
      (p) => p.interval === interval && p.currency.toUpperCase() === currency,
    );
    if (!offerHere || !price || plan.isFree) return undefined;
    if (promoMismatch(offerHere, { planCode: plan.code, interval, currency: price.currency }))
      return undefined;
    return {
      code: offerHere.code,
      amountMinor: price.amountMinor - promoDiscountMinor(offerHere, price.amountMinor),
      note:
        offerHere.duration === 'FOREVER'
          ? 'discount on every payment'
          : `price ${promoDurationLabel(offerHere)}`,
    };
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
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
        {byCountry && byCountry.countries.length > 1 ? (
          <div className="w-full sm:w-64">
            <Select
              label="Your country"
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setCurrency(null);
              }}
              options={[
                ...byCountry.countries.map((c) => ({ value: c.code, label: c.name })),
                ...(hasOther ? [{ value: OTHER, label: 'Other country (USD)' }] : []),
              ]}
            />
          </div>
        ) : currencies.length > 1 ? (
          <div className="w-40">
            <Select
              label="Currency"
              value={currency ?? ''}
              onChange={(e) => setCurrency(e.target.value)}
              options={currencies.map((c) => ({ value: c, label: c }))}
            />
          </div>
        ) : null}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {ordered.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            interval={interval}
            currency={currency}
            freeLimits={FREE_TIER}
            promo={offerView(plan)}
            action={
              <ButtonLink
                href={signedIn ? '/parent/billing' : '/register/parent'}
                variant={plan.highlighted ? 'primary' : 'secondary'}
                className="w-full"
              >
                {signedIn
                  ? plan.isFree
                    ? 'Go to dashboard'
                    : 'Choose in your account'
                  : plan.isFree
                    ? 'Start free'
                    : `Choose ${plan.name}`}
              </ButtonLink>
            }
          />
        ))}
      </div>
      {currency ? (
        <p className="text-sm text-muted">
          Prices in {currency}. Any applicable sales tax is shown at checkout. Cancel any time;
          access continues until the end of the paid period.
        </p>
      ) : null}
    </div>
  );
}
