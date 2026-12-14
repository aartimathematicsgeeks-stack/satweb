import {
  BookOpen,
  Calculator,
  ChartLine,
  LayoutDashboard,
  ListChecks,
  Split,
  Timer,
  type LucideIcon,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/marketing/breadcrumbs';
import { CtaBand } from '@/components/marketing/cta-band';
import { FaqList } from '@/components/marketing/faq-list';
import { IconCard } from '@/components/marketing/icon-card';
import { IndependenceNote } from '@/components/marketing/independence-note';
import { PageHero, Section } from '@/components/marketing/section';
import { pageMetadata } from '@/features/public/metadata';
import type { FaqItem } from '@/features/public/structured-data';
import { brand } from '@/lib/config';
import {
  SAT_DOMAINS,
  SAT_SCORE,
  SAT_SECTIONS,
  SAT_SKILL_COUNT,
  SAT_TOTALS,
  type SatSectionCode,
} from '@/shared/sat';

export const metadata = pageMetadata({
  title: 'The Digital SAT, explained',
  description:
    'The Digital SAT format in plain English: two sections, four modules, 98 questions in 2 hours 14 minutes, section-adaptive, scored 400–1600, and the skills it tests.',
  path: '/digital-sat',
});

const SECTIONS = (Object.keys(SAT_SECTIONS) as SatSectionCode[]).map((code) => SAT_SECTIONS[code]);

function hoursMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h ? `${h} hr${m ? ` ${m} min` : ''}` : `${m} min`;
}

const TOTAL_TIME = hoursMinutes(SAT_TOTALS.minutes);

const AT_A_GLANCE = [
  { value: String(SECTIONS.length), label: 'sections, each in two modules' },
  { value: String(SAT_TOTALS.questions), label: 'questions in total' },
  { value: TOTAL_TIME, label: `of testing, plus a ${SAT_TOTALS.breakMinutes}-minute break` },
  { value: `${SAT_SCORE.min}–${SAT_SCORE.max}`, label: 'total score range' },
];

const MAPPING: { icon: LucideIcon; test: string; us: string }[] = [
  {
    icon: BookOpen,
    test: `${SAT_DOMAINS.length} domains, ${SAT_SKILL_COUNT} skills`,
    us: 'A short lesson for every skill, with a worked example and a quick check.',
  },
  {
    icon: ListChecks,
    test: 'Questions from easy to hard',
    us: 'Practice by skill and by difficulty, with hints and step-by-step explanations.',
  },
  {
    icon: Timer,
    test: 'Timed modules',
    us: 'Full-length mocks with the same sections, modules, question counts and time limits, plus single-section and single-module tests.',
  },
  {
    icon: ChartLine,
    test: `Scores from ${SAT_SCORE.min} to ${SAT_SCORE.max}`,
    us: 'An estimated score range after every mock, clearly labeled as an estimate.',
  },
  {
    icon: LayoutDashboard,
    test: 'Strengths and gaps by domain',
    us: 'A parent dashboard with accuracy by domain and skill, the score trend and a countdown to test day.',
  },
];

const RW = SAT_SECTIONS.RW;
const MATH = SAT_SECTIONS.MATH;

const FAQ: FaqItem[] = [
  {
    q: 'How long is the Digital SAT?',
    a: `${TOTAL_TIME} of testing time, plus a ${SAT_TOTALS.breakMinutes}-minute break between the two sections. ${RW.name} takes ${RW.modules * RW.minutesPerModule} minutes and ${MATH.name} takes ${MATH.modules * MATH.minutesPerModule} minutes.`,
  },
  {
    q: 'How many questions are on the Digital SAT?',
    a: `${SAT_TOTALS.questions}: ${RW.modules * RW.questionsPerModule} in ${RW.name} and ${MATH.modules * MATH.questionsPerModule} in ${MATH.name}.`,
  },
  {
    q: 'Is the Digital SAT adaptive?',
    a: 'Yes, by section. Each section has two modules. The first module has a mix of easier and harder questions; how a student does on it decides whether the second module is easier or harder.',
  },
  {
    q: 'Can students use a calculator?',
    a: `Yes, on the whole ${MATH.name} section. A Desmos graphing calculator is built into the testing app, and students may also bring an approved calculator of their own.`,
  },
  {
    q: 'How is the Digital SAT scored?',
    a: `Each section is scored from ${SAT_SCORE.sectionMin} to ${SAT_SCORE.sectionMax}, and the two add up to a total from ${SAT_SCORE.min} to ${SAT_SCORE.max}.`,
  },
  {
    q: `Are ${brand.productName} scores official?`,
    a: `No. After each mock test, ${brand.productName} shows an estimated score range based on our own questions. Only the College Board issues official SAT scores.`,
  },
];

export default function DigitalSatPage() {
  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            crumbs={[
              { name: 'Home', path: '/' },
              { name: 'The Digital SAT', path: '/digital-sat' },
            ]}
          />
        }
        eyebrow="The test"
        title="The Digital SAT, explained"
        intro="What your student will face on test day: the format, the timing, how scoring and adaptivity work, and the skills each section tests."
      />

      <section aria-label="At a glance" className="border-b border-border">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-border px-0 sm:px-8 lg:grid-cols-4">
          {AT_A_GLANCE.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse gap-1 bg-background px-4 py-8 sm:px-6"
            >
              <dt className="text-sm text-ink-secondary">{s.label}</dt>
              <dd className="font-display text-4xl font-extrabold tracking-tight text-accent sm:text-5xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Section
        id="format"
        eyebrow="Format and timing"
        title="Two sections, four modules"
        intro={`The test is taken on a laptop or tablet in the Bluebook app, at a school or test center. ${RW.name} comes first, then a ${SAT_TOTALS.breakMinutes}-minute break, then ${MATH.name}.`}
      >
        <div className="overflow-x-auto rounded-card border border-border bg-surface">
          <table className="w-full min-w-[36rem] text-left">
            <caption className="sr-only">Digital SAT sections, modules, questions and time</caption>
            <thead className="border-b border-border text-xs font-bold tracking-[0.12em] text-muted uppercase">
              <tr>
                <th scope="col" className="px-5 py-4">
                  Section
                </th>
                <th scope="col" className="px-5 py-4">
                  Modules
                </th>
                <th scope="col" className="px-5 py-4">
                  Questions per module
                </th>
                <th scope="col" className="px-5 py-4">
                  Time per module
                </th>
                <th scope="col" className="px-5 py-4">
                  Section total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SECTIONS.map((s) => (
                <tr key={s.code}>
                  <th scope="row" className="px-5 py-4 font-display text-lg font-extrabold">
                    {s.name}
                  </th>
                  <td className="px-5 py-4 text-ink-secondary">{s.modules}</td>
                  <td className="px-5 py-4 text-ink-secondary">{s.questionsPerModule}</td>
                  <td className="px-5 py-4 text-ink-secondary">{s.minutesPerModule} min</td>
                  <td className="px-5 py-4 text-ink-secondary">
                    {s.modules * s.questionsPerModule} questions,{' '}
                    {hoursMinutes(s.modules * s.minutesPerModule)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-border-strong">
              <tr>
                <th scope="row" className="px-5 py-4 font-display text-lg font-extrabold">
                  Whole test
                </th>
                <td className="px-5 py-4 text-ink-secondary">
                  {SECTIONS.reduce((n, s) => n + s.modules, 0)}
                </td>
                <td className="px-5 py-4 text-ink-secondary" />
                <td className="px-5 py-4 text-ink-secondary" />
                <td className="px-5 py-4 font-semibold text-ink">
                  {SAT_TOTALS.questions} questions, {TOTAL_TIME}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Section>

      <Section
        tone="surface"
        id="scoring"
        eyebrow="Scoring and adaptivity"
        title="How a score is built"
      >
        <div className="grid gap-6 md:grid-cols-3">
          <IconCard icon={ChartLine} title={`${SAT_SCORE.min}–${SAT_SCORE.max} total`}>
            {RW.name} and {MATH.name} are each scored from {SAT_SCORE.sectionMin} to{' '}
            {SAT_SCORE.sectionMax}. The total is the two section scores added together.
          </IconCard>
          <IconCard icon={Split} title="Adaptive by section">
            Module 1 of each section has a mix of easier and harder questions. How it goes decides
            whether module 2 is easier or harder. Careful accuracy in module 1 matters.
          </IconCard>
          <IconCard icon={Calculator} title="Calculator on all of Math">
            A Desmos graphing calculator is built in for the whole {MATH.name} section, along with a
            reference sheet of common formulas. Knowing when Desmos saves time is a real skill.
          </IconCard>
        </div>
      </Section>

      <Section
        id="skills"
        eyebrow="What it tests"
        title={`${SAT_DOMAINS.length} domains, ${SAT_SKILL_COUNT} skills`}
        intro="Each section is built from four content domains. The share shows roughly how much of the section each domain makes up."
      >
        <div className="grid gap-10 lg:grid-cols-2">
          {SECTIONS.map((s) => (
            <div key={s.code} className="flex flex-col gap-4">
              <h3 className="font-display text-2xl font-extrabold tracking-tight">{s.name}</h3>
              <ul className="flex flex-col gap-4">
                {SAT_DOMAINS.filter((d) => d.section === s.code).map((d) => (
                  <li
                    key={d.slug}
                    className="flex flex-col gap-3 rounded-card border border-border bg-surface p-5"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-display text-lg font-extrabold">{d.title}</h4>
                      <span className="shrink-0 text-sm font-semibold text-muted">
                        <span className="sr-only">About </span>
                        {d.share.replace('≈', '')}
                        <span className="sr-only"> of the section</span>
                      </span>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {d.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full border border-border bg-background px-3 py-1 text-sm text-ink-secondary"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        tone="night"
        id="satprep"
        eyebrow={`How ${brand.productName} maps to it`}
        title="Practice built around the real format"
        intro="Every part of the platform lines up with how the test is put together."
      >
        <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
          {MAPPING.map((m) => (
            <li
              key={m.test}
              className="grid gap-3 py-5 md:grid-cols-[auto_1fr_1.6fr] md:items-center md:gap-8"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-white/10 text-accent">
                <m.icon className="size-5" aria-hidden />
              </span>
              <p className="font-display text-xl font-extrabold text-white">{m.test}</p>
              <p className="text-white/75">{m.us}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Common questions about the test">
        <FaqList items={FAQ} />
        <IndependenceNote />
        <p className="text-sm text-muted">
          Test details are summarized from the College Board’s published information. Check the
          College Board’s website for registration, dates and policies.
        </p>
      </Section>

      <CtaBand />
    </>
  );
}
