import {
  button,
  clean,
  esc,
  heading,
  layout,
  p,
  signoff,
  textLayout,
  unsubscribeHeaders,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

/** Which free-plan limit the child reached. */
export type LimitKind = 'practice' | 'mock' | 'tutor';

export interface UpgradeNudgeData {
  parentName: string | null;
  childName: string;
  limit: LimitKind;
  /** Free daily practice allowance (FREE_TIER), shown in the practice copy. */
  dailyQuestions: number;
}

const COPY: Record<LimitKind, { reached: (child: string, n: number) => string; unlock: string }> = {
  practice: {
    reached: (child, n) => `${child} answered all ${n} free practice questions today.`,
    unlock: 'Premium gives unlimited practice, so they can keep going while they’re in the mood.',
  },
  mock: {
    reached: (child) => `${child} tried to open a mock test that’s part of Premium.`,
    unlock: 'Premium includes every full-length SAT mock test, with a review of every answer.',
  },
  tutor: {
    reached: (child) => `${child} tried to ask the AI tutor for help.`,
    unlock:
      'Premium includes the AI tutor, which helps your student work through a question step by step.',
  },
};

/**
 * Sent to a parent who opted in to product emails when their child reaches a free-plan limit
 * (at most once a week per child). Children never see prices; this goes to the parent only.
 */
export function upgradeNudgeEmail(data: UpgradeNudgeData, ctx: EmailContext): RenderedEmail {
  const name = data.parentName ? clean(data.parentName) : '';
  const child = clean(data.childName);
  const greeting = name ? `Hi ${name},` : 'Hi there,';
  const copy = COPY[data.limit];
  const reached = copy.reached(child, data.dailyQuestions);
  const subject = `${child} reached a free-plan limit`;
  const plans = `${ctx.webUrl}/parent/billing`;
  const keepFree =
    'Staying on the free plan is fine too: practice resets every day, and lessons stay open.';

  const html = layout({
    title: subject,
    preheader: reached,
    ctx,
    body: [
      heading(esc(greeting)),
      p(esc(reached)),
      p(esc(copy.unlock)),
      button(plans, 'See plans'),
      p(esc(keepFree)),
      signoff(ctx),
    ].join('\n'),
  });

  const text = textLayout({
    ctx,
    lines: [greeting, '', reached, '', copy.unlock, '', `See plans: ${plans}`, '', keepFree],
  });

  return { subject, html, text, headers: unsubscribeHeaders(ctx) };
}
