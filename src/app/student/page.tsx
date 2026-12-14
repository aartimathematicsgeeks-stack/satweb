import { DashboardScreen } from '@/features/learn/dashboard';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function StudentHomePage() {
  return <DashboardScreen />;
}
