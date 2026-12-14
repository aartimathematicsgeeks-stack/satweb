/**
 * Mock-test structure editor state and pure helpers (rule descriptions, totals, payload).
 */
import type { AdminExamTemplateDetail } from '@/shared/types';
import { QUESTION_TYPE_LABELS, type Difficulty, type QuestionType } from '@/shared/constants';
import { examStructureInputSchema, type ExamStructureInput } from '@/shared/validation';
import { DIFFICULTY_LABELS, uid } from './format';

export interface RuleForm {
  uid: string;
  id?: string;
  chapterId: string | null;
  topicId: string | null;
  questionId: string | null;
  difficulty: Difficulty | null;
  questionType: QuestionType | null;
  count: number | null;
  marksPerQuestion: number | null;
  negativeMarksPerQuestion: number | null;
  /** Passage-set rule: whole passages to draw, and questions taken from each. */
  passageSets: number | null;
  questionsPerPassage: number | null;
}
export interface SectionForm {
  uid: string;
  id?: string;
  title: string;
  subjectId: string | null;
  instructions: string;
  rules: RuleForm[];
}

export function newRule(partial: Partial<RuleForm> = {}): RuleForm {
  return {
    uid: uid('r'),
    chapterId: null,
    topicId: null,
    questionId: null,
    difficulty: null,
    questionType: null,
    count: 5,
    marksPerQuestion: 1,
    negativeMarksPerQuestion: 0,
    passageSets: null,
    questionsPerPassage: null,
    ...partial,
  };
}

/** A passage-set rule's count is always passages × questions per passage. */
export function withPassageCount(r: RuleForm): RuleForm {
  return r.passageSets && r.questionsPerPassage
    ? { ...r, count: r.passageSets * r.questionsPerPassage }
    : r;
}
export function newSection(title = ''): SectionForm {
  return { uid: uid('s'), title, subjectId: null, instructions: '', rules: [newRule()] };
}

export function structureFromDetail(d: AdminExamTemplateDetail): SectionForm[] {
  return [...d.sections]
    .sort((a, b) => a.order - b.order)
    .map((s) => ({
      uid: uid('s'),
      id: s.id,
      title: s.title,
      subjectId: s.subjectId,
      instructions: s.instructions ?? '',
      rules: s.rules.map((r) => ({
        uid: uid('r'),
        id: r.id,
        chapterId: r.chapterId,
        topicId: r.topicId,
        questionId: r.questionId,
        difficulty: r.difficulty,
        questionType: r.questionType,
        count: r.count,
        marksPerQuestion: r.marksPerQuestion,
        negativeMarksPerQuestion: r.negativeMarksPerQuestion,
        passageSets: r.passageSets ?? null,
        questionsPerPassage: r.questionsPerPassage ?? null,
      })),
    }));
}

export interface RuleLookups {
  chapter?: (id: string) => string | undefined;
  topic?: (id: string) => string | undefined;
  subject?: (id: string) => string | undefined;
}

/** Human description of a rule, e.g. "5 × Medium single choice from Fractions › Halves — 2 marks each, −0.5 for wrong". */
export function describeRule(
  r: Pick<
    RuleForm,
    | 'chapterId'
    | 'topicId'
    | 'questionId'
    | 'difficulty'
    | 'questionType'
    | 'count'
    | 'marksPerQuestion'
    | 'negativeMarksPerQuestion'
  > &
    Partial<Pick<RuleForm, 'passageSets' | 'questionsPerPassage'>>,
  lookups: RuleLookups = {},
): string {
  const count = r.count ?? 0;
  const marks = r.marksPerQuestion ?? 0;
  const neg = r.negativeMarksPerQuestion ?? 0;
  const scoring = `${marks} mark${marks === 1 ? '' : 's'} each${neg > 0 ? `, −${neg} for wrong` : ''}`;
  if (r.questionId) return `Fixed question ${r.questionId.slice(0, 8)}…: ${scoring}`;
  const kind = [
    r.difficulty ? DIFFICULTY_LABELS[r.difficulty] : null,
    r.questionType ? QUESTION_TYPE_LABELS[r.questionType].toLowerCase() : null,
  ]
    .filter(Boolean)
    .join(' ');
  const noun = `${kind ? `${kind} ` : ''}question${count === 1 ? '' : 's'}`;
  const chapter = r.chapterId ? (lookups.chapter?.(r.chapterId) ?? 'selected chapter') : null;
  const topic = r.topicId ? (lookups.topic?.(r.topicId) ?? 'selected topic') : null;
  const scope = topic
    ? ` from ${chapter ? `${chapter} › ` : ''}${topic}`
    : chapter
      ? ` from ${chapter}`
      : ' from the section subject';
  if (r.passageSets && r.questionsPerPassage)
    return `${r.passageSets} passage${r.passageSets === 1 ? '' : 's'} × ${r.questionsPerPassage} ${kind ? `${kind} ` : ''}question${r.questionsPerPassage === 1 ? '' : 's'}${scope}: ${scoring}`;
  return `${count} × ${noun.charAt(0).toUpperCase()}${noun.slice(1)}${scope}: ${scoring}`;
}

export function structureTotals(sections: readonly SectionForm[]) {
  let questions = 0;
  let marks = 0;
  let negative = false;
  for (const s of sections)
    for (const r of s.rules) {
      const c = r.count ?? 0;
      questions += c;
      marks += c * (r.marksPerQuestion ?? 0);
      if ((r.negativeMarksPerQuestion ?? 0) > 0) negative = true;
    }
  return { questions, marks: Math.round(marks * 100) / 100, negative };
}

export function structureToPayload(sections: readonly SectionForm[]): Record<string, unknown> {
  return {
    sections: sections.map((s) => ({
      ...(s.id ? { id: s.id } : {}),
      title: s.title.trim(),
      subjectId: s.subjectId,
      instructions: s.instructions.trim() ? s.instructions.trim() : null,
      rules: s.rules.map((r) => ({
        ...(r.id ? { id: r.id } : {}),
        chapterId: r.questionId ? null : r.chapterId,
        topicId: r.questionId ? null : r.topicId,
        questionId: r.questionId,
        difficulty: r.questionId ? null : r.difficulty,
        questionType: r.questionId ? null : r.questionType,
        count: r.questionId ? 1 : (r.count ?? Number.NaN),
        marksPerQuestion: r.marksPerQuestion ?? Number.NaN,
        negativeMarksPerQuestion: r.negativeMarksPerQuestion ?? 0,
        passageSets: r.questionId ? null : r.passageSets,
        questionsPerPassage: r.questionId ? null : r.questionsPerPassage,
      })),
    })),
  };
}

export interface StructureValidation {
  data: ExamStructureInput | null;
  byUid: Record<string, string[]>;
  problems: string[];
}

export function validateStructure(sections: readonly SectionForm[]): StructureValidation {
  const parsed = examStructureInputSchema.safeParse(structureToPayload(sections));
  if (parsed.success) return { data: parsed.data, byUid: {}, problems: [] };
  const byUid: Record<string, string[]> = {};
  const problems: string[] = [];
  for (const issue of parsed.error.issues) {
    const [, si, field, ri, ruleField] = issue.path;
    const sec = typeof si === 'number' ? sections[si] : undefined;
    let key = '_root';
    let label = 'Structure';
    let msg = issue.message;
    if (/expected number/i.test(msg)) msg = 'Enter a number';
    if (sec) {
      label = `Section ${(si as number) + 1}`;
      key = sec.uid;
      if (field === 'rules' && typeof ri === 'number' && sec.rules[ri]) {
        key = sec.rules[ri].uid;
        label += `, rule ${ri + 1}`;
        if (typeof ruleField === 'string') msg = `${ruleField}: ${msg}`;
      } else if (field === 'rules') msg = 'Add at least one rule';
      else if (field === 'title') msg = 'Title is required';
    } else if (/too small/i.test(msg)) msg = 'Add at least one section';
    (byUid[key] ??= []).push(msg);
    problems.push(`${label}: ${msg}`);
  }
  return { data: null, byUid, problems };
}
