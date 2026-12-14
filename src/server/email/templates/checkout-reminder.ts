import { formatMoney } from '@/features/billing/format';
import {
  clean,
  COLORS,
  esc,
  FONT,
  formatDate,
  layout,
  p,
  signoff,
  small,
  textLayout,
  unsubscribeHeaders,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

/**
 * "checkout-reminder": to a parent who started checkout and didn't finish, with a promo code
 * and a link that opens checkout with the code applied. All prices are the parent's own (their
 * country's price for the plan and billing period they chose).
 */
export interface CheckoutReminderData {
  parentName: string | null;
  planName: string;
  interval: 'MONTH' | 'YEAR';
  /** Student profiles the plan allows. */
  maxStudents: number;
  /** What the plan includes, as short lines ("Unlimited practice and worksheets"). */
  features: string[];
  currency: string;
  /** One period at the normal price, and the discount on the first payment. */
  priceMinor: number;
  discountMinor: number;
  promoCode: string;
  /** e.g. 25 (percent codes) or null for a fixed amount. */
  percentOff: number | null;
  /** The offer's name, e.g. "Exam Season Sprint" (the code's description). */
  offerName: string | null;
  /** When the code stops working (null = no end date). */
  promoEndsAt: string | null;
  /** Opens checkout with the plan and code already chosen. */
  payUrl: string;
}

const T = `font-family:${FONT};`;

export function checkoutReminderEmail(d: CheckoutReminderData, ctx: EmailContext): RenderedEmail {
  const name = d.parentName ? clean(d.parentName).split(/\s+/)[0]! : '';
  const plan = clean(d.planName);
  const period = d.interval === 'YEAR' ? '1 year' : '1 month';
  const price = formatMoney(d.priceMinor, d.currency);
  const total = d.priceMinor - d.discountMinor;
  const now = formatMoney(total, d.currency);
  const saved = formatMoney(d.discountMinor, d.currency);
  const code = clean(d.promoCode);
  const off = d.percentOff ? `${d.percentOff}% off` : `${saved} off`;
  const ends = d.promoEndsAt ? formatDate(d.promoEndsAt) : null;
  // "About $12 a month" for a yearly plan, in whole units.
  const perMonth =
    d.interval === 'YEAR'
      ? formatMoney(Math.round(total / 12 / 100) * 100, d.currency).replace(/\.00$/, '')
      : null;
  const kids = d.maxStudents === 1 ? 'one student' : `up to ${d.maxStudents} students`;

  const subject = `${name ? `${name}, your` : 'Your'} ${plan} plan is waiting, now ${off}`;
  const greeting = name ? `Hi ${name},` : 'Hi there,';
  const intro = `You were one step away from ${ctx.productName} ${plan}. We’ve kept everything ready for you, and while the offer lasts, your first payment is ${off}.`;
  const why = `SAT scores move with steady practice on the real format: timed modules, careful review of every mistake and regular full-length tests. ${plan} gives ${kids} all of it, every day, with progress you can see.`;
  const linkNote = `The button opens your personal payment page with ${plan} (${period}) and ${code} already applied. It takes about a minute.`;
  const fine = `Secure card payment through Stripe. ${code} takes ${saved} off your first payment; after that ${plan} renews at ${price} a ${d.interval === 'YEAR' ? 'year' : 'month'} until you cancel, which you can do any time from your account. Prefer to wait? Nothing changes: your free plan stays as it is.`;

  // ---- the offer: a gradient ticket with the code
  const offer = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 22px;">
<tr><td bgcolor="${COLORS.primary}" style="background-color:${COLORS.primary};background-image:linear-gradient(135deg,#0E7490 0%,#0B5649 55%,#111827 100%);border-radius:20px;padding:26px 24px;" align="center">
${d.offerName ? `<p style="margin:0 0 6px;${T}font-size:12px;line-height:16px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#FFD3C7;">${esc(clean(d.offerName))}</p>` : ''}
<p style="margin:0;${T}font-size:44px;line-height:50px;font-weight:800;color:#FFFFFF;letter-spacing:-1px;">${esc(off.toUpperCase())}</p>
<p style="margin:2px 0 16px;${T}font-size:16px;line-height:22px;font-weight:700;color:#FFFFFF;opacity:0.92;">your first payment for ${esc(plan)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr>
<td style="border:2px dashed #D97706;border-radius:12px;background-color:rgba(255,255,255,0.12);padding:10px 22px;${T}font-size:24px;line-height:28px;font-weight:800;letter-spacing:4px;color:#FFFFFF;">${esc(code)}</td>
</tr></table>
${ends ? `<p style="margin:14px 0 0;${T}font-size:14px;line-height:20px;font-weight:700;color:#FFFFFF;opacity:0.9;">Ends ${esc(ends)}</p>` : ''}
</td></tr></table>`;

  // ---- the price, before and after
  const priceBox = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px;border:1px solid ${COLORS.border};border-radius:16px;">
<tr><td style="padding:20px 22px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td valign="middle" style="${T}">
<p style="margin:0;font-size:13px;line-height:18px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${COLORS.primary};">${esc(plan)} · ${esc(period)}</p>
<p style="margin:4px 0 0;font-size:15px;line-height:22px;color:${COLORS.muted};">For ${esc(kids)}${perMonth ? `, about ${esc(perMonth)} a month` : ''}</p>
</td>
<td valign="middle" align="right" style="${T}white-space:nowrap;">
<p style="margin:0;font-size:16px;line-height:20px;color:${COLORS.faint};text-decoration:line-through;">${esc(price)}</p>
<p style="margin:2px 0 0;font-size:30px;line-height:34px;font-weight:800;color:${COLORS.ink};">${esc(now)}</p>
</td>
</tr></table>
<p style="margin:14px 0 0;${T}font-size:14px;line-height:20px;"><span style="display:inline-block;background-color:#DDF7EC;color:#0E7A50;font-weight:800;border-radius:999px;padding:5px 12px;">You save ${esc(saved)}</span></p>
</td></tr></table>`;

  // ---- one big button
  const cta = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 10px;">
<tr><td align="center" bgcolor="${COLORS.primary}" style="border-radius:999px;background-color:${COLORS.primary};">
<a href="${esc(d.payUrl)}" target="_blank" style="display:block;padding:16px 24px;${T}font-size:18px;line-height:22px;font-weight:800;color:#FFFFFF;text-decoration:none;border-radius:999px;">Complete my purchase: ${esc(now)} →</a>
</td></tr></table>
<p style="margin:0 0 24px;${T}font-size:13px;line-height:19px;color:${COLORS.muted};text-align:center;">${esc(linkNote)}</p>`;

  // ---- what they get
  const ticks = d.features
    .map(
      (f) =>
        `<tr><td valign="top" style="width:28px;padding:0 0 10px;${T}font-size:16px;line-height:24px;color:#1FB57A;font-weight:800;">✓</td><td style="padding:0 0 10px;${T}font-size:16px;line-height:24px;color:${COLORS.ink};">${esc(f)}</td></tr>`,
    )
    .join('');
  const gets = `<p style="margin:4px 0 12px;${T}font-size:18px;line-height:26px;font-weight:800;color:${COLORS.ink};">What ${esc(plan)} unlocks</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 18px;">${ticks}</table>`;

  const html = layout({
    title: subject,
    preheader: `${code} takes ${saved} off: ${plan} for ${now} instead of ${price}${ends ? `, until ${ends}` : ''}.`,
    ctx,
    reason: 'and started a checkout',
    body: [
      `<h1 style="margin:0 0 16px;${T}color:${COLORS.ink};font-size:24px;line-height:32px;font-weight:800;">${esc(greeting)} your ${esc(plan)} plan is still waiting</h1>`,
      p(esc(intro)),
      offer,
      priceBox,
      cta,
      gets,
      p(esc(why)),
      small(esc(fine)),
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    reason: 'and started a checkout',
    lines: [
      greeting,
      '',
      intro,
      '',
      `${d.offerName ? `${clean(d.offerName)}: ` : ''}${off} your first payment with code ${code}${ends ? ` (ends ${ends})` : ''}.`,
      `${plan}, ${period}: ${now} instead of ${price}. You save ${saved}.`,
      '',
      `Complete your purchase: ${d.payUrl}`,
      linkNote,
      '',
      `What ${plan} unlocks:`,
      ...d.features.map((f) => `- ${f}`),
      '',
      why,
      '',
      fine,
    ],
  });

  return { subject, html, text, headers: unsubscribeHeaders(ctx) };
}
