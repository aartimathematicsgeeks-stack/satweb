import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Section } from '@/components/marketing/section';
import { LoadingState } from '@/components/ui';
import { GiftMockCheckoutScreen } from '@/features/gifts/order-screen';

/** Reads its query string in the browser. */
export const instant = false;

export const metadata: Metadata = { title: 'Payment simulator', robots: { index: false } };

/** /gift/mock-checkout: development stand-in for the payment page (mock billing only). */
export default function GiftMockCheckoutPage() {
  return (
    <Section>
      <Suspense fallback={<LoadingState />}>
        <GiftMockCheckoutScreen />
      </Suspense>
    </Section>
  );
}
