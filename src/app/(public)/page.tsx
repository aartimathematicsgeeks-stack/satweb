import {
  ArrowRight,
  BellRing,
  BookOpenCheck,
  CalendarClock,
  Check,
  Crosshair,
  Gauge,
  Lightbulb,
  LineChart,
  Lock,
  Mail,
  ShieldCheck,
  Stethoscope,
  Timer,
  Zap,
} from 'lucide-react';
import { FREE_TIER, paymentsEnabled } from '@/shared/constants';
import { SAT_DOMAINS, SAT_SCORE, SAT_SECTIONS, SAT_SKILL_COUNT, SAT_TOTALS } from '@/shared/sat';
import { ButtonLink } from '@/components/ui';
import { FaqList } from '@/components/marketing/faq-list';
import { PrimaryCta } from '@/components/marketing/header-actions';
import { SAT_TRADEMARK_NOTE } from '@/components/marketing/independence-note';
import { JsonLd } from '@/components/marketing/json-ld';
import { Section } from '@/components/marketing/section';
import { Testimonials } from '@/components/marketing/testimonials';
import { getPublicPlans, getPublicTestimonials } from '@/features/public/data';
import { homeFaq } from '@/features/public/faq';
import {
  HeroScoreCard,
  MistakeDetectivePreview,
  ModuleTimeline,
  NavigatorPreview,
  ParentPreview,
} from '@/features/public/home/visuals';
import { pageMetadata } from '@/features/public/metadata';
import { organizationJsonLd, websiteJsonLd } from '@/features/public/structured-data';
import { brand } from '@/lib/config';
import { siteOrigin } from '@/lib/site-url';

export const metadata = pageMetadata({
  description:
    'Digital SAT prep built around your mistakes: every wrong answer is diagnosed, logged and retested until it is fixed. Skill lessons, timed practice, full-length mocks and a parent dashboard, for students anywhere in the world.',
  path: '/',
});

export default async function HomePage() {
  const [plans, testimonials] = await Promise.all([getPublicPlans(), getPublicTestimonials()]);
  const faq = homeFaq(plans);

  return (
    <>
      <Hero />
      <ByTheNumbers />
      <MistakeDetective />
      <Graf />
      <SkillMap />
      <MockTests />
      <ForParents />
      <Testimonials items={testimonials} />
      {paymentsEnabled() ? <Plans /> : null}
      <Section id="faq" eyebrow="FAQ" title="Questions families ask">
        <FaqList items={faq} />
      </Section>
      <FinalCta />
      <JsonLd data={[organizationJsonLd(siteOrigin, brand), websiteJsonLd(siteOrigin, brand)]} />
    </>
  );
}

// ------------------------------------------------------------------ hero

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Graph-paper texture, fading out toward the bottom. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)] opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-4 pt-14 pb-20 sm:px-8 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:pb-28">
        <div className="flex flex-col gap-7">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-border bg-primary-soft px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-primary uppercase">
            <Zap className="size-3.5 text-accent" aria-hidden />
            Digital SAT prep, worldwide
          </p>
          <h1
            id="hero-title"
            className="font-display text-5xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-[4.25rem]"
          >
            Every wrong answer has a reason. <span className="text-gradient-cyan">Find it.</span>{' '}
            <span className="text-gradient-amber">Fix it.</span>
          </h1>
          <p className="max-w-xl text-lg text-ink-secondary sm:text-xl">
            {brand.productName} diagnoses each mistake (a missing concept, a calculation slip, a
            misread question, a trap or the clock), logs it and brings it back for retests until it
            stays fixed. Every question has a purpose; every mistake has a solution.
          </p>
          <div className="flex flex-wrap gap-3">
            <PrimaryCta label="Start free" variant="brand" />
            <ButtonLink href="/free-assessment" variant="secondary" size="lg">
              Take the Quick Assessment
            </ButtonLink>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-muted">
            <li className="flex items-center gap-1.5">
              <Check className="size-4 text-primary" aria-hidden />{' '}
              {paymentsEnabled() ? 'Free plan, no card' : 'Free, no card needed'}
            </li>
            <li className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-primary" aria-hidden /> No ads, ever
            </li>
            <li className="flex items-center gap-1.5">
              <Lock className="size-4 text-primary" aria-hidden /> Parent-controlled
            </li>
          </ul>
        </div>
        <HeroScoreCard />
      </div>
    </section>
  );
}

// ------------------------------------------------------------------ by the numbers

function ByTheNumbers() {
  const hours = Math.floor(SAT_TOTALS.minutes / 60);
  const mins = SAT_TOTALS.minutes % 60;
  const facts = [
    { value: '1,500+', label: 'practice questions here' },
    { value: String(SAT_TOTALS.questions), label: 'questions on the real test' },
    { value: `${hours}h ${mins}m`, label: 'of testing time' },
    { value: '4', label: 'timed modules' },
    { value: `${SAT_SCORE.min}–${SAT_SCORE.max}`, label: 'score scale' },
    { value: String(SAT_SKILL_COUNT), label: 'skills we teach' },
  ];
  return (
    <section aria-label="By the numbers" className="border-y border-border bg-surface">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-border px-4 sm:grid-cols-3 sm:px-8 lg:grid-cols-6 lg:divide-x">
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col gap-1 py-7 lg:px-5 lg:first:pl-0">
            <dt className="order-2 text-sm font-semibold text-muted">{f.label}</dt>
            <dd className="order-1 font-display text-3xl font-extrabold tracking-tight xl:text-4xl">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// ------------------------------------------------------------------ mistake detective

function MistakeDetective() {
  const points = [
    {
      icon: Stethoscope,
      title: 'A diagnosis, not just a red cross',
      text: 'Every wrong answer gets a reason: a missing concept, the wrong method, a calculation slip, a misread question, a trap, rushing or running out of time. Students can correct the diagnosis in one tap.',
    },
    {
      icon: BookOpenCheck,
      title: 'An error log that fills itself',
      text: 'Misses from practice and mock tests land in one log, with the original question, the answer given and the fix.',
    },
    {
      icon: CalendarClock,
      title: 'Retests until it sticks',
      text: 'The Review Lab brings each mistake back three times: a similar question today and on day 3, then the original on day 7. Miss it and the cycle starts again.',
    },
    {
      icon: Gauge,
      title: 'Where the points leak',
      text: 'Mistakes are grouped by domain and type, so students and parents see which habits cost the most points this month.',
    },
  ];
  return (
    <Section
      id="mistakes"
      eyebrow="Mistake Detective"
      title="The fastest points are the ones you already lost"
      intro="Most score plateaus come from the same few mistakes, made again and again. We find them, name them and retest them until they stop."
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <ul className="grid gap-6 sm:grid-cols-2">
          {points.map((p) => (
            <li key={p.title} className="flex flex-col gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
                <p.icon className="size-5" aria-hidden />
              </span>
              <h3 className="font-bold">{p.title}</h3>
              <p className="text-ink-secondary">{p.text}</p>
            </li>
          ))}
        </ul>
        <MistakeDetectivePreview />
      </div>
    </Section>
  );
}

// ------------------------------------------------------------------ GRAF method

function Graf() {
  const steps = [
    {
      letter: 'G',
      title: 'Grasp',
      text: 'A timed diagnostic finds the gaps, and short skill lessons build the concept before the practice.',
    },
    {
      letter: 'R',
      title: 'Recognise',
      text: 'Learn the question patterns and your own mistake types, with a diagnosis after every wrong answer.',
    },
    {
      letter: 'A',
      title: 'Accelerate',
      text: 'Pace checks flag rushed and slow answers, and module drills run on the real 32 and 35 minute clocks.',
    },
    {
      letter: 'F',
      title: 'Flourish',
      text: 'Spaced retests in the Review Lab and full-length mocks turn fixes into habits and build test-day confidence.',
    },
  ];
  return (
    <Section
      id="how"
      tone="surface"
      eyebrow="The GRAF method"
      title="Four steps, repeated until test day"
      intro="Good SAT prep is not more questions. It is the right questions, in the right order, checked against the clock."
    >
      <ol className="grid gap-px overflow-hidden rounded-[1.75rem] border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li key={s.letter} className="flex flex-col gap-4 bg-background p-7">
            <span className="font-display text-6xl font-extrabold text-accent">{s.letter}</span>
            <h3 className="font-display text-2xl font-extrabold">{s.title}</h3>
            <p className="text-ink-secondary">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <ButtonLink href="/how-it-works" variant="ghost" iconRight={ArrowRight}>
          See the full walkthrough
        </ButtonLink>
      </div>
    </Section>
  );
}

// ------------------------------------------------------------------ skill map

function SkillMap() {
  const sections = (['RW', 'MATH'] as const).map((code) => ({
    code,
    section: SAT_SECTIONS[code],
    domains: SAT_DOMAINS.filter((d) => d.section === code),
  }));
  return (
    <Section
      id="skills"
      eyebrow="Complete coverage"
      title={`Every domain. All ${SAT_SKILL_COUNT} skills.`}
      intro="Lessons and practice are organized the way the test is: two sections, eight domains, one skill at a time. Progress is tracked at the skill level, so nothing hides inside an average."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {sections.map(({ code, section, domains }) => (
          <div key={code} className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-3 border-b border-border pb-3">
              <h3 className="font-display text-2xl font-extrabold">{section.name}</h3>
              <p className="text-sm font-semibold text-muted">
                {section.modules * section.questionsPerModule} questions ·{' '}
                {section.modules * section.minutesPerModule} min
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              {domains.map((d) => (
                <li
                  key={d.slug}
                  className="rounded-2xl border border-border bg-background p-5 transition-colors hover:border-primary-border"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-bold">{d.title}</h4>
                    <span
                      className={
                        code === 'RW'
                          ? 'text-xs font-bold text-primary'
                          : 'text-xs font-bold text-accent-ink'
                      }
                    >
                      {d.share} of section
                    </span>
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {d.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-ink-secondary"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted">
        Shares are approximate, from the published test specifications. {SAT_TRADEMARK_NOTE}
      </p>
    </Section>
  );
}

// ------------------------------------------------------------------ mock tests

function MockTests() {
  const points = [
    {
      icon: Timer,
      title: 'Test-day timing',
      text: 'Full-length mocks run on the real total time, and module drills run on exactly 32 or 35 minutes, so pacing becomes a habit.',
    },
    {
      icon: BookOpenCheck,
      title: 'Passage beside the question',
      text: 'Reading and Writing questions show the text and the question side by side, so the screen feels familiar.',
    },
    {
      icon: Gauge,
      title: 'A score range after every mock',
      text: 'Section scores on the 200–800 scale with a likely range, plus the skills that cost the most points.',
    },
  ];
  return (
    <Section
      id="mocks"
      tone="night"
      eyebrow="Full-length mock tests"
      title="Rehearse the real thing"
      intro="Stamina and pacing are skills too. Our mocks follow the Digital SAT structure, from the first Reading and Writing module to the last Math question."
    >
      <ModuleTimeline />
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
        <ul className="flex flex-col gap-6">
          {points.map((p) => (
            <li key={p.title} className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                <p.icon className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-bold text-white">{p.title}</h3>
                <p className="mt-1 text-white/70">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <NavigatorPreview />
      </div>
    </Section>
  );
}

// ------------------------------------------------------------------ parents

function ForParents() {
  const points = [
    {
      icon: LineChart,
      text: 'Estimated score against the target, after every mock',
    },
    { icon: Crosshair, text: 'Accuracy by domain and skill, with what to work on next' },
    { icon: Gauge, text: 'Where the points leak: the mistake types that cost the most' },
    { icon: Mail, text: 'A short weekly email: time studied, progress and one suggestion' },
    { icon: BellRing, text: 'A countdown to test day, so the plan fits the calendar' },
    { icon: Lock, text: 'You hold the account. Your teen studies in a profile you open.' },
  ];
  return (
    <Section id="parents">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">For parents</p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.1]">
            See the progress without hovering
          </h2>
          <p className="text-lg text-ink-secondary">
            Teens do better with ownership, and parents sleep better with facts. The dashboard shows
            what was studied, what improved and what is next, in plain language.
          </p>
          <ul className="flex flex-col gap-3">
            {points.map((p) => (
              <li key={p.text} className="flex items-start gap-3">
                <p.icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                <span className="text-ink-secondary">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <ParentPreview />
      </div>
    </Section>
  );
}

// ------------------------------------------------------------------ plans

function Plans() {
  const free = [
    `${FREE_TIER.practiceQuestionsPerDay} practice questions a day`,
    `${FREE_TIER.mockExamsPerMonth} full-length mock test a month`,
    'Skill lessons and the score estimate',
    'Mistake Detective and the Review Lab',
    'Parent dashboard and weekly email',
  ];
  const paid = [
    'Unlimited practice and mock tests',
    'Section and module tests for targeted drills',
    'AI tutor, when you turn it on',
    'More students on one plan',
  ];
  return (
    <Section
      id="plans"
      tone="surface"
      eyebrow="Plans"
      title="Start free. Upgrade when it clicks."
      intro="The free plan is a real study plan, not a trial. Paid plans remove the limits."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-5 rounded-[1.75rem] border border-border bg-background p-7">
          <h3 className="font-display text-2xl font-extrabold">Free</h3>
          <ul className="flex flex-col gap-3">
            {free.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-ink-secondary">
                <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-auto">
            <PrimaryCta label="Start free" size="md" variant="secondary" />
          </div>
        </div>
        <div className="relative flex flex-col gap-5 overflow-hidden rounded-[1.75rem] bg-primary p-7 text-white">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full bg-accent/40 blur-3xl"
          />
          <h3 className="relative font-display text-2xl font-extrabold">Premium</h3>
          <ul className="relative flex flex-col gap-3">
            {paid.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-white/90">
                <Check className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
          <div className="relative mt-auto">
            <ButtonLink href="/pricing" variant="secondary" iconRight={ArrowRight}>
              See prices
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ------------------------------------------------------------------ final CTA

function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="px-4 pb-20 sm:px-8">
      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 overflow-hidden rounded-[2rem] bg-night px-7 py-14 text-white sm:px-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-0 size-96 rounded-full bg-primary/50 blur-3xl"
        />
        <Lightbulb className="relative size-8 text-accent" aria-hidden />
        <h2
          id="cta-title"
          className="relative max-w-2xl font-display text-4xl font-extrabold tracking-tight text-balance sm:text-5xl"
        >
          Find out where the points are. It takes about 20 minutes.
        </h2>
        <p className="relative max-w-xl text-lg text-white/75">
          Take the Quick Assessment without an account, or create a parent account and start the
          full plan today.
        </p>
        <div className="relative flex flex-wrap gap-3">
          <ButtonLink href="/free-assessment" size="lg" iconRight={ArrowRight}>
            Take the Quick Assessment
          </ButtonLink>
          <ButtonLink
            href="/register"
            size="lg"
            variant="ghost"
            className="border-white/40! text-white! hover:bg-white/10!"
          >
            Create a parent account
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
