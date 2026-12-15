import { ClipboardCheck, ListChecks, PenLine } from 'lucide-react';
import Link from 'next/link';
import { FaqList } from '@/components/marketing/faq-list';
import { IconCard } from '@/components/marketing/icon-card';
import { IndependenceNote } from '@/components/marketing/independence-note';
import { PageHero, Section } from '@/components/marketing/section';
import { AssessmentFlow } from '@/features/assessment/assessment-flow';
import { pageMetadata } from '@/features/public/metadata';
import type { FaqItem } from '@/features/public/structured-data';
import { brand } from '@/lib/config';
import { SAT_SCORE } from '@/shared/sat';

export const metadata = pageMetadata({
  title: 'SAT Quick Assessment',
  description:
    'The Quick Assessment: a free, short Digital SAT check of Reading and Writing, Math or both, in 5, 10 or 15 questions. Results at once, with an explanation for every answer. No account needed.',
  path: '/free-assessment',
});

const FAQ: FaqItem[] = [
  {
    q: 'Is the Quick Assessment really free?',
    a: 'Yes. There is nothing to pay and no account to create. We ask for a parent’s email address so we can send you a copy of the results.',
  },
  {
    q: 'What does it cover?',
    a: 'Choose Reading and Writing, Math, or both sections, and 5, 10 or 15 questions. The questions are in the style of the Digital SAT and come from the same checked question bank students practice with in the app.',
  },
  {
    q: 'What do the results show?',
    a: `The number correct, every question with the correct answer and an explanation, the skills that went well and the skills worth practicing next. When you choose a single section, we also show an estimated section score range on the ${SAT_SCORE.sectionMin}–${SAT_SCORE.sectionMax} scale.`,
  },
  {
    q: 'Is the estimated score accurate?',
    a: 'It’s a rough guide, not an official score. A handful of questions can only give a first impression, and the real test is adaptive. For a clearer picture, a full-length mock test in the app gives an estimate based on a whole test.',
  },
  {
    q: 'Who should take it: the parent or the student?',
    a: 'Your student answers the questions; you set it up and read the results together. It isn’t timed, so they can take each question at their own pace.',
  },
  {
    q: 'Is this an official SAT practice test?',
    a: `No. ${brand.productName} is independent and is not affiliated with or endorsed by the College Board. The Quick Assessment shows where your student stands before preparing.`,
  },
];

export default function FreeAssessmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Quick Assessment"
        title="Where does your student stand on the SAT?"
        intro="A short, free assessment in the style of the Digital SAT. Choose Reading and Writing, Math or both, and 5, 10 or 15 questions. See the results straight away, with an explanation for every answer and the skills worth practicing next. No account needed."
      />
      <Section>
        <AssessmentFlow />
      </Section>
      <Section
        tone="surface"
        eyebrow="How it works"
        title="A quick check before you start preparing"
      >
        <ol className="grid gap-6 md:grid-cols-3">
          <IconCard as="li" icon={ListChecks} title="Choose a section">
            Reading and Writing, Math or both, and 5, 10 or 15 questions to fit the time you have.
          </IconCard>
          <IconCard as="li" icon={PenLine} title="Your student answers">
            Digital SAT-style questions written by our team and checked before they are published.
          </IconCard>
          <IconCard as="li" icon={ClipboardCheck} title="See what to practice next">
            Results straight away, with an explanation for every answer, the skills worth practicing
            and, for a single section, an estimated score range. A copy goes to your inbox.
          </IconCard>
        </ol>
        <p className="text-ink-secondary">
          Want to know how the real test works first? Read{' '}
          <Link
            href="/digital-sat"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            the Digital SAT, explained
          </Link>
          .
        </p>
      </Section>
      <Section eyebrow="FAQ" title="Questions parents ask">
        <FaqList items={FAQ} />
        <IndependenceNote />
      </Section>
    </>
  );
}
