import type { Metadata } from 'next';
import { SettingsScreen } from '@/features/parent/settings-screen';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Settings', robots: { index: false } };

export default function SettingsPage() {
  return <SettingsScreen />;
}
