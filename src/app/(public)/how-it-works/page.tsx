import { BookOpen, Bot, ChartLine, ListChecks, Printer, SearchCheck, Timer } from 'lucide-react';
import Link from 'next/link';
import { CtaBand } from '@/components/marketing/cta-band';
import { IconCard } from '@/components/marketing/icon-card';
import { IndependenceNote } from '@/components/marketing/independence-note';
import { PageHero, Section } from '@/components/marketing/section';
import { pageMetadata } from '@/features/public/metadata';
import { brand } from '@/lib/config';
import { SAT_DOMAINS, SAT_SKILL_COUNT } from '@/shared/sat';

export const metadata = pageMetadata({
  title: 'How it works',
  description: `How ${brand.productName} works: skill lessons, practice by skill and difficulty, full-length timed Digital SAT mocks, an estimated score range and a parent dashboard.`,
  path: '/how-it-works',
});

const SETUP = [
  {
    title: 'Create a parent account',
    text: 'Sign up with your email. The account is yours: you add students and control the settings.',
  },
  {
    title: 'Add your student',
    text: 'A name, their target score and their test date, if they have one. You can add more than one student to the same account.',
  },
  {
    title: 'Start with a diagnostic',
    text: 'A first mock test or a short practice set shows where points are being lost, so practice starts in the right place.',
  },
  {
    title: 'Hand over the device',
    text: 'Your student practices in their own profile under your account. Getting back to parent settings needs your password.',
  },
];

const PARENT_VIEW = [
  'Time spent practicing, week by week.',
  'Accuracy by domain and by skill, so you can see exactly where points are being lost.',
  'Every mock test, with the estimated score range and how it is trending.',
  'Their target score next to the current estimate.',
  'A countdown to test day.',
  'A weekly email summary, so you stay informed without logging in.',
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="A clear plan from first practice to test day"
        intro={`Setup takes a few minutes. After that your student follows a simple loop of learn, practice, test and review, and you follow along from your dashboard.`}
      />

      <Section eyebrow="Getting started" title="Four steps for parents">
        <ol className="grid gap-px overflow-hidden rounded-card border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {SETUP.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-3 bg-surface p-6">
              <span
                aria-hidden
                className="font-display text-5xl font-extrabold text-accent tabular-nums"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-xl font-extrabold tracking-tight">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="text-ink-secondary">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        tone="surface"
        eyebrow="For your student"
        title="What a study session looks like"
        intro={`Everything is organized around the ${SAT_DOMAINS.length} domains and ${SAT_SKILL_COUNT} skills the Digital SAT tests.`}
      >
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <IconCard as="li" icon={BookOpen} title="Skill lessons">
            A short lesson for every skill: the idea, a worked example and a quick check. Math is
            typeset properly, so equations look the way they do on test day.
          </IconCard>
          <IconCard as="li" icon={ListChecks} title="Practice by skill and difficulty">
            Pick a skill, a domain or a mixed review, and choose easy, medium or hard. Hints are
            there when your student is stuck, and every answer comes with a step-by-step
            explanation.
          </IconCard>
          <IconCard as="li" icon={Timer} title="Full-length timed mocks">
            Mock tests that mirror the Digital SAT format: two sections, two modules each, with the
            same question counts and time limits. Single-section and single-module tests fit shorter
            sessions.
          </IconCard>
          <IconCard as="li" icon={SearchCheck} title="Review after every mock">
            Each question with the correct answer and an explanation, a breakdown by domain and
            skill, and an estimated score range.
          </IconCard>
          <IconCard as="li" icon={Printer} title="Printable worksheets">
            Worksheets by skill for practice away from the screen.
          </IconCard>
          <IconCard as="li" icon={Bot} title="Optional AI tutor">
            A tutor that explains a step another way when your student asks. It stays off until you
            turn it on for them.
          </IconCard>
        </ul>
      </Section>

      <Section
        tone="night"
        eyebrow="For you"
        title="What you see as a parent"
        intro="You don’t need to know the SAT inside out to help. The dashboard tells you what is happening and what to nudge."
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div className="flex items-center gap-4 rounded-card border border-white/15 bg-night-soft p-6">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
              <ChartLine className="size-6" aria-hidden />
            </span>
            <p className="text-white/80">
              Scores on the dashboard are estimates from our own questions, shown as a range. They
              help you see the trend; only the College Board issues official scores.
            </p>
          </div>
          <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {PARENT_VIEW.map((item) => (
              <li key={item} className="flex gap-3 py-3 text-lg text-white/85">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="Want the test details first?">
        <div className="flex flex-col gap-6">
          <p className="max-w-2xl text-lg text-ink-secondary">
            Read our plain-English guide to{' '}
            <Link
              href="/digital-sat"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              the Digital SAT
            </Link>
            : the format, timing, scoring and the skills it tests. Or see where your student stands
            with the{' '}
            <Link
              href="/free-assessment"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              free SAT diagnostic
            </Link>
            .
          </p>
          <IndependenceNote />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
