import { ApiError } from '@/lib/api';
/** Pure tutor-chat helpers (no React). Conversation content lives only in memory. */
import type { AiTutorMessageInput } from '@/shared/validation';
import { classifyError } from '@/features/student/errors';

export type TutorMode = AiTutorMessageInput['mode'];
export const TUTOR_MODES: TutorMode[] = ['explain', 'hint', 'why_wrong'];
export const MAX_HISTORY = 10;
export const MAX_MESSAGE = 1000;

export interface ChatMessage {
  id: string;
  role: 'student' | 'tutor';
  text: string;
}

/** Last MAX_HISTORY turns, trimmed to the API's limits. */
export function historyFor(messages: ChatMessage[]): AiTutorMessageInput['history'] {
  return messages.slice(-MAX_HISTORY).map((m) => ({ role: m.role, text: m.text.slice(0, 2000) }));
}

export function parseMode(v: string | null): TutorMode {
  return v === 'hint' || v === 'why_wrong' || v === 'explain' ? v : 'explain';
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function uuidOrUndefined(v: string | null): string | undefined {
  return v && UUID.test(v) ? v : undefined;
}

export type TutorRefusal =
  | 'parent-off'
  | 'consent'
  | 'plan'
  | 'daily-limit'
  | 'in-exam'
  | 'disabled'
  | 'unavailable'
  | 'network'
  | 'other';

/** Maps tutor errors to student-friendly refusal states. */
export function tutorRefusal(e: unknown): TutorRefusal {
  const k = classifyError(e);
  const msg = e instanceof Error ? e.message.toLowerCase() : '';
  if (k === 'entitlement') return 'plan';
  if (k === 'rate-limited') return 'daily-limit';
  if (k === 'feature-disabled') return 'disabled';
  if (k === 'forbidden') {
    const reason =
      e instanceof ApiError && e.details && typeof e.details === 'object'
        ? (e.details as { reason?: string }).reason
        : undefined;
    if (reason === 'EXAM_IN_PROGRESS') return 'in-exam';
    if (reason === 'AI_CONSENT_REQUIRED') return 'consent';
    if (reason === 'TUTOR_DISABLED_FOR_PROFILE') return 'parent-off';
    // Fallback for older API responses without a reason.
    if (msg.includes('exam')) return 'in-exam';
    if (msg.includes('allow ai') || msg.includes('consent')) return 'consent';
    return 'parent-off';
  }
  if (k === 'network') return 'network';
  if (k === 'server') return 'unavailable';
  return 'other';
}

export const REFUSAL_COPY: Record<TutorRefusal, { title: string; body: string }> = {
  'parent-off': {
    title: 'The tutor is switched off',
    body: 'Your parent can turn on the AI tutor for you in their account settings.',
  },
  consent: {
    title: 'Your parent needs to allow AI features first',
    body: 'Ask your parent to allow AI features in their account, then come back with your question.',
  },
  plan: {
    title: 'Not included in your plan',
    body: 'The AI tutor isn’t part of your current plan. Your parent can change the plan in their account.',
  },
  'daily-limit': {
    title: 'That’s all for today',
    body: 'You’ve used all of today’s tutor messages. They reset tomorrow.',
  },
  'in-exam': {
    title: 'Not during a test',
    body: 'The tutor is off while you’re taking a mock test, just like on test day. Finish the test first, then ask.',
  },
  disabled: {
    title: 'The tutor is unavailable',
    body: 'The AI tutor isn’t available right now. Try again later.',
  },
  unavailable: {
    title: 'The tutor is busy',
    body: 'The tutor can’t answer right now. Please try again in a little while.',
  },
  network: {
    title: 'No connection',
    body: 'We can’t reach the internet right now. Check the connection and try again.',
  },
  other: { title: 'Something went wrong', body: 'Please try asking again.' },
};

/** Refusals that block sending further messages for now. */
export function isBlocking(r: TutorRefusal): boolean {
  return (
    r === 'parent-off' ||
    r === 'consent' ||
    r === 'plan' ||
    r === 'daily-limit' ||
    r === 'disabled' ||
    r === 'in-exam'
  );
}
