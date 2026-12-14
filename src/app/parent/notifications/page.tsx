import type { Metadata } from 'next';
import { NotificationsScreen } from '@/features/parent/notifications-screen';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Notifications', robots: { index: false } };

export default function NotificationsPage() {
  return <NotificationsScreen />;
}
