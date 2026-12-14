import {
  button,
  clean,
  esc,
  heading,
  layout,
  list,
  p,
  signoff,
  textLayout,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

export interface WelcomeData {
  /** Parent's name as entered at sign-up (may be null). */
  parentName: string | null;
}

/** #2 — sent once, when parent onboarding completes for the first time. */
export function welcomeEmail(data: WelcomeData, ctx: EmailContext): RenderedEmail {
  const name = data.parentName ? clean(data.parentName) : '';
  const greeting = name ? `Hi ${name},` : 'Hi there,';
  const subject = `Welcome to ${ctx.productName}`;
  const addChild = `${ctx.webUrl}/parent/children/new`;

  const steps = [
    'Add a profile for your student. A nickname is all we need. No email address or photo.',
    'Let them try a short practice set. Ten minutes is plenty for a first go.',
    'Check in on Sunday. We’ll send you a short note on how the week went.',
  ];

  const html = layout({
    title: subject,
    preheader: 'Your parent account is ready. Here’s what most families do first.',
    ctx,
    body: [
      heading(esc(greeting)),
      p('Thanks for signing up. Your parent account is set up and ready to use.'),
      p('Most families start like this:'),
      list(steps.map(esc), true),
      button(addChild, 'Add a student'),
      p(
        'If anything is confusing or doesn’t work the way you expected, just reply to this email. A real person reads every reply.',
      ),
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    lines: [
      greeting,
      '',
      'Thanks for signing up. Your parent account is set up and ready to use.',
      '',
      'Most families start like this:',
      ...steps.map((s, i) => `${i + 1}. ${s}`),
      '',
      `Add a student: ${addChild}`,
      '',
      'If anything is confusing or doesn’t work the way you expected, just reply to this email. A real person reads every reply.',
    ],
  });

  return { subject, html, text };
}
