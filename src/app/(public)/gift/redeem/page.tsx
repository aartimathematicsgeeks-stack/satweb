import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Section } from '@/components/marketing/section';
import { LoadingState } from '@/components/ui';
import { GiftCodeScreen } from '@/features/gifts/redeem-screen';

export const metadata: Metadata = {
  title: 'Claim a gift',
  description: 'Enter your gift code to claim your gifted plan.',
  robots: { index: false, follow: true },
};

/** /gift/redeem: type a gift code. */
export default function GiftCodePage() {
  return (
    <Section>
      <Suspense fallback={<LoadingState />}>
        <GiftCodeScreen />
      </Suspense>
    </Section>
  );
}
