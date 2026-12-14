import {
  button,
  clean,
  esc,
  formatDate,
  heading,
  joinNames,
  layout,
  p,
  plural,
  possessive,
  signoff,
  textLayout,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

export interface ChildAddedData {
  parentName: string | null;
  /** The student's nickname (display name). */
  childName: string;
  /** e.g. "Digital SAT". */
  gradeName: string | null;
  examNames: string[];
  dailyGoalMinutes: number;
}

export interface ChildRemovedData {
  parentName: string | null;
  childName: string;
  /** When the learning history is permanently erased (ISO). */
  eraseOn: string;
}

function greeting(parentName: string | null): string {
  const name = parentName ? clean(parentName) : '';
  return name ? `Hi ${name},` : 'Hi there,';
}

/** #3a: a student profile was added. */
export function childAddedEmail(data: ChildAddedData, ctx: EmailContext): RenderedEmail {
  const child = clean(data.childName);
  const subject = `${possessive(child)} profile is ready`;
  const dashboard = `${ctx.webUrl}/parent`;
  const exams = data.examNames.map(clean).filter(Boolean);

  const added = data.gradeName
    ? `You’ve added ${child} (${clean(data.gradeName)}) to your account.`
    : `You’ve added ${child} to your account.`;
  const preparing = exams.length ? ` They’re set up to prepare for ${joinNames(exams)}.` : '';
  const howTo = `To get ${child} started, open your dashboard and choose their profile. It opens the student view on the same device, so there’s no separate login to remember.`;
  const goal = `We’ve set a daily goal of ${plural(data.dailyGoalMinutes, 'minute')}. You can change it any time from ${possessive(child)} profile.`;
  const notYou =
    'Didn’t add this profile? Reply to this email and we’ll look into it straight away.';

  const html = layout({
    title: subject,
    preheader: `${child} can start practicing whenever you’re ready.`,
    ctx,
    body: [
      heading(esc(greeting(data.parentName))),
      p(esc(added + preparing)),
      p(esc(howTo)),
      p(esc(goal)),
      button(dashboard, 'Open your dashboard'),
      p(esc(notYou)),
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    lines: [
      greeting(data.parentName),
      '',
      added + preparing,
      '',
      howTo,
      '',
      goal,
      '',
      `Open your dashboard: ${dashboard}`,
      '',
      notYou,
    ],
  });
  return { subject, html, text };
}

/** #3b: a student profile was removed (soft-deleted; erased after the grace period). */
export function childRemovedEmail(data: ChildRemovedData, ctx: EmailContext): RenderedEmail {
  const child = clean(data.childName);
  const subject = `${possessive(child)} profile has been removed`;
  const date = formatDate(data.eraseOn);

  const removed = `As you asked, we’ve removed ${possessive(child)} profile from your account. It no longer appears anywhere in ${ctx.productName}.`;
  const erase = `${possessive(child)} learning history (practice answers, mock test results and badges) will be permanently deleted on ${date}.`;
  const mistake = `If this was a mistake, reply to this email before then and we’ll restore the profile.`;

  const html = layout({
    title: subject,
    preheader: `${possessive(child)} learning history will be permanently deleted on ${date}.`,
    ctx,
    body: [
      heading(esc(greeting(data.parentName))),
      p(esc(removed)),
      p(esc(erase)),
      p(esc(mistake)),
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    lines: [greeting(data.parentName), '', removed, '', erase, '', mistake],
  });
  return { subject, html, text };
}
