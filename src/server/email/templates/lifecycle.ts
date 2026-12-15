import { FREE_TIER, paymentsEnabled } from '@/shared/constants';
import {
  button,
  clean,
  esc,
  heading,
  layout,
  list,
  p,
  possessive,
  signoff,
  small,
  subheading,
  textLayout,
  unsubscribeHeaders,
  type EmailContext,
  type RenderedEmail,
} from '../layout';
import { freePlan, registerUrl, scope, type LeadPersonal } from './leads';

/**
 * Automatic follow-ups chosen each day by the lifecycle-emails cron
 * (src/server/modules/lifecycle). Both kinds are optional emails with one-click unsubscribe:
 * - `lead-follow-up`: up to three emails to a diagnostic lead who opted in (kind `leads`).
 * - `activation`: the first week of a new parent account, only with product-email consent
 *   (kind `product`). Never addressed to students.
 */

// ------------------------------------------------------------------------------ shared copy

/** What Premium adds over the free plan (matches the Premium plan's features). */
export const PREMIUM_ADDS = [
  'Unlimited practice questions and printable worksheets, with no daily cap.',
  'Every full-length SAT mock test, timed like the real thing, with a review of every answer.',
  'The AI tutor for step-by-step help, only if you switch it on for your student.',
  'Detailed progress reports by domain and skill.',
];

export const FREE_STAYS = `The free plan stays free: ${FREE_TIER.practiceQuestionsPerDay} practice questions a day, ${FREE_TIER.mockExamsPerMonth} mock test a month and every lesson, with no card needed.`;

function priceLine(premiumPerMonth: string | null | undefined): string | null {
  return premiumPerMonth
    ? `Premium costs ${premiumPerMonth} a month, and you can cancel any time.`
    : null;
}

// --------------------------------------------------------------------------- lead-follow-up

export type LeadFollowUpStep = 1 | 2 | 3;

export interface LeadFollowUpData extends LeadPersonal {
  step: LeadFollowUpStep;
}

const PRACTICE_TIPS = [
  'Short and often works better than long and rare: 20 to 30 minutes a day is plenty.',
  'After a wrong answer, read the explanation before moving on. That is where most of the learning happens.',
  'Come back to the same skill a few days later. A second try shows what has stuck.',
  'Take a full-length timed test every few weeks to build stamina and see how the score estimate moves.',
];

const HOW_IT_WORKS: [string, string][] = [
  ['Skill lessons', 'explain each SAT skill clearly, with a worked example.'],
  ['Practice with explanations', 'after every answer, so a mistake turns into something learned.'],
  [
    'Full-length mock tests',
    'timed like the Digital SAT, with a score estimate and a review of every question.',
  ],
  ['A weekly summary for you', 'with time spent, accuracy and the skills to practice next.'],
];

/** Day 1, 3 and 7 after the diagnostic: tips for the result, how it works, the free account. */
export function leadFollowUpEmail(d: LeadFollowUpData, ctx: EmailContext): RenderedEmail {
  const register = registerUrl(ctx, d);
  const focus = d.completed ? d.focus.map(clean) : [];
  const where = clean(scope(d));
  let subject: string;
  let preheader: string;
  const html: string[] = [];
  const text: string[] = [];

  if (d.step === 1) {
    subject = 'Practice tips after the Quick Assessment';
    preheader = focus.length
      ? `Where to start: ${focus.join(', ')}.`
      : 'A few simple habits that make SAT practice work.';
    const intro = `Thanks for taking the Quick Assessment (${where}). Here are a few habits that help students improve steadily.`;
    html.push(heading('Practice tips for your student'), p(esc(intro)));
    text.push('Practice tips for your student', '', intro, '');
    if (focus.length) {
      const lead = 'From the Quick Assessment, these skills are a good place to start:';
      html.push(p(esc(lead)), list(focus.map(esc)));
      text.push(lead, ...focus.map((f) => `- ${f}`), '');
    }
    html.push(subheading('What helps'), list(PRACTICE_TIPS.map(esc)));
    text.push('What helps:', ...PRACTICE_TIPS.map((t) => `- ${t}`), '');
  } else if (d.step === 2) {
    subject = `How ${ctx.productName} works`;
    preheader = 'Lessons, practice with explanations, mock tests and a weekly note for you.';
    const intro = `${ctx.productName} helps high school students prepare for the Digital SAT a little every day, and shows parents how it is going.`;
    html.push(
      heading(esc(subject)),
      p(esc(intro)),
      list(HOW_IT_WORKS.map(([a, b]) => `<strong>${esc(a)}</strong> ${esc(b)}`)),
    );
    text.push(subject, '', intro, '', ...HOW_IT_WORKS.map(([a, b]) => `- ${a}: ${b}`), '');
    if (focus.length) {
      const line = `With an account, your student can practice ${focus.join(', ')} first.`;
      html.push(p(esc(line)));
      text.push(line, '');
    }
  } else {
    subject = 'Your free account is one step away';
    preheader = 'No card needed. A little practice every day adds up.';
    const intro = `A free parent account gives your student ${freePlan()}.`;
    const last =
      'This is the last email in this short series. We won’t send more follow-ups about the Quick Assessment.';
    html.push(heading('Keep practicing, for free'), p(esc(intro)));
    text.push('Keep practicing, for free', '', intro, '');
    if (focus.length) {
      const line = `Your dashboard will start with the skills from the Quick Assessment: ${focus.join(', ')}.`;
      html.push(p(esc(line)));
      text.push(line, '');
    }
    html.push(small(esc(last)));
    text.push(last, '');
  }

  html.push(button(register, 'Create a free account'), p('Questions? Just reply to this email.'));
  text.push(`Create a free account: ${register}`, '', 'Questions? Just reply to this email.');

  return {
    subject,
    html: layout({ title: subject, preheader, ctx, body: [...html, signoff(ctx)].join('\n') }),
    text: textLayout({ ctx, lines: text }),
    headers: unsubscribeHeaders(ctx),
  };
}

// ------------------------------------------------------------------------------- activation

export type ActivationStep = 'add-child' | 'first-practice' | 'next-steps' | 'premium';
export const ACTIVATION_STEPS: readonly ActivationStep[] = [
  'add-child',
  'first-practice',
  'next-steps',
  'premium',
];

export interface ActivationData {
  parentName: string | null;
  step: ActivationStep;
  /** The parent's students (display names), oldest profile first. */
  childNames: string[];
  /** Premium monthly price in the parent's country, e.g. "$29" (premium step). */
  premiumPerMonth?: string | null;
}

const REASON = 'and chose to get product emails';

/** First week of a new parent account: one useful next step, based on what they have done. */
export function activationEmail(d: ActivationData, ctx: EmailContext): RenderedEmail {
  const name = d.parentName ? clean(d.parentName) : '';
  const greeting = name ? `Hi ${name},` : 'Hi there,';
  const child = d.childNames[0] ? clean(d.childNames[0]) : null;
  const who = child ?? 'your student';
  let subject: string;
  let preheader: string;
  let paras: string[];
  let bullets: string[] = [];
  let cta: [label: string, url: string];
  let after: string | null = null;

  switch (d.step) {
    case 'add-child':
      subject = 'Add your student to get started';
      preheader = 'It takes about a minute. A nickname is all we need.';
      paras = [
        'Your parent account is ready, but there is no learning profile yet.',
        'Adding one takes about a minute, and a nickname is all we need. No email address, photo or full name.',
      ];
      cta = ['Add a student', `${ctx.webUrl}/parent/children/new`];
      break;
    case 'first-practice':
      subject = child ? `A first practice set for ${child}` : 'Ready for a first practice set?';
      preheader = 'Ten minutes is plenty for a first go.';
      paras = [
        `${child ? possessive(child) : 'Your student’s'} profile is set up. The next step is a short practice set.`,
        'Open the learning profile from your dashboard and hand over the device. Ten minutes is plenty for a first go, and every answer comes with an explanation.',
      ];
      cta = ['Open the dashboard', `${ctx.webUrl}/parent`];
      after = paymentsEnabled()
        ? `On the free plan, ${who} can answer ${FREE_TIER.practiceQuestionsPerDay} practice questions a day.`
        : null;
      break;
    case 'next-steps':
      subject = child ? `${child} has started practicing` : 'Your student has started practicing';
      preheader = 'Two things worth trying next: a mock test and the progress page.';
      paras = [`${child ?? 'Your student'} has started practicing. Two things worth trying next:`];
      bullets = [
        `A full-length timed mock test, with a score estimate and a review of every answer.${paymentsEnabled() ? ` The free plan includes ${FREE_TIER.mockExamsPerMonth} a month.` : ''}`,
        'The progress page, which shows strong skills and the ones that need more practice.',
      ];
      cta = ['See progress', `${ctx.webUrl}/parent/progress`];
      after = 'Every Sunday we also send a short summary of the week.';
      break;
    case 'premium':
      subject = 'What Premium adds, in plain words';
      preheader = 'The free plan stays free. Here is what a paid plan adds.';
      paras = [
        `You have been using ${ctx.productName} for about a week. In case you are wondering what a paid plan changes, here it is.`,
      ];
      bullets = PREMIUM_ADDS;
      cta = ['See plans', `${ctx.webUrl}/parent/billing`];
      after = [priceLine(d.premiumPerMonth), FREE_STAYS].filter(Boolean).join(' ');
      break;
  }

  const html = layout({
    title: subject,
    preheader,
    reason: REASON,
    ctx,
    body: [
      heading(esc(greeting)),
      ...paras.map((x) => p(esc(x))),
      bullets.length ? list(bullets.map(esc)) : '',
      button(cta[1], cta[0]),
      after ? p(esc(after)) : '',
      p('Questions or something not working? Just reply to this email.'),
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    reason: REASON,
    lines: [
      greeting,
      '',
      ...paras.flatMap((x) => [x, '']),
      ...(bullets.length ? [...bullets.map((b) => `- ${b}`), ''] : []),
      `${cta[0]}: ${cta[1]}`,
      ...(after ? ['', after] : []),
      '',
      'Questions or something not working? Just reply to this email.',
    ],
  });

  return { subject, html, text, headers: unsubscribeHeaders(ctx) };
}
