import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { BillingScreen } from '@/features/billing/billing-screen';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Plan & billing', robots: { index: false } };

export default function BillingPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <BillingScreen />
    </Suspense>
  );
}
