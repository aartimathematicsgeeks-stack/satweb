import { ProgressScreen } from '@/features/progress/progress-screen';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function ProgressPage() {
  return <ProgressScreen />;
}
