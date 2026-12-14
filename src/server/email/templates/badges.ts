import {
  button,
  callout,
  clean,
  esc,
  heading,
  layout,
  p,
  plural,
  possessive,
  signoff,
  textLayout,
  unsubscribeHeaders,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

export interface EarnedBadge {
  name: string;
  /** AchievementCriterion, e.g. STREAK_DAYS. */
  criterion: string;
  threshold: number;
}

export interface BadgesData {
  parentName: string | null;
  childName: string;
  studentId: string;
  badges: EarnedBadge[];
}

/** What a badge means, written for the parent (the stored descriptions speak to the student). */
export function badgeMeaning(criterion: string, n: number): string {
  switch (criterion) {
    case 'STREAK_DAYS':
      return `Awarded for learning ${n} days in a row.`;
    case 'QUESTIONS_CORRECT':
      return n === 1
        ? 'Awarded for the first correct answer.'
        : `Awarded for ${n} correct answers in total.`;
    case 'LESSONS_COMPLETED':
      return n === 1
        ? 'Awarded for finishing the first lesson.'
        : `Awarded for finishing ${n} lessons.`;
    case 'EXAMS_COMPLETED':
      return n === 1
        ? 'Awarded for finishing the first full mock test.'
        : `Awarded for finishing ${n} mock tests.`;
    case 'EXAM_SCORE_PERCENT':
      return `Awarded for scoring ${n}% or more in a mock test.`;
    case 'TOPIC_MASTERY':
      return n === 1
        ? 'Awarded for mastering a first topic (consistently correct answers over several sessions).'
        : `Awarded for mastering ${n} topics.`;
    case 'DAILY_CHALLENGES':
      return `Awarded for completing ${n} daily challenges.`;
    case 'XP_TOTAL':
      return `Awarded for collecting ${n.toLocaleString('en-US')} points from practice and lessons.`;
    default:
      return 'Awarded for steady practice.';
  }
}

/** #4 — one email per unlocking event (several badges at once are listed together). */
export function badgesEmail(data: BadgesData, ctx: EmailContext): RenderedEmail {
  const child = clean(data.childName);
  const badges = data.badges.map((b) => ({
    name: clean(b.name),
    meaning: badgeMeaning(b.criterion, b.threshold),
  }));
  const one = badges.length === 1;
  const subject = one
    ? `${child} earned the ${badges[0]!.name} badge`
    : `${child} earned ${plural(badges.length, 'new badge')}`;
  const greeting = data.parentName ? `Hi ${clean(data.parentName)},` : 'Hi there,';
  const intro = one
    ? `${child} just earned the ${badges[0]!.name} badge on ${ctx.productName}.`
    : `${child} just earned ${badges.length} badges in one go:`;
  const nudge = `If you get a moment, tell ${child} you noticed. It means more coming from you than from us.`;
  const progressUrl = `${ctx.webUrl}/parent/children/${encodeURIComponent(data.studentId)}`;
  const reason = 'and badge emails are switched on';

  const html = layout({
    title: subject,
    preheader: one ? badges[0]!.meaning : badges.map((b) => b.name).join(', '),
    reason,
    ctx,
    body: [
      heading(esc(greeting)),
      p(esc(intro)),
      callout(
        badges
          .map(
            (b) =>
              `<strong style="font-weight:800;">${esc(b.name)}</strong><br><span style="color:#5B6280;">${esc(b.meaning)}</span>`,
          )
          .join('<br><br>'),
      ),
      p(esc(nudge)),
      button(progressUrl, `See ${possessive(child)} progress`),
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    reason,
    lines: [
      greeting,
      '',
      intro,
      '',
      ...badges.flatMap((b) => [`* ${b.name}: ${b.meaning}`]),
      '',
      nudge,
      '',
      `See ${possessive(child)} progress: ${progressUrl}`,
    ],
  });

  return { subject, html, text, headers: unsubscribeHeaders(ctx) };
}
