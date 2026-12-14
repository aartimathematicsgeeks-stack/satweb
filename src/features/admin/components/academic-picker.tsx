'use client';

import { useId } from 'react';
import { Select, type SelectOption } from '@/components/ui';
import { cn } from '@/lib/cn';
import { useAcademicOptions, useCatalog } from '../hooks/use-academics';
import { filterControlClass } from './filter-bar';

export interface AcademicValue {
  gradeId: string;
  subjectId: string;
  chapterId: string;
  topicId: string;
  conceptId: string;
}
export type AcademicLevel = keyof AcademicValue;
const ORDER: AcademicLevel[] = ['gradeId', 'subjectId', 'chapterId', 'topicId', 'conceptId'];
const DEPTH: Record<'grade' | 'subject' | 'chapter' | 'topic' | 'concept', number> = {
  grade: 1,
  subject: 2,
  chapter: 3,
  topic: 4,
  concept: 5,
};

export const emptyAcademic = (): AcademicValue => ({
  gradeId: '',
  subjectId: '',
  chapterId: '',
  topicId: '',
  conceptId: '',
});

/** Sets one level and clears everything below it (cascading selects). */
export function setAcademicLevel(
  value: AcademicValue,
  level: AcademicLevel,
  id: string,
): AcademicValue {
  const next = { ...value, [level]: id };
  for (const l of ORDER.slice(ORDER.indexOf(level) + 1)) next[l] = '';
  return next;
}

export interface AcademicPickerProps {
  value: Partial<AcademicValue>;
  onChange: (value: AcademicValue) => void;
  /** Deepest level shown. */
  depth?: keyof typeof DEPTH;
  /** 'form' = labelled full-size selects; 'filter' = compact selects with "All …" options. */
  mode?: 'form' | 'filter';
  /** Levels marked required in form mode. */
  required?: AcademicLevel[];
  errors?: Partial<Record<AcademicLevel, string>>;
  disabled?: boolean;
  className?: string;
}

/** Cascading grade → subject → chapter → topic (→ concept) picker. */
export function AcademicPicker({
  value,
  onChange,
  depth = 'topic',
  mode = 'form',
  required = [],
  errors = {},
  disabled,
  className,
}: AcademicPickerProps) {
  const v: AcademicValue = { ...emptyAcademic(), ...value };
  const levels = DEPTH[depth];
  const catalog = useCatalog();
  const chapters = useAcademicOptions(
    'chapters',
    { gradeId: v.gradeId, subjectId: v.subjectId },
    levels >= 3 && !!v.gradeId && !!v.subjectId,
  );
  const topics = useAcademicOptions(
    'topics',
    { chapterId: v.chapterId },
    levels >= 4 && !!v.chapterId,
  );
  const concepts = useAcademicOptions(
    'concepts',
    { topicId: v.topicId },
    levels >= 5 && !!v.topicId,
  );

  const gradeOptions: SelectOption[] = (catalog.data?.grades ?? [])
    .slice()
    .sort((a, b) => a.level - b.level)
    .map((g) => ({ value: g.id, label: g.name }));
  const subjectOptions: SelectOption[] = (catalog.data?.subjects ?? [])
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((s) => ({ value: s.id, label: s.name }));
  const chapterOptions: SelectOption[] = chapters.items
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((c) => ({ value: c.id, label: c.isActive ? c.title : `${c.title} (inactive)` }));
  const topicOptions: SelectOption[] = topics.items
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((t) => ({ value: t.id, label: t.isActive ? t.title : `${t.title} (inactive)` }));
  const conceptOptions: SelectOption[] = concepts.items
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((c) => ({ value: c.id, label: c.title }));

  const fields: {
    level: AcademicLevel;
    label: string;
    all: string;
    options: SelectOption[];
    enabled: boolean;
    loading: boolean;
    hint?: string;
  }[] = [
    {
      level: 'gradeId',
      label: 'Grade',
      all: 'All grades',
      options: gradeOptions,
      enabled: true,
      loading: catalog.isLoading,
    },
    {
      level: 'subjectId',
      label: 'Subject',
      all: 'All subjects',
      options: subjectOptions,
      enabled: true,
      loading: catalog.isLoading,
    },
    {
      level: 'chapterId',
      label: 'Chapter',
      all: 'All chapters',
      options: chapterOptions,
      enabled: !!v.gradeId && !!v.subjectId,
      loading: chapters.isLoading,
      hint: 'Choose grade and subject first',
    },
    {
      level: 'topicId',
      label: 'Topic',
      all: 'All topics',
      options: topicOptions,
      enabled: !!v.chapterId,
      loading: topics.isLoading,
      hint: 'Choose a chapter first',
    },
    {
      level: 'conceptId',
      label: 'Concept',
      all: 'No specific concept',
      options: conceptOptions,
      enabled: !!v.topicId,
      loading: concepts.isLoading,
      hint: 'Choose a topic first',
    },
  ];
  const shown = fields.slice(0, levels);
  const id = useId();

  if (mode === 'filter')
    return (
      <>
        {shown.map((f) => (
          <div key={f.level} className={cn('flex flex-col gap-1', className)}>
            <label htmlFor={`${id}-${f.level}`} className="text-xs font-bold text-muted">
              {f.label}
            </label>
            <select
              id={`${id}-${f.level}`}
              value={v[f.level]}
              disabled={disabled || !f.enabled}
              onChange={(e) => onChange(setAcademicLevel(v, f.level, e.target.value))}
              className={cn(
                filterControlClass,
                'max-w-52 cursor-pointer pr-8 disabled:cursor-not-allowed disabled:opacity-60',
              )}
              title={!f.enabled ? f.hint : undefined}
            >
              <option value="">{f.loading ? 'Loading…' : f.all}</option>
              {f.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </>
    );

  return (
    <div className={cn('grid gap-4 sm:grid-cols-2', levels >= 4 && 'lg:grid-cols-4', className)}>
      {shown.map((f) => (
        <Select
          key={f.level}
          label={f.label}
          required={required.includes(f.level)}
          value={v[f.level]}
          disabled={disabled || !f.enabled}
          placeholder={
            f.loading
              ? 'Loading…'
              : f.level === 'conceptId'
                ? 'No specific concept'
                : `Choose ${f.label.toLowerCase()}`
          }
          options={f.options}
          error={errors[f.level]}
          hint={
            !f.enabled
              ? f.hint
              : f.enabled &&
                  !f.loading &&
                  !f.options.length &&
                  f.level !== 'gradeId' &&
                  f.level !== 'subjectId'
                ? `No ${f.label.toLowerCase()}s yet. Add them under Academics`
                : undefined
          }
          onChange={(e) => onChange(setAcademicLevel(v, f.level, e.target.value))}
        />
      ))}
    </div>
  );
}
