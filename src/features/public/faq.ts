/**
 * Visible FAQ content for the home and pricing pages (also emitted as FAQPage JSON-LD, so the
 * text must stay identical to what's on the page). Plan facts come from the live plans and
 * FREE_TIER, never hard-coded prices. Test facts come from src/shared/sat.ts.
 */
import { BillingInterval, FREE_TIER, paymentsEnabled } from '@/shared/constants';
import type { PlanDto } from '@/shared/types';
import { SAT_SCORE, SAT_SECTIONS, SAT_SKILL_COUNT, SAT_TOTALS } from '@/shared/sat';
import { findPrice, formatMoney, sortPlans } from '@/features/billing/format';
import { brand } from '@/lib/config';
import type { FaqItem } from './structured-data';

/** "A, B and C". */
export function listJoin(items: string[]): string {
  return items.length <= 1
    ? (items[0] ?? '')
    : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

function students(n: number): string {
  return n === 1 ? '1 student' : `up to ${n} students`;
}

/**
 * "Premium is $29 a month or $199 a year for up to 2 students; Family is …" for one currency,
 * or null when no paid plan has a price in it.
 */
export function paidPlansSentence(plans: PlanDto[], currency: string): string | null {
  const parts = sortPlans(
    plans.filter((p) => p.isActive && !p.isFree),
    currency,
  ).flatMap((p) => {
    const m = findPrice(p, BillingInterval.MONTH, currency);
    const y = findPrice(p, BillingInterval.YEAR, currency);
    const prices = [
      m ? `${formatMoney(m.amountMinor, currency)} a month` : null,
      y ? `${formatMoney(y.amountMinor, currency)} a year` : null,
    ].filter(Boolean);
    if (prices.length === 0) return [];
    return [`${p.name} is ${prices.join(' or ')} for ${students(p.maxStudents)}`];
  });
  return parts.length ? `${parts.join('; ')}.` : null;
}

/** Prices in the main currency (USD), plus a short line for any other currency. */
export function pricesAnswer(plans: PlanDto[], primary = 'USD'): string | null {
  const main = paidPlansSentence(plans, primary);
  const others = [...new Set(plans.flatMap((p) => p.prices.map((x) => x.currency.toUpperCase())))]
    .filter((c) => c !== primary.toUpperCase())
    .map((c) => {
      const s = paidPlansSentence(plans, c);
      return s ? `In ${c}: ${s}` : null;
    })
    .filter((s): s is string => !!s);
  if (!main && others.length === 0) return null;
  return [main, ...others].filter(Boolean).join(' ');
}

const RW = SAT_SECTIONS.RW;
const MATH = SAT_SECTIONS.MATH;

const FREE_PLAN_DETAILS = `The free plan includes the skill lessons, ${FREE_TIER.practiceQuestionsPerDay} practice questions a day, ${FREE_TIER.worksheetsPerDay} printable worksheets a day, ${FREE_TIER.mockExamsPerMonth} timed mock test a month and the parent dashboard for ${students(FREE_TIER.maxStudents)}. No card is needed.`;

/** While payments are switched off: everything is free. */
const ALL_FREE =
  'Yes, right now everything is free: every lesson, unlimited practice, every full-length mock test, printable worksheets and the parent dashboard. No card is needed.';

const CANCEL =
  'Yes, from the Plan page in your account. Access continues until the end of the period you’ve paid for, and you won’t be charged again.';

const WORKSHEETS = `Yes. Parents can print practice worksheets by skill for offline study. The free plan includes ${FREE_TIER.worksheetsPerDay} a day; paid plans include unlimited worksheets.`;

const FORMAT = `Two sections. ${RW.name} has ${RW.modules} modules of ${RW.questionsPerModule} questions, ${RW.minutesPerModule} minutes each. ${MATH.name} has ${MATH.modules} modules of ${MATH.questionsPerModule} questions, ${MATH.minutesPerModule} minutes each. That’s ${SAT_TOTALS.questions} questions in 2 hours 14 minutes, plus a ${SAT_TOTALS.breakMinutes}-minute break. Each section is scored ${SAT_SCORE.sectionMin}–${SAT_SCORE.sectionMax}, for a total of ${SAT_SCORE.min}–${SAT_SCORE.max}. The test is adaptive by section: the second module gets easier or harder depending on how the first one went.`;

const ESTIMATE = `No. After each mock test we show an estimated score range, worked out from how many of our questions your student answered correctly. It’s a useful guide to progress, but only the College Board issues official SAT scores, and real test-day results can differ.`;

const ORIGINAL = `No. Every lesson, practice question and mock test is written by the ${brand.productName} team to match the Digital SAT’s format, question types and skills. ${brand.productName} is independent and is not affiliated with or endorsed by the College Board.`;

export function homeFaq(plans: PlanDto[] | null): FaqItem[] {
  const prices = plans ? pricesAnswer(plans) : null;
  return [
    { q: 'What’s on the Digital SAT?', a: FORMAT },
    {
      q: `Who is ${brand.productName} for?`,
      a: `High-school students preparing for the Digital SAT, and the parents supporting them. A parent creates the account and adds a profile for each student; you see their progress on your own dashboard.`,
    },
    {
      q: 'What does my student actually do?',
      a: `Short lessons for each of the ${SAT_SKILL_COUNT} skills the test covers, practice by skill and difficulty with hints and step-by-step explanations, and full-length timed mock tests in the Digital SAT format. Single-section and single-module tests fit shorter study sessions.`,
    },
    { q: 'Is the score you show an official SAT score?', a: ESTIMATE },
    ...(paymentsEnabled()
      ? [
          { q: 'Is there a free plan?', a: `Yes. ${FREE_PLAN_DETAILS}` },
          {
            q: 'How much do paid plans cost?',
            a: prices
              ? `${prices} You can cancel any time; access continues to the end of the paid period.`
              : 'Paid plans are billed monthly or yearly and cover several students. See the pricing page for current prices. You can cancel any time; access continues to the end of the paid period.',
          },
        ]
      : [{ q: `Is ${brand.productName} free?`, a: ALL_FREE }]),
    { q: 'Are these real SAT questions?', a: ORIGINAL },
    {
      q: 'Do you guarantee a score increase?',
      a: 'No, and we’d be wary of anyone who does. What we promise is structured practice, honest feedback on where points are being lost, and a clear view for you of how preparation is going.',
    },
  ];
}

export function pricingFaq(plans: PlanDto[] | null): FaqItem[] {
  const prices = plans ? pricesAnswer(plans) : null;
  const paid = (plans ?? [])
    .filter((p) => p.isActive && !p.isFree)
    .sort((a, b) => a.maxStudents - b.maxStudents);
  const studentLimits = paid.length
    ? `The free plan has ${students(FREE_TIER.maxStudents)}. ${paid
        .map((p) => `${p.name} covers ${students(p.maxStudents)}`)
        .join('; ')}, each with their own profile and progress.`
    : `The free plan has ${students(FREE_TIER.maxStudents)}. Paid plans add more student profiles.`;
  return [
    {
      q: 'Do I need a card to start?',
      a: 'No. The free plan needs only a parent account. You choose whether to upgrade later.',
    },
    { q: 'What does the free plan include?', a: FREE_PLAN_DETAILS },
    ...(prices ? [{ q: 'How much do the paid plans cost?', a: prices }] : []),
    { q: 'How many students can I add?', a: studentLimits },
    { q: 'Can I cancel any time?', a: CANCEL },
    {
      q: 'Monthly or yearly?',
      a: 'Monthly suits a focused run-up to a single test date. Yearly costs less overall if your student is starting early or may take the SAT more than once.',
    },
    { q: 'Is the mock-test score official?', a: ESTIMATE },
    { q: 'Can I print worksheets?', a: WORKSHEETS },
    {
      q: 'Is the AI tutor included?',
      a: 'It’s available on plans that list it, and only when you switch it on for your student in Settings. It’s off by default.',
    },
  ];
}
