'use client';

import { Save } from 'lucide-react';
import { useState } from 'react';
import { Banner, Button, Dialog, Select, Switch, TextArea, TextField } from '@/components/ui';
import { errorMessage, fieldErrors } from '@/lib/api';
import { cn } from '@/lib/cn';
import { AcademicPicker } from '../components/academic-picker';
import { CheckList } from '../components/admin-ui';
import {
  useAcademicItem,
  useAcademicMutations,
  useAcademicOptions,
  type AcademicResource,
  type AcademicResources,
} from '../hooks/use-academics';
import { slugify } from '../lib/format';
import {
  formToPayload,
  issuesToErrors,
  type FieldDef,
  type FormValues,
  type Lookups,
  type ResourceDef,
} from './resources';

export interface ResourceFormProps<R extends AcademicResource> {
  def: ResourceDef<R>;
  /** Item being edited, or null to create. */
  item: (AcademicResources[R]['dto'] & { id: string }) | null;
  filters: Record<string, string>;
  lookups: Lookups;
  onClose: () => void;
  onSaved: (message: string) => void;
}

/** Create/edit dialog for any academic resource, validated with the shared input schema. Mount with a key per item. */
export function ResourceFormDialog<R extends AcademicResource>({
  def,
  item,
  filters,
  lookups,
  onClose,
  onSaved,
}: ResourceFormProps<R>) {
  const [values, setValues] = useState<FormValues>(() =>
    item ? def.toForm(item) : def.defaults(filters),
  );
  const [slugTouched, setSlugTouched] = useState(!!item);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const { create, update } = useAcademicMutations(def.key);
  const saving = create.isPending || update.isPending;

  const set = (name: string, v: string | boolean | string[]) => {
    setValues((prev) => {
      const next = { ...prev, [name]: v };
      for (const f of def.fields)
        if (f.kind === 'slug' && f.from === name && !slugTouched && typeof v === 'string')
          next[f.name] = slugify(v);
      // Syllabus chapters depend on grade + subject.
      if (
        (name === 'gradeId' || name === 'subjectId') &&
        Array.isArray(prev.chapterIds) &&
        def.key === 'syllabusVersions'
      )
        next.chapterIds = [];
      return next;
    });
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  };

  const save = async () => {
    setError(null);
    const parsed = def.schema.safeParse(formToPayload(def.fields, values));
    if (!parsed.success) {
      setErrors(issuesToErrors(parsed.error.issues, def.fields));
      return;
    }
    setErrors({});
    try {
      if (item) await update.mutateAsync({ id: item.id, body: parsed.data });
      else await create.mutateAsync(parsed.data);
      onSaved(
        `${def.singular.charAt(0).toUpperCase()}${def.singular.slice(1)} ${item ? 'updated' : 'created'}.`,
      );
      onClose();
    } catch (e) {
      const fe = fieldErrors(e);
      if (Object.keys(fe).length)
        setErrors(
          Object.fromEntries(Object.entries(fe).map(([k, m]) => [k.split('.')[0] as string, m])),
        );
      setError(errorMessage(e));
    }
  };

  return (
    <Dialog
      open
      onClose={onClose}
      size="lg"
      title={item ? `Edit ${def.singular}` : `New ${def.singular}`}
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button icon={Save} loading={saving} onClick={() => void save()}>
            {item ? 'Save changes' : `Create ${def.singular}`}
          </Button>
        </>
      }
    >
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          void save();
        }}
        noValidate
      >
        {def.fields.map((f) => (
          <div
            key={f.name}
            className={cn(
              f.wide || f.kind === 'textarea' || f.kind === 'multiselect' ? 'sm:col-span-2' : '',
              f.kind === 'switch' && 'self-end',
            )}
          >
            <FieldInput
              field={f}
              values={values}
              lookups={lookups}
              error={errors[f.name]}
              onChange={(v) => set(f.name, v)}
              onSlugEdit={() => setSlugTouched(true)}
            />
          </div>
        ))}
        <button type="submit" className="sr-only">
          Save
        </button>
      </form>
      {error ? <Banner tone="danger">{error}</Banner> : null}
    </Dialog>
  );
}

function FieldInput({
  field: f,
  values,
  lookups,
  error,
  onChange,
  onSlugEdit,
}: {
  field: FieldDef;
  values: FormValues;
  lookups: Lookups;
  error?: string;
  onChange: (v: string | boolean | string[]) => void;
  onSlugEdit: () => void;
}) {
  const v = values[f.name];
  const str = typeof v === 'string' ? v : '';
  switch (f.kind) {
    case 'text':
    case 'slug':
      return (
        <TextField
          label={f.label}
          required={f.required}
          value={str}
          placeholder={f.placeholder}
          hint={f.hint}
          error={error || undefined}
          onChange={(e) => {
            if (f.kind === 'slug') onSlugEdit();
            onChange(e.target.value);
          }}
        />
      );
    case 'number':
      return (
        <TextField
          label={f.label}
          required={f.required}
          type="number"
          step={1}
          value={str}
          hint={f.hint}
          error={error || undefined}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case 'date':
      return (
        <TextField
          label={f.label}
          required={f.required}
          type="date"
          value={str}
          hint={f.hint}
          error={error || undefined}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case 'textarea':
      return (
        <TextArea
          label={f.label}
          rows={3}
          value={str}
          hint={f.hint}
          error={error || undefined}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case 'switch':
      return <Switch label={f.label} checked={v === true} onChange={(b) => onChange(b)} />;
    case 'select':
      return (
        <Select
          label={f.label}
          required={f.required}
          value={str}
          placeholder={f.emptyLabel ?? `Choose ${f.label.toLowerCase()}`}
          options={f.options?.(lookups, values) ?? []}
          hint={f.hint}
          error={error || undefined}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case 'multiselect':
      return (
        <CheckList
          label={f.label}
          options={f.options?.(lookups, values) ?? []}
          value={Array.isArray(v) ? v : []}
          error={error || undefined}
          hint={f.hint}
          onChange={onChange}
        />
      );
    case 'color':
      return <ColorField label={f.label} value={str} error={error} onChange={onChange} />;
    case 'chapterPick':
      return <ChapterPick value={str} error={error} onChange={onChange} />;
    case 'topicPick':
      return <TopicPick value={str} error={error} onChange={onChange} />;
    case 'syllabusChapters':
      return (
        <SyllabusChapters
          gradeId={typeof values.gradeId === 'string' ? values.gradeId : ''}
          subjectId={typeof values.subjectId === 'string' ? values.subjectId : ''}
          value={Array.isArray(v) ? v : []}
          error={error}
          onChange={onChange}
        />
      );
  }
}

function ColorField({
  label,
  value,
  error,
  onChange,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const valid = /^#[0-9a-fA-F]{6}$/.test(value);
  return (
    <div className="flex items-end gap-3">
      <input
        type="color"
        aria-label={`${label} picker`}
        value={valid ? value : '#4f6bed'}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        className="h-12 w-14 shrink-0 cursor-pointer rounded-field border-[1.5px] border-border bg-surface p-1"
      />
      <div className="flex-1">
        <TextField
          label={label}
          value={value}
          placeholder="#4F6BED"
          maxLength={7}
          error={error || undefined}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      <span
        aria-hidden
        className="mb-3 size-6 shrink-0 rounded-full border border-border"
        style={{ backgroundColor: valid ? value : 'transparent' }}
      />
    </div>
  );
}

/** Chapter selection via grade → subject → chapter; ancestry derived from the current chapter. */
function ChapterPick({
  value,
  error,
  onChange,
}: {
  value: string;
  error?: string;
  onChange: (id: string) => void;
}) {
  const chapter = useAcademicItem('chapters', value || null);
  const [override, setOverride] = useState<{ gradeId: string; subjectId: string } | null>(null);
  const gradeId = override?.gradeId ?? chapter.data?.gradeId ?? '';
  const subjectId = override?.subjectId ?? chapter.data?.subjectId ?? '';
  return (
    <AcademicPicker
      depth="chapter"
      required={['chapterId']}
      errors={{ chapterId: error || undefined }}
      value={{ gradeId, subjectId, chapterId: value }}
      onChange={(next) => {
        setOverride({ gradeId: next.gradeId, subjectId: next.subjectId });
        onChange(next.chapterId);
      }}
    />
  );
}

/** Topic selection via grade → subject → chapter → topic; ancestry derived from the current topic. */
function TopicPick({
  value,
  error,
  onChange,
}: {
  value: string;
  error?: string;
  onChange: (id: string) => void;
}) {
  const topic = useAcademicItem('topics', value || null);
  const [override, setOverride] = useState<{
    gradeId: string;
    subjectId: string;
    chapterId: string;
  } | null>(null);
  const chapterId = override?.chapterId ?? topic.data?.chapterId ?? '';
  const chapter = useAcademicItem('chapters', chapterId || null);
  const gradeId = override?.gradeId ?? chapter.data?.gradeId ?? '';
  const subjectId = override?.subjectId ?? chapter.data?.subjectId ?? '';
  return (
    <AcademicPicker
      depth="topic"
      required={['topicId']}
      errors={{ topicId: error || undefined }}
      value={{ gradeId, subjectId, chapterId, topicId: value }}
      onChange={(next) => {
        setOverride({
          gradeId: next.gradeId,
          subjectId: next.subjectId,
          chapterId: next.chapterId,
        });
        onChange(next.topicId);
      }}
    />
  );
}

function SyllabusChapters({
  gradeId,
  subjectId,
  value,
  error,
  onChange,
}: {
  gradeId: string;
  subjectId: string;
  value: string[];
  error?: string;
  onChange: (v: string[]) => void;
}) {
  const enabled = !!gradeId && !!subjectId;
  const chapters = useAcademicOptions('chapters', { gradeId, subjectId }, enabled);
  return (
    <CheckList
      label="Chapters"
      options={[...chapters.items]
        .sort((a, b) => a.order - b.order)
        .map((c) => ({ value: c.id, label: c.title }))}
      value={value}
      onChange={onChange}
      error={error || undefined}
      emptyText={
        enabled
          ? chapters.isLoading
            ? 'Loading chapters…'
            : 'No chapters for this grade and subject yet.'
          : 'Choose a grade and subject to list chapters.'
      }
    />
  );
}
