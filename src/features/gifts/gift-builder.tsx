'use client';

import { CalendarHeart, Check, Gift, Lock, RotateCcw, Send, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import {
  GIFT,
  GIFT_MONTHS,
  GIFT_THEMES,
  giftLengthLabel,
  giftPrice,
  giftSavingPercent,
  type GiftMonths,
  type GiftTheme,
} from '@/shared/billing/gift';
import type { PlanDto } from '@/shared/types';
import { giftCheckoutSchema } from '@/shared/validation';
import { Banner, Button, Card, Select, TextArea, TextField } from '@/components/ui';
import type { CountryPlans } from '@/features/public/data';
import { pickPriceCountry, useVisitorCountry } from '@/features/public/hooks';
import { featureLabel, formatMoney, studentLimitLabel } from '@/features/billing/format';
import { api, errorMessage, fieldErrors } from '@/lib/api';
import { cn } from '@/lib/cn';
import { useMode, useSession } from '@/store/session';
import { GIFT_THEME_META, GiftCard } from './gift-card';
import { GiftPromoField } from './gift-promo-field';

/** Picker value for "a country without its own prices" (the default USD prices). */
const OTHER = 'OTHER';
const SUGGESTED_MESSAGES = [
  'Happy birthday! Wishing you a great year ahead.',
  'Good luck on the SAT. You’ve got this.',
  'So proud of how hard you’re working.',
];

type Errors = Partial<Record<string, string>>;

/**
 * /gift: choose a plan, a length and a card, say who it's for and when it should arrive, then
 * pay once. Works for guests and signed-in parents.
 */
export function GiftBuilder({
  plans: defaultPlans,
  byCountry,
  defaultCountry,
}: {
  plans: PlanDto[];
  byCountry: CountryPlans | null;
  defaultCountry: string;
}) {
  const mode = useMode();
  const me = useSession((s) => s.me);
  const cancelled = useSearchParams().get('checkout') === 'cancelled';
  const parent = mode === 'parent' ? me : null;

  // ---- prices: the parent's own country, else the visitor's (like the pricing page)
  const visitor = useVisitorCountry();
  const [chosenCountry, setCountry] = useState<string | null>(null);
  const priced = (code: string) => !!byCountry?.plans[code];
  const hasOther = !!byCountry?.other?.length;
  const accountCountry = parent?.user.countryCode ?? null;
  const country =
    chosenCountry ??
    (accountCountry && priced(accountCountry)
      ? accountCountry
      : pickPriceCountry(
          visitor ?? null,
          priced,
          priced(defaultCountry) ? defaultCountry : (byCountry?.countries[0]?.code ?? ''),
          visitor === undefined || !hasOther ? defaultCountry : OTHER,
        ));
  const plans = (
    (country === OTHER ? byCountry?.other : byCountry?.plans[country]) ?? defaultPlans
  ).filter((p) => !p.isFree && p.isActive);

  // ---- choices
  const [planCode, setPlanCode] = useState<string | null>(null);
  const plan =
    plans.find((p) => p.code === planCode) ?? plans.find((p) => p.highlighted) ?? plans[0] ?? null;
  const [months, setMonths] = useState<GiftMonths>(12);
  const [theme, setTheme] = useState<GiftTheme>('medal');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [message, setMessage] = useState('');
  const [later, setLater] = useState(false);
  const [deliverOn, setDeliverOn] = useState('');
  const [purchaserName, setPurchaserName] = useState('');
  const [purchaserEmail, setPurchaserEmail] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);
  // Delivery dates the server accepts (UTC days), fixed when the page opens.
  const [{ today, lastDay }] = useState(() => ({
    today: new Date().toISOString().slice(0, 10),
    lastDay: new Date(Date.now() + GIFT.maxDeliveryDays * 86_400_000).toISOString().slice(0, 10),
  }));

  const prices = Object.fromEntries(
    GIFT_MONTHS.map((m) => [m, plan ? giftPrice(plan.prices, m) : null]),
  ) as Record<GiftMonths, ReturnType<typeof giftPrice>>;
  const price = prices[months];
  const fromName = parent?.user.name ?? purchaserName;

  // ---- promo code: re-checked whenever the gift changes, so the total is always what's charged
  const queryClient = useQueryClient();
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const promoTarget = plan
    ? {
        planCode: plan.code,
        months,
        ...(country && country !== OTHER ? { countryCode: country } : {}),
      }
    : null;
  const promo = useQuery({
    queryKey: ['gift-promo', promoCode, promoTarget],
    queryFn: () => api.gifts.previewPromo({ ...promoTarget!, code: promoCode! }),
    enabled: !!promoCode && !!promoTarget,
    retry: false,
    staleTime: 60_000,
  });
  const quote = promoCode && promo.data && !promo.isError ? promo.data : null;
  const promoStale = promoCode && promo.isError ? errorMessage(promo.error) : null;
  const total = price
    ? { amountMinor: quote ? quote.totalMinor : price.amountMinor, currency: price.currency }
    : null;

  if (mode === 'student')
    return (
      <Card className="mx-auto flex max-w-xl flex-col items-center gap-3 p-8 text-center">
        <span aria-hidden className="text-5xl">
          🎁
        </span>
        <h2 className="text-2xl font-extrabold">Gifts are sent from a parent account</h2>
        <p className="text-ink-secondary">Ask your parent or guardian to send one.</p>
      </Card>
    );
  if (!plan)
    return (
      <Card className="mx-auto max-w-xl p-8 text-center text-ink-secondary">
        Gift plans aren’t available right now. Please try again a little later.
      </Card>
    );

  const submit = async () => {
    setProblem(null);
    const body = {
      planCode: plan.code,
      months,
      ...(country && country !== OTHER ? { countryCode: country } : {}),
      theme,
      recipientName: recipientName.trim(),
      recipientEmail: recipientEmail.trim(),
      ...(message.trim() ? { message: message.trim() } : {}),
      ...(parent
        ? {}
        : { purchaserName: purchaserName.trim(), purchaserEmail: purchaserEmail.trim() }),
      ...(later && deliverOn ? { deliverOn } : {}),
      ...(quote ? { promoCode: quote.code } : {}),
    };
    const parsed = giftCheckoutSchema.safeParse(body);
    const next: Errors = {};
    if (!parsed.success)
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
    if (!parent && !body.purchaserName) next.purchaserName = 'Enter your name';
    if (!parent && !body.purchaserEmail) next.purchaserEmail = 'Enter your email';
    if (later && !deliverOn) next.deliverOn = 'Choose a day';
    if (Object.keys(next).length) {
      setErrors(friendly(next));
      document
        .getElementById(`gift-${Object.keys(next)[0]}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setErrors({});
    setPaying(true);
    try {
      const r = await api.gifts.checkout(parsed.data!);
      window.location.assign(r.checkoutUrl);
    } catch (e) {
      setPaying(false);
      setErrors(friendly(fieldErrors(e)));
      setProblem(errorMessage(e));
    }
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
      <div className="flex flex-col gap-6">
        {cancelled ? (
          <Banner tone="info" title="No payment was taken">
            Your gift wasn’t bought. Everything you chose is below if you’d like to try again.
          </Banner>
        ) : null}

        <Step n={1} title="Pick a plan">
          {byCountry && byCountry.countries.length > 1 && !accountCountry ? (
            <div className="w-full sm:w-64">
              <Select
                label="Prices for"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                options={[
                  ...byCountry.countries.map((c) => ({ value: c.code, label: c.name })),
                  ...(hasOther ? [{ value: OTHER, label: 'Other country (USD)' }] : []),
                ]}
              />
            </div>
          ) : null}
          <fieldset className="grid gap-3 sm:grid-cols-2">
            <legend className="sr-only">Plan</legend>
            {plans.map((p) => {
              const from = giftPrice(p.prices, 1) ?? giftPrice(p.prices, 12);
              return (
                <OptionTile
                  key={p.id}
                  name="gift-plan"
                  checked={p.code === plan.code}
                  onChange={() => setPlanCode(p.code)}
                >
                  <div className="flex items-start justify-between gap-2 pr-6">
                    <span className="text-lg font-extrabold">{p.name}</span>
                    {p.highlighted ? (
                      <span className="rounded-full bg-warning-soft px-2 py-0.5 text-xs font-bold text-warning-ink">
                        Most loved
                      </span>
                    ) : null}
                  </div>
                  <span className="text-sm text-ink-secondary">{p.description}</span>
                  <ul className="mt-1 flex flex-col gap-1 text-sm">
                    <li className="flex items-center gap-1.5 font-semibold">
                      <Check className="size-4 text-success" aria-hidden />
                      {studentLimitLabel(p.maxStudents)}
                    </li>
                    {p.featureKeys.slice(0, 3).map((k) => (
                      <li key={k} className="flex items-center gap-1.5 text-ink-secondary">
                        <Check className="size-4 text-success" aria-hidden />
                        {featureLabel(k)}
                      </li>
                    ))}
                  </ul>
                  {from ? (
                    <span className="mt-1 text-sm font-bold text-primary">
                      From {formatMoney(from.amountMinor, from.currency)}
                    </span>
                  ) : null}
                </OptionTile>
              );
            })}
          </fieldset>
        </Step>

        <Step n={2} title="How long should it last?">
          <fieldset className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <legend className="sr-only">Gift length</legend>
            {GIFT_MONTHS.map((m) => {
              const pr = prices[m];
              const save = pr ? giftSavingPercent(pr) : null;
              return (
                <OptionTile
                  key={m}
                  name="gift-months"
                  checked={m === months}
                  disabled={!pr}
                  onChange={() => setMonths(m)}
                  className="items-center text-center"
                >
                  {m === 12 ? (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-success px-2 py-0.5 text-[11px] font-extrabold whitespace-nowrap text-white">
                      Best value
                    </span>
                  ) : null}
                  <span className="text-lg font-extrabold">{giftLengthLabel(m)}</span>
                  <span className="font-bold text-ink-secondary">
                    {pr ? formatMoney(pr.amountMinor, pr.currency) : 'Not available'}
                  </span>
                  {save ? (
                    <span className="text-xs font-bold text-success-ink">Save {save}%</span>
                  ) : (
                    <span className="text-xs text-transparent" aria-hidden>
                      .
                    </span>
                  )}
                </OptionTile>
              );
            })}
          </fieldset>
        </Step>

        <Step n={3} title="Choose a card">
          <fieldset className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <legend className="sr-only">Card design</legend>
            {GIFT_THEMES.map((t) => (
              <label
                key={t}
                className="group flex cursor-pointer flex-col gap-2 rounded-2xl p-1.5 ring-2 ring-transparent transition has-[:checked]:ring-primary has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-primary-border"
              >
                <input
                  type="radio"
                  name="gift-theme"
                  className="sr-only"
                  checked={t === theme}
                  onChange={() => setTheme(t)}
                />
                <GiftCard theme={t} planName={plan.name} months={months} size="xs" />
                <span className="text-center text-sm font-bold text-ink-secondary group-has-[:checked]:text-primary">
                  {GIFT_THEME_META[t].label}
                </span>
              </label>
            ))}
          </fieldset>
        </Step>

        <Step n={4} title="Who is it for?">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              id="gift-recipientName"
              label="Their name"
              placeholder="e.g. Meera Iyer"
              autoComplete="off"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              error={errors.recipientName}
              maxLength={60}
              required
            />
            <TextField
              id="gift-recipientEmail"
              label="Their email"
              type="email"
              placeholder="parent@example.com"
              autoComplete="off"
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
              error={errors.recipientEmail}
              hint="We send the gift here. Send it to the parent or guardian."
              required
            />
          </div>
          <TextArea
            id="gift-message"
            label="A personal message (optional)"
            rows={3}
            maxLength={GIFT.messageMax}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            error={errors.message}
            hint={`${message.length}/${GIFT.messageMax}`}
            placeholder="Write a few words they’ll see with the gift"
          />
          <div className="flex flex-wrap gap-2" aria-label="Message ideas">
            {SUGGESTED_MESSAGES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMessage(m)}
                className="cursor-pointer rounded-full border-[1.5px] border-dashed border-border-strong px-3 py-1.5 text-sm font-semibold text-ink-secondary transition-colors hover:border-primary hover:text-primary"
              >
                {m}
              </button>
            ))}
          </div>
        </Step>

        <Step n={5} title="When should it arrive?">
          <fieldset className="grid gap-3 sm:grid-cols-2">
            <legend className="sr-only">Delivery</legend>
            <OptionTile name="gift-when" checked={!later} onChange={() => setLater(false)}>
              <span className="flex items-center gap-2 font-extrabold">
                <Send className="size-5 text-primary" aria-hidden /> Right after payment
              </span>
              <span className="text-sm text-ink-secondary">
                We email {recipientName.trim() || 'them'} straight away.
              </span>
            </OptionTile>
            <OptionTile name="gift-when" checked={later} onChange={() => setLater(true)}>
              <span className="flex items-center gap-2 font-extrabold">
                <CalendarHeart className="size-5 text-danger" aria-hidden /> On a special day
              </span>
              <span className="text-sm text-ink-secondary">
                A birthday, results day or festival: we send it that morning.
              </span>
            </OptionTile>
          </fieldset>
          {later ? (
            <div className="w-full sm:w-64">
              <TextField
                id="gift-deliverOn"
                label="Send it on"
                type="date"
                min={today}
                max={lastDay}
                value={deliverOn}
                onChange={(e) => setDeliverOn(e.target.value)}
                error={errors.deliverOn}
                required
              />
            </div>
          ) : null}
        </Step>

        <Step n={6} title="From you">
          {parent ? (
            <p className="rounded-xl bg-surface-muted p-4 text-ink-secondary">
              From <strong className="text-ink">{parent.user.name ?? parent.user.email}</strong>.
              Your receipt goes to <strong className="text-ink">{parent.user.email}</strong>.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                id="gift-purchaserName"
                label="Your name"
                hint="Shown on the card and in the email"
                autoComplete="name"
                value={purchaserName}
                onChange={(e) => setPurchaserName(e.target.value)}
                error={errors.purchaserName}
                maxLength={80}
                required
              />
              <TextField
                id="gift-purchaserEmail"
                label="Your email"
                type="email"
                hint="For your receipt and the gift link"
                autoComplete="email"
                value={purchaserEmail}
                onChange={(e) => setPurchaserEmail(e.target.value)}
                error={errors.purchaserEmail}
                required
              />
            </div>
          )}
        </Step>
      </div>

      {/* Summary: sticky on wide screens */}
      <aside aria-label="Your gift" className="flex flex-col gap-5 lg:sticky lg:top-24">
        <GiftCard
          theme={theme}
          planName={plan.name}
          months={months}
          to={recipientName.trim() || null}
          from={fromName.trim() || null}
          size="md"
        />
        {message.trim() ? (
          <figure className="relative rounded-2xl border border-border bg-surface p-4 shadow-card">
            <span aria-hidden className="absolute -top-3 left-4 text-2xl">
              💌
            </span>
            <blockquote className="pt-1 text-ink-secondary italic">“{message.trim()}”</blockquote>
          </figure>
        ) : null}
        <Card className="flex flex-col gap-4 p-5 shadow-raised">
          <dl className="flex flex-col gap-2 text-sm">
            <Row label="Gift">
              {plan.name}, {giftLengthLabel(months)}
            </Row>
            <Row label="Arrives">
              {later && deliverOn ? formatDay(deliverOn) : 'Right after payment'}
            </Row>
            <Row label="Renews">Never: it’s a one-time payment</Row>
          </dl>
          <GiftPromoField
            target={promoTarget}
            applied={promoCode}
            quote={quote}
            stale={promoStale}
            onApply={(code, q) => {
              setPromoCode(code);
              // The server just answered for this exact gift: no need to ask again.
              queryClient.setQueryData(['gift-promo', code, promoTarget], q);
              setProblem(null);
            }}
            onClear={() => setPromoCode(null)}
          />
          <div className="flex flex-col gap-1 border-t border-border pt-4">
            {quote && price ? (
              <>
                <div className="flex justify-between text-sm text-ink-secondary">
                  <span>Price</span>
                  <span>{formatMoney(price.amountMinor, price.currency)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-success-ink">
                  <span>{quote.code}</span>
                  <span>−{formatMoney(quote.discountMinor, quote.currency)}</span>
                </div>
              </>
            ) : null}
            <div className="flex items-baseline justify-between">
              <span className="font-bold text-muted">Total</span>
              <span className="text-3xl font-extrabold tracking-tight">
                {total ? formatMoney(total.amountMinor, total.currency) : 'Not available'}
              </span>
            </div>
          </div>
          <div aria-live="polite">{problem ? <Banner tone="danger">{problem}</Banner> : null}</div>
          <Button
            size="lg"
            icon={Lock}
            fullWidth
            loading={paying}
            disabled={!price || (!!promoCode && promo.isFetching)}
            onClick={() => void submit()}
          >
            Pay {total ? formatMoney(total.amountMinor, total.currency) : ''} and send
          </Button>
          <ul className="flex flex-col gap-1.5 text-sm text-ink-secondary">
            <li className="flex items-center gap-2">
              <RotateCcw className="size-4 text-success" aria-hidden /> Nothing renews; no
              subscription is created
            </li>
            <li className="flex items-center gap-2">
              <Gift className="size-4 text-success" aria-hidden /> They can claim it for a year
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-success" aria-hidden /> Secure card payment
              through Stripe
            </li>
          </ul>
        </Card>
        <p className="text-center text-sm text-muted">
          Got a gift yourself?{' '}
          <Link href="/gift/redeem" className="font-bold text-primary hover:underline">
            Claim it here
          </Link>
        </p>
      </aside>
    </div>
  );
}

/** Friendlier words for schema messages the form can show. */
function friendly(e: Errors): Errors {
  const out: Errors = { ...e };
  if (out.recipientEmail) out.recipientEmail = 'Enter a valid email address';
  if (out.recipientName) out.recipientName = 'Enter their name';
  if (out.purchaserEmail && !/valid/i.test(out.purchaserEmail))
    out.purchaserEmail = 'Enter a valid email address';
  return out;
}

const formatDay = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-bold">{children}</dd>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section
      aria-labelledby={`gift-step-${n}`}
      className="flex flex-col gap-4 rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
    >
      <h2 id={`gift-step-${n}`} className="flex items-center gap-3 text-lg font-extrabold">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm text-primary">
          {n}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** A selectable tile around a visually hidden radio (keyboard and screen-reader friendly). */
function OptionTile({
  name,
  checked,
  onChange,
  disabled,
  className,
  children,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label
      className={cn(
        'relative flex cursor-pointer flex-col gap-1 rounded-2xl border-2 border-border bg-surface p-4 transition',
        'hover:border-border-strong has-[:checked]:border-primary has-[:checked]:bg-primary-soft/60',
        'has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-primary-border',
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
    >
      <input
        type="radio"
        name={name}
        className="sr-only"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      {checked ? (
        <span
          aria-hidden
          className="absolute top-2.5 right-2.5 flex size-5 items-center justify-center rounded-full bg-primary text-white"
        >
          <Check className="size-3.5" strokeWidth={3} />
        </span>
      ) : null}
      {children}
    </label>
  );
}
