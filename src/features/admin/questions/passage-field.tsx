'use client';

import { BookOpen, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { Banner, Button, TextArea, TextField } from '@/components/ui';
import { PassageView } from '@/features/questions/passage-view';
import { errorMessage } from '@/lib/api';
import { numOrNull } from '../components/admin-ui';
import { useCreatePassage, usePassage } from '../hooks/use-content';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Passage-set link of a question: pick an existing passage by id, or write a new one. Passages are
 * immutable, so "fixing" a passage means creating a new one and linking the questions to it
 * (each linked question gets a new version; old attempts keep the old passage).
 */
export function PassageField({
  passageId,
  passageOrder,
  onChange,
  error,
}: {
  passageId: string | null;
  passageOrder: number | null;
  onChange: (v: { passageId: string | null; passageOrder: number | null }) => void;
  error?: string;
}) {
  const passage = usePassage(passageId);
  const create = useCreatePassage();
  const [idText, setIdText] = useState('');
  const [draft, setDraft] = useState<{ title: string; body: string; source: string } | null>(null);

  if (draft)
    return (
      <div className="flex flex-col gap-3">
        <TextField
          label="Passage title"
          required
          maxLength={200}
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        />
        <TextArea
          label="Passage text"
          required
          rows={8}
          maxLength={10_000}
          value={draft.body}
          onChange={(e) => setDraft({ ...draft, body: e.target.value })}
          hint="Same markup as questions: **bold**, *italic*, line breaks."
        />
        <TextField
          label="Source / credit"
          maxLength={300}
          value={draft.source}
          onChange={(e) => setDraft({ ...draft, source: e.target.value })}
          placeholder="e.g. Original passage"
        />
        {create.error ? <Banner tone="danger">{errorMessage(create.error)}</Banner> : null}
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            icon={Plus}
            loading={create.isPending}
            disabled={!draft.title.trim() || !draft.body.trim()}
            onClick={() =>
              create.mutate(
                {
                  title: draft.title,
                  body: draft.body,
                  source: draft.source.trim() || null,
                },
                {
                  onSuccess: (p) => {
                    setDraft(null);
                    onChange({ passageId: p.id, passageOrder: passageOrder ?? 1 });
                  },
                },
              )
            }
          >
            Create and link passage
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setDraft(null)}>
            Cancel
          </Button>
        </div>
      </div>
    );

  return (
    <div className="flex flex-col gap-3">
      {passageId ? (
        <>
          {passage.data ? (
            <PassageView passage={passage.data} note={null} headingLevel={4} />
          ) : passage.isLoading ? (
            <p className="text-sm text-muted">Loading passage…</p>
          ) : (
            <Banner tone="warning">Passage {passageId.slice(0, 8)}… could not be loaded.</Banner>
          )}
          <div className="flex flex-wrap items-end gap-3">
            <div className="w-40">
              <TextField
                label="Position in the set"
                type="number"
                min={1}
                max={50}
                value={passageOrder ?? ''}
                onChange={(e) => onChange({ passageId, passageOrder: numOrNull(e.target.value) })}
              />
            </div>
            <Button
              size="sm"
              variant="ghost"
              icon={X}
              onClick={() => onChange({ passageId: null, passageOrder: null })}
            >
              Unlink passage
            </Button>
          </div>
          {passage.data && passage.data.questionCount > 0 ? (
            <p className="text-sm text-muted">
              Used by {passage.data.questionCount} question version
              {passage.data.questionCount === 1 ? '' : 's'}. To correct it, create a new passage and
              link each question to it.
            </p>
          ) : null}
        </>
      ) : (
        <p className="flex items-center gap-2 text-sm text-ink-secondary">
          <BookOpen className="size-4" aria-hidden />
          Not part of a passage set.
        </p>
      )}
      <div className="flex flex-wrap items-end gap-2">
        <div className="min-w-64 flex-1">
          <TextField
            label="Link an existing passage (id)"
            value={idText}
            onChange={(e) => setIdText(e.target.value.trim())}
            placeholder="Passage id"
            error={idText && !UUID.test(idText) ? 'Enter a passage id' : error}
          />
        </div>
        <Button
          size="sm"
          variant="secondary"
          disabled={!UUID.test(idText)}
          onClick={() => {
            onChange({ passageId: idText, passageOrder: passageOrder ?? 1 });
            setIdText('');
          }}
        >
          Link
        </Button>
        <Button
          size="sm"
          variant="secondary"
          icon={Plus}
          onClick={() => setDraft({ title: '', body: '', source: '' })}
        >
          New passage
        </Button>
      </div>
    </div>
  );
}
