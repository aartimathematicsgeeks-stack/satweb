import { formatMoney } from '@/features/billing/format';
import { giftLengthLabel, giftThemeStyle } from '@/shared/billing/gift';
import {
  button,
  callout,
  clean,
  COLORS,
  esc,
  facts,
  FONT,
  formatDate,
  heading,
  layout,
  p,
  signoff,
  small,
  textLayout,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

/** What every gift email knows about the gift. */
interface GiftBase {
  planName: string;
  months: number;
  theme: string;
  purchaserName: string;
  recipientName: string;
  message: string | null;
  /** The card as a picture (keeps its shape at any width); older emails draw it with tables. */
  cardUrl?: string;
}

/**
 * The gift card, drawn like the one on the website: the design's gradient, a ribbon crossing it
 * with a bow, the plan and length, and who it is for and from (the gift's own names). Tables
 * only; clients without gradients (Outlook) show the first color.
 */
function giftCard(g: GiftBase, ctx: EmailContext): string {
  const t = giftThemeStyle(g.theme);
  if (g.cardUrl) {
    const alt = [
      `${ctx.productName} gift: ${clean(g.planName)}, ${giftLengthLabel(g.months)}`,
      g.recipientName ? `for ${clean(g.recipientName)}` : '',
      g.purchaserName ? `from ${clean(g.purchaserName)}` : '',
    ]
      .filter(Boolean)
      .join(', ');
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 24px;">
<tr><td align="center"><img src="${esc(g.cardUrl)}" width="400" height="253" alt="${esc(alt)}" style="display:block;width:100%;max-width:400px;height:auto;border:0;outline:none;border-radius:24px;background-color:${t.from};color:${t.ink};font-family:${FONT};font-size:16px;font-weight:800;"></td></tr></table>`;
  }
  const text = (html: string, css: string) =>
    `<p style="margin:0;font-family:${FONT};color:${t.ink};${css}">${html}</p>`;
  // Same size and proportions as the card on the gift page: 400 × 253 (1.58 : 1), with the
  // ribbon at the same place (9% wide, 22% from the right; across at 58%, 13% high).
  const ribbon = (h = '') =>
    `bgcolor="${t.ribbon}"${h ? ` height="${h}"` : ''} style="background-color:${t.ribbon};font-size:0;line-height:0;${h ? `height:${h}px;` : ''}"`;
  const names = [
    g.recipientName
      ? text(
          `For ${esc(clean(g.recipientName))}`,
          'font-size:14px;line-height:19px;font-weight:800;',
        )
      : '',
    g.purchaserName
      ? text(
          `From ${esc(clean(g.purchaserName))}`,
          'font-size:14px;line-height:19px;font-weight:700;opacity:0.88;',
        )
      : '',
  ].join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 24px;">
<tr><td align="center">
<table role="presentation" width="400" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:400px;">
<tr><td bgcolor="${t.from}" style="background-color:${t.from};background-image:linear-gradient(135deg, ${t.from} 0%, ${t.to} 100%);border-radius:24px;box-shadow:0 18px 40px -12px rgba(20,26,51,0.35);">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed;">
<tr>
<td valign="top" height="147" style="width:69%;height:147px;padding:22px 6px 0 22px;">
${text(`${esc(ctx.productName)} gift`, 'font-size:11px;line-height:15px;font-weight:800;letter-spacing:2.2px;text-transform:uppercase;opacity:0.85;')}
${text(esc(clean(g.planName)), 'font-size:30px;line-height:36px;font-weight:800;letter-spacing:-0.5px;')}
${text(`${esc(giftLengthLabel(g.months))} of SAT prep`, 'font-size:15px;line-height:20px;font-weight:700;opacity:0.92;')}
</td>
<td bgcolor="${t.ribbon}" style="width:9%;background-color:${t.ribbon};font-size:0;line-height:0;">&nbsp;</td>
<td valign="top" align="right" style="width:22%;padding:16px 16px 0 0;font-family:${FONT};color:${t.ink};font-size:16px;line-height:16px;">&#10022;</td>
</tr>
<tr>
<td ${ribbon('33')}>&nbsp;</td>
<td bgcolor="${t.ribbon}" height="33" align="center" valign="middle" style="background-color:${t.ribbon};height:33px;font-size:30px;line-height:33px;">🎀</td>
<td ${ribbon('33')}>&nbsp;</td>
</tr>
<tr>
<td valign="bottom" height="73" style="height:73px;padding:0 10px 16px 22px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td valign="bottom" style="font-size:34px;line-height:38px;width:44px;">${t.emoji}</td>
<td valign="bottom" align="right" style="text-align:right;">${names}</td>
</tr></table>
</td>
<td ${ribbon()}>&nbsp;</td>
<td>&nbsp;</td>
</tr>
</table>
</td></tr></table>
</td></tr></table>`;
}

/** The buyer's note, quoted. */
function note(g: GiftBase): string {
  if (!g.message) return '';
  const lines = esc(g.message.trim()).replace(/\r?\n/g, '<br>');
  return callout(
    `<em>“${lines}”</em><br><span style="color:${COLORS.muted};font-size:14px;">${esc(clean(g.purchaserName))}</span>`,
  );
}

/** "gift-received": to the recipient, when paid or on the day the buyer chose. */
export interface GiftReceivedData extends GiftBase {
  code: string;
  /** /gift/redeem/<code>. */
  url: string;
  claimBy: string;
}

export function giftReceivedEmail(d: GiftReceivedData, ctx: EmailContext): RenderedEmail {
  const from = clean(d.purchaserName);
  const length = giftLengthLabel(d.months);
  const subject = `${from} sent you a gift: ${length} of ${ctx.productName} ${clean(d.planName)}`;
  const greeting = `Hi ${clean(d.recipientName)},`;
  const intro = `${from} has given you ${length} of ${ctx.productName} ${clean(d.planName)}, already paid for. It includes unlimited SAT practice, the full library of full-length mock tests and detailed progress reports for the students on your account.`;
  const timing = `Your gift time starts on the day you claim it, not today, so you get the full ${length}.`;
  const how = `Claim it with a free parent account (it takes a minute; already have one? just log in). Nothing renews and no card is needed: when it ends, you decide whether to continue.`;
  const rows: [string, string][] = [
    ['Gift code', d.code],
    ['Claim before', formatDate(d.claimBy)],
  ];
  const html = layout({
    title: subject,
    preheader: `${length} of ${clean(d.planName)} from ${from}. Claim it in a minute.`,
    ctx,
    body: [
      heading(esc(greeting)),
      giftCard(d, ctx),
      note(d),
      p(esc(intro)),
      button(d.url, 'Claim your gift'),
      facts(rows.map(([k, v]) => [k, esc(v)])),
      small(esc(timing)),
      p(esc(how)),
      small(
        esc(
          `Not sure about this email? It was sent because ${from} bought a gift for this address. If it isn’t meant for you, you can ignore it.`,
        ),
      ),
      signoff(ctx),
    ]
      .filter(Boolean)
      .join('\n'),
  });
  const text = textLayout({
    ctx,
    lines: [
      greeting,
      '',
      intro,
      ...(d.message ? ['', `Message from ${from}:`, `“${d.message.trim()}”`] : []),
      '',
      `Claim your gift: ${d.url}`,
      '',
      ...rows.map(([k, v]) => `${k}: ${v}`),
      timing,
      '',
      how,
    ],
  });
  return { subject, html, text };
}

/** "gift-receipt": to the buyer once paid. */
export interface GiftReceiptData extends GiftBase {
  recipientEmail: string;
  amountMinor: number;
  /** Promo discount included (0 or missing = none), and its code. */
  discountMinor?: number;
  promoCode?: string | null;
  currency: string;
  /** When the recipient's email goes out (null = already sent). */
  deliverAt: string | null;
  orderUrl: string;
  claimUrl: string;
  claimBy: string;
}

export function giftReceiptEmail(d: GiftReceiptData, ctx: EmailContext): RenderedEmail {
  const to = clean(d.recipientName);
  const subject = `Your gift for ${to} is on its way`;
  const when = d.deliverAt
    ? `We’ll email ${to} (${clean(d.recipientEmail)}) on ${formatDate(d.deliverAt)} with a link to claim it.`
    : `We’ve emailed ${to} (${clean(d.recipientEmail)}) a link to claim it.`;
  const share = `You can also share the claim link yourself, for example in a card or a message: ${d.claimUrl}`;
  const rows: [string, string][] = [
    ['Gift', `${clean(d.planName)}, ${giftLengthLabel(d.months)}`],
    ['For', `${to} (${clean(d.recipientEmail)})`],
    ['Paid', formatMoney(d.amountMinor, d.currency)],
    ...(d.discountMinor && d.promoCode
      ? ([
          ['Promo code', `${clean(d.promoCode)} (${formatMoney(d.discountMinor, d.currency)} off)`],
        ] as [string, string][])
      : []),
    ['Can be claimed until', formatDate(d.claimBy)],
  ];
  const nothingRenews =
    'This was a one-time payment: nothing renews and we don’t keep your card. When the gift ends, it’s up to them whether to continue.';
  const html = layout({
    title: subject,
    preheader: d.deliverAt ? `It arrives on ${formatDate(d.deliverAt)}.` : 'They have it now.',
    ctx,
    body: [
      heading(esc('Thank you. Your gift is ready')),
      giftCard(d, ctx),
      p(esc(when)),
      facts(rows.map(([k, v]) => [k, esc(v)])),
      button(d.orderUrl, 'See your gift'),
      p(esc(share)),
      small(esc(nothingRenews)),
      signoff(ctx),
    ].join('\n'),
  });
  const text = textLayout({
    ctx,
    lines: [
      'Thank you. Your gift is ready.',
      '',
      when,
      '',
      ...rows.map(([k, v]) => `${k}: ${v}`),
      '',
      `See your gift: ${d.orderUrl}`,
      '',
      share,
      '',
      nothingRenews,
    ],
  });
  return { subject, html, text };
}

/** "gift-claimed": to the buyer when the recipient adds it to their account. */
export interface GiftClaimedData extends GiftBase {
  /** The recipient's account name. */
  claimedBy: string;
  startsAt: string;
  endsAt: string;
}

export function giftClaimedEmail(d: GiftClaimedData, ctx: EmailContext): RenderedEmail {
  const who = clean(d.claimedBy);
  const subject = `${who} claimed your gift`;
  const body = `Good news: ${who} has added your gift of ${giftLengthLabel(d.months)} of ${ctx.productName} ${clean(d.planName)} to their account. It runs until ${formatDate(d.endsAt)}.`;
  const html = layout({
    title: subject,
    preheader: `It runs until ${formatDate(d.endsAt)}.`,
    ctx,
    body: [
      heading(esc(`${who} claimed your gift`)),
      p(esc(body)),
      p(esc('Thank you for sharing it.')),
      signoff(ctx),
    ].join('\n'),
  });
  const text = textLayout({ ctx, lines: [body, '', 'Thank you for sharing it.'] });
  return { subject, html, text };
}

/** "gift-ending": to the recipient 7 days before the gift ends (nothing lined up after it). */
export interface GiftEndingData {
  parentName: string | null;
  purchaserName: string;
  planName: string;
  endsAt: string;
}

export function giftEndingEmail(d: GiftEndingData, ctx: EmailContext): RenderedEmail {
  const end = formatDate(d.endsAt);
  const subject = `Your gifted ${clean(d.planName)} ends on ${end}`;
  const greeting = d.parentName ? `Hi ${clean(d.parentName)},` : 'Hi there,';
  const body = `The ${clean(d.planName)} plan that ${clean(d.purchaserName)} gave you ends on ${end}. After that your account moves to the free plan, and every student’s progress is kept.`;
  const choice = `If you’d like to keep everything, choose a plan now: your first payment is only taken on ${end}, when the gift ends. Or do nothing and stay on the free plan.`;
  const url = `${ctx.webUrl}/parent/billing`;
  const html = layout({
    title: subject,
    preheader: 'Keep going, or stay on the free plan: it’s your choice.',
    ctx,
    body: [
      heading(esc(greeting)),
      p(esc(body)),
      p(esc(choice)),
      button(url, 'See plans'),
      signoff(ctx),
    ].join('\n'),
  });
  const text = textLayout({
    ctx,
    lines: [greeting, '', body, '', choice, '', `See plans: ${url}`],
  });
  return { subject, html, text };
}
