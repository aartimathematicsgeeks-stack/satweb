import { Suspense } from 'react';
import { FaqList } from '@/components/marketing/faq-list';
import { Section } from '@/components/marketing/section';
import { LoadingState } from '@/components/ui';
import { GiftBuilder } from '@/features/gifts/gift-builder';
import { GiftCardFan } from '@/features/gifts/gift-card';
import { getPublicPlans, getPublicPlansByCountry } from '@/features/public/data';
import { pageMetadata } from '@/features/public/metadata';
import { appConfig, brand } from '@/lib/config';

export const metadata = pageMetadata({
  title: 'Gift SAT Prep: Plan Gift Cards',
  description: `Give a student months of ${brand.productName}: Digital SAT lessons, unlimited practice and full-length timed mock tests. One payment, nothing renews, delivered by email.`,
  path: '/gift',
});

const FAQ = [
  {
    q: 'Is a gift a subscription?',
    a: 'No. You pay once and nothing renews. When the gifted months end, the family moves to the free plan unless they choose to continue themselves.',
  },
  {
    q: 'How does the family get the gift?',
    a: 'We email them a gift card with a link and a code, straight after payment or on the day you pick. You also get the link to share or print yourself.',
  },
  {
    q: 'Do they need an account?',
    a: `A parent claims the gift with a free ${brand.productName} parent account, which takes about a minute, and adds the student to it. If they already have one, they just log in.`,
  },
  {
    q: 'When does the gift start?',
    a: 'When they claim it, not when you buy it, so no days are lost. They have a year to claim it.',
  },
  {
    q: 'What if they already pay for a plan?',
    a: 'The gift is added on top: their next payment moves back by the length of the gift, so they never pay twice for the same time.',
  },
  {
    q: 'Can I buy without an account?',
    a: 'Yes. Anyone can send a gift: just add your name and email for the receipt.',
  },
];

/** /gift: buy a plan as a gift (guests and parents). */
export default async function GiftPage() {
  const [plans, byCountry] = await Promise.all([getPublicPlans(), getPublicPlansByCountry()]);
  return (
    <>
      <section className="border-b border-border bg-[radial-gradient(120%_140%_at_0%_0%,#FFFBEB_0%,#ECFEFF_40%,#f8f9fc_100%)]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-5">
            <p className="text-xs font-bold tracking-widest text-danger-ink uppercase">
              Gift a plan
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
              A gift for the <span className="text-primary">road to test day</span>
            </h1>
            <p className="max-w-xl text-lg text-ink-secondary">
              Give a high-school student months of Digital SAT lessons, unlimited practice and
              full-length timed mock tests. One payment, wrapped as a gift card and delivered by
              email on the day you choose.
            </p>
            <ol className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-ink-secondary">
              <li>1 · Pick a plan and a card</li>
              <li>2 · Pay once</li>
              <li>3 · Their parent claims it in a minute</li>
            </ol>
          </div>
          <GiftCardFan />
        </div>
      </section>
      <Section>
        {plans && plans.length > 0 ? (
          <Suspense fallback={<LoadingState />}>
            <GiftBuilder
              plans={plans}
              byCountry={byCountry}
              defaultCountry={appConfig.defaultCountry}
            />
          </Suspense>
        ) : (
          <p className="text-center text-ink-secondary">
            Gifts aren’t available right now. Please try again a little later.
          </p>
        )}
      </Section>
      <Section id="faq" tone="surface" eyebrow="Gift FAQ" title="Good to know">
        <FaqList items={FAQ} />
      </Section>
    </>
  );
}
