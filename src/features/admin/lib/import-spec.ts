/**
 * Bulk question import: CSV column specification and sample files.
 * Mirrors apps/api/src/modules/content/import (CSV_COLUMNS + question-import.service.ts header).
 */
import type { ImportReport } from '@/shared/types';

export interface ImportColumn {
  name: string;
  required: boolean;
  description: string;
}

export const IMPORT_COLUMNS: ImportColumn[] = [
  {
    name: 'externalId',
    required: false,
    description: 'Your own id (max 100 chars), echoed in error reports.',
  },
  {
    name: 'type',
    required: true,
    description: 'SINGLE_CHOICE | MULTIPLE_SELECT | TRUE_FALSE | FILL_BLANK | NUMERIC | MATCH',
  },
  { name: 'format', required: false, description: 'TEXT (default) | IMAGE | DIAGRAM' },
  {
    name: 'topicId',
    required: false,
    description: 'Topic UUID. Either topicId OR chapterSlug + topicSlug is required.',
  },
  {
    name: 'chapterSlug',
    required: false,
    description: 'Chapter (SAT domain) slug, e.g. "algebra" (must be unambiguous).',
  },
  {
    name: 'topicSlug',
    required: false,
    description: 'Topic (skill) slug within that chapter, e.g. "linear-equations-one-variable".',
  },
  { name: 'difficulty', required: true, description: 'EASY | MEDIUM | HARD | CHALLENGE' },
  { name: 'stem', required: true, description: 'Question text. Inline LaTeX with $...$.' },
  {
    name: 'optionA..optionF',
    required: false,
    description:
      'Option labels; the letter is the option key. Choice types need ≥ 2. MATCH: prefix "L: " or "R: " (≥ 2 of each). Leave empty for TRUE_FALSE / FILL_BLANK / NUMERIC.',
  },
  {
    name: 'correct',
    required: true,
    description:
      'SINGLE_CHOICE "B" · MULTIPLE_SELECT "A|C" · TRUE_FALSE "true" · FILL_BLANK "sun;the sun|7" (blanks by |, alternatives by ;) · NUMERIC "42" or "3.5±0.1" · MATCH "A=D|B=E"',
  },
  { name: 'unit', required: false, description: 'NUMERIC only, e.g. "cm".' },
  { name: 'explanation', required: true, description: 'Shown after answering.' },
  { name: 'hint', required: false, description: 'Optional hint.' },
  { name: 'marks', required: false, description: 'Number, default 1.' },
  { name: 'expectedTimeSec', required: false, description: 'Integer 5–3600, default 60.' },
  { name: 'learningObjective', required: false, description: 'Optional.' },
  { name: 'tags', required: false, description: 'Separated by "|", e.g. "linear-equations|hard".' },
  { name: 'examinationIds', required: false, description: 'Examination UUIDs separated by "|".' },
  { name: 'sourceReference', required: false, description: 'Free-text provenance note.' },
];

export const IMPORT_NOTES = [
  'UTF-8, comma-separated, first line is the header. Column order is free; unknown columns are ignored.',
  'Quote fields that contain commas, quotes or line breaks ("like, this").',
  'Rows are numbered like a spreadsheet: the header is row 1, the first question is row 2. JSON records are numbered from 1.',
  'Duplicates (same content already in the bank or earlier in the file) are skipped. Re-uploading an identical file is detected.',
  'Imported questions are created as DRAFT with source IMPORTED and still go through review.',
];

const SAMPLE_HEADER = [
  'externalId',
  'type',
  'format',
  'chapterSlug',
  'topicSlug',
  'difficulty',
  'stem',
  'optionA',
  'optionB',
  'optionC',
  'optionD',
  'optionE',
  'optionF',
  'correct',
  'unit',
  'explanation',
  'hint',
  'marks',
  'expectedTimeSec',
  'tags',
];

type SampleRow = Partial<Record<(typeof SAMPLE_HEADER)[number], string>>;
const SAMPLE_ROWS: SampleRow[] = [
  {
    externalId: 'SAMPLE-001',
    type: 'SINGLE_CHOICE',
    format: 'TEXT',
    chapterSlug: 'algebra',
    topicSlug: 'linear-equations-one-variable',
    difficulty: 'EASY',
    stem: 'If $3x + 5 = 20$ what is the value of $x$?',
    optionA: '$3$',
    optionB: '$5$',
    optionC: '$\\frac{25}{3}$',
    optionD: '$15$',
    correct: 'B',
    explanation: 'Subtract 5 from both sides to get $3x = 15$ and then divide by 3: $x = 5$.',
    hint: 'Undo the addition first.',
    marks: '1',
    expectedTimeSec: '60',
    tags: 'linear-equations',
  },
  {
    externalId: 'SAMPLE-002',
    type: 'MULTIPLE_SELECT',
    format: 'TEXT',
    chapterSlug: 'algebra',
    topicSlug: 'linear-equations-one-variable',
    difficulty: 'MEDIUM',
    stem: 'Select ALL equations that have $x = 4$ as a solution.',
    optionA: '$2x - 3 = 5$',
    optionB: '$\\frac{x}{2} + 1 = 3$',
    optionC: '$5x = 24$',
    optionD: '$x + 7 = 10$',
    correct: 'A|B',
    explanation:
      '$2(4) - 3 = 5$ and $\\frac{4}{2} + 1 = 3$. The other two give $x = 4.8$ and $x = 3$.',
    hint: 'Substitute 4 into each equation.',
    marks: '2',
    expectedTimeSec: '90',
    tags: 'linear-equations',
  },
  {
    externalId: 'SAMPLE-003',
    type: 'TRUE_FALSE',
    format: 'TEXT',
    chapterSlug: 'algebra',
    topicSlug: 'linear-equations-one-variable',
    difficulty: 'EASY',
    stem: 'True or false: the equation $2(x + 1) = 2x + 2$ has infinitely many solutions.',
    correct: 'true',
    explanation: 'Distributing gives $2x + 2 = 2x + 2$, which holds for every $x$.',
    marks: '1',
    expectedTimeSec: '45',
    tags: 'linear-equations',
  },
  {
    externalId: 'SAMPLE-004',
    type: 'FILL_BLANK',
    format: 'TEXT',
    chapterSlug: 'algebra',
    topicSlug: 'linear-equations-one-variable',
    difficulty: 'MEDIUM',
    stem: 'If $4x - 7 = 9$ then $x =$ \\_\\_.',
    correct: '4;four',
    explanation: 'Add 7 to both sides to get $4x = 16$, so $x = 4$.',
    hint: 'Add 7 first.',
    marks: '1',
    expectedTimeSec: '60',
    tags: 'linear-equations',
  },
  {
    externalId: 'SAMPLE-005',
    type: 'NUMERIC',
    format: 'TEXT',
    chapterSlug: 'algebra',
    topicSlug: 'linear-equations-one-variable',
    difficulty: 'HARD',
    stem: "A phone plan costs $\\$12$ a month plus $\\$0.05$ per text. One month's bill was $\\$19.50$. How many texts were sent?",
    correct: '150',
    unit: 'texts',
    explanation: '$12 + 0.05t = 19.50$, so $0.05t = 7.50$ and $t = 150$.',
    hint: 'Write the bill as an equation.',
    marks: '2',
    expectedTimeSec: '120',
    tags: 'linear-equations|modeling',
  },
  {
    externalId: 'SAMPLE-006',
    type: 'MATCH',
    format: 'TEXT',
    chapterSlug: 'algebra',
    topicSlug: 'linear-equations-one-variable',
    difficulty: 'MEDIUM',
    stem: 'Match each equation with its solution.',
    optionA: 'L: $x + 3 = 8$',
    optionB: 'L: $2x = 6$',
    optionC: 'R: $3$',
    optionD: 'R: $5$',
    correct: 'A=D|B=C',
    explanation: '$x + 3 = 8$ gives $x = 5$ and $2x = 6$ gives $x = 3$.',
    hint: 'Solve each one separately.',
    marks: '2',
    expectedTimeSec: '60',
    tags: 'linear-equations',
  },
];

/** RFC 4180 field escaping. */
export function csvEscape(value: string): string {
  return /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

export function buildCsvSample(): string {
  const lines = [SAMPLE_HEADER.join(',')];
  for (const row of SAMPLE_ROWS)
    lines.push(SAMPLE_HEADER.map((h) => csvEscape(row[h] ?? '')).join(','));
  return `${lines.join('\n')}\n`;
}

export function buildJsonSample(): string {
  const sample = [
    {
      externalId: 'SAMPLE-101',
      type: 'SINGLE_CHOICE',
      chapterSlug: 'algebra',
      topicSlug: 'linear-equations-one-variable',
      difficulty: 'EASY',
      stem: 'If $3x + 5 = 20$, what is the value of $x$?',
      options: [
        { key: 'A', label: '$3$' },
        { key: 'B', label: '$5$' },
      ],
      answerKey: { type: 'SINGLE_CHOICE', correct: 'B' },
      explanation: 'Subtract 5 from both sides to get $3x = 15$, then divide by 3.',
      marks: 1,
      expectedTimeSec: 60,
      tags: ['linear-equations'],
    },
    {
      externalId: 'SAMPLE-102',
      type: 'NUMERIC',
      chapterSlug: 'algebra',
      topicSlug: 'linear-equations-one-variable',
      difficulty: 'MEDIUM',
      stem: 'If $4x - 7 = 9$, what is the value of $x$?',
      answerKey: { type: 'NUMERIC', value: 4, tolerance: 0 },
      explanation: 'Add 7 to both sides to get $4x = 16$, so $x = 4$.',
    },
  ];
  return `${JSON.stringify(sample, null, 2)}\n`;
}

export type ImportFormat = 'csv' | 'json';

/** Guess the format from the file name, falling back to the content. */
export function detectFormat(fileName: string, content: string): ImportFormat {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.json')) return 'json';
  if (lower.endsWith('.csv')) return 'csv';
  const t = content.trimStart();
  return t.startsWith('[') || t.startsWith('{') ? 'json' : 'csv';
}

/** Counts used by the report header. */
export function reportSummary(r: ImportReport) {
  const errorRows = r.errors.length;
  return {
    total: r.totalRows,
    valid: r.validRows,
    duplicates: r.duplicateCount,
    errorRows,
    created: r.createdCount,
    canImport: r.dryRun && r.validRows - r.duplicateCount > 0 && !r.duplicateOfImportId,
  };
}
