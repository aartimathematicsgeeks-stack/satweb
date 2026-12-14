'use client';

import { X } from 'lucide-react';
import { useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Banner, type SelectOption } from '@/components/ui';
import { cn } from '@/lib/cn';
import type { Flash } from '../hooks/use-editor-guards';

/** Sticky editor toolbar (below the mobile top bar; at the top on desktop). */
export function StickyBar({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'sticky top-16 z-20 -mx-4 border-b border-border bg-background/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:top-0',
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

/** Titled card section used to group editor fields. */
export function FormSection({
  title,
  description,
  actions,
  children,
  className,
  id,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const hid = useId();
  return (
    <section
      id={id}
      aria-labelledby={hid}
      className={cn(
        'flex flex-col gap-4 rounded-card border border-border bg-surface p-5 shadow-card',
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h2 id={hid} className="text-lg font-bold">
            {title}
          </h2>
          {description ? <p className="text-sm text-muted">{description}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
      </div>
      {children}
    </section>
  );
}

export function FlashBanner({ flash, onDismiss }: { flash: Flash; onDismiss: () => void }) {
  if (!flash) return null;
  return (
    <Banner tone={flash.tone} onDismiss={onDismiss}>
      {flash.message}
    </Banner>
  );
}

/** Problems list shown above a form when validation fails. */
export function ProblemList({
  problems,
  title = 'Please fix the following before saving',
}: {
  problems: string[];
  title?: string;
}) {
  if (!problems.length) return null;
  return (
    <Banner tone="danger" title={title}>
      <ul className="mt-1 list-disc pl-5">
        {problems.slice(0, 12).map((p) => (
          <li key={p}>{p}</li>
        ))}
        {problems.length > 12 ? <li>…and {problems.length - 12} more</li> : null}
      </ul>
    </Banner>
  );
}

/** Free-text tags: type and press Enter or comma; Backspace removes the last. */
export function TagInput({
  label,
  value,
  onChange,
  placeholder = 'Add a tag and press Enter',
  max = 20,
  error,
  hint,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  max?: number;
  error?: string;
  hint?: ReactNode;
}) {
  const [text, setText] = useState('');
  const id = useId();
  const add = (raw: string) => {
    const parts = raw
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const next = [...value];
    for (const p of parts) if (!next.includes(p) && next.length < max) next.push(p.slice(0, 40));
    onChange(next);
    setText('');
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === 'Enter' || e.key === ',') && text.trim()) {
      e.preventDefault();
      add(text);
    } else if (e.key === 'Backspace' && !text && value.length) onChange(value.slice(0, -1));
  };
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-bold tracking-wide text-ink-secondary">
        {label}
      </label>
      <div
        className={cn(
          'flex min-h-12 flex-wrap items-center gap-1.5 rounded-field border-[1.5px] bg-surface px-2 py-1.5 focus-within:border-primary',
          error ? 'border-danger' : 'border-border',
        )}
      >
        {value.map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1 rounded-full bg-primary-soft py-0.5 pr-1 pl-2.5 text-sm font-semibold text-primary"
          >
            {t}
            <button
              type="button"
              aria-label={`Remove ${t}`}
              onClick={() => onChange(value.filter((x) => x !== t))}
              className="cursor-pointer rounded-full p-0.5 hover:bg-primary/10"
            >
              <X className="size-3.5" aria-hidden />
            </button>
          </span>
        ))}
        <input
          id={id}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKey}
          onBlur={() => text.trim() && add(text)}
          placeholder={value.length ? '' : placeholder}
          className="min-w-32 flex-1 bg-transparent px-1 text-base outline-none"
        />
      </div>
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger-ink">
          {error}
        </p>
      ) : hint ? (
        <p className="text-sm text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

/** Multi-select as a scrollable checkbox list (keyboard accessible, works with long lists). */
export function CheckList({
  label,
  options,
  value,
  onChange,
  error,
  hint,
  emptyText = 'Nothing to choose from yet.',
}: {
  label: string;
  options: SelectOption[];
  value: string[];
  onChange: (v: string[]) => void;
  error?: string;
  hint?: ReactNode;
  emptyText?: string;
}) {
  const id = useId();
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1.5 text-[13px] font-bold tracking-wide text-ink-secondary">
        {label}
        {value.length ? (
          <span className="font-semibold text-muted"> · {value.length} selected</span>
        ) : null}
      </legend>
      {options.length ? (
        <div
          className={cn(
            'flex max-h-48 flex-col gap-0.5 overflow-y-auto rounded-field border-[1.5px] p-2',
            error ? 'border-danger' : 'border-border',
          )}
        >
          {options.map((o) => {
            const checked = value.includes(o.value);
            return (
              <label
                key={o.value}
                htmlFor={`${id}-${o.value}`}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-surface-muted"
              >
                <input
                  id={`${id}-${o.value}`}
                  type="checkbox"
                  checked={checked}
                  disabled={o.disabled}
                  onChange={() =>
                    onChange(checked ? value.filter((x) => x !== o.value) : [...value, o.value])
                  }
                  className="size-4 cursor-pointer accent-primary"
                />
                {o.label}
              </label>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-muted">{emptyText}</p>
      )}
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger-ink">
          {error}
        </p>
      ) : hint ? (
        <p className="text-sm text-muted">{hint}</p>
      ) : null}
    </fieldset>
  );
}

/** Label/value pair for detail panels. */
export function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-xs font-bold tracking-wide text-muted uppercase">{label}</dt>
      <dd className="text-sm">{children}</dd>
    </div>
  );
}

/** Parses a numeric input value; '' → null. */
export function numOrNull(v: string): number | null {
  if (v.trim() === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}
