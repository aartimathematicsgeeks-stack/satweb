import { getPublicPlans } from '@/features/public/data';
import { formatMoney } from '@/features/billing/format';
import { SAT_TRADEMARK_NOTE } from '@/components/marketing/independence-note';
import { brand } from '@/lib/config';
import { absoluteUrl } from '@/lib/site-url';
import { SAT_DOMAINS, SAT_SCORE, SAT_SECTIONS, SAT_SKILL_COUNT, SAT_TOTALS } from '@/shared/sat';
import { paymentsEnabled } from '@/shared/constants';

/**
 * /llms.txt (llmstxt.org): a plain Markdown guide to the public site for AI assistants and
 * answer engines. Plans come from the same live data as the pricing page, cached like the pages.
 */
async function buildLlmsTxt(): Promise<string> {
  'use cache';
  const plans = await getPublicPlans();
  const link = (title: string, path: string, note?: string) =>
    `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ''}`;
  const { RW, MATH } = SAT_SECTIONS;

  const lines: string[] = [
    `# ${brand.productName}`,
    '',
    `> ${brand.productName} is an online Digital SAT preparation platform for high-school students (ages 13 to 18) around the world, and their parents. It offers skill lessons, practice by skill and difficulty with hints and step-by-step explanations, full-length timed mock tests in the Digital SAT format, an estimated score range after every mock, printable worksheets and a parent dashboard.${brand.companyName === brand.productName ? '' : ` It is a product of ${brand.companyName}.`}`,
    '',
    `${brand.productName} is independent. All lessons, questions and mock tests are original material written by its own team. ${SAT_TRADEMARK_NOTE} Score ranges shown after mock tests are estimates based on ${brand.productName}'s own questions, not official SAT scores.`,
    '',
    'Parents create the account and add a profile for each student; students practice under that account and do not sign up on their own. There are no ads.',
    '',
    '## Key pages',
    '',
    link('Home', '/', 'overview of the platform'),
    link('How it works', '/how-it-works', 'lessons, practice, mock tests and the parent dashboard'),
    link('The Digital SAT', '/digital-sat', 'format, timing, scoring, adaptivity and skills'),
    ...(paymentsEnabled() ? [link('Pricing', '/pricing', 'free and paid plans in USD')] : []),
    link('Quick Assessment', '/free-assessment', 'a short, free SAT assessment, no account needed'),
    ...(paymentsEnabled()
      ? [link('Gift a plan', '/gift', 'buy months of a paid plan as a gift')]
      : []),
    link('About us', '/about'),
    link('Contact us', '/contact', brand.supportEmail),
    '',
    '## The Digital SAT at a glance',
    '',
    `- ${RW.name}: ${RW.modules} modules, ${RW.questionsPerModule} questions and ${RW.minutesPerModule} minutes each.`,
    `- ${MATH.name}: ${MATH.modules} modules, ${MATH.questionsPerModule} questions and ${MATH.minutesPerModule} minutes each. A built-in Desmos graphing calculator is available for the whole section.`,
    `- ${SAT_TOTALS.questions} questions in 2 hours 14 minutes of testing, plus a ${SAT_TOTALS.breakMinutes}-minute break.`,
    `- Each section is scored ${SAT_SCORE.sectionMin} to ${SAT_SCORE.sectionMax}; the total is ${SAT_SCORE.min} to ${SAT_SCORE.max}.`,
    '- Section-adaptive: the difficulty of the second module in each section depends on performance in the first.',
    '',
    `## Skills covered (${SAT_DOMAINS.length} domains, ${SAT_SKILL_COUNT} skills)`,
    '',
    ...SAT_DOMAINS.map(
      (d) => `- ${SAT_SECTIONS[d.section].name}, ${d.title}: ${d.skills.join('; ')}.`,
    ),
  ];

  const paid = (plans ?? []).filter((p) => !p.isFree);
  if (!paymentsEnabled())
    lines.push('', '## Price', '', '- Everything is currently free; no card is needed.');
  else if (plans?.length) {
    lines.push('', '## Plans', '');
    const free = plans.find((p) => p.isFree);
    if (free) lines.push(`- ${free.name}: free. ${free.description}`);
    for (const p of paid) {
      const prices = p.prices
        .map(
          (x) =>
            `${formatMoney(x.amountMinor, x.currency)} per ${x.interval === 'YEAR' ? 'year' : 'month'}`,
        )
        .join(', ');
      lines.push(
        `- ${p.name}: ${prices}${prices ? '. ' : ''}${p.description} Up to ${p.maxStudents} ${p.maxStudents === 1 ? 'student' : 'students'}.`,
      );
    }
    lines.push(
      '- Plans can be canceled at any time; access continues until the end of the paid period.',
    );
  }

  lines.push(
    '',
    '## Optional',
    '',
    link('Terms of Service', '/terms'),
    link('Privacy Policy', '/privacy'),
    link('Sitemap', '/sitemap.xml', 'every public page'),
    '',
  );
  return lines.join('\n');
}

export async function GET() {
  return new Response(await buildLlmsTxt(), {
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      'cache-control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
