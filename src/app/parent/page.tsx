import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { ParentHome } from '@/features/parent/parent-home';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Students', robots: { index: false } };

export default function ParentHomePage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <ParentHome />
    </Suspense>
  );
}
