import { describe, expect, it } from 'vitest';
import {
  checkPhone,
  DIAL_COUNTRIES,
  dialCode,
  flagEmoji,
  formatE164,
  splitInternational,
  toE164,
} from '@/shared/phone';
import { assessmentStartSchema, optionalPhoneInputSchema } from '@/shared/validation';

describe('phone', () => {
  it('has one entry per country, each with a dial code', () => {
    const codes = DIAL_COUNTRIES.map((c) => c.code);
    expect(new Set(codes).size).toBe(codes.length);
    expect(
      DIAL_COUNTRIES.every((c) => /^[A-Z]{2}$/.test(c.code) && /^[1-9]\d{0,3}$/.test(c.dial)),
    ).toBe(true);
    expect(dialCode('in')).toBe('91');
    expect(dialCode('US')).toBe('1');
    expect(dialCode('JM')).toBe('1876');
  });

  it('builds flag emoji from the country code', () => {
    expect(flagEmoji('IN')).toBe('🇮🇳');
    expect(flagEmoji('gb')).toBe('🇬🇧');
    expect(flagEmoji('X')).toBe('');
  });

  it('joins country and number into E.164, ignoring spacing and a trunk 0', () => {
    expect(toE164('IN', '98765 43210')).toBe('+919876543210');
    expect(toE164('GB', '07700 900123')).toBe('+447700900123');
    expect(toE164('US', '(415) 555-0132')).toBe('+14155550132');
    // Italy keeps its leading 0 (it is part of the number, not a trunk prefix).
    expect(toE164('IT', '06 1234 5678')).toBe('+390612345678');
    // A country without exact lengths falls back to 4–14 digits.
    expect(toE164('IS', '611 2345')).toBe('+3546112345');
  });

  it('says what is wrong with a number', () => {
    expect(checkPhone('IN', '')).toEqual({ ok: false, problem: 'empty' });
    expect(checkPhone('', '9876543210')).toEqual({ ok: false, problem: 'country' });
    expect(checkPhone('ZZ', '9876543210')).toEqual({ ok: false, problem: 'country' });
    expect(checkPhone('IN', '98765')).toEqual({ ok: false, problem: 'length' });
    expect(checkPhone('US', '415555013299')).toEqual({ ok: false, problem: 'length' });
  });

  it('recognises a number typed with its own international prefix', () => {
    expect(splitInternational('+44 7700 900123')).toEqual({
      country: 'GB',
      national: '7700900123',
    });
    expect(splitInternational('0091 98765 43210')).toEqual({
      country: 'IN',
      national: '9876543210',
    });
    // +1 is shared: the current choice wins, else the United States.
    expect(splitInternational('+1 416 555 0100', 'CA')).toEqual({
      country: 'CA',
      national: '4165550100',
    });
    expect(splitInternational('+1 212 555 0100')?.country).toBe('US');
    expect(splitInternational('+1 876 555 0100')?.country).toBe('JM');
    expect(splitInternational('98765 43210')).toBeNull();
  });

  it('formats a stored number for display', () => {
    expect(formatE164('+919876543210')).toBe('+91 98765 43210');
    expect(formatE164('+14155550132')).toMatch(/^\+1 /);
  });

  it('is optional at sign-up but must be valid when given', () => {
    expect(optionalPhoneInputSchema.safeParse({ country: 'IN', number: '' }).success).toBe(true);
    expect(
      optionalPhoneInputSchema.safeParse({ country: 'IN', number: '9876543210' }).success,
    ).toBe(true);
    expect(optionalPhoneInputSchema.safeParse({ country: 'IN', number: '123' }).success).toBe(
      false,
    );
  });

  it('is required, in E.164, to start the free assessment', () => {
    const base = { email: 'a@b.co', gradeLevel: 1, subject: 'MIXED', questionCount: 10 };
    expect(assessmentStartSchema.safeParse(base).success).toBe(false);
    expect(assessmentStartSchema.safeParse({ ...base, phone: '9876543210' }).success).toBe(false);
    expect(assessmentStartSchema.safeParse({ ...base, phone: '+919876543210' }).success).toBe(true);
  });
});
