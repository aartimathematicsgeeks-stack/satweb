import { describe, expect, it } from 'vitest';
import type { EmailContext } from '@/server/email/layout';
import { esc, formatRange } from '@/server/email/layout';
import { badgeMeaning, renderEmail, weeklySubject } from '@/server/email/templates';
import type { ChildWeek } from '@/server/email/templates/weekly-summary';

const ctx: EmailContext = {
  webUrl: 'https://sat.mathematicsgeek.com',
  supportEmail: 'aartimathematicsgeeks@gmail.com',
  productName: 'SATGenius',
  companyName: 'Example Learning LLC',
};
const unsub = 'https://sat.mathematicsgeek.com/api/v1/email/unsubscribe?token=abc.def';
const EVIL = '<script>alert(1)</script>&"Riya"';

/** Every email shares these deliverability/structure rules. */
function expectWellFormed(r: { subject: string; html: string; text: string }) {
  expect(r.subject.length).toBeGreaterThan(5);
  expect(r.subject.length).toBeLessThanOrEqual(70);
  expect(r.subject).not.toMatch(/[\r\n]/);
  expect(r.html.startsWith('<!doctype html>')).toBe(true);
  expect(r.html).toContain('<html lang="en"');
  expect(r.html).toContain(`<title>${esc(r.subject)}</title>`);
  expect(r.html).toContain('display:none'); // preheader
  expect(r.html).toContain('https://sat.mathematicsgeek.com/brand/email-logo.png');
  expect(r.html).toMatch(/<img [^>]*alt="SATGenius"[^>]*>/);
  expect(r.html).toMatch(/<img [^>]*width="160" height="40"/);
  expect(r.html).not.toMatch(/<script|<form|<link |<style|<svg/i);
  expect(r.html).toContain('SATGenius is a product of Example Learning LLC');
  expect(r.html).toContain('aartimathematicsgeeks@gmail.com');
  expect(r.html).toContain('>The SATGenius team</p>');
  // Plain punctuation: no em dashes in what people read.
  expect(r.html).not.toContain('\u2014');
  // Absolute https links only.
  for (const [, href] of r.html.matchAll(/href="([^"]+)"/g))
    expect(href).toMatch(/^(https:\/\/|mailto:)/);
  // No hype.
  expect(`${r.subject} ${r.text}`).not.toMatch(/journey|unlock your|elevate|seamless|🚀/i);
  expect(r.text).toContain('\nThe SATGenius team\n');
  expect(`${r.subject} ${r.text}`).not.toContain('\u2014');
  expect(r.text).toContain('SATGenius');
  expect(r.text).not.toMatch(/<[a-z]/i);
}

describe('email templates', () => {
  it('upgrade nudge: each limit, escaped child name, unsubscribe headers', () => {
    for (const limit of ['practice', 'mock', 'tutor'] as const) {
      const r = renderEmail(
        'upgrade-nudge',
        { parentName: 'Priya', childName: 'Riya', limit, dailyQuestions: 30 },
        { ...ctx, unsubscribeUrl: unsub },
      );
      expectWellFormed(r);
      expect(r.subject).toBe('Riya reached a free-plan limit');
      expect(r.text).toContain('See plans: https://sat.mathematicsgeek.com/parent/billing');
      expect(r.text).toContain('Staying on the free plan is fine too');
      expect(r.headers?.['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
    }
    expect(
      renderEmail(
        'upgrade-nudge',
        { parentName: null, childName: 'Riya', limit: 'practice', dailyQuestions: 30 },
        ctx,
      ).text,
    ).toContain('Riya answered all 30 free practice questions today.');
    const evil = renderEmail(
      'upgrade-nudge',
      { parentName: null, childName: EVIL, limit: 'mock', dailyQuestions: 30 },
      ctx,
    );
    expect(evil.html).not.toContain('<script>');
  });

  it('welcome', () => {
    const r = renderEmail('welcome', { parentName: 'Priya' }, ctx);
    expectWellFormed(r);
    expect(r.subject).toBe('Welcome to SATGenius');
    expect(r.html).toContain('Hi Priya,');
    expect(r.html).toContain('https://sat.mathematicsgeek.com/parent/children/new');
    expect(r.text).toContain('Add a student: https://sat.mathematicsgeek.com/parent/children/new');
    expect(r.headers).toBeUndefined();
    expect(renderEmail('welcome', { parentName: null }, ctx).html).toContain('Hi there,');
  });

  it('child added / removed', () => {
    const added = renderEmail(
      'child-added',
      {
        parentName: 'Priya',
        childName: 'Asha',
        gradeName: 'Digital SAT',
        examNames: ['Digital SAT'],
        dailyGoalMinutes: 20,
      },
      ctx,
    );
    expectWellFormed(added);
    expect(added.subject).toBe('Asha’s profile is ready');
    expect(added.text).toContain('You’ve added Asha (Digital SAT)');
    expect(added.text).toContain('prepare for Digital SAT');
    expect(added.text).toContain('20 minutes');

    const removed = renderEmail(
      'child-removed',
      { parentName: 'Priya', childName: 'Kabir', eraseOn: '2026-12-14T10:00:00Z' },
      ctx,
    );
    expectWellFormed(removed);
    expect(removed.subject).toBe('Kabir’s profile has been removed');
    expect(removed.text).toContain('December 14, 2026');
    expect(removed.html).not.toContain('<a href="https://sat.mathematicsgeek.com/parent" target');
  });

  it('badges: one badge, several badges, unsubscribe headers', () => {
    const base = { parentName: 'Priya', childName: 'Riya', studentId: 'abc' };
    const one = renderEmail(
      'badges',
      { ...base, badges: [{ name: 'On a Roll', criterion: 'STREAK_DAYS', threshold: 3 }] },
      { ...ctx, unsubscribeUrl: unsub },
    );
    expectWellFormed(one);
    expect(one.subject).toBe('Riya earned the On a Roll badge');
    expect(one.text).toContain('Awarded for learning 3 days in a row.');
    expect(one.html).toContain(esc(unsub));
    expect(one.text).toContain(`Unsubscribe: ${unsub}`);
    expect(one.headers).toEqual({
      'List-Unsubscribe': `<${unsub}>, <mailto:aartimathematicsgeeks@gmail.com?subject=unsubscribe>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    });

    const many = renderEmail(
      'badges',
      {
        ...base,
        badges: [
          { name: 'First Steps', criterion: 'QUESTIONS_CORRECT', threshold: 1 },
          { name: 'Bookworm', criterion: 'LESSONS_COMPLETED', threshold: 1 },
        ],
      },
      { ...ctx, unsubscribeUrl: unsub },
    );
    expect(many.subject).toBe('Riya earned 2 new badges');
    expect(many.text).toContain('* First Steps');
    expect(many.text).toContain('* Bookworm');
    expect(badgeMeaning('EXAM_SCORE_PERCENT', 80)).toContain('80%');
  });

  const week = (name: string, over: Partial<ChildWeek> = {}): ChildWeek => ({
    name,
    minutes: 25,
    questionsAttempted: 4,
    questionsCorrect: 3,
    lessonsCompleted: 1,
    examsCompleted: 0,
    currentStreak: 3,
    badges: ['On a Roll'],
    suggestion: 'needs practice with linear equations',
    ...over,
  });

  it('weekly summary: real numbers, honest quiet week, one email for all children', () => {
    const r = renderEmail(
      'weekly-summary',
      {
        parentName: 'Priya',
        from: '2026-11-09T17:00:00Z',
        to: '2026-11-15T17:00:00Z',
        children: [
          week('Asha'),
          week('Kabir', {
            minutes: 0,
            questionsAttempted: 0,
            questionsCorrect: 0,
            lessonsCompleted: 0,
            currentStreak: 0,
            badges: [],
            suggestion: null,
          }),
        ],
      },
      { ...ctx, unsubscribeUrl: unsub },
    );
    expectWellFormed(r);
    expect(r.subject).toBe('Asha and Kabir’s week on SATGenius');
    expect(r.text).toContain('November 9–15');
    expect(r.text).toContain('Time learning: 25 minutes');
    expect(r.text).toContain('Questions answered: 4 (3 correct, 75%)');
    expect(r.text).toContain('Current streak: 3 days');
    expect(r.text).toContain('Badges earned: On a Roll');
    expect(r.text).toContain('Next step: needs practice with linear equations');
    expect(r.text).toContain('Kabir didn’t practice this week');
    expect(r.text).not.toContain('Mock tests finished'); // zero rows are left out
    expect(r.headers?.['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
    expect(weeklySubject(['Asha'])).toBe('Asha’s week on SATGenius');
    expect(weeklySubject(['A', 'B', 'C'])).toBe('Your students’ week on SATGenius');
    expect(formatRange('2026-10-28T00:00:00Z', '2026-11-03T00:00:00Z')).toBe(
      'October 28 – November 3',
    );
  });

  it('plan started: price, renewal, features, Stripe receipt note only for Stripe', () => {
    const data = {
      parentName: 'Priya',
      planName: 'Premium',
      interval: 'MONTH' as const,
      price: { amountMinor: 2499, currency: 'USD' },
      periodEnd: '2026-12-14T10:00:00Z',
      featureKeys: ['practice.unlimited', 'exams.mock'],
      provider: 'STRIPE',
      trial: false,
    };
    const r = renderEmail('plan-started', data, ctx);
    expectWellFormed(r);
    expect(r.subject).toBe('Your Premium plan is active');
    expect(r.text).toContain('Price: $24.99 per month');
    expect(r.text).toContain('Next renewal: December 14, 2026');
    expect(r.text).toContain('Unlimited practice');
    expect(r.text).toContain('Full mock tests');
    expect(r.text).toContain('Stripe will email your payment receipt separately.');
    expect(r.text).toContain('https://sat.mathematicsgeek.com/parent/billing');
    expect(r.headers).toBeUndefined();
    expect(renderEmail('plan-started', { ...data, provider: 'MOCK' }, ctx).text).not.toContain(
      'Stripe',
    );
  });

  it('plan reminder: renews and ends variants', () => {
    const base = {
      parentName: 'Priya',
      planName: 'Premium',
      interval: 'YEAR' as const,
      price: { amountMinor: 17900, currency: 'USD' },
      periodEnd: '2026-11-21T10:00:00Z',
      featureKeys: ['practice.unlimited'],
    };
    const renews = renderEmail('plan-reminder', { ...base, ending: false }, ctx);
    expectWellFormed(renews);
    expect(renews.subject).toBe('Your Premium plan renews on November 21');
    expect(renews.text).toContain('$179 per year');
    const ends = renderEmail('plan-reminder', { ...base, ending: true }, ctx);
    expectWellFormed(ends);
    expect(ends.subject).toBe('Your Premium plan ends on November 21');
    expect(ends.text).toContain('moves to the free plan');
    expect(ends.text).toContain('* Unlimited practice');
    expect(ends.headers).toBeUndefined();
  });

  it('payment link (parent)', () => {
    const parent = renderEmail(
      'payment-link',
      {
        kind: 'PARENT',
        recipientName: null,
        planName: 'Premium',
        interval: 'MONTH',
        price: { amountMinor: 2900, currency: 'USD' },
        discount: { code: 'HELP50', amountMinor: 1450 },
        url: 'https://sat.mathematicsgeek.com/pay/abcdefghijklmnopqrstuvwxyz123456',
        expiresAt: '2026-12-04T10:00:00Z',
      },
      ctx,
    );
    expectWellFormed(parent);
    expect(parent.subject).toBe('Your payment link for SATGenius Premium');
    expect(parent.html).toContain('>Pay securely online<');
    expect(parent.text).toContain('Hi there,');
    expect(parent.text).toContain('Promo HELP50: $14.50 off');
    expect(parent.text).toContain('To pay: $14.50');
    expect(parent.text).toContain('one month, starting the day you pay');
    expect(parent.text).toContain('December 4, 2026');
  });

  it('parent invite: no arrangement, a plan given by hand, a payment link with a promo', () => {
    const base = {
      name: 'Priya',
      email: 'priya@example.com',
      url: 'https://sat.mathematicsgeek.com/invite/abcdefghijklmnopqrstuvwxyz123456',
      expiresAt: '2026-12-04T10:00:00Z',
    };
    const invitee = { ...ctx, audience: 'invitee' as const };
    const plain = renderEmail('parent-invite', { ...base, arrangement: { kind: 'NONE' } }, invitee);
    expectWellFormed(plain);
    expect(plain.subject).toBe('You’re invited to SATGenius');
    expect(plain.html).toContain('Hi Priya,');
    expect(plain.html).toContain('>Finish creating your account<');
    expect(plain.text).toContain(`Finish creating your account: ${base.url}`);
    expect(plain.text).toContain('Link works until: December 4, 2026');
    expect(plain.text).toContain('continue with Google using priya@example.com');
    expect(plain.text).toContain('invited this email address to create a parent account');
    expect(plain.text).not.toContain('arranged');
    expect(plain.html.match(/>Finish creating your account</g)).toHaveLength(1);

    const grant = renderEmail(
      'parent-invite',
      {
        ...base,
        name: null,
        arrangement: { kind: 'GRANT', planName: 'Premium', until: '2027-03-31T23:59:59.999Z' },
      },
      invitee,
    );
    expectWellFormed(grant);
    expect(grant.text).toContain('Hi there,');
    expect(grant.text).toContain(
      'We’ve arranged Premium for your family until March 31, 2027, free of charge.',
    );

    const link = renderEmail(
      'parent-invite',
      {
        ...base,
        arrangement: {
          kind: 'PAYMENT_LINK',
          planName: 'Premium',
          interval: 'YEAR',
          discountLabel: '25% off on the first payment',
        },
      },
      invitee,
    );
    expectWellFormed(link);
    expect(link.text).toContain(
      'We’ve set up Premium (yearly) for your family with 25% off on the first payment.',
    );
    expect(link.text).toContain('straight to the payment page');
  });

  it('invoice (with and without a PDF)', () => {
    const data = {
      kind: 'PARENT' as const,
      recipientName: 'Priya',
      planName: 'Family',
      interval: 'YEAR' as const,
      price: { amountMinor: 8900, currency: 'USD' },
      discount: null,
      payUrl: 'https://invoice.stripe.com/i/acct_1/test_abc',
      pdfUrl: 'https://pay.stripe.com/invoice/acct_1/test_abc/pdf',
      dueDate: '2026-11-27T10:00:00Z',
    };
    const r = renderEmail('invoice', data, ctx);
    expectWellFormed(r);
    expect(r.subject).toBe('Your SATGenius invoice for Family');
    expect(r.html).toContain('>Pay invoice<');
    expect(r.html).toContain('Download invoice (PDF)');
    expect(r.text).toContain(`Pay invoice: ${data.payUrl}`);
    expect(r.text).toContain(`Download invoice (PDF): ${data.pdfUrl}`);
    expect(r.text).toContain('Due by: November 27, 2026');
    expect(r.text).toContain('nothing renews automatically');
    const noPdf = renderEmail('invoice', { ...data, pdfUrl: null }, ctx);
    expectWellFormed(noPdf);
    expect(noPdf.text).not.toContain('PDF');
  });

  it('plan started by invoice says it does not renew', () => {
    const r = renderEmail(
      'plan-started',
      {
        parentName: 'Priya',
        planName: 'Premium',
        interval: 'MONTH',
        price: { amountMinor: 2499, currency: 'USD' },
        periodEnd: '2026-12-20T00:00:00Z',
        featureKeys: ['exams.mock'],
        provider: 'INVOICE',
        trial: false,
      },
      ctx,
    );
    expectWellFormed(r);
    expect(r.text).toContain('Access until: December 20, 2026');
    expect(r.text).toContain('doesn’t renew automatically');
    expect(r.text).not.toContain('Next renewal');
  });

  it('escapes user input in HTML and strips newlines from subjects', () => {
    const r = renderEmail(
      'badges',
      {
        parentName: `${EVIL}\r\nBcc: x@evil.test`,
        childName: `${EVIL}\nBcc: x@evil.test`,
        studentId: 'abc',
        badges: [{ name: EVIL, criterion: 'STREAK_DAYS', threshold: 3 }],
      },
      { ...ctx, unsubscribeUrl: unsub },
    );
    expect(r.html).not.toContain('<script>');
    expect(r.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;&amp;&quot;Riya&quot;');
    expect(r.subject).not.toMatch(/[\r\n]/);
    const w = renderEmail(
      'weekly-summary',
      {
        parentName: EVIL,
        from: '2026-11-09T00:00:00Z',
        to: '2026-11-15T00:00:00Z',
        children: [week(EVIL, { suggestion: EVIL, badges: [EVIL] })],
      },
      ctx,
    );
    expect(w.html).not.toContain('<script>');
    for (const k of ['child-added', 'child-removed', 'welcome'] as const) {
      const html = renderEmail(
        k,
        {
          parentName: EVIL,
          childName: EVIL,
          gradeName: EVIL,
          examNames: [EVIL],
          dailyGoalMinutes: 20,
          eraseOn: '2026-12-01T00:00:00Z',
        },
        ctx,
      ).html;
      expect(html).not.toContain('<script>');
    }
  });
});

describe('lifecycle emails', () => {
  const lead = {
    gradeName: 'Digital SAT',
    gradeLevel: 1,
    subjectName: 'Math',
    subjectCode: 'MATH',
    completed: true,
    correct: 6,
    total: 10,
    scorePercent: 60,
    strengths: ['Linear equations in one variable'],
    focus: ['Circles', 'Ratios & rates'],
  };
  const leadCtx = { ...ctx, audience: 'lead' as const, unsubscribeUrl: unsub };

  it('lead results: the sign-up link carries program, subject and skills (topics in the fragment)', () => {
    const r = renderEmail('lead-results', lead, { ...ctx, audience: 'lead' });
    expectWellFormed(r);
    const href =
      'https://sat.mathematicsgeek.com/register/parent?from=assessment&grade=1&subject=MATH#focus=Circles&focus=Ratios+%26+rates';
    expect(r.text).toContain(`Create a free account: ${href}`);
    expect(r.html).toContain(esc(href));
    // Rows queued before the level was stored still link to the sign-up page.
    const old = renderEmail(
      'lead-results',
      { ...lead, gradeLevel: undefined, subjectCode: undefined, focus: [] },
      { ...ctx, audience: 'lead' },
    );
    expect(old.text).toContain(
      'Create a free account: https://sat.mathematicsgeek.com/register/parent?from=assessment\n',
    );
  });

  it('lead follow-ups: three steps, lead footer, one-click unsubscribe', () => {
    const subjects = new Set<string>();
    for (const step of [1, 2, 3] as const) {
      const r = renderEmail('lead-follow-up', { ...lead, step }, leadCtx);
      expectWellFormed(r);
      subjects.add(r.subject);
      expect(r.headers?.['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
      expect(r.text).toContain('used for the Quick Assessment on SATGenius');
      expect(r.text).toContain('/register/parent?from=assessment&grade=1&subject=MATH');
      expect(r.html).toContain('>Unsubscribe</a>');
      expect(`${r.subject} ${r.text}`).not.toMatch(/guarantee|official/i);
    }
    expect(subjects.size).toBe(3);
    const tips = renderEmail('lead-follow-up', { ...lead, step: 1 }, leadCtx);
    expect(tips.subject).toBe('Practice tips after the Quick Assessment');
    expect(tips.text).toContain('- Circles');
    expect(renderEmail('lead-follow-up', { ...lead, step: 2 }, leadCtx).subject).toBe(
      'How SATGenius works',
    );
    const last = renderEmail('lead-follow-up', { ...lead, step: 3 }, leadCtx);
    expect(last.text).toContain('30 practice questions a day and 1 full mock test a month');
    expect(last.text).toContain('This is the last email in this short series');
    // Everything right: no topic list.
    const allRight = renderEmail('lead-follow-up', { ...lead, focus: [], step: 1 }, leadCtx);
    expect(allRight.text).not.toContain('good place to start');
    const evil = renderEmail('lead-follow-up', { ...lead, focus: [EVIL], step: 1 }, leadCtx);
    expect(evil.html).not.toContain('<script>');
  });

  it('activation: one email per step, parent footer with product unsubscribe', () => {
    const base = { parentName: 'Priya', childNames: ['Asha'], premiumPerMonth: '$24.99' };
    const p = { ...ctx, unsubscribeUrl: unsub };
    const addChild = renderEmail('activation', { ...base, childNames: [], step: 'add-child' }, p);
    expectWellFormed(addChild);
    expect(addChild.subject).toBe('Add your student to get started');
    expect(addChild.text).toContain(
      'Add a student: https://sat.mathematicsgeek.com/parent/children/new',
    );

    const first = renderEmail('activation', { ...base, step: 'first-practice' }, p);
    expectWellFormed(first);
    expect(first.subject).toBe('A first practice set for Asha');
    expect(first.text).toContain('30 practice questions a day');

    const next = renderEmail('activation', { ...base, step: 'next-steps' }, p);
    expectWellFormed(next);
    expect(next.subject).toBe('Asha has started practicing');
    expect(next.text).toContain('The free plan includes 1 a month');
    expect(next.text).toContain('See progress: https://sat.mathematicsgeek.com/parent/progress');

    const premium = renderEmail('activation', { ...base, step: 'premium' }, p);
    expectWellFormed(premium);
    expect(premium.subject).toBe('What Premium adds, in plain words');
    expect(premium.text).toContain('See plans: https://sat.mathematicsgeek.com/parent/billing');
    expect(premium.text).toContain('Premium costs $24.99 a month');
    expect(premium.text).toContain('The free plan stays free: 30 practice questions a day');
    expect(premium.text).not.toMatch(/guarantee|official|rank/i);
    expect(
      renderEmail('activation', { ...base, premiumPerMonth: null, step: 'premium' }, p).text,
    ).not.toContain('Premium costs');

    for (const r of [addChild, first, next, premium]) {
      expect(r.headers?.['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
      expect(r.text).toContain('and chose to get product emails');
      expect(r.text).toContain('Email settings: https://sat.mathematicsgeek.com/parent/settings');
    }
    const long = renderEmail(
      'activation',
      { ...base, childNames: ['A'.repeat(40)], step: 'first-practice' },
      p,
    );
    expect(long.subject.length).toBeLessThanOrEqual(70);
    const evil = renderEmail('activation', { ...base, childNames: [EVIL], step: 'next-steps' }, p);
    expect(evil.html).not.toContain('<script>');
  });

  it('weekly summary: "What Premium adds" only for free families', () => {
    const data = {
      parentName: 'Priya',
      from: '2026-11-09T17:00:00Z',
      to: '2026-11-15T17:00:00Z',
      children: [
        {
          name: 'Asha',
          minutes: 25,
          questionsAttempted: 4,
          questionsCorrect: 3,
          lessonsCompleted: 1,
          examsCompleted: 0,
          currentStreak: 3,
          badges: [],
          suggestion: null,
        },
      ],
    };
    const p = { ...ctx, unsubscribeUrl: unsub };
    const free = renderEmail('weekly-summary', { ...data, freePlan: { perMonth: '$24.99' } }, p);
    expectWellFormed(free);
    expect(free.text).toContain('What Premium adds');
    expect(free.text).toContain('Premium for $24.99 a month adds unlimited practice');
    expect(free.text).toContain('Compare plans: https://sat.mathematicsgeek.com/parent/billing');
    expect(free.html).toContain('https://sat.mathematicsgeek.com/parent/billing');
    const noPrice = renderEmail('weekly-summary', { ...data, freePlan: { perMonth: null } }, p);
    expect(noPrice.text).toContain('Premium adds unlimited practice');
    for (const paid of [
      renderEmail('weekly-summary', data, p),
      renderEmail('weekly-summary', { ...data, freePlan: null }, p),
    ]) {
      expectWellFormed(paid);
      expect(paid.text).not.toContain('What Premium adds');
    }
  });
});
