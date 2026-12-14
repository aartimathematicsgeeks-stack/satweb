'use client';

import { Search, X } from 'lucide-react';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Button, type SelectOption } from '@/components/ui';
import { cn } from '@/lib/cn';

export interface FilterSelect {
  name: string;
  label: string;
  options: SelectOption[];
  /** Label of the empty option, e.g. "All statuses". */
  allLabel?: string;
}

export interface FilterBarProps {
  /** Current values (usually from useUrlQuery). */
  values: Record<string, string>;
  onChange: (patch: Record<string, string>) => void;
  onReset?: () => void;
  search?: { name?: string; placeholder?: string };
  selects?: FilterSelect[];
  /** Extra controls (e.g. an AcademicPicker in filter mode). */
  children?: ReactNode;
}

const control =
  'h-10 rounded-field border-[1.5px] border-border bg-surface px-3 text-sm text-ink focus:border-primary focus:outline-none';

/** Compact filter row: debounced search + selects. Values live in the URL (see useUrlQuery). */
export function FilterBar({
  values,
  onChange,
  onReset,
  search,
  selects = [],
  children,
}: FilterBarProps) {
  const searchName = search?.name ?? 'q';
  const external = values[searchName] ?? '';
  const [text, setText] = useState(external);
  const [synced, setSynced] = useState(external);
  const id = useId();
  // Adopt URL changes made elsewhere (back/forward, reset) without an effect.
  if (external !== synced) {
    setSynced(external);
    if (external !== text.trim()) setText(external);
  }
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });
  useEffect(() => {
    if (!search || text.trim() === external) return;
    const t = setTimeout(() => onChangeRef.current({ [searchName]: text.trim() }), 350);
    return () => clearTimeout(t);
  }, [text, external, search, searchName]);

  const active = Object.entries(values).some(([k, v]) => k !== 'page' && k !== 'sort' && v);

  return (
    <div
      role="search"
      className="flex flex-wrap items-end gap-3 rounded-card border border-border bg-surface p-3 shadow-card"
    >
      {search ? (
        <div className="relative min-w-56 flex-1">
          <label htmlFor={`${id}-q`} className="sr-only">
            Search
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            id={`${id}-q`}
            type="search"
            value={text}
            placeholder={search.placeholder ?? 'Search…'}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onChange({ [searchName]: text.trim() });
            }}
            className={cn(control, 'w-full pl-9')}
          />
        </div>
      ) : null}
      {selects.map((s) => (
        <div key={s.name} className="flex flex-col gap-1">
          <label htmlFor={`${id}-${s.name}`} className="text-xs font-bold text-muted">
            {s.label}
          </label>
          <select
            id={`${id}-${s.name}`}
            value={values[s.name] ?? ''}
            onChange={(e) => onChange({ [s.name]: e.target.value })}
            className={cn(control, 'cursor-pointer pr-8')}
          >
            <option value="">{s.allLabel ?? 'All'}</option>
            {s.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      ))}
      {children}
      {onReset && active ? (
        <Button variant="ghost" size="sm" icon={X} onClick={onReset}>
          Clear filters
        </Button>
      ) : null}
    </div>
  );
}

/** Small native select styled for filter rows (used by AcademicPicker in compact mode). */
export const filterControlClass = control;
