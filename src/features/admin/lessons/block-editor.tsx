'use client';

import { Plus, Search, Trash2 } from 'lucide-react';
import { useId, useState } from 'react';
import type { LessonBlock } from '@/shared/validation';
import { Badge, Button, Select, Switch, TextArea, TextField } from '@/components/ui';
import { RichText } from '@/features/content/rich-text';
import { AssetUploader } from '../components/asset-uploader';
import { QuestionPickerDialog } from '../components/question-picker';
import { StatusBadge } from '../components/status-badge';
import { useResetOnHide } from '../hooks/use-editor-guards';
import { useQuestion } from '../hooks/use-content';
import type { BlockOf } from '../lib/lesson-editor';
import { removeAt, replaceAt } from '../lib/list-ops';
import { MiniIcon, StringListEditor } from './string-list-editor';

type Props<B extends LessonBlock> = { block: B; onChange: (b: LessonBlock) => void };

/** Field editor for one lesson block (every lessonBlockSchema type). */
export function BlockEditor({
  block,
  onChange,
}: {
  block: LessonBlock;
  onChange: (b: LessonBlock) => void;
}) {
  switch (block.type) {
    case 'heading':
      return (
        <TextField
          label="Heading"
          value={block.text}
          maxLength={200}
          onChange={(e) => onChange({ ...block, text: e.target.value })}
        />
      );
    case 'paragraph':
      return (
        <TextWithPreview
          label="Paragraph"
          value={block.text}
          onChange={(text) => onChange({ ...block, text })}
          hint="Supports **bold**, *italic* and inline math $\\frac{1}{2}$"
        />
      );
    case 'math':
      return <MathEditor block={block} onChange={onChange} />;
    case 'image':
      return <ImageEditor block={block} onChange={onChange} />;
    case 'callout':
      return (
        <div className="flex flex-col gap-3">
          <Select
            label="Variant"
            value={block.variant}
            options={[
              { value: 'tip', label: 'Tip' },
              { value: 'remember', label: 'Remember' },
              { value: 'warning', label: 'Watch out' },
              { value: 'fun-fact', label: 'Fun fact' },
            ]}
            onChange={(e) =>
              onChange({ ...block, variant: e.target.value as BlockOf<'callout'>['variant'] })
            }
          />
          <TextWithPreview
            label="Text"
            value={block.text}
            onChange={(text) => onChange({ ...block, text })}
          />
        </div>
      );
    case 'list':
      return (
        <div className="flex flex-col gap-3">
          <Switch
            label="Numbered list"
            checked={block.ordered}
            onChange={(ordered) => onChange({ ...block, ordered })}
          />
          <StringListEditor
            label="Items"
            itemLabel="Item"
            items={block.items}
            min={1}
            onChange={(items) => onChange({ ...block, items })}
          />
        </div>
      );
    case 'table':
      return <TableEditor block={block} onChange={onChange} />;
    case 'example':
      return (
        <div className="flex flex-col gap-3">
          <TextField
            label="Title"
            value={block.title}
            maxLength={200}
            onChange={(e) => onChange({ ...block, title: e.target.value })}
          />
          <TextWithPreview
            label="Problem"
            value={block.problem}
            onChange={(problem) => onChange({ ...block, problem })}
          />
          <StringListEditor
            label="Steps (revealed one at a time)"
            itemLabel="Step"
            multiline
            min={1}
            max={15}
            addLabel="Add step"
            items={block.steps}
            onChange={(steps) => onChange({ ...block, steps })}
          />
          <TextWithPreview
            label="Answer"
            value={block.answer}
            rows={2}
            onChange={(answer) => onChange({ ...block, answer })}
          />
        </div>
      );
    case 'reveal':
      return (
        <div className="flex flex-col gap-3">
          <TextWithPreview
            label="Prompt (shown first)"
            value={block.prompt}
            rows={2}
            onChange={(prompt) => onChange({ ...block, prompt })}
          />
          <TextWithPreview
            label="Revealed text"
            value={block.reveal}
            onChange={(reveal) => onChange({ ...block, reveal })}
          />
        </div>
      );
    case 'question':
      return <QuestionBlockEditor block={block} onChange={onChange} />;
    case 'divider':
      return <p className="text-sm text-muted">A horizontal divider. Nothing to configure.</p>;
  }
}

function TextWithPreview({
  label,
  value,
  onChange,
  rows = 3,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  hint?: string;
}) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <TextArea
        label={label}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        hint={hint}
      />
      <div className="flex flex-col gap-1.5">
        <span className="text-[13px] font-bold tracking-wide text-ink-secondary">Preview</span>
        <div
          className="min-h-12 rounded-field border border-dashed border-border bg-surface-muted/40 p-3"
          aria-live="polite"
        >
          {value.trim() ? (
            <RichText text={value} variant="small" />
          ) : (
            <span className="text-sm text-muted">Nothing to preview yet</span>
          )}
        </div>
      </div>
    </div>
  );
}

function MathEditor({ block, onChange }: Props<BlockOf<'math'>>) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <TextArea
        label="LaTeX"
        rows={3}
        value={block.latex}
        className="font-mono text-sm"
        onChange={(e) => onChange({ ...block, latex: e.target.value })}
        hint="Without $ delimiters, e.g. \frac{a}{b} = \frac{2a}{2b}"
      />
      <div className="flex flex-col gap-1.5">
        <span className="text-[13px] font-bold tracking-wide text-ink-secondary">Preview</span>
        <div className="flex min-h-12 items-center justify-center rounded-field border border-dashed border-border bg-surface-muted/40 p-3">
          {block.latex.trim() ? (
            <RichText text={`$$${block.latex}$$`} />
          ) : (
            <span className="text-sm text-muted">Type LaTeX to preview</span>
          )}
        </div>
      </div>
    </div>
  );
}

function ImageEditor({ block, onChange }: Props<BlockOf<'image'>>) {
  return (
    <div className="flex flex-col gap-3">
      {block.url ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          {}
          <img
            src={block.url}
            alt={block.alt}
            className="h-32 w-48 shrink-0 rounded-lg bg-surface-muted object-contain"
          />
          <Button
            size="sm"
            variant="secondary"
            icon={Trash2}
            onClick={() => onChange({ ...block, url: '', assetId: undefined })}
          >
            Replace image
          </Button>
        </div>
      ) : (
        <AssetUploader
          compact
          defaultAlt={block.alt}
          onUploaded={(a) =>
            onChange({ ...block, url: a.url, assetId: a.id, alt: block.alt.trim() || a.alt || '' })
          }
        />
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          label="Image URL"
          type="url"
          value={block.url}
          onChange={(e) => onChange({ ...block, url: e.target.value, assetId: undefined })}
          hint="Upload above, or paste a URL from the media library"
        />
        <TextField
          label="Alt text"
          required
          value={block.alt}
          maxLength={300}
          onChange={(e) => onChange({ ...block, alt: e.target.value })}
        />
      </div>
      <TextField
        label="Caption (optional)"
        value={block.caption ?? ''}
        maxLength={300}
        onChange={(e) => onChange({ ...block, caption: e.target.value })}
      />
    </div>
  );
}

function TableEditor({ block, onChange }: Props<BlockOf<'table'>>) {
  const id = useId();
  const cols = block.headers.length;
  const cell =
    'w-full min-w-28 rounded-lg border-[1.5px] border-border bg-surface px-2 py-1.5 text-sm focus:border-primary focus:outline-none';
  const setHeader = (c: number, v: string) =>
    onChange({ ...block, headers: replaceAt(block.headers, c, v) });
  const setCell = (r: number, c: number, v: string) =>
    onChange({ ...block, rows: replaceAt(block.rows, r, replaceAt(block.rows[r] ?? [], c, v)) });
  const addColumn = () =>
    onChange({
      ...block,
      headers: [...block.headers, ''],
      rows: block.rows.map((r) => [...r, '']),
    });
  const removeColumn = (c: number) =>
    onChange({
      ...block,
      headers: removeAt(block.headers, c),
      rows: block.rows.map((r) => removeAt(r, c)),
    });
  const addRow = () =>
    onChange({ ...block, rows: [...block.rows, Array.from({ length: cols }, () => '')] });
  return (
    <div className="flex flex-col gap-2">
      <div className="overflow-x-auto">
        <table className="border-separate border-spacing-1">
          <caption className="sr-only">Table editor</caption>
          <thead>
            <tr>
              {block.headers.map((h, c) => (
                <th key={c} scope="col" className="align-top">
                  <div className="flex items-center gap-0.5">
                    <input
                      aria-label={`Header ${c + 1}`}
                      id={`${id}-h${c}`}
                      value={h}
                      placeholder={`Header ${c + 1}`}
                      onChange={(e) => setHeader(c, e.target.value)}
                      className={`${cell} font-bold`}
                    />
                    <MiniIcon
                      icon={Trash2}
                      label={`Remove column ${c + 1}`}
                      disabled={cols <= 1}
                      onClick={() => removeColumn(c)}
                      danger
                    />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, r) => (
              <tr key={r}>
                {block.headers.map((_, c) => (
                  <td key={c}>
                    <input
                      aria-label={`Row ${r + 1}, column ${c + 1}`}
                      value={row[c] ?? ''}
                      onChange={(e) => setCell(r, c, e.target.value)}
                      className={cell}
                    />
                  </td>
                ))}
                <td>
                  <MiniIcon
                    icon={Trash2}
                    label={`Remove row ${r + 1}`}
                    disabled={block.rows.length <= 1}
                    onClick={() => onChange({ ...block, rows: removeAt(block.rows, r) })}
                    danger
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="ghost"
          icon={Plus}
          disabled={block.rows.length >= 30}
          onClick={addRow}
        >
          Add row
        </Button>
        <Button size="sm" variant="ghost" icon={Plus} disabled={cols >= 8} onClick={addColumn}>
          Add column
        </Button>
      </div>
      <p className="text-xs text-muted">
        Cells support **bold** and $math$. Up to 8 columns and 30 rows.
      </p>
    </div>
  );
}

function QuestionBlockEditor({ block, onChange }: Props<BlockOf<'question'>>) {
  const [open, setOpen] = useState(false);
  useResetOnHide(() => setOpen(false));
  const q = useQuestion(block.questionId || undefined);
  return (
    <div className="flex flex-col gap-3">
      {block.questionId ? (
        <div className="flex flex-col gap-2 rounded-field border border-border bg-surface-muted/40 p-3">
          {q.isLoading ? (
            <p className="text-sm text-muted">Loading question…</p>
          ) : q.error ? (
            <p role="alert" className="text-sm text-danger-ink">
              Couldn’t load question {block.questionId.slice(0, 8)}…
            </p>
          ) : q.data ? (
            <>
              <div className="flex flex-wrap items-center gap-1.5">
                <StatusBadge status={q.data.status} />
                <Badge>{q.data.topic.title}</Badge>
                {q.data.status !== 'PUBLISHED' ? (
                  <span className="text-xs text-warning-ink">
                    Students only see published questions.
                  </span>
                ) : null}
              </div>
              <RichText text={q.data.current.stem} variant="small" />
            </>
          ) : null}
        </div>
      ) : (
        <p className="text-sm text-muted">
          No question selected. Embed a question from the bank as a quick knowledge check.
        </p>
      )}
      <Button
        size="sm"
        variant="secondary"
        icon={Search}
        className="self-start"
        onClick={() => setOpen(true)}
      >
        {block.questionId ? 'Change question' : 'Choose question'}
      </Button>
      <QuestionPickerDialog
        open={open}
        onClose={() => setOpen(false)}
        onPick={(item) => onChange({ ...block, questionId: item.id })}
      />
    </div>
  );
}
