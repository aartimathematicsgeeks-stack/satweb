import { PracticeHub } from '@/features/practice/hub';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function PracticePage() {
  return <PracticeHub />;
}
