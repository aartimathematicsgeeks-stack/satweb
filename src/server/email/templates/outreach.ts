/**
 * Outreach email to parents without an account (`parent-pitch`, also sent to leads as
 * `lead-parent-invite`). Founder-signed, real numbers only. The footer says why it came and how to stop it.
 */
import { paymentsEnabled } from '@/shared/constants';
import { SAT_TOTALS } from '@/shared/sat';
import {
  button,
  clean,
  esc,
  facts,
  heading,
  layout,
  list,
  p,
  signature,
  small,
  subheading,
  textLayout,
  type EmailContext,
  type RenderedEmail,
} from '../layout';
import { freeAccessRows } from './leads';

export interface ParentPitchData {
  /** Parent's name; null = "Dear parent". */
  parentName: string | null;
  /** Premium price per month in their currency, e.g. "USD 29"; null = no price line. */
  premiumPerMonth: string | null;
}

type Point = [title: string, detail: string];
const bullets = (items: Point[]) =>
  list(items.map(([b, t]) => `<strong>${esc(b)}</strong> ${esc(t)}`));
const bulletLines = (items: Point[]) => items.map(([b, t]) => `- ${b} ${t}`);

export function parentPitchEmail(data: ParentPitchData, ctx: EmailContext): RenderedEmail {
  const name = data.parentName ? clean(data.parentName) : '';
  const greeting = name ? `Dear ${name},` : 'Dear parent,';
  const subject = 'A calmer, smarter way to prepare for the SAT';
  const register = `${ctx.webUrl}/register/parent`;

  const intro = `I’m writing to introduce ${ctx.productName}, an online place where high school students prepare for the digital SAT: Reading and Writing, and Math.`;
  const why =
    'Most SAT points are won by fixing a handful of specific weak skills, not by doing endless random questions. We find those skills from your student’s own answers and point their practice at them, while you see exactly how it is going.';

  const student: Point[] = [
    [
      'Short lessons for every skill.',
      'Each of the 30 skills on the test has a clear mini-lesson with a worked example.',
    ],
    [
      'Practice that adapts.',
      'Original SAT-style questions at Foundation, Standard or Advanced level, with an explanation after every answer.',
    ],
    [
      'Full-length practice tests.',
      `Timed like the real thing (${SAT_TOTALS.questions} questions, 2 hours 14 minutes), with an estimated score out of 1600.`,
    ],
    [
      'A tutor that teaches.',
      'An optional AI tutor gives hints without handing over answers. You decide if it’s on.',
    ],
  ];
  const you: Point[] = [
    [
      'A weekly report every Sunday.',
      'Time studied, questions answered, accuracy, and the skills to work on next.',
    ],
    [
      'Progress toward the target score.',
      'Set a goal and a test date; see the score estimate move with every practice test.',
    ],
    ['No ads, no chat, no public profiles.', 'Your student needs only a first name or nickname.'],
  ];
  const free: [string, string][] = [
    ['Lessons', 'All of them'],
    ...freeAccessRows('Practice questions', 'Full practice tests'),
    ['Card needed', 'No'],
  ];
  const premium = !paymentsEnabled()
    ? ''
    : data.premiumPerMonth
      ? `When you want more, Premium unlocks unlimited practice, every practice test, the AI tutor and detailed reports, from ${clean(data.premiumPerMonth)} a month. Cancel any time.`
      : 'When you want more, Premium unlocks unlimited practice, every practice test, the AI tutor and detailed reports. Cancel any time.';

  const html = layout({
    title: subject,
    preheader: 'Skill-by-skill lessons, adaptive practice and full-length timed tests. Start free.',
    ctx,
    body: [
      heading(esc(greeting)),
      p(esc(intro)),
      p(esc(why)),
      subheading('For your student'),
      bullets(student),
      subheading('For you'),
      bullets(you),
      subheading('Start free today'),
      facts(free.map(([k, v]) => [k, esc(v)])),
      premium ? p(esc(premium)) : '',
      button(register, 'Create a free account'),
      small(esc('It takes a minute. Add your student, then take a first practice test.')),
      p('If you have any questions, just reply to this email. I read every reply myself.'),
      signature(['Warm regards,', `Founder, ${ctx.productName}`]),
    ].join('\n'),
  });
  const text = textLayout({
    ctx,
    lines: [
      greeting,
      '',
      intro,
      '',
      why,
      '',
      'For your student:',
      ...bulletLines(student),
      '',
      'For you:',
      ...bulletLines(you),
      '',
      `Start free today: ${free.map(([k, v]) => `${k}: ${v}`).join('. ')}.`,
      ...(premium ? [premium] : []),
      '',
      `Create a free account: ${register}`,
      '',
      'If you have any questions, just reply to this email. I read every reply myself.',
      '',
      'Warm regards,',
      `Founder, ${ctx.productName}`,
    ],
    signedInLines: true,
  });
  return { subject, html, text };
}
