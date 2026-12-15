/**
 * Small HTML/text building blocks shared by every app email. Table-based, inline styles only
 * (no external CSS, no scripts, no forms) so it renders the same in Gmail, Outlook and Apple Mail.
 *
 * Every value that came from a user (names, nicknames) MUST pass through `esc()` before it is
 * placed in HTML. The helpers below take already-escaped HTML unless their parameter says `text`.
 */

import { DEFAULT_BRAND } from '@/shared/constants';

/** The app's palette: cyan primary, ink text on cool gray paper (Mathematics Geek palette). */
export const COLORS = {
  page: '#F9FAFB',
  card: '#FFFFFF',
  border: '#E5E7EB',
  ink: '#111827',
  muted: '#6B7280',
  faint: '#8A8F9C',
  primary: '#0E7490',
  soft: '#ECFEFF',
} as const;

export const FONT = "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/** Rendering context: where links point and who the email is from. */
export interface EmailContext {
  /** Absolute site URL without a trailing slash, e.g. https://sat.mathematicsgeek.com. */
  webUrl: string;
  supportEmail: string;
  productName: string;
  companyName: string;
  /** One-click unsubscribe URL for optional emails (badges, weekly summary, lead emails). */
  unsubscribeUrl?: string;
  /** `lead`: the recipient took the free assessment and has no account (different footer). */
  audience?: 'parent' | 'lead' | 'prospect-parent' | 'invitee' | 'gift-recipient' | 'gift-buyer';
}

/** The lesson videos channel, linked at the bottom of every email. */
const YOUTUBE_URL = DEFAULT_BRAND.youtubeUrl;

/** First footer line: why the recipient is getting this email. Plain text. */
function receivingLine(ctx: EmailContext, reason?: string): string {
  if (ctx.audience === 'lead')
    return `You’re receiving this because this email address was used for the Quick Assessment on ${ctx.productName}.`;
  if (ctx.audience === 'prospect-parent')
    return `You’re receiving this because we’d like to introduce ${ctx.productName} to your family. If it isn’t for you, reply “no thanks” and we won’t write again.`;
  if (ctx.audience === 'invitee')
    return `You’re receiving this because the ${ctx.productName} team invited this email address to create a parent account.`;
  if (ctx.audience === 'gift-recipient')
    return `You’re receiving this because someone bought a ${ctx.productName} gift for this email address.`;
  if (ctx.audience === 'gift-buyer')
    return `You’re receiving this because you bought a gift on ${ctx.productName} with this email address.`;
  return `You’re receiving this because you have an ${ctx.productName} parent account${reason ? ` ${reason}` : ''}.`;
}

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
  /** Extra MIME headers (List-Unsubscribe for optional emails). */
  headers?: Record<string, string>;
}

const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Escapes text for HTML element content and attribute values. */
export function esc(value: string | number): string {
  return String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]!);
}

/** Collapses whitespace and strips control characters (CR/LF in subjects, odd nickname input). */
export function clean(value: string): string {
  return value
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** "Asha’s" — possessive used in subjects and headings. */
export function possessive(name: string): string {
  return `${name}’s`;
}

/** "Asha", "Asha and Kabir", "Asha, Kabir and Meera". */
export function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? '';
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

export function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}

/** "November 21, 2026" (UTC calendar date). */
export function formatDate(iso: string | Date): string {
  return new Date(iso).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** "November 21" (UTC calendar date), for subjects, where the year is noise. */
export function formatDayMonth(iso: string | Date): string {
  return new Date(iso).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
}

/** "November 9–15" or "October 28 – November 3" (UTC calendar dates). */
export function formatRange(fromIso: string, toIso: string): string {
  const from = new Date(fromIso);
  const to = new Date(toIso);
  if (from.getUTCMonth() === to.getUTCMonth()) return `${formatDayMonth(from)}–${to.getUTCDate()}`;
  return `${formatDayMonth(from)} – ${formatDayMonth(to)}`;
}

// ------------------------------------------------------------------------------------ HTML blocks

const TEXT = `font-family:${FONT};color:${COLORS.ink};`;

export function heading(html: string): string {
  return `<h1 style="margin:0 0 20px;${TEXT}font-size:22px;line-height:30px;font-weight:800;">${html}</h1>`;
}

export function subheading(html: string): string {
  return `<h2 style="margin:28px 0 12px;${TEXT}font-size:18px;line-height:26px;font-weight:800;">${html}</h2>`;
}

export function p(html: string): string {
  return `<p style="margin:0 0 16px;${TEXT}font-size:16px;line-height:26px;">${html}</p>`;
}

export function small(html: string): string {
  return `<p style="margin:0 0 16px;font-family:${FONT};color:${COLORS.muted};font-size:14px;line-height:22px;">${html}</p>`;
}

export function link(href: string, html: string): string {
  return `<a href="${esc(href)}" style="color:${COLORS.primary};text-decoration:underline;">${html}</a>`;
}

/** Bulletproof button (a padded link inside a colored cell). One per email. */
export function button(href: string, label: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 24px;">
<tr><td align="center" bgcolor="${COLORS.primary}" style="border-radius:8px;background-color:${COLORS.primary};">
<a href="${esc(href)}" target="_blank" style="display:inline-block;padding:13px 24px;font-family:${FONT};font-size:16px;line-height:20px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:8px;">${esc(label)}</a>
</td></tr></table>`;
}

/** Numbered or bulleted list; items are HTML. */
export function list(items: string[], ordered = false): string {
  const tag = ordered ? 'ol' : 'ul';
  const lis = items
    .map(
      (i) =>
        `<li style="margin:0 0 10px;padding-left:4px;${TEXT}font-size:16px;line-height:24px;">${i}</li>`,
    )
    .join('');
  return `<${tag} style="margin:0 0 20px;padding-left:22px;">${lis}</${tag}>`;
}

/** Two-column facts table (label → value). Values are HTML. */
export function facts(rows: [label: string, valueHtml: string][]): string {
  const trs = rows
    .map(
      ([label, value], i) =>
        `<tr><td style="padding:10px 12px 10px 0;${i ? `border-top:1px solid ${COLORS.border};` : ''}font-family:${FONT};font-size:15px;line-height:22px;color:${COLORS.muted};width:46%;vertical-align:top;">${esc(label)}</td><td style="padding:10px 0;${i ? `border-top:1px solid ${COLORS.border};` : ''}${TEXT}font-size:15px;line-height:22px;font-weight:700;vertical-align:top;">${value}</td></tr>`,
    )
    .join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;">${trs}</table>`;
}

/** Soft tinted box for a highlighted item (a badge, a suggestion). */
export function callout(html: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;">
<tr><td style="padding:16px 18px;background-color:${COLORS.soft};border-radius:10px;${TEXT}font-size:15px;line-height:23px;">${html}</td></tr></table>`;
}

/**
 * A full-width picture (hosted under PUBLIC_WEB_URL/email/, see scripts/email-images) with an
 * optional caption. Width 524 = the card's inner width; retina source files are 2x.
 */
export function image(src: string, alt: string, caption?: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px;">
<tr><td><img src="${esc(src)}" width="524" alt="${esc(alt)}" style="display:block;width:100%;max-width:524px;height:auto;border:0;outline:none;border-radius:14px;"></td></tr>${
    caption
      ? `\n<tr><td style="padding:8px 2px 0;font-family:${FONT};font-size:13px;line-height:19px;color:${COLORS.muted};">${esc(caption)}</td></tr>`
      : ''
  }
</table>`;
}

/** A personal sign-off (e.g. "Warm regards" / "Founder, SATGenius"); lines are plain text. */
export function signature(lines: string[]): string {
  return `<p style="margin:24px 0 0;${TEXT}font-size:16px;line-height:26px;">${lines.map(esc).join('<br>')}</p>`;
}

/** "The SATGenius team", using the deployment's product name when a context is given. */
export function teamName(ctx?: Pick<EmailContext, 'productName'>): string {
  return `The ${ctx?.productName || DEFAULT_BRAND.productName} team`;
}

export function signoff(ctx?: Pick<EmailContext, 'productName'>): string {
  return `<p style="margin:24px 0 0;${TEXT}font-size:16px;line-height:26px;">${esc(teamName(ctx))}</p>`;
}

export interface LayoutInput {
  /** <title> and the subject. */
  title: string;
  /** Hidden inbox preview line. Plain text. */
  preheader: string;
  /** Card contents (HTML). */
  body: string;
  /** Why the recipient got this, e.g. "badge emails are switched on". Plain text. */
  reason?: string;
  ctx: EmailContext;
}

/** Last footer line: the YouTube icon, linking to the channel (icon is a hosted 2x PNG). */
function youtubeLine(ctx: EmailContext): string | null {
  if (!YOUTUBE_URL) return null;
  const icon = `${ctx.webUrl}/brand/email-youtube.png`;
  return `<a href="${esc(YOUTUBE_URL)}" target="_blank" style="display:inline-block;text-decoration:none;"><img src="${esc(icon)}" width="28" height="20" alt="${esc(ctx.productName)} on YouTube" style="display:block;border:0;outline:none;width:28px;height:20px;"></a>`;
}

/** Wraps card content in the shared page: logo, white card on #F9FAFB, footer. */
export function layout({ title, preheader, body, reason, ctx }: LayoutInput): string {
  const logo = `${ctx.webUrl}/brand/email-logo.png`;
  const footerLines = [
    esc(receivingLine(ctx, reason)),
    ctx.unsubscribeUrl
      ? ctx.audience === 'lead' || ctx.audience === 'prospect-parent'
        ? link(ctx.unsubscribeUrl, 'Unsubscribe')
        : `${link(ctx.unsubscribeUrl, 'Unsubscribe from these emails')} · ${link(`${ctx.webUrl}/parent/settings`, 'Email settings')}`
      : null,
    `Questions? Write to ${link(`mailto:${ctx.supportEmail}`, esc(ctx.supportEmail))}.`,
    ctx.companyName === ctx.productName
      ? null
      : `${esc(ctx.productName)} is a product of ${esc(ctx.companyName)}.`,
    youtubeLine(ctx),
  ].filter(Boolean);
  // Padding after the preheader stops clients pulling body text into the inbox preview.
  const spacer = '&#8199;&#847;'.repeat(40);
  return `<!doctype html>
<html lang="en" dir="ltr" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${COLORS.page};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px;color:${COLORS.page};">${esc(preheader)}${spacer}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLORS.page}" style="background-color:${COLORS.page};">
<tr><td align="center" style="padding:32px 12px 40px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:580px;">
<tr><td style="padding:0 8px 20px;">
<a href="${esc(ctx.webUrl)}" target="_blank" style="text-decoration:none;"><img src="${esc(logo)}" width="160" height="40" alt="${esc(ctx.productName)}" style="display:block;border:0;outline:none;width:160px;height:40px;font-family:${FONT};font-size:18px;font-weight:800;color:${COLORS.ink};"></a>
</td></tr>
<tr><td bgcolor="${COLORS.card}" style="background-color:${COLORS.card};border:1px solid ${COLORS.border};border-radius:12px;padding:32px 28px;">
${body}
</td></tr>
<tr><td style="padding:24px 8px 0;font-family:${FONT};font-size:12px;line-height:19px;color:${COLORS.faint};">
${footerLines.map((l) => `<p style="margin:0 0 6px;">${l}</p>`).join('\n')}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>
`;
}

// ------------------------------------------------------------------------------------ plain text

export interface TextInput {
  /** Paragraphs / lines of the body (plain text). Empty strings become blank lines. */
  lines: string[];
  reason?: string;
  ctx: EmailContext;
  /** Replaces the default "The SATGenius team" sign-off (already part of `lines`). */
  signedInLines?: boolean;
}

/** The plain-text alternative: same words, links written out in full. */
export function textLayout({ lines, reason, ctx, signedInLines }: TextInput): string {
  const footer = [
    receivingLine(ctx, reason),
    ctx.unsubscribeUrl ? `Unsubscribe: ${ctx.unsubscribeUrl}` : null,
    ctx.unsubscribeUrl && (ctx.audience === 'parent' || ctx.audience === undefined)
      ? `Email settings: ${ctx.webUrl}/parent/settings`
      : null,
    `Questions? Write to ${ctx.supportEmail}.`,
    ctx.companyName === ctx.productName
      ? null
      : `${ctx.productName} is a product of ${ctx.companyName}.`,
    YOUTUBE_URL ? `YouTube: ${YOUTUBE_URL}` : null,
  ].filter(Boolean);
  const signoff = signedInLines ? [] : ['', teamName(ctx)];
  return `${[...lines, ...signoff, '', '---', ...footer].join('\n')}\n`;
}

/** RFC 2369 + RFC 8058 headers for optional emails. */
export function unsubscribeHeaders(ctx: EmailContext): Record<string, string> | undefined {
  if (!ctx.unsubscribeUrl) return undefined;
  return {
    'List-Unsubscribe': `<${ctx.unsubscribeUrl}>, <mailto:${ctx.supportEmail}?subject=unsubscribe>`,
    'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
  };
}
