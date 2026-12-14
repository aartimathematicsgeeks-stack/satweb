'use client';

import { TicketPercent, X } from 'lucide-react';
import { useState } from 'react';
import type { GiftPromoPreviewDto } from '@/shared/types';
import type { GiftPromoPreviewInput } from '@/shared/validation';
import { Button, TextField } from '@/components/ui';
import { formatMoney } from '@/features/billing/format';
import { api, errorMessage, fieldErrors } from '@/lib/api';

/**
 * "Have a promo code?" on the gift summary. Checks the code against the gift as it is now; the
 * builder keeps re-checking an applied code when the plan, length or country changes, and passes
 * the result (or why it no longer fits) back in as `quote` / `stale`.
 */
export function GiftPromoField({
  target,
  applied,
  quote,
  stale,
  onApply,
  onClear,
}: {
  /** The gift the code is for (without the code). */
  target: Omit<GiftPromoPreviewInput, 'code'> | null;
  applied: string | null;
  quote: GiftPromoPreviewDto | null;
  /** Why the applied code doesn't fit the gift any more (e.g. a different plan was chosen). */
  stale: string | null;
  onApply: (code: string, quote: GiftPromoPreviewDto) => void;
  onClear: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  if (applied)
    return (
      <div
        role="status"
        className={
          stale
            ? 'flex items-start justify-between gap-3 rounded-2xl border border-warning bg-warning-soft px-3.5 py-3'
            : 'flex items-start justify-between gap-3 rounded-2xl border border-success bg-success-soft px-3.5 py-3'
        }
      >
        <p className="flex items-start gap-2 text-sm">
          <TicketPercent
            className={stale ? 'mt-0.5 size-4 shrink-0' : 'mt-0.5 size-4 shrink-0 text-success-ink'}
            aria-hidden
          />
          <span>
            <strong>{applied}</strong>{' '}
            {stale
              ? `doesn’t apply to this gift: ${stale.replace(/\.$/, '')}.`
              : quote
                ? `applied: ${formatMoney(quote.discountMinor, quote.currency)} off.`
                : 'checking…'}
          </span>
        </p>
        <Button size="sm" variant="ghost" icon={X} onClick={onClear} aria-label="Remove promo code">
          Remove
        </Button>
      </div>
    );

  if (!open)
    return (
      <button
        type="button"
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 self-start text-sm font-bold text-primary hover:underline"
        onClick={() => setOpen(true)}
      >
        <TicketPercent className="size-4" aria-hidden /> Have a promo code?
      </button>
    );

  const apply = async () => {
    const value = code.trim();
    if (!value) {
      setProblem('Enter a promo code.');
      return;
    }
    if (!target) return;
    setBusy(true);
    setProblem(null);
    try {
      const q = await api.gifts.previewPromo({ ...target, code: value });
      onApply(q.code, q);
      setCode('');
      setOpen(false);
    } catch (e) {
      setProblem(fieldErrors(e).code ?? errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form
      className="flex items-start gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        void apply();
      }}
    >
      <div className="min-w-0 flex-1">
        <TextField
          label="Promo code"
          autoComplete="off"
          autoCapitalize="characters"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          error={problem ?? undefined}
          autoFocus
        />
      </div>
      <div className="flex gap-1 pt-7">
        <Button type="submit" variant="secondary" loading={busy}>
          Apply
        </Button>
        <Button
          variant="ghost"
          icon={X}
          aria-label="Cancel"
          onClick={() => {
            setOpen(false);
            setProblem(null);
          }}
        />
      </div>
    </form>
  );
}
