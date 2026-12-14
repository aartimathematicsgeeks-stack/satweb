import { ReviewLabScreen } from '@/features/mistakes/review-lab';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function ReviewPage() {
  return <ReviewLabScreen />;
}
