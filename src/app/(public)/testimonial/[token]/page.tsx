import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Section } from '@/components/marketing/section';
import { LoadingState } from '@/components/ui';
import { TestimonialFormScreen } from '@/features/public/testimonial-form-screen';

/** Loaded in the browser from the token in the URL, so navigation isn't validated as instant. */
export const instant = false;

export const metadata: Metadata = {
  title: 'Share your experience',
  robots: { index: false, follow: false },
};

/**
 * /testimonial/<token>: the form a parent was emailed (Admin → Testimonials → Request). In the
 * public layout like /invite/<token>, so the dynamic segment isn't under the auth layout.
 */
export default function TestimonialPage() {
  return (
    <Section>
      <Suspense fallback={<LoadingState />}>
        <div className="mx-auto w-full max-w-xl">
          <TestimonialFormScreen />
        </div>
      </Suspense>
    </Section>
  );
}
