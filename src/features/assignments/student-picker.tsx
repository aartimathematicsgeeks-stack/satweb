'use client';

import { Search } from 'lucide-react';
import { useState } from 'react';
import { Button, Checkbox, StudentAvatar } from '@/components/ui';
import type { AssignmentOptions } from '@/shared/types';

type Student = AssignmentOptions['students'][number];

/**
 * Choose who an assignment is for: a searchable list of the class's students with select-all and
 * deselect-all (both act on the students the search shows).
 */
export function StudentPicker({
  students,
  selected,
  onChange,
  error,
}: {
  students: Student[];
  selected: Set<string>;
  onChange: (next: Set<string>) => void;
  error?: string;
}) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = q
    ? students.filter(
        (s) =>
          s.displayName.toLowerCase().includes(q) || (s.parent?.toLowerCase().includes(q) ?? false),
      )
    : students;
  const shownSelected = shown.filter((s) => selected.has(s.id)).length;

  const setMany = (ids: string[], on: boolean) => {
    const next = new Set(selected);
    for (const id of ids) {
      if (on) next.add(id);
      else next.delete(id);
    }
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-extrabold">Students</h2>
        <p className="text-sm text-muted tabular-nums" aria-live="polite">
          {selected.size} of {students.length} selected
        </p>
      </div>
      {students.length ? (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-48 flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by student or parent"
                aria-label="Search students"
                className="h-11 w-full rounded-xl border border-border bg-surface pr-3 pl-9 text-sm focus:border-primary focus:outline-none"
              />
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={shownSelected === shown.length}
              onClick={() =>
                setMany(
                  shown.map((s) => s.id),
                  true,
                )
              }
            >
              Select all{q ? ` (${shown.length})` : ''}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={shownSelected === 0}
              onClick={() =>
                setMany(
                  shown.map((s) => s.id),
                  false,
                )
              }
            >
              Deselect all
            </Button>
          </div>
          <ul className="flex max-h-80 flex-col divide-y divide-border overflow-y-auto rounded-xl border border-border">
            {shown.map((s) => (
              <li key={s.id} className="px-3 py-2.5">
                <Checkbox
                  checked={selected.has(s.id)}
                  onChange={(on) => setMany([s.id], on)}
                  label={
                    <span className="flex items-center gap-2">
                      <StudentAvatar avatar={s.avatar} size={28} />
                      <span className="flex flex-col">
                        <span className="font-bold text-ink">{s.displayName}</span>
                        {s.parent ? (
                          <span className="text-xs text-muted">Parent: {s.parent}</span>
                        ) : null}
                      </span>
                    </span>
                  }
                />
              </li>
            ))}
            {shown.length ? null : (
              <li className="px-3 py-4 text-sm text-muted">No students match “{query.trim()}”.</li>
            )}
          </ul>
        </>
      ) : (
        <p className="text-sm text-muted">There are no students in this class yet.</p>
      )}
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger-ink">
          {error}
        </p>
      ) : null}
    </div>
  );
}
