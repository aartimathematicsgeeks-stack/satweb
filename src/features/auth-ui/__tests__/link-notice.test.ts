import { describe, expect, it } from 'vitest';
import { linkNotice } from '../link-notice';

describe('linkNotice', () => {
  it('confirms the email after the sign-up link', () => {
    expect(linkNotice('?confirmed=1', '')).toEqual({
      tone: 'success',
      message: expect.stringContaining('Email confirmed'),
    });
  });

  it('explains an expired or reused link', () => {
    const n = linkNotice(
      '?confirmed=1',
      '#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired',
    );
    expect(n?.tone).toBe('danger');
    expect(n?.message).toContain('expired');
  });

  it('says nothing on a normal visit', () => {
    expect(linkNotice('', '')).toBeNull();
  });
});
