import { Info } from 'lucide-react';
import { brand } from '@/lib/config';

/** The College Board trademark statement, used in the footer and on pages about the test. */
export const SAT_TRADEMARK_NOTE =
  'SAT® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, this product.';

/** "We're independent" note shown wherever the test is described in detail. */
export function IndependenceNote() {
  return (
    <div
      role="note"
      className="flex max-w-2xl items-start gap-3 rounded-field bg-info-soft p-4 text-sm"
    >
      <Info className="mt-0.5 size-5 shrink-0 text-info-ink" aria-hidden />
      <p className="text-ink-secondary">
        <strong className="text-ink">{brand.productName} is independent.</strong> All practice
        questions, lessons and mock tests are written by our own team. {SAT_TRADEMARK_NOTE}
      </p>
    </div>
  );
}
