'use client';

import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { useId } from 'react';
import { Button } from '@/components/ui';
import { cn } from '@/lib/cn';
import { insertAt, moveItem, removeAt, replaceAt } from '../lib/list-ops';

const field =
  'w-full rounded-field border-[1.5px] border-border bg-surface px-3 py-2 text-base text-ink focus:border-primary focus:outline-none';

/** Ordered list of strings with add / remove / move up / move down. */
export function StringListEditor({
  label,
  items,
  onChange,
  itemLabel = 'Item',
  multiline,
  min = 0,
  max = 30,
  addLabel = 'Add item',
  placeholder,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  itemLabel?: string;
  multiline?: boolean;
  min?: number;
  max?: number;
  addLabel?: string;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 text-[13px] font-bold tracking-wide text-ink-secondary">
        {label}
      </legend>
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-2">
          <span className="mt-2.5 w-6 shrink-0 text-right text-xs font-bold text-muted" aria-hidden>
            {i + 1}.
          </span>
          <label htmlFor={`${id}-${i}`} className="sr-only">
            {itemLabel} {i + 1}
          </label>
          {multiline ? (
            <textarea
              id={`${id}-${i}`}
              rows={2}
              value={item}
              placeholder={placeholder}
              onChange={(e) => onChange(replaceAt(items, i, e.target.value))}
              className={cn(field, 'leading-6')}
            />
          ) : (
            <input
              id={`${id}-${i}`}
              value={item}
              placeholder={placeholder}
              onChange={(e) => onChange(replaceAt(items, i, e.target.value))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && items.length < max) {
                  e.preventDefault();
                  onChange(insertAt(items, i + 1, ''));
                }
              }}
              className={field}
            />
          )}
          <div className="flex shrink-0">
            <MiniIcon
              label={`Move ${itemLabel.toLowerCase()} ${i + 1} up`}
              disabled={i === 0}
              onClick={() => onChange(moveItem(items, i, i - 1))}
              icon={ArrowUp}
            />
            <MiniIcon
              label={`Move ${itemLabel.toLowerCase()} ${i + 1} down`}
              disabled={i === items.length - 1}
              onClick={() => onChange(moveItem(items, i, i + 1))}
              icon={ArrowDown}
            />
            <MiniIcon
              label={`Remove ${itemLabel.toLowerCase()} ${i + 1}`}
              disabled={items.length <= min}
              onClick={() => onChange(removeAt(items, i))}
              icon={Trash2}
              danger
            />
          </div>
        </div>
      ))}
      {items.length < max ? (
        <Button
          size="sm"
          variant="ghost"
          icon={Plus}
          className="self-start"
          onClick={() => onChange([...items, ''])}
        >
          {addLabel}
        </Button>
      ) : null}
    </fieldset>
  );
}

export function MiniIcon({
  icon: Icon,
  label,
  onClick,
  disabled,
  danger,
}: {
  icon: typeof Plus;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'inline-flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-muted disabled:cursor-default disabled:opacity-30',
        danger ? 'hover:text-danger' : 'hover:text-ink',
      )}
    >
      <Icon className="size-4" aria-hidden />
    </button>
  );
}
