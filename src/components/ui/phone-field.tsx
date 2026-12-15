'use client';

import { Check, ChevronDown, Search } from 'lucide-react';
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/cn';
import {
  countryName,
  DIAL_COUNTRIES,
  dialCode,
  flagEmoji,
  splitInternational,
} from '@/shared/phone';

export interface PhoneValue {
  /** ISO 3166-1 alpha-2, e.g. "IN"; "" until chosen. */
  country: string;
  /** The national number as typed. */
  number: string;
}

export interface PhoneFieldProps {
  label: ReactNode;
  value: PhoneValue;
  onChange: (next: PhoneValue) => void;
  onBlur?: () => void;
  error?: string;
  hint?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  id?: string;
}

interface Option {
  code: string;
  dial: string;
  name: string;
  flag: string;
}

let cached: Option[] | null = null;
function allOptions(): Option[] {
  cached ??= DIAL_COUNTRIES.map((c) => ({
    ...c,
    name: countryName(c.code),
    flag: flagEmoji(c.code),
  })).sort((a, b) => a.name.localeCompare(b.name));
  return cached;
}

function matches(o: Option, q: string): boolean {
  if (!q) return true;
  const digits = q.replace(/^\+/, '');
  if (/^\d+$/.test(digits)) return o.dial.startsWith(digits);
  const t = q.toLowerCase();
  return o.name.toLowerCase().includes(t) || o.code.toLowerCase() === t;
}

/** Matching countries: names that start with the search first, then a word in them, then any. */
function findCountries(query: string): Option[] {
  const q = query.trim();
  const hits = allOptions().filter((o) => matches(o, q));
  if (!q || /^\+?\d+$/.test(q)) return hits;
  const t = q.toLowerCase();
  const rank = (o: Option) => {
    const n = o.name.toLowerCase();
    if (n.startsWith(t) || o.code.toLowerCase() === t) return 0;
    return n.split(/[\s-]+/).some((w) => w.startsWith(t)) ? 1 : 2;
  };
  return hits
    .map((o, i) => ({ o, r: rank(o), i }))
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .map((x) => x.o);
}

/**
 * Mobile number with a country-code picker (flag, country and dial code, searchable). The
 * country usually arrives preselected from the visitor's IP; the person can change it. Typing
 * or pasting a number that starts with "+" or "00" switches the country to match.
 */
export function PhoneField({
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  required,
  disabled,
  id,
}: PhoneFieldProps) {
  const auto = useId();
  const fid = id ?? auto;
  const listId = `${fid}-countries`;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const options = useMemo(() => (open ? findCountries(query) : []), [open, query]);
  const dial = value.country ? dialCode(value.country) : null;

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  // On open: focus the search box.
  useEffect(() => {
    if (open) search.current?.focus();
  }, [open]);

  /** Opens the list with the current country highlighted. */
  const openList = () => {
    setActive(
      Math.max(
        0,
        allOptions().findIndex((o) => o.code === value.country),
      ),
    );
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    list.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView?.({ block: 'nearest' });
  }, [active, open]);

  const close = (focusTrigger = true) => {
    setOpen(false);
    setQuery('');
    if (focusTrigger) trigger.current?.focus();
  };

  const choose = (o: Option) => {
    onChange({ ...value, country: o.code });
    close();
  };

  const onSearchKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, options.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const o = options[active];
      if (o) choose(o);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') {
      close(false);
    }
  };

  const onNumber = (raw: string) => {
    const split = splitInternational(raw, value.country);
    onChange(
      split ? { country: split.country, number: split.national } : { ...value, number: raw },
    );
  };

  const describedBy = error ? `${fid}-error` : hint ? `${fid}-hint` : undefined;

  return (
    <div className="flex flex-col gap-1.5" ref={root}>
      <label htmlFor={fid} className="text-[13px] font-bold tracking-wide text-ink-secondary">
        {label}
        {required ? <span className="text-danger"> *</span> : null}
      </label>
      <div className="relative">
        <div
          className={cn(
            'flex h-12 w-full items-stretch rounded-field border-[1.5px] border-border bg-surface transition-colors focus-within:border-primary',
            error && 'border-danger',
            disabled && 'bg-surface-muted',
          )}
        >
          <button
            ref={trigger}
            type="button"
            disabled={disabled}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-label={
              value.country
                ? `Country code: ${countryName(value.country)} +${dial}. Change country code`
                : 'Choose country code'
            }
            onClick={() => (open ? close() : openList())}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-l-field border-r-[1.5px] border-border pr-2.5 pl-3 text-base text-ink hover:bg-surface-muted focus:outline-none focus-visible:bg-primary-soft disabled:cursor-default"
          >
            {value.country ? (
              <>
                <span aria-hidden className="text-xl leading-none">
                  {flagEmoji(value.country)}
                </span>
                <span className="tabular-nums">+{dial}</span>
              </>
            ) : (
              <span className="text-muted">Code</span>
            )}
            <ChevronDown aria-hidden className="size-4 text-muted" />
          </button>
          <input
            id={fid}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            disabled={disabled}
            required={required}
            aria-invalid={!!error || undefined}
            aria-describedby={describedBy}
            value={value.number}
            onChange={(e) => onNumber(e.target.value)}
            onBlur={onBlur}
            placeholder="Mobile number"
            className="min-w-0 flex-1 rounded-r-field bg-transparent px-3.5 text-base text-ink placeholder:text-muted focus:outline-none"
          />
        </div>

        {open ? (
          <div className="absolute top-[calc(100%+6px)] left-0 z-30 w-[min(22rem,calc(100vw-3rem))] overflow-hidden rounded-card border border-border bg-surface shadow-lg">
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Search aria-hidden className="size-4 shrink-0 text-muted" />
              <input
                ref={search}
                type="text"
                role="combobox"
                aria-label="Search countries or codes"
                aria-expanded
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={
                  options[active] ? `${listId}-${options[active].code}` : undefined
                }
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onSearchKey}
                placeholder="Search country or code"
                className="h-11 min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
              />
            </div>
            <ul
              ref={list}
              id={listId}
              role="listbox"
              aria-label="Country codes"
              className="max-h-72 overflow-y-auto py-1"
            >
              {options.length === 0 ? (
                <li className="px-3 py-3 text-sm text-muted">No matching country</li>
              ) : (
                options.map((o, i) => {
                  const selected = o.code === value.country;
                  return (
                    <li
                      key={o.code}
                      id={`${listId}-${o.code}`}
                      data-index={i}
                      role="option"
                      aria-selected={selected}
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => choose(o)}
                      className={cn(
                        'flex min-h-10 cursor-pointer items-center gap-3 px-3 text-[15px] text-ink',
                        i === active && 'bg-primary-soft',
                      )}
                    >
                      <span aria-hidden className="text-xl leading-none">
                        {o.flag}
                      </span>
                      <span className="min-w-0 flex-1 truncate">{o.name}</span>
                      <span className="text-muted tabular-nums">+{o.dial}</span>
                      {selected ? <Check aria-hidden className="size-4 text-primary" /> : null}
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        ) : null}
      </div>
      {error ? (
        <p id={`${fid}-error`} role="alert" className="text-sm font-semibold text-danger-ink">
          {error}
        </p>
      ) : hint ? (
        <p id={`${fid}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
