import { describe, expect, it } from 'vitest';
import { DEFAULT_BRAND } from '@/shared/constants';
import type { PlanDto } from '@/shared/types';
import { homeFaq, listJoin, paidPlansSentence, pricesAnswer, pricingFaq } from '../faq';
import {
  breadcrumbJsonLd,
  courseJsonLd,
  faqJsonLd,
  organizationJsonLd,
  plansJsonLd,
  priceString,
  serializeJsonLd,
  websiteJsonLd,
} from '../structured-data';

const O = 'https://sat.mathematicsgeek.com';
const brand = { ...DEFAULT_BRAND };

const plan = (over: Partial<PlanDto>): PlanDto => ({
  id: 'p',
  code: 'X',
  name: 'X',
  description: 'desc',
  featureKeys: [],
  maxStudents: 1,
  audience: 'PARENT',
  isFree: false,
  prices: [],
  highlighted: false,
  isActive: true,
  ...over,
});

const PLANS: PlanDto[] = [
  plan({ id: 'f', code: 'FREE', name: 'Free', isFree: true }),
  plan({
    id: 'fam',
    code: 'FAMILY',
    name: 'Family',
    maxStudents: 4,
    prices: [
      { id: '1', currency: 'CAD', amountMinor: 1599, interval: 'MONTH' },
      { id: '2', currency: 'CAD', amountMinor: 11900, interval: 'YEAR' },
      { id: '3', currency: 'USD', amountMinor: 1199, interval: 'MONTH' },
      { id: '4', currency: 'USD', amountMinor: 8900, interval: 'YEAR' },
    ],
  }),
  plan({
    id: 'pre',
    code: 'PREMIUM',
    name: 'Premium',
    maxStudents: 2,
    prices: [
      { id: '5', currency: 'CAD', amountMinor: 1099, interval: 'MONTH' },
      { id: '6', currency: 'CAD', amountMinor: 7900, interval: 'YEAR' },
      { id: '7', currency: 'USD', amountMinor: 799, interval: 'MONTH' },
      { id: '8', currency: 'USD', amountMinor: 5900, interval: 'YEAR' },
    ],
  }),
  plan({ id: 'old', name: 'Retired', isActive: false }),
];

describe('serializeJsonLd', () => {
  it('escapes characters that could break out of the script tag', () => {
    const out = serializeJsonLd({
      a: '</script><script>alert(1)</script>',
      b: 'x & y',
      c: '\u2028',
    });
    expect(out).not.toMatch(/[<>&\u2028]/);
    expect(JSON.parse(out)).toEqual({
      a: '</script><script>alert(1)</script>',
      b: 'x & y',
      c: '\u2028',
    });
  });
});

describe('JSON-LD builders', () => {
  it('describes the organisation and website on the canonical origin', () => {
    const org = organizationJsonLd(O, brand);
    expect(org).toMatchObject({
      '@type': 'Organization',
      name: 'SATGenius',
      url: `${O}/`,
      email: 'aartimathematicsgeeks@gmail.com',
      logo: `${O}/brand/badge-512.png`,
      parentOrganization: { '@type': 'Organization', name: 'Mathematics Geek' },
    });
    expect(websiteJsonLd(O, brand)).toMatchObject({
      '@type': 'WebSite',
      url: `${O}/`,
      publisher: { '@id': org['@id'] },
    });
  });
  it('builds breadcrumbs with absolute URLs and positions', () => {
    const b = breadcrumbJsonLd(O, [
      { name: 'Home', path: '/' },
      { name: 'The Digital SAT', path: '/digital-sat' },
    ]);
    expect(b.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${O}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'The Digital SAT',
        item: `${O}/digital-sat`,
      },
    ]);
  });
  it('builds FAQ and course objects', () => {
    expect(faqJsonLd([{ q: 'Q?', a: 'A.' }]).mainEntity).toEqual([
      { '@type': 'Question', name: 'Q?', acceptedAnswer: { '@type': 'Answer', text: 'A.' } },
    ]);
    const c = courseJsonLd({
      origin: O,
      brand,
      path: '/digital-sat',
      name: 'Digital SAT preparation',
      description: 'd',
      educationalLevel: 'High school',
      teaches: ['Linear functions'],
    });
    expect(c).toMatchObject({
      '@type': 'Course',
      url: `${O}/digital-sat`,
      teaches: ['Linear functions'],
      inLanguage: 'en-US',
      offers: { priceCurrency: 'USD' },
      provider: { name: 'SATGenius' },
    });
    expect(
      courseJsonLd({
        origin: O,
        brand,
        path: '/x',
        name: 'n',
        description: 'd',
        educationalLevel: 'l',
        teaches: [],
      }),
    ).not.toHaveProperty('teaches');
  });
  it('turns active plans into products with one offer per price', () => {
    expect(priceString(1099, 'CAD')).toBe('10.99');
    expect(priceString(799)).toBe('7.99');
    expect(priceString(980, 'JPY')).toBe('980');
    const products = plansJsonLd(O, brand, PLANS);
    expect(products.map((p) => p.name)).toEqual([
      'SATGenius Free',
      'SATGenius Family',
      'SATGenius Premium',
    ]);
    expect(products[0]!.offers).toEqual([expect.objectContaining({ price: '0' })]);
    const premium = products[2]!.offers as { price: string; priceCurrency: string }[];
    expect(premium.map((o) => `${o.priceCurrency} ${o.price}`)).toEqual([
      'CAD 10.99',
      'CAD 79.00',
      'USD 7.99',
      'USD 59.00',
    ]);
    expect(premium[1]).toMatchObject({
      priceSpecification: { referenceQuantity: { unitCode: 'ANN' } },
    });
  });
});

describe('FAQ content', () => {
  it('states real plan prices from the plan data, USD first', () => {
    expect(paidPlansSentence(PLANS, 'USD')).toBe(
      'Premium is $7.99 a month or $59 a year for up to 2 students; Family is $11.99 a month or $89 a year for up to 4 students.',
    );
    expect(paidPlansSentence(PLANS, 'EUR')).toBeNull();
    expect(pricesAnswer(PLANS)).toBe(
      'Premium is $7.99 a month or $59 a year for up to 2 students; Family is $11.99 a month or $89 a year for up to 4 students. In CAD: Premium is CA$10.99 a month or CA$79 a year for up to 2 students; Family is CA$15.99 a month or CA$119 a year for up to 4 students.',
    );
  });
  it('includes free plan limits and falls back when plans are unavailable', () => {
    const home = homeFaq(PLANS);
    expect(home.find((f) => f.q === 'Is there a free plan?')?.a).toContain(
      '30 practice questions a day, 2 printable worksheets a day, 1 timed mock test a month',
    );
    expect(home[0]!.a).toContain('98 questions');
    expect(home.find((f) => f.q.includes('official'))?.a).toMatch(/^No\./);
    expect(pricingFaq(PLANS).find((f) => f.q === 'What does the free plan include?')?.a).toMatch(
      /^The free plan includes/,
    );
    expect(listJoin(['A', 'B', 'C'])).toBe('A, B and C');
    expect(listJoin(['A'])).toBe('A');
    expect(homeFaq(null).find((f) => f.q.startsWith('How much'))?.a).toContain(
      'See the pricing page',
    );
    const pricing = pricingFaq(PLANS);
    expect(pricing.find((f) => f.q === 'How many students can I add?')?.a).toBe(
      'The free plan has 1 student. Premium covers up to 2 students; Family covers up to 4 students, each with their own profile and progress.',
    );
    expect(pricingFaq(null).some((f) => f.q.startsWith('How much'))).toBe(false);
  });
  it('never mentions Olympiads, classes or children', () => {
    const text = JSON.stringify([...homeFaq(PLANS), ...pricingFaq(PLANS)]);
    expect(text).not.toMatch(/olympiad|class \d|children|child\b/i);
  });
});
