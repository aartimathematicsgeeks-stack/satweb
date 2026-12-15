import {
  button,
  clean,
  esc,
  facts,
  heading,
  joinNames,
  layout,
  p,
  plural,
  signoff,
  textLayout,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

export interface AssignmentSetData {
  parentName: string | null;
  /** The parent's children it was set for (display names, with their student ids). */
  children: { id: string; name: string }[];
  assignmentId: string;
  title: string;
  kind: 'PRACTICE' | 'MOCK';
  /** "Math · Algebra" or the mock test's name. */
  scope: string;
  totalQuestions: number;
  durationMinutes: number;
  startsAt: string;
  endsAt: string;
  /** IANA zone the times are shown in (the child's). */
  timezone: string;
  /** Who set it (teacher's name), when known. */
  setBy: string | null;
}

function when(iso: string, timeZone: string): string {
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  };
  try {
    return new Date(iso).toLocaleString('en-US', { ...options, timeZone });
  } catch {
    return new Date(iso).toLocaleString('en-US', { ...options, timeZone: 'UTC' });
  }
}

function minutes(n: number): string {
  if (n < 60 || n % 60) return plural(n, 'minute');
  return plural(n / 60, 'hour');
}

/** A teacher set a timed practice or mock test for the parent's child(ren). */
export function assignmentSetEmail(data: AssignmentSetData, ctx: EmailContext): RenderedEmail {
  const names = data.children.map((c) => clean(c.name)).filter(Boolean);
  const who = joinNames(names) || 'Your child';
  const what = data.kind === 'MOCK' ? 'mock test' : 'timed practice';
  const title = clean(data.title);
  const subject = `New ${what} for ${who}: ${title}`;
  const opens = when(data.startsAt, data.timezone);
  const closes = when(data.endsAt, data.timezone);
  const first = data.children[0];
  const url =
    data.children.length === 1 && first
      ? `${ctx.webUrl}/parent/children/${first.id}/assignments/${data.assignmentId}`
      : `${ctx.webUrl}/parent`;
  const greeting = data.parentName ? `Hi ${clean(data.parentName)},` : 'Hi there,';
  const intro = `${data.setBy ? `${clean(data.setBy)} has` : 'Your teacher has'} set a ${what} for ${who}: “${title}”.`;
  const how = `${who} can take it once, any time before it closes, from the Tests page in their student view. The timer starts when they begin and can’t be paused, so it’s best done in one quiet sitting.`;
  const after = `Once it closes, you’ll see the score and where ${who} ranked among everyone who took it. Students who don’t take it are marked absent.`;
  const rows: [string, string][] = [
    ['Covers', clean(data.scope)],
    ['Questions', String(data.totalQuestions)],
    ['Time allowed', minutes(data.durationMinutes)],
    ['Opens', opens],
    ['Closes', closes],
  ];

  const html = layout({
    title: subject,
    preheader: `Open until ${closes}. ${minutes(data.durationMinutes)}, ${plural(data.totalQuestions, 'question')}.`,
    ctx,
    body: [
      heading(esc(greeting)),
      p(esc(intro)),
      facts(rows.map(([k, v]) => [k, esc(v)])),
      p(esc(how)),
      button(url, 'See the test'),
      p(esc(after)),
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    lines: [
      greeting,
      '',
      intro,
      '',
      ...rows.map(([k, v]) => `${k}: ${v}`),
      '',
      how,
      '',
      `See the test: ${url}`,
      '',
      after,
    ],
  });
  return { subject, html, text };
}
