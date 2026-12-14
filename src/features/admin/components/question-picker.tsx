'use client';

import { Check, Search } from 'lucide-react';
import { useId, useState } from 'react';
import type { AdminQuestionListItem } from '@/shared/types';
import { QUESTION_TYPE_LABELS } from '@/shared/constants';
import { Badge, Button, Dialog, Spinner } from '@/components/ui';
import { plainText } from '@/features/content/rich-text';
import { useQuestionList } from '../hooks/use-content';
import { useDebouncedValue } from '../hooks/use-debounced-value';
import { DIFFICULTY_LABELS } from '../lib/format';
import { StatusBadge } from './status-badge';
import { filterControlClass } from './filter-bar';

/** Dialog to search the question bank by text and pick one question. */
export function QuestionPickerDialog({
  open,
  onClose,
  onPick,
  title = 'Choose a question',
  filter,
}: {
  open: boolean;
  onClose: () => void;
  onPick: (q: AdminQuestionListItem) => void;
  title?: string;
  filter?: { topicId?: string; chapterId?: string };
}) {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const debounced = useDebouncedValue(q.trim(), 300);
  const id = useId();
  const list = useQuestionList({ q: debounced || undefined, page, pageSize: 10, ...filter }, open);
  const items = open ? (list.data?.items ?? []) : [];
  const total = list.data?.total ?? 0;
  return (
    <Dialog open={open} onClose={onClose} title={title} size="lg">
      <div className="relative">
        <label htmlFor={id} className="sr-only">
          Search questions
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
          aria-hidden
        />
        <input
          id={id}
          type="search"
          autoFocus
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          placeholder="Search by question text…"
          className={`${filterControlClass} w-full pl-9`}
        />
      </div>
      {list.isLoading ? (
        <div className="flex justify-center p-6">
          <Spinner />
        </div>
      ) : list.error ? (
        <p role="alert" className="text-sm text-danger-ink">
          Couldn’t search questions. {list.error instanceof Error ? list.error.message : ''}
        </p>
      ) : !items.length ? (
        <p className="p-4 text-center text-sm text-muted">No questions match “{debounced}”.</p>
      ) : (
        <ul
          className="flex flex-col divide-y divide-border rounded-xl border border-border"
          aria-label="Search results"
        >
          {items.map((item) => (
            <li key={item.id} className="flex items-start gap-3 p-3">
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="line-clamp-2 text-sm font-semibold">{plainText(item.stemPreview)}</p>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  <StatusBadge status={item.status} />
                  <Badge>{QUESTION_TYPE_LABELS[item.type]}</Badge>
                  <Badge>{DIFFICULTY_LABELS[item.difficulty]}</Badge>
                  <span className="text-muted">
                    {item.subject.name} · {item.chapter.title} › {item.topic.title}
                  </span>
                </div>
              </div>
              <Button
                size="sm"
                variant="secondary"
                icon={Check}
                onClick={() => {
                  onPick(item);
                  onClose();
                }}
              >
                Choose
              </Button>
            </li>
          ))}
        </ul>
      )}
      {total > 10 ? (
        <div className="flex items-center justify-between text-sm text-muted">
          <span>
            Page {page} of {Math.ceil(total / 10)}
          </span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="ghost"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="ghost"
              disabled={page * 10 >= total}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      ) : null}
    </Dialog>
  );
}
