import { assessmentRegisterPath } from '@/shared/assessment-handoff';
import { FREE_TIER, paymentsEnabled } from '@/shared/constants';
import {
  button,
  callout,
  clean,
  esc,
  facts,
  formatDate,
  heading,
  layout,
  list,
  p,
  signoff,
  small,
  subheading,
  textLayout,
  unsubscribeHeaders,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

/**
 * Emails to leads: parents who took the free SAT diagnostic and have no account yet.
 * `lead-results` is the transactional result email; the others are sent from Admin → Leads, only
 * to leads who opted in, and always carry an unsubscribe link.
 */

/** Per-lead facts stored in each outbox row (copied from the lead and its assessment). */
export interface LeadPersonal {
  gradeName: string;
  /** Program level; carried into the sign-up link (rows queued before it existed lack it). */
  gradeLevel?: number;
  /** Null = mixed subjects. */
  subjectName: string | null;
  /** Subject code for the sign-up link; null = mixed subjects. */
  subjectCode?: string | null;
  completed: boolean;
  correct: number | null;
  total: number | null;
  scorePercent: number | null;
  /** Topic titles answered fully right / with mistakes (a few each). */
  strengths: string[];
  focus: string[];
  /** Premium monthly price in the lead's country, e.g. "$29" (parent invitation). */
  premiumPerMonth?: string | null;
}

export type LeadResultsData = LeadPersonal;
export type LeadInviteData = LeadPersonal;

export interface LeadOfferData extends LeadPersonal {
  code: string;
  /** "20% off" / "$10 off". */
  discount: string;
  /** "for the first 3 months". */
  duration: string;
  /** "Premium" / "Premium or Family"; null = every paid plan. */
  plans: string | null;
  expiresAt: string | null;
  note?: string;
}

export interface LeadMessageData extends LeadPersonal {
  subject: string;
  heading?: string;
  /** Plain text; blank lines separate paragraphs. */
  body: string;
  buttonLabel?: string;
  buttonUrl?: string;
}

/** What a free account includes: the free-plan limits, or everything while payments are off. */
export function freePlan(): string {
  return paymentsEnabled()
    ? `${FREE_TIER.practiceQuestionsPerDay} practice questions a day and ${FREE_TIER.mockExamsPerMonth} full mock test a month, free, with no card needed`
    : 'unlimited practice and every full-length mock test, free, with no card needed';
}

/** "What's included" rows for invitation emails (labels differ per template). */
export function freeAccessRows(practice: string, mocks: string): [string, string][] {
  return [
    [practice, paymentsEnabled() ? `${FREE_TIER.practiceQuestionsPerDay} a day` : 'Unlimited'],
    [mocks, paymentsEnabled() ? `${FREE_TIER.mockExamsPerMonth} a month` : 'All of them'],
  ];
}

export function scope(d: LeadPersonal): string {
  return d.subjectName ? `${d.gradeName} ${d.subjectName}` : `${d.gradeName}, both sections`;
}

/**
 * Sign-up link. With the lead's facts it carries program and subject (query) and the skills worth
 * practicing (URL fragment, never sent to a server) so the new account starts from the result.
 */
export function registerUrl(ctx: EmailContext, d?: LeadPersonal): string {
  if (!d) return `${ctx.webUrl}/register/parent`;
  return `${ctx.webUrl}${assessmentRegisterPath({
    gradeLevel: d.gradeLevel,
    subjectCode: d.subjectCode,
    focus: d.completed ? d.focus : [],
  })}`;
}

/** Paragraphs from plain text: blank lines split paragraphs, single newlines become <br>. */
function paragraphs(text: string): string[] {
  return text
    .replace(/\r\n?/g, '\n')
    .split(/\n\s*\n/)
    .map((para) => para.trim())
    .filter(Boolean);
}

// ------------------------------------------------------------------------------- lead-results

/** Sent once, right after the diagnostic is submitted. */
export function leadResultsEmail(d: LeadResultsData, ctx: EmailContext): RenderedEmail {
  const total = d.total ?? 0;
  const correct = d.correct ?? 0;
  const subject = `Quick Assessment result: ${correct} out of ${total} (${clean(scope(d))})`;
  const register = registerUrl(ctx, d);
  const sizeNote = `${total} questions give a quick picture, not a full verdict. Regular practice tells you much more.`;

  const html = layout({
    title: subject,
    preheader: `${correct} of ${total} correct. Here is what went well and what to practice next.`,
    ctx,
    body: [
      heading('Here are the Quick Assessment results'),
      facts([
        [gradeWord(d.gradeName), esc(d.gradeName)],
        ['Section', esc(d.subjectName ?? 'Both sections')],
        ['Score', `${correct} of ${total} correct (${d.scorePercent ?? 0}%)`],
      ]),
      d.strengths.length ? subheading('Went well') + list(d.strengths.map(esc)) : '',
      d.focus.length ? subheading('Worth practicing') + list(d.focus.map(esc)) : '',
      small(esc(sizeNote)),
      p(
        esc(
          `With a free account, your student can keep practicing these skills, with an explanation after every answer: ${freePlan()}.`,
        ),
      ),
      button(register, 'Create a free account'),
      p('Questions about the results? Just reply to this email.'),
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    lines: [
      'Here are the Quick Assessment results',
      '',
      `${gradeWord(d.gradeName)}: ${d.gradeName}`,
      `Section: ${d.subjectName ?? 'Both sections'}`,
      `Score: ${correct} of ${total} correct (${d.scorePercent ?? 0}%)`,
      ...(d.strengths.length ? ['', 'Went well:', ...d.strengths.map((s) => `- ${s}`)] : []),
      ...(d.focus.length ? ['', 'Worth practicing:', ...d.focus.map((s) => `- ${s}`)] : []),
      '',
      sizeNote,
      '',
      `With a free account, your student can keep practicing these skills, with an explanation after every answer: ${freePlan()}.`,
      '',
      `Create a free account: ${register}`,
      '',
      'Questions about the results? Just reply to this email.',
    ],
  });
  return { subject, html, text };
}

// -------------------------------------------------------------------------------- lead-invite

/** What a student gets: [lead-in, rest of the sentence]. */
const INVITE_STUDENT: [string, string][] = [
  ['Skill lessons', 'that explain each SAT skill clearly, with a worked example.'],
  [
    'Practice that teaches',
    'with a clear explanation after every answer, so each mistake becomes something learned.',
  ],
  [
    'Full-length mock tests',
    'timed like the Digital SAT, with a score estimate and a review of every question.',
  ],
  ['Section tests and module drills', 'for focused, timed work on Reading and Writing or Math.'],
  ['A daily challenge and badges', 'that turn a few minutes of practice into a steady habit.'],
];

/** What a parent gets. */
const INVITE_PARENT: [string, string][] = [
  ['A practice level for each student', 'Foundation, Standard or Advanced, changed any time.'],
  [
    'Progress you can read in a minute',
    'strong skills and the ones that need work, in both sections.',
  ],
  ['A weekly summary email', 'so you know how the week went without asking.'],
  ['Printable worksheets and mock papers', 'for practice away from the screen.'],
];

const bullet = ([lead, rest]: [string, string]) => `<strong>${esc(lead)}</strong> ${esc(rest)}`;
const bulletText = ([lead, rest]: [string, string]) => `- ${lead}: ${rest}`;

/** Invitation to create a free account: what the platform does for a student and for a parent. */
export function leadInviteEmail(_d: LeadInviteData, ctx: EmailContext): RenderedEmail {
  const subject = 'A smarter way to prepare for the SAT';
  const register = registerUrl(ctx);
  const intro = `The SAT rewards students who can reason carefully under time pressure, not just memorize. ${ctx.productName} builds that skill a little every day, and shows you exactly how it is going.`;
  const scope = 'Both sections of the Digital SAT: Reading and Writing, and Math.';
  const promise =
    'Every question is original, written in the style of the Digital SAT and checked for accuracy. No ads, no leaderboards, no chat: just focused practice.';
  const free: [string, string][] = [
    ['Concept lessons', 'Included'],
    ...freeAccessRows('Practice questions', 'Timed mock tests'),
    ['Card needed', 'No'],
  ];

  const html = layout({
    title: subject,
    preheader: 'Lessons, practice with explanations and full-length mock tests. Start free.',
    ctx,
    body: [
      heading('SAT prep that builds real skills'),
      p(esc(intro)),
      p(esc(scope)),
      subheading('For your student'),
      list(INVITE_STUDENT.map(bullet)),
      subheading('For you'),
      list(INVITE_PARENT.map(bullet)),
      callout(esc(promise)),
      subheading('Start free today'),
      facts(free.map(([k, v]) => [k, esc(v)])),
      button(register, 'Create a free account'),
      small(esc('It takes a minute. Add your student with just a nickname, and start practicing.')),
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    lines: [
      'SAT prep that builds real skills',
      '',
      intro,
      '',
      scope,
      '',
      'For your student',
      ...INVITE_STUDENT.map(bulletText),
      '',
      'For you',
      ...INVITE_PARENT.map(bulletText),
      '',
      promise,
      '',
      `Start free today: ${free.map(([k, v]) => `${k}: ${v}`).join('. ')}.`,
      '',
      `Create a free account: ${register}`,
    ],
  });
  return { subject, html, text, headers: unsubscribeHeaders(ctx) };
}

// --------------------------------------------------------------------------------- lead-offer

/** A promo code for a paid plan. */
export function leadOfferEmail(d: LeadOfferData, ctx: EmailContext): RenderedEmail {
  const plan = d.plans ?? 'any paid plan';
  const offer = `${d.discount} ${plan} ${d.duration}`;
  const subject = clean(`${d.discount} ${d.plans ?? ctx.productName} ${d.duration}`);
  const register = registerUrl(ctx, d);
  const expires = d.expiresAt ? `The code works until ${formatDate(d.expiresAt)}.` : null;
  const how = [
    'Create a free parent account (or log in).',
    'Open Plan & billing and enter the code.',
    'Choose a plan. The discount shows before you pay.',
  ];

  const html = layout({
    title: subject,
    preheader: `Use code ${d.code} for ${offer}.`,
    ctx,
    body: [
      heading(esc(`An offer for ${scope(d)} families`)),
      d.note ? p(esc(d.note)) : '',
      p(esc(`Here is a code for ${offer}:`)),
      callout(
        `<span style="font-size:24px;line-height:32px;font-weight:800;letter-spacing:2px;">${esc(d.code)}</span>`,
      ),
      list(how.map(esc), true),
      expires ? small(esc(expires)) : '',
      button(register, 'Create a free account'),
      p(esc(`Not ready to pay? The free plan stays free: ${freePlan()}.`)),
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    lines: [
      `An offer for ${scope(d)} families`,
      ...(d.note ? ['', d.note] : []),
      '',
      `Here is a code for ${offer}: ${d.code}`,
      '',
      ...how.map((s, i) => `${i + 1}. ${s}`),
      ...(expires ? ['', expires] : []),
      '',
      `Create a free account: ${register}`,
      '',
      `Not ready to pay? The free plan stays free: ${freePlan()}.`,
    ],
  });
  return { subject, html, text, headers: unsubscribeHeaders(ctx) };
}

// ------------------------------------------------------------------------------- lead-message

/** A message written in Admin → Leads (plain text, optional button). */
export function leadMessageEmail(d: LeadMessageData, ctx: EmailContext): RenderedEmail {
  const subject = clean(d.subject);
  const paras = paragraphs(d.body);
  const hasButton = !!(d.buttonLabel && d.buttonUrl);

  const html = layout({
    title: subject,
    preheader: clean(paras[0] ?? subject).slice(0, 140),
    ctx,
    body: [
      d.heading ? heading(esc(clean(d.heading))) : '',
      ...paras.map((para) => p(esc(para).replace(/\n/g, '<br>'))),
      hasButton ? button(d.buttonUrl!, clean(d.buttonLabel!)) : '',
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    lines: [
      ...(d.heading ? [clean(d.heading), ''] : []),
      ...paras.flatMap((para, i) => (i ? ['', para] : [para])),
      ...(hasButton ? ['', `${clean(d.buttonLabel!)}: ${d.buttonUrl}`] : []),
    ],
  });
  return { subject, html, text, headers: unsubscribeHeaders(ctx) };
}

/** The table heading for a level name: "Program" for "Digital SAT", "Grade" for "Grade 5". */
function gradeWord(name: string): string {
  return /^(.*\S)\s+\d+$/.exec(name)?.[1] ?? 'Program';
}
