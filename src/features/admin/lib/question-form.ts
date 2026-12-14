/**
 * Pure conversion between the API question shape (options with keys + AnswerKey) and the
 * editor's form state. Options carry a stable `uid` and the answer form references options
 * by uid, so reordering/removing options never corrupts the answer key; option keys
 * (A, B, C…) are derived from order only when building the payload.
 */
import type { AdminQuestionDetail, QuestionAssetDto, QuestionOptionDto } from '@/shared/types';
import type { Difficulty, QuestionFormat, QuestionSource, QuestionType } from '@/shared/constants';
import {
  checkQuestionConsistency,
  updateQuestionSchema,
  type AnswerKey,
  type UpdateQuestionInput,
} from '@/shared/validation';
import { uid } from './format';

export type Side = 'LEFT' | 'RIGHT';

export interface OptionForm {
  uid: string;
  label: string;
  imageUrl: string | null;
  side: Side | null;
}
export interface BlankForm {
  uid: string;
  accepted: string[];
  caseSensitive: boolean;
}
export interface AnswerForm {
  /** SINGLE_CHOICE: option uid. */
  single: string | null;
  /** MULTIPLE_SELECT: option uids. */
  multiple: string[];
  partialCredit: boolean;
  trueFalse: boolean | null;
  blanks: BlankForm[];
  numericValue: string;
  numericTolerance: string;
  numericUnit: string;
  /** MATCH: left option uid → right option uid. */
  pairs: Record<string, string>;
}
export interface AssetForm {
  uid: string;
  assetId?: string;
  url: string;
  alt: string;
  role: 'STEM' | 'EXPLANATION';
}
export interface QuestionFormValues {
  gradeId: string | null;
  subjectId: string | null;
  chapterId: string | null;
  topicId: string | null;
  conceptId: string | null;
  type: QuestionType;
  format: QuestionFormat;
  difficulty: Difficulty;
  stem: string;
  options: OptionForm[];
  answer: AnswerForm;
  explanation: string;
  hint: string;
  marks: number | null;
  expectedTimeSec: number | null;
  learningObjective: string;
  source: QuestionSource;
  sourceReference: string;
  tags: string[];
  examinationIds: string[];
  assets: AssetForm[];
  changeNote: string;
  /** Passage set: the reading passage (immutable; a fix is a new passage) and the position in it. */
  passageId: string | null;
  passageOrder: number | null;
}

export const OPTION_TYPES: readonly QuestionType[] = ['SINGLE_CHOICE', 'MULTIPLE_SELECT', 'MATCH'];
export const usesOptions = (t: QuestionType) => OPTION_TYPES.includes(t);

export function keyForIndex(i: number): string {
  return String.fromCharCode(65 + i);
}

export function newOption(side: Side | null = null, label = ''): OptionForm {
  return { uid: uid('o'), label, imageUrl: null, side };
}
export function newBlank(): BlankForm {
  return { uid: uid('b'), accepted: [], caseSensitive: false };
}

export function emptyAnswerForm(): AnswerForm {
  return {
    single: null,
    multiple: [],
    partialCredit: false,
    trueFalse: null,
    blanks: [newBlank()],
    numericValue: '',
    numericTolerance: '0',
    numericUnit: '',
    pairs: {},
  };
}

export function defaultQuestionForm(
  overrides: Partial<QuestionFormValues> = {},
): QuestionFormValues {
  return {
    gradeId: null,
    subjectId: null,
    chapterId: null,
    topicId: null,
    conceptId: null,
    type: 'SINGLE_CHOICE',
    format: 'TEXT',
    difficulty: 'MEDIUM',
    stem: '',
    options: [newOption(), newOption(), newOption(), newOption()],
    answer: emptyAnswerForm(),
    explanation: '',
    hint: '',
    marks: 1,
    expectedTimeSec: 60,
    learningObjective: '',
    source: 'ORIGINAL',
    sourceReference: '',
    tags: [],
    examinationIds: [],
    assets: [],
    changeNote: '',
    passageId: null,
    passageOrder: null,
    ...overrides,
  };
}

/** Options in payload order with their derived keys. MATCH: all LEFT options first, then RIGHT. */
export function keyedOptions(
  options: readonly OptionForm[],
  type: QuestionType,
): (OptionForm & { key: string })[] {
  if (type === 'MATCH') {
    const left = options.filter((o) => o.side !== 'RIGHT');
    const right = options.filter((o) => o.side === 'RIGHT');
    return [...left, ...right].map((o, i) => ({
      ...o,
      side: i < left.length ? 'LEFT' : 'RIGHT',
      key: keyForIndex(i),
    }));
  }
  return options.map((o, i) => ({ ...o, side: null, key: keyForIndex(i) }));
}

export function optionKeyMap(
  options: readonly OptionForm[],
  type: QuestionType,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const o of keyedOptions(options, type)) out[o.uid] = o.key;
  return out;
}

/** Makes options suitable for a newly selected type (MATCH needs sides). */
export function normalizeOptionsForType(
  options: readonly OptionForm[],
  type: QuestionType,
): OptionForm[] {
  if (type === 'MATCH') {
    const list =
      options.length >= 4
        ? [...options]
        : [...options, ...Array.from({ length: 4 - options.length }, () => newOption())];
    if (list.some((o) => o.side === 'LEFT') && list.some((o) => o.side === 'RIGHT')) return list;
    const half = Math.ceil(list.length / 2);
    return list.map((o, i) => ({ ...o, side: i < half ? 'LEFT' : 'RIGHT' }));
  }
  if (usesOptions(type) && options.length < 2)
    return [...options, ...Array.from({ length: 2 - options.length }, () => newOption())];
  return [...options];
}

// ---------------------------------------------------------------------------- AnswerKey ↔ form
/** Converts a stored answer key to form state. `keyToUid` maps option keys to option uids. */
export function answerKeyToForm(key: AnswerKey, keyToUid: Record<string, string>): AnswerForm {
  const base = emptyAnswerForm();
  const u = (k: string) => keyToUid[k];
  switch (key.type) {
    case 'SINGLE_CHOICE':
      return { ...base, single: u(key.correct) ?? null };
    case 'MULTIPLE_SELECT':
      return {
        ...base,
        multiple: key.correct.map(u).filter((x): x is string => !!x),
        partialCredit: key.partialCredit,
      };
    case 'TRUE_FALSE':
      return { ...base, trueFalse: key.correct };
    case 'FILL_BLANK':
      return {
        ...base,
        blanks: key.blanks.map((b) => ({
          uid: uid('b'),
          accepted: [...b.accepted],
          caseSensitive: b.caseSensitive,
        })),
      };
    case 'NUMERIC':
      return {
        ...base,
        numericValue: String(key.value),
        numericTolerance: String(key.tolerance),
        numericUnit: key.unit ?? '',
      };
    case 'MATCH': {
      const pairs: Record<string, string> = {};
      for (const [l, r] of Object.entries(key.pairs)) {
        const lu = u(l);
        const ru = u(r);
        if (lu && ru) pairs[lu] = ru;
      }
      return { ...base, pairs };
    }
  }
}

function parseNumber(s: string): number | null {
  const t = s.trim().replace(/\s+/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** Builds the API answer key from form state; returns friendly problems instead of throwing. */
export function buildAnswerKey(
  type: QuestionType,
  answer: AnswerForm,
  options: readonly OptionForm[],
): { answerKey: AnswerKey | null; errors: string[] } {
  const keys = optionKeyMap(options, type);
  const errors: string[] = [];
  switch (type) {
    case 'SINGLE_CHOICE': {
      const k = answer.single ? keys[answer.single] : undefined;
      if (!k) return { answerKey: null, errors: ['Choose the correct option'] };
      return { answerKey: { type, correct: k }, errors };
    }
    case 'MULTIPLE_SELECT': {
      const correct = answer.multiple
        .map((x) => keys[x])
        .filter((x): x is string => !!x)
        .sort();
      if (!correct.length)
        return { answerKey: null, errors: ['Select at least one correct option'] };
      return { answerKey: { type, correct, partialCredit: answer.partialCredit }, errors };
    }
    case 'TRUE_FALSE':
      if (answer.trueFalse === null)
        return { answerKey: null, errors: ['Choose whether the statement is true or false'] };
      return { answerKey: { type, correct: answer.trueFalse }, errors };
    case 'FILL_BLANK': {
      if (!answer.blanks.length) return { answerKey: null, errors: ['Add at least one blank'] };
      const blanks = answer.blanks.map((b, i) => {
        const accepted = b.accepted.map((a) => a.trim()).filter(Boolean);
        if (!accepted.length) errors.push(`Blank ${i + 1} needs at least one accepted answer`);
        return { accepted, caseSensitive: b.caseSensitive };
      });
      return { answerKey: errors.length ? null : { type, blanks }, errors };
    }
    case 'NUMERIC': {
      const value = parseNumber(answer.numericValue);
      const tolerance = answer.numericTolerance.trim() ? parseNumber(answer.numericTolerance) : 0;
      if (value === null) errors.push('Enter the correct numeric value');
      if (tolerance === null || tolerance < 0) errors.push('Tolerance must be a number ≥ 0');
      if (errors.length || value === null || tolerance === null) return { answerKey: null, errors };
      const unit = answer.numericUnit.trim();
      return { answerKey: { type, value, tolerance, ...(unit ? { unit } : {}) }, errors };
    }
    case 'MATCH': {
      const pairs: Record<string, string> = {};
      const keyed = keyedOptions(options, type);
      for (const left of keyed.filter((o) => o.side === 'LEFT')) {
        const right = answer.pairs[left.uid];
        const rk = right ? keys[right] : undefined;
        if (rk && keyed.find((o) => o.uid === right)?.side === 'RIGHT') pairs[left.key] = rk;
      }
      return { answerKey: { type, pairs }, errors };
    }
  }
}

// ---------------------------------------------------------------------------- detail → form
export function optionsToForm(options: readonly QuestionOptionDto[]): {
  options: OptionForm[];
  keyToUid: Record<string, string>;
} {
  const keyToUid: Record<string, string> = {};
  const list = options.map((o) => {
    const f: OptionForm = { uid: uid('o'), label: o.label, imageUrl: o.imageUrl, side: o.side };
    keyToUid[o.key] = f.uid;
    return f;
  });
  return { options: list, keyToUid };
}

export function assetsToForm(assets: readonly QuestionAssetDto[]): AssetForm[] {
  return assets.map((a) => ({ uid: uid('a'), url: a.url, alt: a.alt, role: a.role }));
}

export function questionFormFromDetail(d: AdminQuestionDetail): QuestionFormValues {
  const v = d.current;
  const { options, keyToUid } = optionsToForm(v.options);
  return defaultQuestionForm({
    gradeId: d.grade.id,
    subjectId: d.subject.id,
    chapterId: d.chapter.id,
    topicId: d.topicId,
    conceptId: d.conceptId,
    type: v.type,
    format: v.format,
    difficulty: v.difficulty,
    stem: v.stem,
    options: usesOptions(v.type) ? options : [],
    answer: answerKeyToForm(v.answerKey, keyToUid),
    explanation: v.explanation,
    hint: v.hint ?? '',
    marks: v.marks,
    expectedTimeSec: v.expectedTimeSec,
    learningObjective: v.learningObjective ?? '',
    source: d.source,
    sourceReference: d.sourceReference ?? '',
    tags: [...d.tags],
    examinationIds: [...d.examinationIds],
    assets: assetsToForm(v.assets),
    changeNote: '',
    passageId: v.passage?.id ?? null,
    passageOrder: v.passage ? (v.passageOrder ?? null) : null,
  });
}

// ---------------------------------------------------------------------------- form → payload + validation
export type QuestionFieldKey =
  | 'topicId'
  | 'type'
  | 'format'
  | 'difficulty'
  | 'stem'
  | 'options'
  | 'answer'
  | 'explanation'
  | 'hint'
  | 'marks'
  | 'expectedTimeSec'
  | 'learningObjective'
  | 'sourceReference'
  | 'tags'
  | 'assets'
  | 'examinationIds'
  | 'changeNote'
  | 'passage';

const FIELD_FOR_PATH: Record<string, QuestionFieldKey> = {
  topicId: 'topicId',
  conceptId: 'topicId',
  type: 'type',
  format: 'format',
  difficulty: 'difficulty',
  stem: 'stem',
  options: 'options',
  answerKey: 'answer',
  explanation: 'explanation',
  hint: 'hint',
  marks: 'marks',
  expectedTimeSec: 'expectedTimeSec',
  learningObjective: 'learningObjective',
  sourceReference: 'sourceReference',
  source: 'sourceReference',
  tags: 'tags',
  assets: 'assets',
  examinationIds: 'examinationIds',
  changeNote: 'changeNote',
  passageId: 'passage',
  passageOrder: 'passage',
};

const FIELD_LABEL: Record<QuestionFieldKey, string> = {
  topicId: 'Topic',
  type: 'Type',
  format: 'Format',
  difficulty: 'Difficulty',
  stem: 'Question text',
  options: 'Options',
  answer: 'Answer key',
  explanation: 'Explanation',
  hint: 'Hint',
  marks: 'Marks',
  expectedTimeSec: 'Expected time',
  learningObjective: 'Learning objective',
  sourceReference: 'Source reference',
  tags: 'Tags',
  assets: 'Images',
  examinationIds: 'Examinations',
  changeNote: 'Change note',
  passage: 'Reading passage',
};
export const questionFieldLabel = (k: QuestionFieldKey) => FIELD_LABEL[k];
/** Maps an API/schema error path (e.g. "answerKey.pairs" or "options.1.label") to an editor field. */
export function fieldForPath(path: string): QuestionFieldKey {
  return FIELD_FOR_PATH[path.split('.')[0] ?? ''] ?? 'answer';
}

function friendly(message: string, field: QuestionFieldKey, path: readonly PropertyKey[]): string {
  if (/expected number/i.test(message)) return 'Enter a number';
  if (/expected string, received null|Too small: expected string to have >=1/i.test(message))
    return 'Required';
  if (field === 'topicId' && /uuid|expected string/i.test(message)) return 'Choose a topic';
  if (field === 'options' && typeof path[1] === 'number')
    return `Option ${keyForIndex(path[1])}: ${message}`;
  if (field === 'assets' && path[2] === 'alt') return 'Every image needs alt text';
  return message;
}

/** The raw payload (unvalidated) for create/update. */
export function buildQuestionPayload(values: QuestionFormValues): {
  payload: Record<string, unknown>;
  answerErrors: string[];
} {
  const { answerKey, errors } = buildAnswerKey(values.type, values.answer, values.options);
  const options = usesOptions(values.type)
    ? keyedOptions(values.options, values.type).map((o) => ({
        key: o.key,
        label: o.label.trim(),
        imageUrl: o.imageUrl,
        side: values.type === 'MATCH' ? o.side : null,
      }))
    : [];
  const payload: Record<string, unknown> = {
    type: values.type,
    format: values.format,
    topicId: values.topicId ?? '',
    conceptId: values.conceptId,
    difficulty: values.difficulty,
    stem: values.stem,
    options,
    answerKey: answerKey ?? undefined,
    explanation: values.explanation,
    hint: values.hint.trim() ? values.hint.trim() : null,
    marks: values.marks ?? Number.NaN,
    expectedTimeSec: values.expectedTimeSec ?? Number.NaN,
    learningObjective: values.learningObjective.trim() ? values.learningObjective.trim() : null,
    source: values.source,
    sourceReference: values.sourceReference.trim() ? values.sourceReference.trim() : null,
    tags: values.tags,
    assets: values.assets.map((a) => ({
      ...(a.assetId ? { assetId: a.assetId } : {}),
      url: a.url,
      alt: a.alt.trim(),
      role: a.role,
    })),
    examinationIds: values.examinationIds,
    passageId: values.passageId,
    passageOrder: values.passageId ? values.passageOrder : null,
  };
  if (values.changeNote.trim()) payload.changeNote = values.changeNote.trim();
  return { payload, answerErrors: errors };
}

export interface QuestionValidation {
  data: UpdateQuestionInput | null;
  errors: Partial<Record<QuestionFieldKey, string>>;
  /** Flat list for the summary banner. */
  problems: string[];
}

/** Validates with the shared schema (+ checkQuestionConsistency, which the schema runs). */
export function validateQuestionForm(values: QuestionFormValues): QuestionValidation {
  const { payload, answerErrors } = buildQuestionPayload(values);
  const errors: Partial<Record<QuestionFieldKey, string>> = {};
  const problems: string[] = [];
  const add = (field: QuestionFieldKey, message: string) => {
    if (!errors[field]) errors[field] = message;
    const line = `${FIELD_LABEL[field]}: ${message}`;
    if (!problems.includes(line)) problems.push(line);
  };
  for (const e of answerErrors) add('answer', e);
  const parsed = updateQuestionSchema.safeParse(payload);
  if (parsed.success && !answerErrors.length)
    return { data: parsed.data, errors: {}, problems: [] };
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const head = String(issue.path[0] ?? 'answerKey');
      const field = FIELD_FOR_PATH[head] ?? 'answer';
      // A missing answerKey is already explained by answerErrors.
      if (
        field === 'answer' &&
        answerErrors.length &&
        issue.path.length <= 1 &&
        payload.answerKey === undefined
      )
        continue;
      add(field, friendly(issue.message, field, issue.path));
    }
  }
  return { data: null, errors, problems };
}

/** Consistency problems only (cheap live check for the answer-key panel). */
export function liveConsistency(values: QuestionFormValues): string[] {
  const { answerKey } = buildAnswerKey(values.type, values.answer, values.options);
  if (!answerKey) return [];
  const options = usesOptions(values.type) ? keyedOptions(values.options, values.type) : [];
  return checkQuestionConsistency({ type: values.type, options, answerKey });
}
