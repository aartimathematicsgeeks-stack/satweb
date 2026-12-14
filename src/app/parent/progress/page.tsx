import type { Metadata } from 'next';
import { ProgressScreen } from '@/features/parent/progress-screen';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Progress', robots: { index: false } };

export default function ProgressPage() {
  return <ProgressScreen />;
}
