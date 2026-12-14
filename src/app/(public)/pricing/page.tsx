import { ArrowRight, Gift } from 'lucide-react';
import { FREE_TIER } from '@/shared/constants';
import { ButtonLink, Card } from '@/components/ui';
import { CtaBand } from '@/components/marketing/cta-band';
import { FaqList } from '@/components/marketing/faq-list';
import { JsonLd } from '@/components/marketing/json-ld';
import { PrimaryCta } from '@/components/marketing/header-actions';
import { PageHero, Section } from '@/components/marketing/section';
import { PricingOffer } from '@/components/marketing/pricing-offer';
import { PricingPlans } from '@/components/marketing/pricing-plans';
import { Testimonials } from '@/components/marketing/testimonials';
import {
  getFeaturedOffer,
  getPublicTestimonials,
  getPublicPlans,
  getPublicPlansByCountry,
} from '@/features/public/data';
import { pricingFaq } from '@/features/public/faq';
import { pageMetadata } from '@/features/public/metadata';
import { plansJsonLd } from '@/features/public/structured-data';
import { appConfig, brand } from '@/lib/config';
import { siteOrigin } from '@/lib/site-url';

export const metadata = pageMetadata({
  title: 'Pricing: Free and Paid Plans',
  description: `Start free with ${FREE_TIER.practiceQuestionsPerDay} SAT practice questions a day and ${FREE_TIER.mockExamsPerMonth} timed mock test a month. Upgrade for unlimited practice, full-length mocks and more students.`,
  path: '/pricing',
});

export default async function PricingPage() {
  const [plans, byCountry, offer, testimonials] = await Promise.all([
    getPublicPlans(),
    getPublicPlansByCountry(),
    getFeaturedOffer(),
    getPublicTestimonials(),
  ]);
  const live = plans && plans.length > 0 ? plans : null;
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple plans for families"
        intro="Start free, no card needed. Upgrade when your student wants unlimited practice and the full mock-test library, or when you want to add another student."
      />
      <Section>
        {live && offer ? <PricingOffer offer={offer} /> : null}
        {live ? (
          <PricingPlans
            plans={live}
            byCountry={byCountry}
            defaultCountry={appConfig.defaultCountry}
            defaultCurrency="USD"
            offer={offer}
          />
        ) : (
          <Card className="flex max-w-2xl flex-col gap-4 p-8">
            <h2 className="font-display text-2xl font-extrabold">Free plan</h2>
            <ul className="flex list-disc flex-col gap-1.5 pl-5 text-ink-secondary marker:text-accent">
              <li>{FREE_TIER.practiceQuestionsPerDay} practice questions a day</li>
              <li>{FREE_TIER.mockExamsPerMonth} timed mock test a month</li>
              <li>Skill lessons and the parent dashboard</li>
              <li>
                {FREE_TIER.maxStudents} student profile
                {FREE_TIER.maxStudents === 1 ? '' : 's'}
              </li>
            </ul>
            <p className="text-ink-secondary">
              Paid plans and prices are shown in your account after you sign up.
            </p>
            <div>
              <PrimaryCta size="md" />
            </div>
          </Card>
        )}
      </Section>
      <Testimonials items={testimonials} />
      <Section tone="tint">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-surface text-primary">
              <Gift className="size-6" aria-hidden />
            </span>
            <div className="flex max-w-xl flex-col gap-2">
              <h2 className="font-display text-2xl font-extrabold tracking-tight">
                Gift SAT prep to a student you know
              </h2>
              <p className="text-ink-secondary">
                Pay once for months of a paid plan, delivered by email on the day you choose.
                Nothing renews.
              </p>
            </div>
          </div>
          <ButtonLink href="/gift" size="lg" variant="secondary" iconRight={ArrowRight}>
            Gift a plan
          </ButtonLink>
        </div>
      </Section>
      <Section tone="surface" eyebrow="FAQ" title="Questions parents ask">
        <FaqList items={pricingFaq(plans)} />
      </Section>
      <CtaBand />
      {live ? <JsonLd data={plansJsonLd(siteOrigin, brand, live)} /> : null}
    </>
  );
}
