import { Compass, Lock, Scale, Target } from 'lucide-react';
import { CtaBand } from '@/components/marketing/cta-band';
import { IconCard } from '@/components/marketing/icon-card';
import { IndependenceNote } from '@/components/marketing/independence-note';
import { PageHero, Section } from '@/components/marketing/section';
import { pageMetadata } from '@/features/public/metadata';
import { brand } from '@/lib/config';

export const metadata = pageMetadata({
  title: 'About us',
  description: `${brand.productName} is built by ${brand.companyName} to make Digital SAT preparation structured, honest and easy for families to follow.`,
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Serious SAT prep, without the noise"
        intro={`${brand.productName} is a Digital SAT preparation platform built by ${brand.companyName}. We want every student to walk into the test knowing the format, the skills and where they stand, and every parent to be able to see it too.`}
      />
      <Section title="Why we built this">
        <div className="flex max-w-3xl flex-col gap-5 text-lg text-ink-secondary">
          <p>
            The SAT went digital, and a lot changed: shorter sections, adaptive modules and a
            calculator on all of Math. Much of the prep available either hasn’t caught up, costs as
            much as a semester of tutoring, or leaves parents guessing about what is actually
            happening.
          </p>
          <p>
            We set out to build something clearer: short lessons for each skill the test covers,
            practice that targets the skills where points are being lost, mock tests in the real
            format, and a dashboard that tells parents the truth, including when there isn’t enough
            data to say anything yet.
          </p>
        </div>
      </Section>
      <Section tone="surface" eyebrow="What we stand for" title="Our principles">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <IconCard as="li" icon={Target} title="Skills, not tricks">
            Lasting points come from understanding the skills the test measures. Strategy helps, but
            it comes second.
          </IconCard>
          <IconCard as="li" icon={Scale} title="Honest numbers">
            Score ranges are labeled as estimates, and we never promise a score increase or invent
            statistics.
          </IconCard>
          <IconCard as="li" icon={Lock} title="Privacy first">
            Parents hold the account. We collect the minimum, show no ads and never sell data.
          </IconCard>
          <IconCard as="li" icon={Compass} title="Steady routines">
            Regular, focused practice beats last-minute cramming. We make the routine easy to keep
            and easy to see.
          </IconCard>
        </ul>
      </Section>
      <Section title="Independent and original">
        <div className="flex max-w-3xl flex-col gap-5 text-lg text-ink-secondary">
          <p>
            {brand.productName} is independent. We are not affiliated with or endorsed by the
            College Board. Our lessons, practice questions and mock tests are original material,
            written and reviewed by our team to match the Digital SAT’s format and skills.
          </p>
          <p>Registration, test dates and official scores always come from the College Board.</p>
          <IndependenceNote />
          <p>
            Get in touch any time at{' '}
            <a
              href={`mailto:${brand.supportEmail}`}
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              {brand.supportEmail}
            </a>
            .
          </p>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
