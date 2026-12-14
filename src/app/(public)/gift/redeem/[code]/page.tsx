import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Section } from '@/components/marketing/section';
import { LoadingState } from '@/components/ui';
import { GiftRedeemScreen } from '@/features/gifts/redeem-screen';

/** Loaded in the browser from the code in the URL, so navigation isn't validated as instant. */
export const instant = false;

export const metadata: Metadata = {
  title: 'You’ve been sent a gift',
  robots: { index: false, follow: false },
};

/** /gift/redeem/<code>: open and claim a gift. */
export default function GiftRedeemPage() {
  return (
    <Section>
      <Suspense fallback={<LoadingState />}>
        <GiftRedeemScreen />
      </Suspense>
    </Section>
  );
}
