'use client';

import type { z } from 'zod';
import type { SelectOption } from '@/components/ui';
import { Badge } from '@/components/ui';
import {
  chapterInputSchema,
  conceptInputSchema,
  countryInputSchema,
  curriculumInputSchema,
  examinationInputSchema,
  examinationProviderInputSchema,
  gradeInputSchema,
  subjectInputSchema,
  syllabusVersionInputSchema,
  topicInputSchema,
} from '@/shared/validation';
import type { Column } from '../components/data-table';
import {
  useAcademicOptions,
  type AcademicResource,
  type AcademicResources,
} from '../hooks/use-academics';
import { formatDate } from '../lib/format';

/** Form state: strings for text-like fields, booleans for switches, string[] for multi-selects. */
export type FormValues = Record<string, string | boolean | string[]>;

export type FieldKind =
  | 'text'
  | 'textarea'
  | 'number'
  | 'switch'
  | 'select'
  | 'multiselect'
  | 'color'
  | 'date'
  | 'slug'
  | 'chapterPick'
  | 'topicPick'
  | 'syllabusChapters';

export interface FieldDef {
  name: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  hint?: string;
  placeholder?: string;
  /** What an empty string becomes in the payload (default: undefined so schema defaults apply). */
  empty?: 'null' | 'undefined';
  options?: (l: Lookups, v: FormValues) => SelectOption[];
  /** Placeholder for selects (empty option). */
  emptyLabel?: string;
  /** For slug fields: source field. */
  from?: string;
  wide?: boolean;
}

export type FilterKind =
  'country' | 'curriculum' | 'provider' | 'gradeSubject' | 'chapter' | 'topic';

export interface Lookups {
  countries: AcademicResources['countries']['dto'][];
  curricula: AcademicResources['curricula']['dto'][];
  providers: AcademicResources['providers']['dto'][];
  examinations: AcademicResources['examinations']['dto'][];
  grades: AcademicResources['grades']['dto'][];
  subjects: AcademicResources['subjects']['dto'][];
  chapters: AcademicResources['chapters']['dto'][];
  topics: AcademicResources['topics']['dto'][];
}

export interface ResourceDef<R extends AcademicResource> {
  key: R;
  label: string;
  singular: string;
  description: string;
  schema: z.ZodType<AcademicResources[R]['input'], unknown>;
  fields: FieldDef[];
  columns: (l: Lookups) => Column<AcademicResources[R]['dto']>[];
  filters: FilterKind[];
  /** Payload toggling active state, for entities that have isActive. */
  activeToggle?: (active: boolean) => Partial<AcademicResources[R]['input']>;
  isActive?: (d: AcademicResources[R]['dto']) => boolean;
  toForm: (d: AcademicResources[R]['dto']) => FormValues;
  defaults: (filters: Record<string, string>) => FormValues;
  titleOf: (d: AcademicResources[R]['dto']) => string;
}

const name = <T extends { id: string }>(
  list: T[],
  id: string | null | undefined,
  get: (x: T) => string,
) => {
  if (!id) return 'None';
  const x = list.find((i) => i.id === id);
  return x ? get(x) : `${id.slice(0, 8)}…`;
};
const activeBadge = (a: boolean) =>
  a ? <Badge tone="success">Active</Badge> : <Badge>Inactive</Badge>;
const activeCol = <T extends { isActive: boolean }>(): Column<T> => ({
  key: 'active',
  header: 'Status',
  cell: (d) => activeBadge(d.isActive),
});
const s = (v: string | null | undefined) => v ?? '';
const dateInput = (iso: string | null) => (iso ? iso.slice(0, 10) : '');

const countryOpts = (l: Lookups) =>
  l.countries.map((c) => ({ value: c.id, label: `${c.name} (${c.code})` }));
const gradeOpts = (l: Lookups) =>
  [...l.grades].sort((a, b) => a.level - b.level).map((g) => ({ value: g.id, label: g.name }));
const subjectOpts = (l: Lookups) =>
  [...l.subjects].sort((a, b) => a.order - b.order).map((x) => ({ value: x.id, label: x.name }));

const countries: ResourceDef<'countries'> = {
  key: 'countries',
  label: 'Countries',
  singular: 'country',
  description: 'Markets with their currency, locale and what they call a grade.',
  schema: countryInputSchema,
  fields: [
    {
      name: 'code',
      label: 'ISO code',
      kind: 'text',
      required: true,
      placeholder: 'US',
      hint: 'Two letters',
    },
    { name: 'name', label: 'Name', kind: 'text', required: true },
    {
      name: 'currency',
      label: 'Currency',
      kind: 'text',
      required: true,
      placeholder: 'USD',
      hint: 'Three-letter ISO 4217 code',
    },
    {
      name: 'defaultLocale',
      label: 'Default locale',
      kind: 'text',
      required: true,
      placeholder: 'en-US',
    },
    {
      name: 'gradeLabel',
      label: 'Grade label',
      kind: 'text',
      placeholder: 'Grade',
      hint: 'e.g. Grade, Year',
    },
    { name: 'isActive', label: 'Active', kind: 'switch' },
  ],
  columns: () => [
    { key: 'name', header: 'Name', primary: true, cell: (d) => d.name },
    { key: 'code', header: 'Code', cell: (d) => <code>{d.code}</code> },
    { key: 'currency', header: 'Currency', cell: (d) => d.currency },
    { key: 'locale', header: 'Locale', cell: (d) => d.defaultLocale },
    { key: 'gradeLabel', header: 'Grade label', cell: (d) => d.gradeLabel },
    activeCol(),
  ],
  filters: [],
  activeToggle: (isActive) => ({ isActive }),
  isActive: (d) => d.isActive,
  toForm: (d) => ({
    code: d.code,
    name: d.name,
    currency: d.currency,
    defaultLocale: d.defaultLocale,
    gradeLabel: d.gradeLabel,
    isActive: d.isActive,
  }),
  defaults: () => ({
    code: '',
    name: '',
    currency: '',
    defaultLocale: 'en',
    gradeLabel: 'Grade',
    isActive: true,
  }),
  titleOf: (d) => d.name,
};

const curricula: ResourceDef<'curricula'> = {
  key: 'curricula',
  label: 'Curricula',
  singular: 'curriculum',
  description: 'Study tracks per country (e.g. Digital SAT).',
  schema: curriculumInputSchema,
  fields: [
    { name: 'countryId', label: 'Country', kind: 'select', required: true, options: countryOpts },
    { name: 'code', label: 'Code', kind: 'text', required: true },
    { name: 'name', label: 'Name', kind: 'text', required: true },
    { name: 'description', label: 'Description', kind: 'textarea', empty: 'null', wide: true },
    { name: 'isActive', label: 'Active', kind: 'switch' },
  ],
  columns: (l) => [
    { key: 'name', header: 'Name', primary: true, cell: (d) => d.name },
    { key: 'code', header: 'Code', cell: (d) => <code>{d.code}</code> },
    {
      key: 'country',
      header: 'Country',
      cell: (d) => name(l.countries, d.countryId, (c) => c.name),
    },
    activeCol(),
  ],
  filters: ['country'],
  activeToggle: (isActive) => ({ isActive }),
  isActive: (d) => d.isActive,
  toForm: (d) => ({
    countryId: d.countryId,
    code: d.code,
    name: d.name,
    description: s(d.description),
    isActive: d.isActive,
  }),
  defaults: (f) => ({
    countryId: f.countryId ?? '',
    code: '',
    name: '',
    description: '',
    isActive: true,
  }),
  titleOf: (d) => d.name,
};

const providers: ResourceDef<'providers'> = {
  key: 'providers',
  label: 'Exam providers',
  singular: 'examination provider',
  description: 'Organizations that run the tests students prepare for (e.g. College Board).',
  schema: examinationProviderInputSchema,
  fields: [
    {
      name: 'countryId',
      label: 'Country',
      kind: 'select',
      empty: 'null',
      emptyLabel: 'International / any country',
      options: countryOpts,
    },
    { name: 'code', label: 'Code', kind: 'text', required: true },
    { name: 'name', label: 'Name', kind: 'text', required: true },
    { name: 'website', label: 'Website', kind: 'text', empty: 'null', placeholder: 'https://…' },
    { name: 'description', label: 'Description', kind: 'textarea', empty: 'null', wide: true },
    { name: 'isActive', label: 'Active', kind: 'switch' },
  ],
  columns: (l) => [
    { key: 'name', header: 'Name', primary: true, cell: (d) => d.name },
    { key: 'code', header: 'Code', cell: (d) => <code>{d.code}</code> },
    {
      key: 'country',
      header: 'Country',
      cell: (d) => (d.countryId ? name(l.countries, d.countryId, (c) => c.name) : 'International'),
    },
    {
      key: 'web',
      header: 'Website',
      cell: (d) =>
        d.website ? (
          <a
            href={d.website}
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >
            {d.website.replace(/^https?:\/\//, '')}
          </a>
        ) : (
          'None'
        ),
    },
    activeCol(),
  ],
  filters: ['country'],
  activeToggle: (isActive) => ({ isActive }),
  isActive: (d) => d.isActive,
  toForm: (d) => ({
    countryId: s(d.countryId),
    code: d.code,
    name: d.name,
    website: s(d.website),
    description: s(d.description),
    isActive: d.isActive,
  }),
  defaults: (f) => ({
    countryId: f.countryId ?? '',
    code: '',
    name: '',
    website: '',
    description: '',
    isActive: true,
  }),
  titleOf: (d) => d.name,
};

const examinations: ResourceDef<'examinations'> = {
  key: 'examinations',
  label: 'Examinations',
  singular: 'examination',
  description:
    'Individual tests offered by a provider (e.g. the Digital SAT), with eligible programs.',
  schema: examinationInputSchema,
  fields: [
    {
      name: 'providerId',
      label: 'Provider',
      kind: 'select',
      required: true,
      options: (l) => l.providers.map((p) => ({ value: p.id, label: p.name })),
    },
    {
      name: 'subjectId',
      label: 'Subject',
      kind: 'select',
      empty: 'null',
      emptyLabel: 'Multiple / none',
      options: subjectOpts,
    },
    { name: 'code', label: 'Code', kind: 'text', required: true, placeholder: 'SAT' },
    { name: 'name', label: 'Name', kind: 'text', required: true },
    { name: 'description', label: 'Description', kind: 'textarea', empty: 'null', wide: true },
    { name: 'gradeIds', label: 'Eligible grades', kind: 'multiselect', options: gradeOpts },
    { name: 'isActive', label: 'Active', kind: 'switch' },
  ],
  columns: (l) => [
    { key: 'name', header: 'Name', primary: true, cell: (d) => d.name },
    { key: 'code', header: 'Code', cell: (d) => <code>{d.code}</code> },
    { key: 'provider', header: 'Provider', cell: (d) => d.providerName },
    {
      key: 'subject',
      header: 'Subject',
      cell: (d) => (d.subjectId ? name(l.subjects, d.subjectId, (x) => x.name) : 'None'),
    },
    {
      key: 'grades',
      header: 'Grades',
      cell: (d) =>
        d.gradeIds.length
          ? l.grades
              .filter((g) => d.gradeIds.includes(g.id))
              .sort((a, b) => a.level - b.level)
              .map((g) => g.level)
              .join(', ')
          : 'None',
    },
    activeCol(),
  ],
  filters: ['provider'],
  activeToggle: (isActive) => ({ isActive }),
  isActive: (d) => d.isActive,
  toForm: (d) => ({
    providerId: d.providerId,
    subjectId: s(d.subjectId),
    code: d.code,
    name: d.name,
    description: s(d.description),
    gradeIds: [...d.gradeIds],
    isActive: d.isActive,
  }),
  defaults: (f) => ({
    providerId: f.providerId ?? '',
    subjectId: '',
    code: '',
    name: '',
    description: '',
    gradeIds: [],
    isActive: true,
  }),
  titleOf: (d) => d.name,
};

const grades: ResourceDef<'grades'> = {
  key: 'grades',
  label: 'Grades',
  singular: 'grade',
  description: 'Study programs. Level 1 is the Digital SAT.',
  schema: gradeInputSchema,
  fields: [
    { name: 'level', label: 'Level', kind: 'number', required: true, hint: '1–12' },
    { name: 'name', label: 'Name', kind: 'text', required: true, placeholder: 'Digital SAT' },
    { name: 'isActive', label: 'Active', kind: 'switch' },
  ],
  columns: () => [
    { key: 'name', header: 'Name', primary: true, cell: (d) => d.name },
    { key: 'level', header: 'Level', align: 'right', cell: (d) => d.level },
    activeCol(),
  ],
  filters: [],
  activeToggle: (isActive) => ({ isActive }),
  isActive: (d) => d.isActive,
  toForm: (d) => ({ level: String(d.level), name: d.name, isActive: d.isActive }),
  defaults: () => ({ level: '', name: '', isActive: true }),
  titleOf: (d) => d.name,
};

const subjects: ResourceDef<'subjects'> = {
  key: 'subjects',
  label: 'Subjects',
  singular: 'subject',
  description: 'Subjects with the icon and color students see.',
  schema: subjectInputSchema,
  fields: [
    { name: 'code', label: 'Code', kind: 'text', required: true, placeholder: 'MATH' },
    { name: 'name', label: 'Name', kind: 'text', required: true },
    {
      name: 'icon',
      label: 'Icon',
      kind: 'text',
      placeholder: 'book',
      hint: 'Icon key, e.g. calculator, flask, book',
    },
    { name: 'color', label: 'Color', kind: 'color' },
    { name: 'order', label: 'Display order', kind: 'number' },
    { name: 'description', label: 'Description', kind: 'textarea', empty: 'null', wide: true },
    { name: 'isActive', label: 'Active', kind: 'switch' },
  ],
  columns: () => [
    {
      key: 'name',
      header: 'Name',
      primary: true,
      cell: (d) => (
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="size-3 rounded-full" style={{ backgroundColor: d.color }} />
          {d.name}
        </span>
      ),
    },
    { key: 'code', header: 'Code', cell: (d) => <code>{d.code}</code> },
    { key: 'icon', header: 'Icon', cell: (d) => d.icon },
    { key: 'color', header: 'Color', cell: (d) => <code>{d.color}</code> },
    { key: 'order', header: 'Order', align: 'right', cell: (d) => d.order },
    activeCol(),
  ],
  filters: [],
  activeToggle: (isActive) => ({ isActive }),
  isActive: (d) => d.isActive,
  toForm: (d) => ({
    code: d.code,
    name: d.name,
    icon: d.icon,
    color: d.color,
    order: String(d.order),
    description: s(d.description),
    isActive: d.isActive,
  }),
  defaults: () => ({
    code: '',
    name: '',
    icon: 'book',
    color: '#4F6BED',
    order: '0',
    description: '',
    isActive: true,
  }),
  titleOf: (d) => d.name,
};

const syllabusVersions: ResourceDef<'syllabusVersions'> = {
  key: 'syllabusVersions',
  label: 'Syllabus versions',
  singular: 'syllabus version',
  description:
    'Which chapters a curriculum (and optionally an exam) covers for a grade and subject, and when.',
  schema: syllabusVersionInputSchema,
  fields: [
    {
      name: 'curriculumId',
      label: 'Curriculum',
      kind: 'select',
      required: true,
      options: (l) => l.curricula.map((c) => ({ value: c.id, label: c.name })),
    },
    {
      name: 'examinationId',
      label: 'Examination',
      kind: 'select',
      empty: 'null',
      emptyLabel: 'None',
      options: (l) => l.examinations.map((e) => ({ value: e.id, label: `${e.name} (${e.code})` })),
    },
    { name: 'gradeId', label: 'Grade', kind: 'select', required: true, options: gradeOpts },
    { name: 'subjectId', label: 'Subject', kind: 'select', required: true, options: subjectOpts },
    { name: 'version', label: 'Version', kind: 'text', required: true, placeholder: '2026-27' },
    { name: 'effectiveFrom', label: 'Effective from', kind: 'date', required: true },
    {
      name: 'effectiveTo',
      label: 'Effective to',
      kind: 'date',
      empty: 'null',
      hint: 'Leave empty if open-ended',
    },
    { name: 'chapterIds', label: 'Chapters', kind: 'syllabusChapters', wide: true },
  ],
  columns: (l) => [
    { key: 'version', header: 'Version', primary: true, cell: (d) => d.version },
    {
      key: 'curriculum',
      header: 'Curriculum',
      cell: (d) => name(l.curricula, d.curriculumId, (c) => c.name),
    },
    {
      key: 'exam',
      header: 'Exam',
      cell: (d) =>
        d.examinationId ? name(l.examinations, d.examinationId, (e) => e.code) : 'None',
    },
    { key: 'grade', header: 'Grade', cell: (d) => name(l.grades, d.gradeId, (g) => g.name) },
    {
      key: 'subject',
      header: 'Subject',
      cell: (d) => name(l.subjects, d.subjectId, (x) => x.name),
    },
    { key: 'from', header: 'From', cell: (d) => formatDate(d.effectiveFrom) },
    { key: 'to', header: 'To', cell: (d) => formatDate(d.effectiveTo) },
    { key: 'chapters', header: 'Chapters', align: 'right', cell: (d) => d.chapterIds.length },
  ],
  filters: ['curriculum', 'gradeSubject'],
  toForm: (d) => ({
    curriculumId: d.curriculumId,
    examinationId: s(d.examinationId),
    gradeId: d.gradeId,
    subjectId: d.subjectId,
    version: d.version,
    effectiveFrom: dateInput(d.effectiveFrom),
    effectiveTo: dateInput(d.effectiveTo),
    chapterIds: [...d.chapterIds],
  }),
  defaults: (f) => ({
    curriculumId: f.curriculumId ?? '',
    examinationId: '',
    gradeId: f.gradeId ?? '',
    subjectId: f.subjectId ?? '',
    version: '',
    effectiveFrom: '',
    effectiveTo: '',
    chapterIds: [],
  }),
  titleOf: (d) => d.version,
};

const chapters: ResourceDef<'chapters'> = {
  key: 'chapters',
  label: 'Chapters',
  singular: 'chapter',
  description: 'Chapters per grade and subject.',
  schema: chapterInputSchema,
  fields: [
    { name: 'gradeId', label: 'Grade', kind: 'select', required: true, options: gradeOpts },
    { name: 'subjectId', label: 'Subject', kind: 'select', required: true, options: subjectOpts },
    { name: 'title', label: 'Title', kind: 'text', required: true },
    {
      name: 'slug',
      label: 'Slug',
      kind: 'slug',
      from: 'title',
      required: true,
      hint: 'Lowercase letters, numbers and hyphens; used by bulk import',
    },
    { name: 'order', label: 'Order', kind: 'number' },
    { name: 'description', label: 'Description', kind: 'textarea', empty: 'null', wide: true },
    { name: 'isActive', label: 'Active', kind: 'switch' },
  ],
  columns: (l) => [
    { key: 'title', header: 'Title', primary: true, cell: (d) => d.title },
    { key: 'slug', header: 'Slug', cell: (d) => <code className="text-xs">{d.slug}</code> },
    { key: 'grade', header: 'Grade', cell: (d) => name(l.grades, d.gradeId, (g) => g.name) },
    {
      key: 'subject',
      header: 'Subject',
      cell: (d) => name(l.subjects, d.subjectId, (x) => x.name),
    },
    { key: 'topics', header: 'Topics', align: 'right', cell: (d) => d.topicCount },
    { key: 'order', header: 'Order', align: 'right', cell: (d) => d.order },
    activeCol(),
  ],
  filters: ['gradeSubject'],
  activeToggle: (isActive) => ({ isActive }),
  isActive: (d) => d.isActive,
  toForm: (d) => ({
    gradeId: d.gradeId,
    subjectId: d.subjectId,
    title: d.title,
    slug: d.slug,
    order: String(d.order),
    description: s(d.description),
    isActive: d.isActive,
  }),
  defaults: (f) => ({
    gradeId: f.gradeId ?? '',
    subjectId: f.subjectId ?? '',
    title: '',
    slug: '',
    order: '0',
    description: '',
    isActive: true,
  }),
  titleOf: (d) => d.title,
};

const topics: ResourceDef<'topics'> = {
  key: 'topics',
  label: 'Topics',
  singular: 'topic',
  description: 'Topics within a chapter. Questions are tagged at this level.',
  schema: topicInputSchema,
  fields: [
    { name: 'chapterId', label: 'Chapter', kind: 'chapterPick', required: true, wide: true },
    { name: 'title', label: 'Title', kind: 'text', required: true },
    {
      name: 'slug',
      label: 'Slug',
      kind: 'slug',
      from: 'title',
      required: true,
      hint: 'Lowercase letters, numbers and hyphens; used by bulk import',
    },
    { name: 'order', label: 'Order', kind: 'number' },
    { name: 'description', label: 'Description', kind: 'textarea', empty: 'null', wide: true },
    { name: 'isActive', label: 'Active', kind: 'switch' },
  ],
  columns: (l) => [
    { key: 'title', header: 'Title', primary: true, cell: (d) => d.title },
    { key: 'slug', header: 'Slug', cell: (d) => <code className="text-xs">{d.slug}</code> },
    {
      key: 'chapter',
      header: 'Chapter',
      cell: (d) => name(l.chapters, d.chapterId, (c) => c.title),
    },
    { key: 'order', header: 'Order', align: 'right', cell: (d) => d.order },
    activeCol(),
  ],
  filters: ['chapter'],
  activeToggle: (isActive) => ({ isActive }),
  isActive: (d) => d.isActive,
  toForm: (d) => ({
    chapterId: d.chapterId,
    title: d.title,
    slug: d.slug,
    order: String(d.order),
    description: s(d.description),
    isActive: d.isActive,
  }),
  defaults: (f) => ({
    chapterId: f.chapterId ?? '',
    title: '',
    slug: '',
    order: '0',
    description: '',
    isActive: true,
  }),
  titleOf: (d) => d.title,
};

const concepts: ResourceDef<'concepts'> = {
  key: 'concepts',
  label: 'Concepts',
  singular: 'concept',
  description: 'Optional finer-grained concepts within a topic.',
  schema: conceptInputSchema,
  fields: [
    { name: 'topicId', label: 'Topic', kind: 'topicPick', required: true, wide: true },
    { name: 'title', label: 'Title', kind: 'text', required: true },
    { name: 'order', label: 'Order', kind: 'number' },
    { name: 'summary', label: 'Summary', kind: 'textarea', empty: 'null', wide: true },
  ],
  columns: (l) => [
    { key: 'title', header: 'Title', primary: true, cell: (d) => d.title },
    { key: 'topic', header: 'Topic', cell: (d) => name(l.topics, d.topicId, (t) => t.title) },
    {
      key: 'summary',
      header: 'Summary',
      cell: (d) => <span className="line-clamp-2 text-muted">{d.summary ?? 'No summary'}</span>,
    },
    { key: 'order', header: 'Order', align: 'right', cell: (d) => d.order },
  ],
  filters: ['topic'],
  toForm: (d) => ({
    topicId: d.topicId,
    title: d.title,
    order: String(d.order),
    summary: s(d.summary),
  }),
  defaults: (f) => ({ topicId: f.topicId ?? '', title: '', order: '0', summary: '' }),
  titleOf: (d) => d.title,
};

export const RESOURCES = {
  countries,
  curricula,
  providers,
  examinations,
  grades,
  subjects,
  syllabusVersions,
  chapters,
  topics,
  concepts,
} as const;
export const RESOURCE_ORDER: AcademicResource[] = [
  'countries',
  'curricula',
  'providers',
  'examinations',
  'grades',
  'subjects',
  'syllabusVersions',
  'chapters',
  'topics',
  'concepts',
];

/** Shared lookups for select options and name columns. Chapters/topics follow the current filters. */
export function useLookups(filters: {
  gradeId?: string;
  subjectId?: string;
  chapterId?: string;
}): Lookups {
  const c = useAcademicOptions('countries');
  const cu = useAcademicOptions('curricula');
  const p = useAcademicOptions('providers');
  const e = useAcademicOptions('examinations');
  const g = useAcademicOptions('grades');
  const sj = useAcademicOptions('subjects');
  const ch = useAcademicOptions('chapters', {
    gradeId: filters.gradeId || undefined,
    subjectId: filters.subjectId || undefined,
  });
  const t = useAcademicOptions(
    'topics',
    { chapterId: filters.chapterId || undefined },
    !!filters.chapterId,
  );
  return {
    countries: c.items,
    curricula: cu.items,
    providers: p.items,
    examinations: e.items,
    grades: g.items,
    subjects: sj.items,
    chapters: ch.items,
    topics: t.items,
  };
}

/** Converts form state into a candidate payload for the shared schema. */
export function formToPayload(fields: FieldDef[], values: FormValues): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    const v = values[f.name];
    if (typeof v === 'boolean' || Array.isArray(v)) {
      out[f.name] = v;
      continue;
    }
    const str = (v ?? '').trim();
    if (str === '') {
      out[f.name] =
        f.empty === 'null'
          ? null
          : f.required
            ? f.kind === 'number'
              ? Number.NaN
              : ''
            : undefined;
      continue;
    }
    out[f.name] = f.kind === 'number' ? Number(str) : str;
  }
  return out;
}

/** Maps schema issues to friendly per-field messages. */
export function issuesToErrors(
  issues: readonly { path: readonly PropertyKey[]; message: string }[],
  fields: FieldDef[],
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const i of issues) {
    const key = String(i.path[0] ?? '_form');
    if (errors[key]) continue;
    const f = fields.find((x) => x.name === key);
    let msg = i.message;
    if (/uuid|received undefined|expected string, received null/i.test(msg))
      msg =
        f?.kind === 'select' || f?.kind === 'chapterPick' || f?.kind === 'topicPick'
          ? `Choose a ${f.label.toLowerCase()}`
          : 'Required';
    else if (/expected number/i.test(msg)) msg = 'Enter a number';
    else if (/Too small: expected string to have >=1/i.test(msg)) msg = 'Required';
    else if (/Invalid string: must match pattern/i.test(msg) && f?.kind === 'slug')
      msg = 'Use lowercase letters, numbers and hyphens only';
    else if (/Invalid string: must match pattern/i.test(msg) && f?.kind === 'color')
      msg = 'Use a hex color like #4F6BED';
    errors[key] = msg;
  }
  return errors;
}
