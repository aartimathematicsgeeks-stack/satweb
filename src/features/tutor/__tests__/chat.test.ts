import { describe, expect, it } from 'vitest';
import { ApiError } from '@/shared/api-client';
import {
  MAX_HISTORY,
  historyFor,
  isBlocking,
  parseMode,
  tutorRefusal,
  uuidOrUndefined,
  type ChatMessage,
} from '../chat';

describe('tutor chat helpers', () => {
  it('keeps only the last 10 turns for the request', () => {
    const msgs: ChatMessage[] = Array.from({ length: 14 }, (_, i) => ({
      id: String(i),
      role: i % 2 ? 'tutor' : 'student',
      text: `m${i}`,
    }));
    const h = historyFor(msgs);
    expect(h).toHaveLength(MAX_HISTORY);
    expect(h[0]).toEqual({ role: 'student', text: 'm4' });
    expect(h.at(-1)).toEqual({ role: 'tutor', text: 'm13' });
  });

  it('maps refusals to friendly states', () => {
    expect(tutorRefusal(new ApiError(402, 'ENTITLEMENT_REQUIRED', 'x'))).toBe('plan');
    expect(tutorRefusal(new ApiError(429, 'RATE_LIMITED', 'x'))).toBe('daily-limit');
    expect(
      tutorRefusal(new ApiError(403, 'FORBIDDEN', 'The AI tutor is not available during an exam')),
    ).toBe('in-exam');
    expect(
      tutorRefusal(new ApiError(403, 'FORBIDDEN', 'The AI tutor is turned off for this profile.')),
    ).toBe('parent-off');
    expect(
      tutorRefusal(
        new ApiError(
          403,
          'FORBIDDEN',
          'A parent needs to allow AI features before the tutor can be used.',
        ),
      ),
    ).toBe('consent');
    expect(tutorRefusal(new ApiError(503, 'INTERNAL', 'busy'))).toBe('unavailable');
    expect(tutorRefusal(new ApiError(403, 'FEATURE_DISABLED', 'off'))).toBe('disabled');
    expect(isBlocking('daily-limit')).toBe(true);
    expect(isBlocking('unavailable')).toBe(false);
  });

  it('parses query params defensively', () => {
    expect(parseMode('why_wrong')).toBe('why_wrong');
    expect(parseMode('nonsense')).toBe('explain');
    expect(uuidOrUndefined('not-a-uuid')).toBeUndefined();
    expect(uuidOrUndefined('00000000-0000-4000-8000-000000000001')).toBe(
      '00000000-0000-4000-8000-000000000001',
    );
  });
});
