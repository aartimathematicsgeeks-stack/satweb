import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Section } from '@/components/marketing/section';
import { LoadingState } from '@/components/ui';
import { GiftOrderScreen } from '@/features/gifts/order-screen';

/** Loaded in the browser from the token in the URL, so navigation isn't validated as instant. */
export const instant = false;

export const metadata: Metadata = {
  title: 'Your gift',
  robots: { index: false, follow: false },
};

/** /gift/order/<token>: the buyer's private page for one gift. */
export default function GiftOrderPage() {
  return (
    <Section>
      <Suspense fallback={<LoadingState />}>
        <GiftOrderScreen />
      </Suspense>
    </Section>
  );
}
