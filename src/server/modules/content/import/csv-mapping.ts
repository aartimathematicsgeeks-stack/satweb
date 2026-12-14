/**
 * Pure mapping of one CSV row (header → cell) to an `importedQuestionSchema`-shaped record.
 * The full column specification lives at the top of question-import.service.ts.
 */

export const CSV_OPTION_KEYS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

export const CSV_COLUMNS = [
  'externalId',
  'type',
  'format',
  'topicId',
  'chapterSlug',
  'topicSlug',
  'difficulty',
  'stem',
  ...CSV_OPTION_KEYS.map((k) => `option${k}`),
  'correct',
  'unit',
  'explanation',
  'hint',
  'marks',
  'expectedTimeSec',
  'learningObjective',
  'tags',
  'examinationIds',
  'sourceReference',
] as const;

export const CSV_REQUIRED_COLUMNS = [
  'type',
  'difficulty',
  'stem',
  'correct',
  'explanation',
] as const;

export interface CsvMappingResult {
  /** Candidate record to validate with importedQuestionSchema (undefined when mapping failed). */
  record?: Record<string, unknown>;
  errors: string[];
}

const cell = (row: Record<string, string | undefined>, key: string) => (row[key] ?? '').trim();
const splitList = (s: string, sep = '|') =>
  s
    .split(sep)
    .map((x) => x.trim())
    .filter(Boolean);

function parseBool(s: string): boolean | null {
  const v = s.trim().toLowerCase();
  if (['true', 't', 'yes', 'y', '1'].includes(v)) return true;
  if (['false', 'f', 'no', 'n', '0'].includes(v)) return false;
  return null;
}

function parseNumber(s: string): number | null {
  if (!s.trim()) return null;
  const n = Number(s.trim());
  return Number.isFinite(n) ? n : null;
}

/** Maps a CSV row; type-specific parsing of the `correct` column and options. */
export function mapCsvRow(row: Record<string, string | undefined>): CsvMappingResult {
  const errors: string[] = [];
  const type = cell(row, 'type')
    .toUpperCase()
    .replace(/[\s-]+/g, '_');
  const correct = cell(row, 'correct');
  const options: { key: string; label: string; side?: 'LEFT' | 'RIGHT' }[] = [];
  let answerKey: Record<string, unknown> | undefined;

  for (const key of CSV_OPTION_KEYS) {
    const raw = cell(row, `option${key}`);
    if (!raw) continue;
    if (type === 'MATCH') {
      const m = /^(L|R)\s*:\s*(.+)$/i.exec(raw);
      if (!m) {
        errors.push(`option${key}: MATCH options must look like "L: label" or "R: label"`);
        continue;
      }
      options.push({
        key,
        label: m[2]!.trim(),
        side: m[1]!.toUpperCase() === 'L' ? 'LEFT' : 'RIGHT',
      });
    } else {
      options.push({ key, label: raw });
    }
  }

  if (!correct) errors.push('correct: required');
  else
    switch (type) {
      case 'SINGLE_CHOICE':
        answerKey = { type, correct: correct.toUpperCase() };
        break;
      case 'MULTIPLE_SELECT':
        answerKey = { type, correct: splitList(correct.toUpperCase()), partialCredit: false };
        break;
      case 'TRUE_FALSE': {
        const b = parseBool(correct);
        if (b === null) errors.push('correct: use true or false');
        else answerKey = { type, correct: b };
        break;
      }
      case 'FILL_BLANK':
        answerKey = {
          type,
          blanks: splitList(correct).map((blank) => ({
            accepted: splitList(blank, ';'),
            caseSensitive: false,
          })),
        };
        break;
      case 'NUMERIC': {
        const [valueRaw, tolRaw] = correct.split(/±|\+-|\+\/-/).map((s) => s.trim());
        const value = parseNumber(valueRaw ?? '');
        const tolerance = tolRaw === undefined ? 0 : parseNumber(tolRaw);
        if (value === null)
          errors.push('correct: NUMERIC answers must be a number, e.g. 42 or 3.5±0.1');
        else if (tolerance === null || tolerance < 0)
          errors.push('correct: tolerance must be a non-negative number');
        else {
          const unit = cell(row, 'unit');
          answerKey = { type, value, tolerance, ...(unit ? { unit } : {}) };
        }
        break;
      }
      case 'MATCH': {
        const pairs: Record<string, string> = {};
        for (const p of splitList(correct)) {
          const m = /^([A-Z])\s*=\s*([A-Z])$/i.exec(p);
          if (!m) {
            errors.push(`correct: MATCH pairs must look like "A=D|B=E" (got "${p}")`);
            continue;
          }
          pairs[m[1]!.toUpperCase()] = m[2]!.toUpperCase();
        }
        answerKey = { type, pairs };
        break;
      }
      default:
        errors.push(`type: unknown question type "${cell(row, 'type')}"`);
    }

  if (errors.length) return { errors };

  const record: Record<string, unknown> = {
    type,
    format: cell(row, 'format').toUpperCase() || undefined,
    difficulty: cell(row, 'difficulty').toUpperCase(),
    stem: cell(row, 'stem'),
    options,
    answerKey,
    explanation: cell(row, 'explanation'),
    hint: cell(row, 'hint') || null,
    learningObjective: cell(row, 'learningObjective') || null,
    sourceReference: cell(row, 'sourceReference') || null,
    tags: splitList(cell(row, 'tags')),
    examinationIds: splitList(cell(row, 'examinationIds')),
  };
  const optional: [string, string][] = [
    ['externalId', cell(row, 'externalId')],
    ['topicId', cell(row, 'topicId')],
    ['chapterSlug', cell(row, 'chapterSlug')],
    ['topicSlug', cell(row, 'topicSlug')],
  ];
  for (const [k, v] of optional) if (v) record[k] = v;
  for (const k of ['marks', 'expectedTimeSec'] as const) {
    const raw = cell(row, k);
    if (!raw) continue;
    const n = parseNumber(raw);
    if (n === null) return { errors: [`${k}: must be a number`] };
    record[k] = n;
  }
  return { record, errors: [] };
}
