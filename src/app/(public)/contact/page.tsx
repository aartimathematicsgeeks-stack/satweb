import { Mail } from 'lucide-react';
import Link from 'next/link';
import { PageHero, Section } from '@/components/marketing/section';
import { pageMetadata } from '@/features/public/metadata';
import { brand } from '@/lib/config';
import { paymentsEnabled } from '@/shared/constants';

export const metadata = pageMetadata({
  title: 'Contact us',
  description: `Questions about ${brand.productName}, your account or billing? Email us at ${brand.supportEmail}. A real person reads every message.`,
  path: '/contact',
});

const TOPICS = [
  paymentsEnabled() ? 'Your account, students or billing' : 'Your account or students',
  'A question or explanation that looks wrong',
  ...(paymentsEnabled() ? ['Gift plans and redeeming a gift'] : []),
  'Privacy and your family’s data',
  'Ideas for what we should build next',
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Talk to a real person"
        intro={`Write to us about anything to do with ${brand.productName}. A member of our team reads every message and replies.`}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Email us</h2>
            <a
              href={`mailto:${brand.supportEmail}`}
              className="inline-flex w-fit items-center gap-3 rounded-card border border-border bg-surface px-5 py-4 font-display text-2xl font-extrabold text-primary hover:border-primary-border"
            >
              <Mail className="size-6" aria-hidden />
              {brand.supportEmail}
            </a>
            <p className="max-w-xl text-lg text-ink-secondary">
              We usually reply within one or two business days. If your message is about your
              account, please write from the email address you signed up with so we can find it
              quickly.
            </p>
          </div>
          <div className="flex flex-col gap-4 rounded-card border border-border bg-surface p-6">
            <h2 className="font-display text-xl font-extrabold">We can help with</h2>
            <ul className="flex flex-col divide-y divide-border">
              {TOPICS.map((t) => (
                <li key={t} className="py-2.5 text-ink-secondary">
                  {t}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted">
              Questions about SAT registration, test dates or official scores are best sent to the
              College Board. For how the test works, see our guide to{' '}
              <Link href="/digital-sat" className="font-semibold text-primary hover:underline">
                the Digital SAT
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
