import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Section } from '@/components/marketing/section';
import { LoadingState } from '@/components/ui';
import { PayScreen } from '@/features/billing/pay-screen';

/** Loaded in the browser from the token in the URL, so navigation isn't validated as instant. */
export const instant = false;

export const metadata: Metadata = {
  title: 'Pay for your plan',
  robots: { index: false, follow: false },
};

/** /pay/<token>: an admin-sent payment link or invoice (no sign-in needed). */
export default function PayPage() {
  return (
    <Section>
      <Suspense fallback={<LoadingState />}>
        <PayScreen />
      </Suspense>
    </Section>
  );
}
