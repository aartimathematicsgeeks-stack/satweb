import type { Metadata } from 'next';
import { NewChildScreen } from '@/features/parent/child-screens';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Add a student', robots: { index: false } };

export default function NewChildPage() {
  return <NewChildScreen />;
}
