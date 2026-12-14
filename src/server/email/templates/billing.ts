import { FREE_TIER } from '@/shared/constants';
import { FEATURE_LABELS, formatMoney } from '@/features/billing/format';
import {
  button,
  clean,
  esc,
  facts,
  formatDate,
  formatDayMonth,
  heading,
  layout,
  list,
  p,
  plural,
  signoff,
  textLayout,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

export interface PlanPrice {
  amountMinor: number;
  currency: string;
}

export interface PlanStartedData {
  parentName: string | null;
  planName: string;
  interval: 'MONTH' | 'YEAR';
  price: PlanPrice | null;
  /** Next renewal / end of the first period (ISO). */
  periodEnd: string | null;
  featureKeys: string[];
  provider: string;
  trial: boolean;
}

export interface PlanReminderData {
  parentName: string | null;
  planName: string;
  interval: 'MONTH' | 'YEAR';
  price: PlanPrice | null;
  /** currentPeriodEnd (ISO). */
  periodEnd: string;
  /** true → the plan ends (cancelAtPeriodEnd); false → it renews. */
  ending: boolean;
  featureKeys: string[];
}

function greeting(name: string | null): string {
  return name ? `Hi ${clean(name)},` : 'Hi there,';
}

function features(keys: string[]): { label: string; description: string }[] {
  return keys.flatMap((k) => {
    const f = (
      FEATURE_LABELS as Record<string, { label: string; description: string } | undefined>
    )[k];
    return f ? [f] : [];
  });
}

function priceLine(price: PlanPrice | null, interval: 'MONTH' | 'YEAR'): string | null {
  if (!price) return null;
  return `${formatMoney(price.amountMinor, price.currency)} per ${interval === 'YEAR' ? 'year' : 'month'}`;
}

const billingPath = '/parent/billing';

/** #7 — subscription became ACTIVE/TRIALING for the first time. Transactional (no unsubscribe). */
export function planStartedEmail(data: PlanStartedData, ctx: EmailContext): RenderedEmail {
  const plan = clean(data.planName);
  const subject = `Your ${plan} plan is active`;
  const billingUrl = `${ctx.webUrl}${billingPath}`;
  const intro = data.trial
    ? `Thanks for choosing ${plan}. Your free trial has started, and everything below is unlocked for your account now.`
    : `Thanks for subscribing. Your ${plan} plan is active from today, and everything below is unlocked for your account now.`;
  // Paid by a one-off invoice: one period, no renewal.
  const oneOff = data.provider === 'INVOICE';
  const price = oneOff ? null : priceLine(data.price, data.interval);
  const detailRows: [string, string][] = [
    ['Plan', `${plan} (${data.interval === 'YEAR' ? 'yearly' : 'monthly'})`],
  ];
  if (price) detailRows.push(['Price', price]);
  if (oneOff && data.price)
    detailRows.push(['Paid', formatMoney(data.price.amountMinor, data.price.currency)]);
  if (data.periodEnd)
    detailRows.push([
      data.trial ? 'Trial ends' : oneOff ? 'Access until' : 'Next renewal',
      formatDate(data.periodEnd),
    ]);
  const unlocked = features(data.featureKeys);
  const receipt =
    data.provider === 'STRIPE' ? 'Stripe will email your payment receipt separately.' : null;
  const manage = oneOff
    ? 'This plan was paid by invoice and doesn’t renew automatically. To carry on after it ends, choose a plan from Billing or reply to this email.'
    : 'You can change or cancel your plan any time from Billing. If you cancel, you keep everything until the end of the period you’ve paid for.';

  const html = layout({
    title: subject,
    preheader: `Thanks for subscribing. Here’s what’s included and when it renews.`,
    ctx,
    body: [
      heading(esc(greeting(data.parentName))),
      p(esc(intro)),
      facts(detailRows.map(([k, v]) => [k, esc(v)])),
      unlocked.length ? p('<strong>What’s included</strong>') : '',
      unlocked.length
        ? list(unlocked.map((f) => `<strong>${esc(f.label)}</strong>: ${esc(f.description)}`))
        : '',
      receipt ? p(esc(receipt)) : '',
      p(esc(manage)),
      button(billingUrl, 'Manage your plan'),
      signoff(ctx),
    ]
      .filter(Boolean)
      .join('\n'),
  });

  const text = textLayout({
    ctx,
    lines: [
      greeting(data.parentName),
      '',
      intro,
      '',
      ...detailRows.map(([k, v]) => `${k}: ${v}`),
      '',
      ...(unlocked.length
        ? ['What’s included:', ...unlocked.map((f) => `* ${f.label}: ${f.description}`), '']
        : []),
      ...(receipt ? [receipt, ''] : []),
      manage,
      '',
      `Manage your plan: ${billingUrl}`,
    ],
  });
  return { subject, html, text };
}

/** #8 — 7 days before currentPeriodEnd: "renews on" or "ends on". Transactional. */
export function planReminderEmail(data: PlanReminderData, ctx: EmailContext): RenderedEmail {
  const plan = clean(data.planName);
  const day = formatDayMonth(data.periodEnd);
  const date = formatDate(data.periodEnd);
  const billingUrl = `${ctx.webUrl}${billingPath}`;
  const price = priceLine(data.price, data.interval);

  if (data.ending) {
    const subject = `Your ${plan} plan ends on ${day}`;
    const lose = features(data.featureKeys);
    const intro = `A quick reminder: your ${plan} plan is set to end on ${date} and won’t renew.`;
    const after = `After that, your account moves to the free plan. Your students keep all their progress and badges, but these stop:`;
    const free = `On the free plan you get up to ${FREE_TIER.practiceQuestionsPerDay} practice questions a day, ${plural(FREE_TIER.mockExamsPerMonth, 'mock test')} a month and ${plural(FREE_TIER.maxStudents, 'student profile')}.`;
    const resume = `Changed your mind? You can turn renewal back on from Billing any time before ${day}, and nothing changes.`;
    const html = layout({
      title: subject,
      preheader: `After ${day} your account moves to the free plan. Progress and badges are kept.`,
      ctx,
      body: [
        heading(esc(greeting(data.parentName))),
        p(esc(intro)),
        lose.length ? p(esc(after)) : '',
        lose.length ? list(lose.map((f) => esc(f.label))) : '',
        p(esc(free)),
        p(esc(resume)),
        button(billingUrl, 'Keep my plan'),
        signoff(ctx),
      ]
        .filter(Boolean)
        .join('\n'),
    });
    const text = textLayout({
      ctx,
      lines: [
        greeting(data.parentName),
        '',
        intro,
        '',
        ...(lose.length ? [after, ...lose.map((f) => `* ${f.label}`), ''] : []),
        free,
        '',
        resume,
        '',
        `Keep my plan: ${billingUrl}`,
      ],
    });
    return { subject, html, text };
  }

  const subject = `Your ${plan} plan renews on ${day}`;
  const intro = price
    ? `A quick heads-up: your ${plan} plan renews automatically on ${date} at ${price}.`
    : `A quick heads-up: your ${plan} plan renews automatically on ${date}.`;
  const nothing = 'If you’d like to keep it, there’s nothing to do.';
  const change = `To switch plan or cancel, go to Billing before ${day}. If you cancel, you keep everything until then.`;
  const html = layout({
    title: subject,
    preheader: price ? `${price}, renewing on ${date}.` : `Renewing on ${date}.`,
    ctx,
    body: [
      heading(esc(greeting(data.parentName))),
      p(esc(intro)),
      p(esc(nothing)),
      p(esc(change)),
      button(billingUrl, 'Manage your plan'),
      signoff(ctx),
    ].join('\n'),
  });
  const text = textLayout({
    ctx,
    lines: [
      greeting(data.parentName),
      '',
      intro,
      '',
      nothing,
      '',
      change,
      '',
      `Manage your plan: ${billingUrl}`,
    ],
  });
  return { subject, html, text };
}
