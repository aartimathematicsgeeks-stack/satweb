import {
  button,
  clean,
  esc,
  facts,
  formatDate,
  heading,
  layout,
  p,
  signoff,
  textLayout,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

/** What the admin arranged for the family, in the words the email uses. */
export type ParentInviteEmailArrangement =
  | { kind: 'NONE' }
  | { kind: 'GRANT'; planName: string; until: string }
  | {
      kind: 'PAYMENT_LINK';
      planName: string;
      interval: 'MONTH' | 'YEAR';
      /** e.g. "25% off" (null without a promo). */
      discountLabel: string | null;
    };

/** "parent-invite": an admin invited this address to create a parent account. */
export interface ParentInviteData {
  /** The name the admin entered (null → "Hi there,"). */
  name: string | null;
  /** The invited address (the only one the invitation works with). */
  email: string;
  /** /invite/<token>. */
  url: string;
  /** Link validity (ISO). */
  expiresAt: string;
  arrangement: ParentInviteEmailArrangement;
}

/** One sentence on what is waiting for the family, or null when nothing was arranged. */
function arrangementLine(a: ParentInviteEmailArrangement): string | null {
  if (a.kind === 'GRANT')
    return `We’ve arranged ${clean(a.planName)} for your family until ${formatDate(a.until)}, free of charge. It starts as soon as your account is ready.`;
  if (a.kind === 'PAYMENT_LINK') {
    const billing = a.interval === 'YEAR' ? 'yearly' : 'monthly';
    return a.discountLabel
      ? `We’ve set up ${clean(a.planName)} (${billing}) for your family with ${clean(a.discountLabel)}. Once your account is ready, we’ll take you straight to the payment page.`
      : `We’ve set up ${clean(a.planName)} (${billing}) for your family. Once your account is ready, we’ll take you straight to the payment page.`;
  }
  return null;
}

export function parentInviteEmail(data: ParentInviteData, ctx: EmailContext): RenderedEmail {
  const name = data.name ? clean(data.name) : '';
  const greeting = name ? `Hi ${name},` : 'Hi there,';
  const email = clean(data.email);
  const subject = `You’re invited to ${ctx.productName}`;
  const intro = `The ${ctx.productName} team has invited you to create a parent account. ${ctx.productName} helps high school students prepare for the Digital SAT with skill lessons, practice questions and full-length mock tests, and shows you how they are doing.`;
  const arranged = arrangementLine(data.arrangement);
  const how = `It takes a minute: choose a password, or continue with Google using ${email}. Then add a profile for your student.`;
  const rows: [string, string][] = [
    ['Your email', email],
    ['Link works until', formatDate(data.expiresAt)],
  ];
  const notYou =
    'Not expecting this? You can ignore this email. Nothing is set up until you finish creating the account yourself.';

  const html = layout({
    title: subject,
    preheader: arranged ?? 'Finish creating your parent account in a minute.',
    ctx,
    body: [
      heading(esc(greeting)),
      p(esc(intro)),
      arranged ? p(esc(arranged)) : '',
      button(data.url, 'Finish creating your account'),
      facts(rows.map(([k, v]) => [k, esc(v)])),
      p(esc(how)),
      p(esc(notYou)),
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
      ...(arranged ? ['', arranged] : []),
      '',
      `Finish creating your account: ${data.url}`,
      '',
      ...rows.map(([k, v]) => `${k}: ${v}`),
      '',
      how,
      '',
      notYou,
    ],
  });
  return { subject, html, text };
}
