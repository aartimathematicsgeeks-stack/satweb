/**
 * Pure rules for the automatic follow-up emails (no database). The daily lifecycle-emails cron
 * gathers the facts and asks these functions which email, if any, is due for each recipient.
 */
import type { ActivationStep, LeadFollowUpStep } from '@/server/email/templates/lifecycle';

export const DAY_MS = 86_400_000;
/** At most one of these emails a day per recipient (a little under 24 h, for cron drift). */
export const MIN_GAP_MS = 20 * 3_600_000;

/** Lead follow-ups: day after the result each step is due. */
export const LEAD_STEP_DAY: Record<LeadFollowUpStep, number> = { 1: 1, 2: 3, 3: 7 };
/** Leads whose result is older than this get no (further) follow-ups. */
export const LEAD_WINDOW_DAYS = 10;

/** Activation runs on days 1 to 7 after sign-up (the welcome email covers day 0). */
export const ACTIVATION_FIRST_DAY = 1;
export const ACTIVATION_LAST_DAY = 8;
/** The Premium explanation goes out on day 6 or 7. */
export const ACTIVATION_PREMIUM_DAY = 6;

function recentlyEmailed(lastEmailAt: Date | null, now: Date): boolean {
  return !!lastEmailAt && now.getTime() - lastEmailAt.getTime() < MIN_GAP_MS;
}

/**
 * The next follow-up for an opted-in lead: steps go out in order, each no earlier than its day,
 * never two within a day (counting any email to the lead), and none after the window.
 */
export function nextLeadStep(input: {
  completedAt: Date;
  now: Date;
  /** Follow-up steps already queued (any status). */
  sent: readonly LeadFollowUpStep[];
  /** Latest email of any kind queued for this lead. */
  lastEmailAt: Date | null;
}): LeadFollowUpStep | null {
  const age = input.now.getTime() - input.completedAt.getTime();
  if (age < 0 || age >= LEAD_WINDOW_DAYS * DAY_MS) return null;
  const done = input.sent.length ? Math.max(...input.sent) : 0;
  if (done >= 3) return null;
  const next = (done + 1) as LeadFollowUpStep;
  if (age < LEAD_STEP_DAY[next] * DAY_MS) return null;
  if (recentlyEmailed(input.lastEmailAt, input.now)) return null;
  return next;
}

/**
 * The activation email due for a new parent today, if any. Only for families still on the free
 * plan (it stops once they pay). The step follows what the family has actually done, so a step
 * they have already passed is never sent; each step goes out at most once.
 */
export function nextActivationStep(input: {
  signedUpAt: Date;
  now: Date;
  hasChild: boolean;
  hasPracticed: boolean;
  freeFamily: boolean;
  sent: readonly ActivationStep[];
  /** Latest product email (welcome, activation, plan-limit note) queued for this parent. */
  lastEmailAt: Date | null;
}): ActivationStep | null {
  const age = input.now.getTime() - input.signedUpAt.getTime();
  if (age < ACTIVATION_FIRST_DAY * DAY_MS || age >= ACTIVATION_LAST_DAY * DAY_MS) return null;
  if (!input.freeFamily) return null;
  if (recentlyEmailed(input.lastEmailAt, input.now)) return null;
  const sent = new Set(input.sent);
  if (age >= ACTIVATION_PREMIUM_DAY * DAY_MS && !sent.has('premium')) return 'premium';
  const step: ActivationStep = !input.hasChild
    ? 'add-child'
    : !input.hasPracticed
      ? 'first-practice'
      : 'next-steps';
  return sent.has(step) ? null : step;
}

/** Dedupe keys: one email per step per recipient, ever. */
export const leadFollowUpKey = (leadId: string, step: LeadFollowUpStep) =>
  `lead-follow-up:${step}:${leadId}`;
export const activationKey = (userId: string, step: ActivationStep) =>
  `activation:${step}:${userId}`;

/** The step recorded in a dedupe key built above (null for anything else). */
export function stepOfKey(key: string): string | null {
  const parts = key.split(':');
  return parts.length === 3 ? parts[1]! : null;
}
