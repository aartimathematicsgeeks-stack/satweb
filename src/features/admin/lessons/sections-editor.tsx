'use client';

import { ArrowDown, ArrowUp, Copy, Plus, Trash2, X } from 'lucide-react';
import { useId, useState } from 'react';
import { LESSON_SECTION_KINDS, type LessonSectionKind } from '@/shared/constants';
import { Badge, Button, ConfirmDialog, Select, TextField } from '@/components/ui';
import { cn } from '@/lib/cn';
import { useResetOnHide } from '../hooks/use-editor-guards';
import { SECTION_KIND_LABELS, enumOptions } from '../lib/format';
import {
  BLOCK_LABEL,
  BLOCK_TYPES,
  addBlock,
  addSection,
  createSection,
  duplicateBlock,
  moveBlock,
  moveBlockToSection,
  moveSection,
  removeBlock,
  removeSection,
  updateBlock,
  updateSection,
  type BlockType,
  type EditorSection,
} from '../lib/lesson-editor';
import { BlockEditor } from './block-editor';
import { MiniIcon } from './string-list-editor';

const kindOptions = enumOptions(LESSON_SECTION_KINDS, SECTION_KIND_LABELS);

/** Inline "add block" palette (all block types). */
function AddBlock({
  onAdd,
  compact,
  label = 'Add block',
}: {
  onAdd: (t: BlockType) => void;
  compact?: boolean;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  useResetOnHide(() => setOpen(false));
  if (!open)
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          'group flex cursor-pointer items-center gap-2 text-sm font-bold text-primary',
          compact
            ? 'self-center rounded-full px-2 py-0.5 opacity-60 hover:bg-primary-soft hover:opacity-100 focus-visible:opacity-100'
            : 'self-start rounded-full px-3 py-1.5 hover:bg-primary-soft',
        )}
      >
        <Plus className="size-4" aria-hidden />
        {label}
      </button>
    );
  return (
    <div
      className="flex flex-wrap items-center gap-1.5 rounded-field border border-dashed border-primary-border bg-primary-soft/40 p-2"
      role="group"
      aria-label="Choose a block type"
    >
      {BLOCK_TYPES.map((b) => (
        <button
          key={b.type}
          type="button"
          title={b.description}
          onClick={() => {
            onAdd(b.type);
            setOpen(false);
          }}
          className="cursor-pointer rounded-full border border-border bg-surface px-3 py-1 text-sm font-semibold hover:border-primary hover:text-primary"
        >
          {b.label}
        </button>
      ))}
      <button
        type="button"
        aria-label="Cancel adding a block"
        onClick={() => setOpen(false)}
        className="ml-auto cursor-pointer rounded-full p-1 text-muted hover:text-ink"
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
}

export interface SectionsEditorProps {
  sections: EditorSection[];
  onChange: (sections: EditorSection[]) => void;
  /** Validation problems keyed by section uid or block uid. */
  problems: Record<string, string[]>;
}

/** Lesson sections (kind, title, ordered blocks) with full block editing. */
export function SectionsEditor({ sections, onChange, problems }: SectionsEditorProps) {
  const [confirmRemove, setConfirmRemove] = useState<number | null>(null);
  useResetOnHide(() => setConfirmRemove(null));
  const id = useId();
  return (
    <div className="flex flex-col gap-5">
      {sections.map((s, si) => (
        <section
          key={s.uid}
          aria-labelledby={`${id}-${s.uid}`}
          className={cn(
            'flex flex-col gap-4 rounded-card border bg-surface p-4 shadow-card sm:p-5',
            problems[s.uid] ? 'border-danger' : 'border-border',
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id={`${id}-${s.uid}`} className="flex items-center gap-2 text-base font-bold">
              <span className="flex size-7 items-center justify-center rounded-full bg-primary-soft text-sm text-primary">
                {si + 1}
              </span>
              {s.title.trim() || 'Untitled section'}
              <Badge>{SECTION_KIND_LABELS[s.kind]}</Badge>
            </h3>
            <div className="flex">
              <MiniIcon
                icon={ArrowUp}
                label={`Move section ${si + 1} up`}
                disabled={si === 0}
                onClick={() => onChange(moveSection(sections, si, si - 1))}
              />
              <MiniIcon
                icon={ArrowDown}
                label={`Move section ${si + 1} down`}
                disabled={si === sections.length - 1}
                onClick={() => onChange(moveSection(sections, si, si + 1))}
              />
              <MiniIcon
                icon={Trash2}
                label={`Remove section ${si + 1}`}
                danger
                disabled={sections.length <= 1}
                onClick={() => setConfirmRemove(si)}
              />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-[220px_1fr]">
            <Select
              label="Kind"
              value={s.kind}
              options={kindOptions}
              onChange={(e) =>
                onChange(updateSection(sections, si, { kind: e.target.value as LessonSectionKind }))
              }
            />
            <TextField
              label="Section title"
              required
              value={s.title}
              maxLength={200}
              onChange={(e) => onChange(updateSection(sections, si, { title: e.target.value }))}
            />
          </div>
          {problems[s.uid]?.map((p) => (
            <p key={p} role="alert" className="text-sm font-semibold text-danger-ink">
              {p}
            </p>
          ))}

          <ol className="flex flex-col gap-2" aria-label={`Blocks in section ${si + 1}`}>
            {s.blocks.map((b, bi) => {
              const errs = problems[b.uid];
              return (
                <li key={b.uid} className="flex flex-col gap-2">
                  {bi > 0 ? (
                    <AddBlock
                      compact
                      label="Insert block here"
                      onAdd={(t) => onChange(addBlock(sections, si, t, bi))}
                    />
                  ) : null}
                  <div
                    className={cn(
                      'flex flex-col gap-3 rounded-field border p-3',
                      errs ? 'border-danger bg-danger-soft/20' : 'border-border bg-background/60',
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold tracking-widest text-muted uppercase">
                        {bi + 1}. {BLOCK_LABEL[b.block.type]}
                      </span>
                      <div className="flex flex-wrap items-center">
                        {sections.length > 1 ? (
                          <>
                            <label htmlFor={`${id}-mv-${b.uid}`} className="sr-only">
                              Move block {bi + 1} to another section
                            </label>
                            <select
                              id={`${id}-mv-${b.uid}`}
                              value=""
                              onChange={(e) => {
                                if (e.target.value !== '')
                                  onChange(
                                    moveBlockToSection(sections, si, bi, Number(e.target.value)),
                                  );
                              }}
                              className="mr-1 h-8 cursor-pointer rounded-lg border border-border bg-surface px-2 text-xs text-ink-secondary"
                            >
                              <option value="">Move to…</option>
                              {sections.map((t, ti) =>
                                ti === si ? null : (
                                  <option key={t.uid} value={ti}>
                                    Section {ti + 1}
                                    {t.title.trim() ? `: ${t.title.trim().slice(0, 30)}` : ''}
                                  </option>
                                ),
                              )}
                            </select>
                          </>
                        ) : null}
                        <MiniIcon
                          icon={ArrowUp}
                          label={`Move block ${bi + 1} up`}
                          disabled={bi === 0}
                          onClick={() => onChange(moveBlock(sections, si, bi, bi - 1))}
                        />
                        <MiniIcon
                          icon={ArrowDown}
                          label={`Move block ${bi + 1} down`}
                          disabled={bi === s.blocks.length - 1}
                          onClick={() => onChange(moveBlock(sections, si, bi, bi + 1))}
                        />
                        <MiniIcon
                          icon={Copy}
                          label={`Duplicate block ${bi + 1}`}
                          disabled={s.blocks.length >= 60}
                          onClick={() => onChange(duplicateBlock(sections, si, bi))}
                        />
                        <MiniIcon
                          icon={Trash2}
                          label={`Remove block ${bi + 1}`}
                          danger
                          onClick={() => onChange(removeBlock(sections, si, bi))}
                        />
                      </div>
                    </div>
                    <BlockEditor
                      block={b.block}
                      onChange={(nb) => onChange(updateBlock(sections, si, bi, nb))}
                    />
                    {errs?.map((p) => (
                      <p key={p} role="alert" className="text-sm font-semibold text-danger-ink">
                        {p}
                      </p>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
          {s.blocks.length < 60 ? (
            <AddBlock onAdd={(t) => onChange(addBlock(sections, si, t))} />
          ) : null}
        </section>
      ))}
      {sections.length < 30 ? (
        <Button
          variant="secondary"
          icon={Plus}
          className="self-start"
          onClick={() => onChange(addSection(sections, createSection('CONCEPT')))}
        >
          Add section
        </Button>
      ) : null}
      <ConfirmDialog
        open={confirmRemove !== null}
        title="Remove section?"
        message={`Section ${(confirmRemove ?? 0) + 1} and all of its blocks will be removed when you save.`}
        confirmLabel="Remove section"
        tone="danger"
        onCancel={() => setConfirmRemove(null)}
        onConfirm={() => {
          if (confirmRemove !== null) onChange(removeSection(sections, confirmRemove));
          setConfirmRemove(null);
        }}
      />
    </div>
  );
}
