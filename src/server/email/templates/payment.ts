import { formatMoney } from '@/features/billing/format';
import {
  button,
  clean,
  esc,
  facts,
  formatDate,
  heading,
  layout,
  link,
  p,
  signoff,
  textLayout,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

interface Money {
  amountMinor: number;
  currency: string;
}

/** Shared by both emails: the parent account that pays and for what. */
interface PaymentRequestEmailBase {
  kind: 'PARENT';
  /** Recipient's own name when known (null → "Hi there,"). */
  recipientName: string | null;
  planName: string;
  interval: 'MONTH' | 'YEAR';
  /** Price of one period before any promo discount. */
  price: Money;
  discount: { code: string; amountMinor: number } | null;
}

/** "payment-link": a page where the plan is paid online (opens a fresh checkout). */
export interface PaymentLinkData extends PaymentRequestEmailBase {
  url: string;
  /** Link validity (ISO). */
  expiresAt: string;
}

/** "invoice": a one-off invoice for one period, paid on the provider's invoice page. */
export interface InvoiceData extends PaymentRequestEmailBase {
  payUrl: string;
  /** Null when there is no document (test mode). */
  pdfUrl: string | null;
  /** Due date (ISO). */
  dueDate: string;
}

function greeting(name: string | null): string {
  return name ? `Hi ${clean(name)},` : 'Hi there,';
}

function period(interval: 'MONTH' | 'YEAR'): string {
  return interval === 'YEAR' ? 'one year' : 'one month';
}

/** Plan / price / promo rows shared by both emails. */
function planRows(d: PaymentRequestEmailBase): [string, string][] {
  const plan = clean(d.planName);
  const rows: [string, string][] = [];
  rows.push(['Plan', plan]);
  rows.push(['Covers', `${period(d.interval)}, starting the day you pay`]);
  if (d.discount && d.discount.amountMinor > 0) {
    rows.push(['Price', formatMoney(d.price.amountMinor, d.price.currency)]);
    rows.push([
      `Promo ${clean(d.discount.code)}`,
      `${formatMoney(d.discount.amountMinor, d.price.currency)} off`,
    ]);
    rows.push([
      'To pay',
      formatMoney(Math.max(0, d.price.amountMinor - d.discount.amountMinor), d.price.currency),
    ]);
  } else rows.push(['To pay', formatMoney(d.price.amountMinor, d.price.currency)]);
  return rows;
}

function whatHappens(_d: PaymentRequestEmailBase): string {
  return 'Your plan starts as soon as the payment goes through, and your student can use everything straight away. There is nothing else to do.';
}

const questions = 'Questions, or need a different plan? Just reply to this email.';

/** A SATGenius admin sent a link to pay for a plan online (parent). */
export function paymentLinkEmail(data: PaymentLinkData, ctx: EmailContext): RenderedEmail {
  const plan = clean(data.planName);
  const subject = `Your payment link for ${ctx.productName} ${plan}`;
  const intro = `Here is the link to pay for your ${plan} plan on ${ctx.productName}.`;
  const how = `The button takes you to a secure payment page (card payments through Stripe). The link works until ${formatDate(data.expiresAt)}.`;
  const rows = planRows(data);

  const html = layout({
    title: subject,
    preheader: `Pay securely online. The plan starts as soon as you pay.`,
    ctx,
    body: [
      heading(esc(greeting(data.recipientName))),
      p(esc(intro)),
      facts(rows.map(([k, v]) => [k, esc(v)])),
      button(data.url, 'Pay securely online'),
      p(esc(how)),
      p(esc(whatHappens(data))),
      p(esc(questions)),
      signoff(ctx),
    ].join('\n'),
  });
  const text = textLayout({
    ctx,
    lines: [
      greeting(data.recipientName),
      '',
      intro,
      '',
      ...rows.map(([k, v]) => `${k}: ${v}`),
      '',
      `Pay securely online: ${data.url}`,
      '',
      how,
      '',
      whatHappens(data),
      '',
      questions,
    ],
  });
  return { subject, html, text };
}

/** A SATGenius admin sent a one-off invoice for one period of a plan (parent). */
export function invoiceEmail(data: InvoiceData, ctx: EmailContext): RenderedEmail {
  const plan = clean(data.planName);
  const subject = `Your ${ctx.productName} invoice for ${plan}`;
  const intro = `Here is the invoice for your ${plan} plan on ${ctx.productName}.`;
  const rows: [string, string][] = [...planRows(data), ['Due by', formatDate(data.dueDate)]];
  const how =
    'You can pay online by card, or with the other methods shown on the invoice page. This is a one-off payment: nothing renews automatically.';

  const html = layout({
    title: subject,
    preheader: `Due by ${formatDate(data.dueDate)}. The plan starts the day you pay.`,
    ctx,
    body: [
      heading(esc(greeting(data.recipientName))),
      p(esc(intro)),
      facts(rows.map(([k, v]) => [k, esc(v)])),
      button(data.payUrl, 'Pay invoice'),
      data.pdfUrl ? p(link(data.pdfUrl, 'Download invoice (PDF)')) : '',
      p(esc(how)),
      p(esc(whatHappens(data))),
      p(esc(questions)),
      signoff(ctx),
    ]
      .filter(Boolean)
      .join('\n'),
  });
  const text = textLayout({
    ctx,
    lines: [
      greeting(data.recipientName),
      '',
      intro,
      '',
      ...rows.map(([k, v]) => `${k}: ${v}`),
      '',
      `Pay invoice: ${data.payUrl}`,
      ...(data.pdfUrl ? [`Download invoice (PDF): ${data.pdfUrl}`] : []),
      '',
      how,
      '',
      whatHappens(data),
      '',
      questions,
    ],
  });
  return { subject, html, text };
}
