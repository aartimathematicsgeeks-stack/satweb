'use client';

import { TicketPercent, X } from 'lucide-react';
import { useState } from 'react';
import { promoDurationLabel } from '@/shared/billing/promo';
import type { PromoPreviewDto } from '@/shared/types';
import { Button, TextField } from '@/components/ui';
import { api, errorMessage, fieldErrors } from '@/lib/api';
import { formatMoney } from './format';

/** "20% off on the first payment" / "$10 off for the first 3 months". */
export function promoSummary(p: PromoPreviewDto): string {
  const off =
    p.discountType === 'PERCENT'
      ? `${p.percentOff}% off`
      : `${formatMoney(p.amountOffMinor ?? 0, p.currency ?? 'USD')} off`;
  return `${off} ${promoDurationLabel(p)}`;
}

/** "Have a promo code?" — checks the code with the server and reports the applied terms. */
export function PromoCodeField({
  applied,
  onApply,
  onClear,
}: {
  applied: PromoPreviewDto | null;
  onApply: (promo: PromoPreviewDto) => void;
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
        className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-success bg-success-soft px-4 py-3"
      >
        <p className="flex items-start gap-2 text-sm">
          <TicketPercent className="mt-0.5 size-4 shrink-0 text-success-ink" aria-hidden />
          <span>
            <strong>{applied.code}</strong> applied: {promoSummary(applied)}.
            {applied.description ? (
              <span className="block text-ink-secondary">{applied.description}</span>
            ) : null}
          </span>
        </p>
        <Button size="sm" variant="ghost" icon={X} onClick={onClear}>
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
    setBusy(true);
    setProblem(null);
    try {
      onApply(await api.billing.promo(value));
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
      className="flex flex-wrap items-start gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        void apply();
      }}
    >
      <div className="w-full sm:w-64">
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
      <div className="flex gap-2 sm:pt-7">
        <Button type="submit" variant="secondary" loading={busy}>
          Apply
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setOpen(false);
            setProblem(null);
          }}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
