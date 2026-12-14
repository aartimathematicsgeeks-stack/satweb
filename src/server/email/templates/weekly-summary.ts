import { DEFAULT_BRAND, FREE_TIER } from '@/shared/constants';
import {
  button,
  clean,
  esc,
  facts,
  formatRange,
  heading,
  joinNames,
  layout,
  link,
  p,
  plural,
  possessive,
  signoff,
  small,
  subheading,
  textLayout,
  unsubscribeHeaders,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

export interface ChildWeek {
  name: string;
  minutes: number;
  questionsAttempted: number;
  questionsCorrect: number;
  lessonsCompleted: number;
  examsCompleted: number;
  currentStreak: number;
  /** Names of badges earned during the week. */
  badges: string[];
  /** One parent-facing suggestion from the recommendation engine, if any. */
  suggestion: string | null;
}

export interface WeeklySummaryData {
  parentName: string | null;
  /** First and last calendar day covered (ISO). */
  from: string;
  to: string;
  children: ChildWeek[];
  /**
   * Set for families on the free plan: adds a short "What Premium adds" note. `perMonth` is the
   * Premium monthly price in the parent's country (e.g. "$29"), when known.
   */
  freePlan?: { perMonth: string | null } | null;
}

/** The free-plan note: plain facts and a link, no pressure. */
export function premiumNote(perMonth: string | null): string {
  const price = perMonth ? ` for ${perMonth} a month` : '';
  return `You’re on the free plan, which stays free (${FREE_TIER.practiceQuestionsPerDay} practice questions a day and ${FREE_TIER.mockExamsPerMonth} mock test a month). Premium${price} adds unlimited practice and worksheets, the full library of timed mock tests, the AI tutor (only if you switch it on) and detailed progress reports.`;
}

export function isActiveWeek(c: ChildWeek): boolean {
  return (
    c.minutes > 0 || c.questionsAttempted > 0 || c.lessonsCompleted > 0 || c.examsCompleted > 0
  );
}

function accuracy(c: ChildWeek): number {
  return c.questionsAttempted > 0
    ? Math.round((c.questionsCorrect / c.questionsAttempted) * 100)
    : 0;
}

/** Facts shown for an active student; rows with nothing to report are left out. */
function rows(c: ChildWeek): [string, string][] {
  const out: [string, string][] = [['Time learning', plural(c.minutes, 'minute')]];
  if (c.questionsAttempted > 0)
    out.push([
      'Questions answered',
      `${c.questionsAttempted} (${c.questionsCorrect} correct, ${accuracy(c)}%)`,
    ]);
  if (c.lessonsCompleted > 0) out.push(['Lessons completed', String(c.lessonsCompleted)]);
  if (c.examsCompleted > 0) out.push(['Mock tests finished', String(c.examsCompleted)]);
  if (c.currentStreak > 0) out.push(['Current streak', plural(c.currentStreak, 'day')]);
  if (c.badges.length) out.push(['Badges earned', c.badges.join(', ')]);
  return out;
}

function quietLine(name: string): string {
  return `${name} didn’t practice this week. That happens. A short 10-minute session is an easy way to get going again.`;
}

export function weeklySubject(
  names: string[],
  productName: string = DEFAULT_BRAND.productName,
): string {
  if (names.length === 1) return `${possessive(names[0]!)} week on ${productName}`;
  if (names.length === 2) return `${joinNames(names)}’s week on ${productName}`;
  return `Your students’ week on ${productName}`;
}

/** #5: one email per parent covering all of their students. */
export function weeklySummaryEmail(data: WeeklySummaryData, ctx: EmailContext): RenderedEmail {
  const children = data.children.map((c) => ({
    ...c,
    name: clean(c.name),
    badges: c.badges.map(clean),
    suggestion: c.suggestion ? clean(c.suggestion) : null,
  }));
  const subject = weeklySubject(
    children.map((c) => c.name),
    ctx.productName,
  );
  const range = formatRange(data.from, data.to);
  const greeting = data.parentName ? `Hi ${clean(data.parentName)},` : 'Hi there,';
  const intro = `Here’s how the week went (${range}).`;
  const first = children[0]!;
  const preheader = isActiveWeek(first)
    ? `${first.name}: ${plural(first.minutes, 'minute')} of learning, ${plural(first.questionsAttempted, 'question')} answered.`
    : `A quiet week for ${first.name}.`;
  const progressUrl = `${ctx.webUrl}/parent/progress`;
  const plansUrl = `${ctx.webUrl}/parent/billing`;
  const reason = 'and the weekly summary is switched on';
  const many = children.length > 1;
  const straight = `These numbers come straight from what was practiced on ${ctx.productName} this week. Reply if anything looks off.`;

  const sections = children.map((c) => {
    const parts: string[] = [];
    if (many) parts.push(subheading(esc(c.name)));
    if (isActiveWeek(c)) {
      parts.push(facts(rows(c).map(([k, v]) => [k, esc(v)])));
      if (c.suggestion) parts.push(small(`<strong>Next step:</strong> ${esc(c.suggestion)}`));
    } else {
      parts.push(p(esc(quietLine(c.name))));
    }
    return parts.join('\n');
  });

  const html = layout({
    title: subject,
    preheader,
    reason,
    ctx,
    body: [
      heading(esc(greeting)),
      p(esc(intro)),
      ...sections,
      button(progressUrl, 'See full progress'),
      p(esc(straight)),
      data.freePlan
        ? subheading('What Premium adds') +
          small(`${esc(premiumNote(data.freePlan.perMonth))} ${link(plansUrl, 'Compare plans')}`)
        : '',
      signoff(ctx),
    ].join('\n'),
  });

  const textSections = children.flatMap((c) => {
    const lines: string[] = [];
    if (many) lines.push(c.name.toUpperCase());
    if (isActiveWeek(c)) {
      lines.push(...rows(c).map(([k, v]) => `${k}: ${v}`));
      if (c.suggestion) lines.push(`Next step: ${c.suggestion}`);
    } else lines.push(quietLine(c.name));
    lines.push('');
    return lines;
  });

  const text = textLayout({
    ctx,
    reason,
    lines: [
      greeting,
      '',
      intro,
      '',
      ...textSections,
      `See full progress: ${progressUrl}`,
      '',
      straight,
      ...(data.freePlan
        ? [
            '',
            'What Premium adds',
            premiumNote(data.freePlan.perMonth),
            `Compare plans: ${plansUrl}`,
          ]
        : []),
    ],
  });

  return { subject, html, text, headers: unsubscribeHeaders(ctx) };
}
