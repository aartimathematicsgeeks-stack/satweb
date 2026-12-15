/**
 * Zod schemas shared by the API (authoritative validation via ZodValidationPipe)
 * and the clients (form validation). Types are inferred from the schemas.
 */
import { z } from 'zod';
import { THREE_DECIMAL_CURRENCIES } from '@/shared/billing/promo';
import { GIFT, GIFT_MONTHS, GIFT_THEMES } from '@/shared/billing/gift';
import { checkPhone, E164, PHONE_MESSAGES } from '@/shared/phone';
import {
  ACTIVITY_TYPES,
  ASSESSMENT,
  ASSIGNMENT_KINDS,
  ASSIGNMENT_LIMITS,
  ASSIGNMENT_SELECTIONS,
  AVATARS,
  CONSENT_TYPES,
  CONTENT_STATUSES,
  DIFFICULTIES,
  FEATURE_KEYS,
  LESSON_SECTION_KINDS,
  PRACTICE_MAX_QUESTIONS,
  PRACTICE_MODES,
  QUESTION_FORMATS,
  QUESTION_SOURCES,
  QUESTION_TYPES,
  ROLE_CODES,
  BillingInterval,
  PausePolicy,
  UserStatus,
  PRACTICE_LEVELS,
} from '@/shared/constants';

export { z };

const id = z.uuid();
const trimmed = (min = 1, max = 200) => z.string().trim().min(min).max(max);
const richText = (max = 10_000) => z.string().trim().min(1).max(max);
const optionalId = id.optional().nullable();

// ---------------------------------------------------------------------------
// Common
// ---------------------------------------------------------------------------
export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  /** `field:asc` or `field:desc` */
  sort: z
    .string()
    .regex(/^[a-zA-Z]+:(asc|desc)$/)
    .optional(),
  q: z.string().trim().max(200).optional(),
});
export type PaginationQuery = z.infer<typeof paginationQuerySchema>;

export const idParamSchema = z.object({ id });

// ---------------------------------------------------------------------------
// Account & auth
// ---------------------------------------------------------------------------
export const passwordSchema = z
  .string()
  .min(10, 'Use at least 10 characters')
  .max(128)
  .regex(/[A-Za-z]/, 'Include a letter')
  .regex(/[0-9]/, 'Include a number');

/** A mobile number as the API takes it: E.164, e.g. "+919876543210". */
export const phoneSchema = z.string().trim().regex(E164, 'Enter a valid mobile number');

/** A phone field on a form: the chosen country code and the number as typed. */
export const phoneInputSchema = z.object({ country: z.string(), number: z.string() });
export type PhoneInput = z.infer<typeof phoneInputSchema>;

/** Optional on the form: a blank number is fine, a malformed one is not. */
export const optionalPhoneInputSchema = phoneInputSchema.superRefine((v, ctx) => {
  if (!v.number.replace(/\D/g, '')) return;
  const r = checkPhone(v.country, v.number);
  if (!r.ok) ctx.addIssue({ code: 'custom', message: PHONE_MESSAGES[r.problem] });
});

/** Required on the form. */
export const requiredPhoneInputSchema = phoneInputSchema.superRefine((v, ctx) => {
  const r = checkPhone(v.country, v.number);
  if (!r.ok) ctx.addIssue({ code: 'custom', message: PHONE_MESSAGES[r.problem] });
});

/** Client-side form for parent registration (the Supabase sign-up uses email + password). */
export const parentRegistrationFormSchema = z.object({
  name: trimmed(2, 80),
  email: z.email().max(254),
  password: passwordSchema,
  countryCode: z.string().length(2),
  /** Optional mobile number; the country code is preselected from the visitor's IP. */
  phone: optionalPhoneInputSchema.default({ country: '', number: '' }),
  acceptTerms: z.literal(true, { error: 'You must accept the terms' }),
  acceptPrivacy: z.literal(true, { error: 'You must accept the privacy policy' }),
  acceptChildDataProcessing: z.literal(true, {
    error: 'Consent is required to create study profiles for your student',
  }),
});
export type ParentRegistrationForm = z.infer<typeof parentRegistrationFormSchema>;

export const loginFormSchema = z.object({
  email: z.email(),
  password: z.string().min(1, 'Enter your password'),
});
export type LoginForm = z.infer<typeof loginFormSchema>;

/** POST /account/parent-onboarding — completes the profile after Supabase sign-up. Idempotent. */
export const parentOnboardingSchema = z.object({
  name: trimmed(2, 80),
  countryCode: z.string().length(2).toUpperCase(),
  /** Optional mobile number (E.164). Omitted = keep any number already saved. */
  phone: phoneSchema.optional(),
  consentVersion: z.string().min(1),
  acceptTerms: z.literal(true),
  acceptPrivacy: z.literal(true),
  acceptChildDataProcessing: z.literal(true),
  productEmails: z.boolean().default(false),
  /** /invite/<token>: the SATGenius invitation this sign-up came from (checked against the email). */
  inviteToken: z
    .string()
    .regex(/^[A-Za-z0-9_-]{20,64}$/)
    .optional(),
});
export type ParentOnboardingInput = z.infer<typeof parentOnboardingSchema>;

export const updateMeSchema = z.object({
  name: trimmed(2, 80).optional(),
  /** Mobile number (E.164); null removes it. */
  phone: phoneSchema.nullable().optional(),
  preferredLanguage: z.string().min(2).max(10).optional(),
  /** Parent email preferences (badge emails, weekly summary). */
  emailAchievements: z.boolean().optional(),
  emailWeeklySummary: z.boolean().optional(),
});
export type UpdateMeInput = z.infer<typeof updateMeSchema>;

export const studentSessionSchema = z.object({ studentId: id });
export type StudentSessionInput = z.infer<typeof studentSessionSchema>;

export const consentUpdateSchema = z.object({
  type: z.enum(CONSENT_TYPES),
  granted: z.boolean(),
});
export type ConsentUpdateInput = z.infer<typeof consentUpdateSchema>;

export const accountDeletionSchema = z.object({
  confirm: z.literal('DELETE'),
  reason: z.string().max(500).optional(),
});
export type AccountDeletionInput = z.infer<typeof accountDeletionSchema>;

// ---------------------------------------------------------------------------
// Students
// ---------------------------------------------------------------------------
const studentShape = {
  displayName: trimmed(1, 40),
  avatar: z.enum(AVATARS),
  gradeId: id,
  countryId: id,
  curriculumId: id,
  examinationIds: z.array(id).max(10),
  interests: z.array(z.string().max(30)).max(10),
  dailyGoalMinutes: z.number().int().min(5).max(120),
  aiTutorEnabled: z.boolean(),
  lessonVideosEnabled: z.boolean(),
  practiceLevel: z.enum(PRACTICE_LEVELS),
  /** Total SAT score goal (400–1600, multiple of 10); null clears it. */
  targetScore: z
    .number()
    .int()
    .min(400)
    .max(1600)
    .refine((n) => n % 10 === 0, 'Use a multiple of 10')
    .nullable(),
  /** Next official SAT date (YYYY-MM-DD); null clears it. */
  testDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD')
    .nullable(),
};
export const createStudentSchema = z.object({
  ...studentShape,
  examinationIds: studentShape.examinationIds.default([]),
  interests: studentShape.interests.default([]),
  dailyGoalMinutes: studentShape.dailyGoalMinutes.default(20),
  aiTutorEnabled: studentShape.aiTutorEnabled.default(false),
  lessonVideosEnabled: studentShape.lessonVideosEnabled.default(true),
  practiceLevel: studentShape.practiceLevel.default('STANDARD'),
  targetScore: studentShape.targetScore.default(null),
  testDate: studentShape.testDate.default(null),
});
export type CreateStudentInput = z.infer<typeof createStudentSchema>;
/** PATCH: only the keys sent are validated/returned — no defaults are re-applied. */
export const updateStudentSchema = z.object(studentShape).partial();
export type UpdateStudentInput = z.infer<typeof updateStudentSchema>;

/**
 * Public storage objects are served through this app's domain (see next.config rewrites), so
 * stored image URLs are site-relative: `/storage/v1/object/public/<bucket>/<key>`.
 */
export const PUBLIC_STORAGE_PATH = '/storage/v1/object/public/';
/** Built-in question figures shipped with the app under public/figures. */
export const BUILT_IN_FIGURE_PATH = /^\/figures\/[a-z0-9/-]+\.svg$/;
/** An absolute URL, a same-site public storage path, or a built-in figure. */
export const imageUrlSchema = z
  .string()
  .trim()
  .refine(
    (v) =>
      v.startsWith(PUBLIC_STORAGE_PATH) ||
      BUILT_IN_FIGURE_PATH.test(v) ||
      z.string().url().safeParse(v).success,
    'Enter a valid image URL',
  );

// ---------------------------------------------------------------------------
// Rich content: lesson blocks
// ---------------------------------------------------------------------------
export const lessonBlockSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('heading'), text: trimmed(1, 200) }),
  z.object({ type: z.literal('paragraph'), text: richText() }),
  z.object({ type: z.literal('math'), latex: trimmed(1, 2000) }),
  z.object({
    type: z.literal('image'),
    assetId: id.optional(),
    url: imageUrlSchema,
    alt: trimmed(1, 300),
    caption: z.string().max(300).optional(),
  }),
  z.object({
    type: z.literal('callout'),
    variant: z.enum(['tip', 'remember', 'warning', 'fun-fact']),
    text: richText(2000),
  }),
  z.object({
    type: z.literal('list'),
    ordered: z.boolean().default(false),
    items: z.array(richText(1000)).min(1).max(30),
  }),
  z.object({
    type: z.literal('table'),
    headers: z.array(z.string().max(100)).min(1).max(8),
    rows: z
      .array(z.array(z.string().max(300)))
      .min(1)
      .max(30),
  }),
  z.object({
    type: z.literal('example'),
    title: trimmed(1, 200),
    problem: richText(2000),
    steps: z.array(richText(1000)).min(1).max(15),
    answer: richText(500),
  }),
  z.object({ type: z.literal('reveal'), prompt: richText(1000), reveal: richText(2000) }),
  z.object({ type: z.literal('question'), questionId: id }),
  z.object({ type: z.literal('divider') }),
]);
export type LessonBlock = z.infer<typeof lessonBlockSchema>;

export const lessonSectionInputSchema = z.object({
  id: id.optional(),
  kind: z.enum(LESSON_SECTION_KINDS),
  title: trimmed(1, 200),
  blocks: z.array(lessonBlockSchema).min(1).max(60),
});
export type LessonSectionInput = z.infer<typeof lessonSectionInputSchema>;

// ---------------------------------------------------------------------------
// Questions: answer keys and student responses (discriminated by question type)
// ---------------------------------------------------------------------------
export const optionKeySchema = z.string().regex(/^[A-Z][0-9]?$/, 'Option keys look like A, B, C…');

export const answerKeySchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('SINGLE_CHOICE'), correct: optionKeySchema }),
  z.object({
    type: z.literal('MULTIPLE_SELECT'),
    correct: z.array(optionKeySchema).min(1),
    /** If true, partially-correct selections earn proportional marks (no negative). */
    partialCredit: z.boolean().default(false),
  }),
  z.object({ type: z.literal('TRUE_FALSE'), correct: z.boolean() }),
  z.object({
    type: z.literal('FILL_BLANK'),
    blanks: z
      .array(
        z.object({
          accepted: z.array(z.string().trim().min(1).max(100)).min(1),
          caseSensitive: z.boolean().default(false),
        }),
      )
      .min(1)
      .max(10),
  }),
  z.object({
    type: z.literal('NUMERIC'),
    value: z.number().finite(),
    tolerance: z.number().min(0).default(0),
    unit: z.string().max(20).optional(),
  }),
  z.object({
    type: z.literal('MATCH'),
    /** left option key → right option key */
    pairs: z.record(optionKeySchema, optionKeySchema),
  }),
]);
export type AnswerKey = z.infer<typeof answerKeySchema>;

export const responseSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('SINGLE_CHOICE'), optionKey: optionKeySchema }),
  z.object({ type: z.literal('MULTIPLE_SELECT'), optionKeys: z.array(optionKeySchema).max(10) }),
  z.object({ type: z.literal('TRUE_FALSE'), value: z.boolean() }),
  z.object({ type: z.literal('FILL_BLANK'), values: z.array(z.string().max(100)).max(10) }),
  z.object({ type: z.literal('NUMERIC'), value: z.string().trim().max(40) }),
  z.object({ type: z.literal('MATCH'), pairs: z.record(optionKeySchema, optionKeySchema) }),
]);
export type QuestionResponse = z.infer<typeof responseSchema>;

export const questionOptionInputSchema = z.object({
  key: optionKeySchema,
  label: z.string().trim().max(1000),
  imageUrl: imageUrlSchema.optional().nullable(),
  /** Only for MATCH questions. */
  side: z.enum(['LEFT', 'RIGHT']).optional().nullable(),
});
export type QuestionOptionInput = z.infer<typeof questionOptionInputSchema>;

export const questionAssetInputSchema = z.object({
  assetId: id.optional(),
  url: imageUrlSchema,
  alt: trimmed(1, 300),
  role: z.enum(['STEM', 'EXPLANATION']).default('STEM'),
});

const questionContentShape = {
  type: z.enum(QUESTION_TYPES),
  format: z.enum(QUESTION_FORMATS).default('TEXT'),
  topicId: id,
  conceptId: optionalId,
  difficulty: z.enum(DIFFICULTIES),
  stem: richText(5000),
  options: z.array(questionOptionInputSchema).max(12).default([]),
  answerKey: answerKeySchema,
  explanation: richText(5000),
  hint: z.string().trim().max(1000).optional().nullable(),
  marks: z.number().min(0).max(100).default(1),
  expectedTimeSec: z.number().int().min(5).max(3600).default(60),
  learningObjective: z.string().trim().max(300).optional().nullable(),
  source: z.enum(QUESTION_SOURCES).default('ORIGINAL'),
  sourceReference: z.string().max(300).optional().nullable(),
  tags: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
  assets: z.array(questionAssetInputSchema).max(6).default([]),
  examinationIds: z.array(id).max(20).default([]),
  /** Reading passage this question belongs to (passage set); see passageInputSchema. */
  passageId: optionalId,
  /** 1-based position inside the passage set. Only with passageId. */
  passageOrder: z.number().int().min(1).max(50).optional().nullable(),
};

/**
 * Cross-field validation shared by create, update and import.
 * Returns a list of human-readable problems (empty if consistent).
 */
export function checkQuestionConsistency(q: {
  type: string;
  options: { key: string; side?: 'LEFT' | 'RIGHT' | null }[];
  answerKey: AnswerKey;
}): string[] {
  const problems: string[] = [];
  if (q.answerKey.type !== q.type) problems.push('answerKey.type must match the question type');
  const keys = q.options.map((o) => o.key);
  if (new Set(keys).size !== keys.length) problems.push('Option keys must be unique');
  const ak = q.answerKey;
  switch (ak.type) {
    case 'SINGLE_CHOICE':
      if (q.options.length < 2) problems.push('Single-choice questions need at least 2 options');
      if (!keys.includes(ak.correct))
        problems.push(`Correct option ${ak.correct} is not an option`);
      break;
    case 'MULTIPLE_SELECT':
      if (q.options.length < 2) problems.push('Multiple-select questions need at least 2 options');
      for (const k of ak.correct)
        if (!keys.includes(k)) problems.push(`Correct option ${k} is not an option`);
      break;
    case 'TRUE_FALSE':
      if (q.options.length > 0) problems.push('True/false questions must not define options');
      break;
    case 'FILL_BLANK':
    case 'NUMERIC':
      if (q.options.length > 0) problems.push(`${ak.type} questions must not define options`);
      break;
    case 'MATCH': {
      const left = q.options.filter((o) => o.side === 'LEFT').map((o) => o.key);
      const right = q.options.filter((o) => o.side === 'RIGHT').map((o) => o.key);
      if (left.length < 2 || right.length < 2)
        problems.push('Match questions need at least 2 LEFT and 2 RIGHT options');
      for (const [l, r] of Object.entries(ak.pairs)) {
        if (!left.includes(l)) problems.push(`Pair key ${l} is not a LEFT option`);
        if (!right.includes(r)) problems.push(`Pair value ${r} is not a RIGHT option`);
      }
      if (left.some((l) => !(l in ak.pairs))) problems.push('Every LEFT option needs a pair');
      break;
    }
  }
  return problems;
}

const withConsistency = <T extends z.ZodType<Parameters<typeof checkQuestionConsistency>[0]>>(
  s: T,
) =>
  s.superRefine((q, ctx) => {
    for (const message of checkQuestionConsistency(q))
      ctx.addIssue({ code: 'custom', message, path: ['answerKey'] });
  });

export const createQuestionSchema = withConsistency(z.object(questionContentShape));
export type CreateQuestionInput = z.infer<typeof createQuestionSchema>;
/** Updates always send the full content; editing a published question creates a new version. */
export const updateQuestionSchema = withConsistency(
  z.object({ ...questionContentShape, changeNote: z.string().max(300).optional() }),
);
export type UpdateQuestionInput = z.infer<typeof updateQuestionSchema>;

/** A reading passage (passage sets). Passages are immutable: an edit creates a new passage. */
export const passageInputSchema = z.object({
  title: trimmed(1, 200),
  /** Same light markup as question stems. */
  body: richText(10_000),
  source: z.string().trim().max(300).optional().nullable(),
});
export type PassageInput = z.infer<typeof passageInputSchema>;
export const passageListQuerySchema = paginationQuerySchema.extend({
  q: z.string().trim().max(200).optional(),
});
export type PassageListQuery = z.infer<typeof passageListQuerySchema>;

export const questionListQuerySchema = paginationQuerySchema.extend({
  status: z.enum(CONTENT_STATUSES).optional(),
  type: z.enum(QUESTION_TYPES).optional(),
  difficulty: z.enum(DIFFICULTIES).optional(),
  source: z.enum(QUESTION_SOURCES).optional(),
  subjectId: id.optional(),
  gradeId: id.optional(),
  chapterId: id.optional(),
  topicId: id.optional(),
});
export type QuestionListQuery = z.infer<typeof questionListQuerySchema>;

export const contentTransitionSchema = z.object({
  to: z.enum(CONTENT_STATUSES),
  comment: z.string().trim().max(1000).optional(),
});
export type ContentTransitionInput = z.infer<typeof contentTransitionSchema>;

// ---------------------------------------------------------------------------
// Bulk import
// ---------------------------------------------------------------------------
export const questionImportSchema = z.object({
  format: z.enum(['csv', 'json']),
  fileName: trimmed(1, 200),
  /** Raw file text. CSV columns are documented in docs/api-documentation.md. */
  content: z.string().min(1).max(5_000_000),
  dryRun: z.boolean().default(true),
});
export type QuestionImportInput = z.infer<typeof questionImportSchema>;

/** One record in a JSON import file (also what each CSV row is mapped to). */
export const importedQuestionSchema = z.object({
  ...questionContentShape,
  topicId: id.optional(),
  /** Alternative to topicId: resolve by codes. */
  topicSlug: z.string().optional(),
  chapterSlug: z.string().optional(),
  externalId: z.string().max(100).optional(),
});
export type ImportedQuestion = z.infer<typeof importedQuestionSchema>;

// ---------------------------------------------------------------------------
// Academic configuration (admin CRUD)
// ---------------------------------------------------------------------------
export const countryInputSchema = z.object({
  code: z.string().length(2).toUpperCase(),
  name: trimmed(2, 80),
  currency: z.string().length(3).toUpperCase(),
  defaultLocale: z.string().min(2).max(10),
  gradeLabel: trimmed(1, 20).default('Grade'),
  isActive: z.boolean().default(true),
});
export const curriculumInputSchema = z.object({
  countryId: id,
  code: trimmed(2, 40),
  name: trimmed(2, 120),
  description: z.string().max(2000).optional().nullable(),
  isActive: z.boolean().default(true),
});
export const examinationProviderInputSchema = z.object({
  countryId: optionalId,
  code: trimmed(2, 40),
  name: trimmed(2, 120),
  website: z.string().url().optional().nullable(),
  description: z.string().max(2000).optional().nullable(),
  isActive: z.boolean().default(true),
});
export const examinationInputSchema = z.object({
  providerId: id,
  subjectId: optionalId,
  code: trimmed(2, 40),
  name: trimmed(2, 120),
  description: z.string().max(2000).optional().nullable(),
  gradeIds: z.array(id).default([]),
  isActive: z.boolean().default(true),
});
export const gradeInputSchema = z.object({
  level: z.number().int().min(1).max(12),
  name: trimmed(1, 40),
  isActive: z.boolean().default(true),
});
export const subjectInputSchema = z.object({
  code: trimmed(2, 40),
  name: trimmed(2, 80),
  description: z.string().max(1000).optional().nullable(),
  icon: z.string().max(40).default('book'),
  color: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .default('#4F6BED'),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});
export const syllabusVersionInputSchema = z.object({
  curriculumId: id,
  examinationId: optionalId,
  gradeId: id,
  subjectId: id,
  version: trimmed(1, 40),
  effectiveFrom: z.coerce.date(),
  effectiveTo: z.coerce.date().optional().nullable(),
  chapterIds: z.array(id).default([]),
});
export const chapterInputSchema = z.object({
  subjectId: id,
  gradeId: id,
  title: trimmed(2, 160),
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .max(120),
  description: z.string().max(2000).optional().nullable(),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});
export const topicInputSchema = z.object({
  chapterId: id,
  title: trimmed(2, 160),
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .max(120),
  description: z.string().max(2000).optional().nullable(),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});
export const conceptInputSchema = z.object({
  topicId: id,
  title: trimmed(2, 160),
  summary: z.string().max(2000).optional().nullable(),
  order: z.number().int().default(0),
});
export type CountryInput = z.infer<typeof countryInputSchema>;
export type CurriculumInput = z.infer<typeof curriculumInputSchema>;
export type ExaminationProviderInput = z.infer<typeof examinationProviderInputSchema>;
export type ExaminationInput = z.infer<typeof examinationInputSchema>;
export type GradeInput = z.infer<typeof gradeInputSchema>;
export type SubjectInput = z.infer<typeof subjectInputSchema>;
export type SyllabusVersionInput = z.infer<typeof syllabusVersionInputSchema>;
export type ChapterInput = z.infer<typeof chapterInputSchema>;
export type TopicInput = z.infer<typeof topicInputSchema>;
export type ConceptInput = z.infer<typeof conceptInputSchema>;

/** Common list filters for academic admin endpoints. */
export const academicListQuerySchema = paginationQuerySchema.extend({
  countryId: id.optional(),
  curriculumId: id.optional(),
  providerId: id.optional(),
  subjectId: id.optional(),
  gradeId: id.optional(),
  chapterId: id.optional(),
  topicId: id.optional(),
  /** Query-string boolean: only "true"/"1" enable it (z.coerce.boolean would treat "false" as true). */
  includeInactive: z
    .enum(['true', 'false', '1', '0'])
    .optional()
    .transform((v) => v === 'true' || v === '1'),
});
export type AcademicListQuery = z.infer<typeof academicListQuerySchema>;

// ---------------------------------------------------------------------------
// Lessons (admin)
// ---------------------------------------------------------------------------
export const lessonInputSchema = z.object({
  chapterId: id,
  topicId: optionalId,
  title: trimmed(2, 160),
  summary: z.string().max(1000).optional().nullable(),
  objectives: z.array(trimmed(1, 300)).max(10).default([]),
  estimatedMinutes: z.number().int().min(1).max(120).default(10),
  /** Recommended grade band for tone: 1–3 simple, 4–7 standard, 8–10 advanced. */
  order: z.number().int().default(0),
});
export type LessonInput = z.infer<typeof lessonInputSchema>;
export const lessonSectionsInputSchema = z.object({
  sections: z.array(lessonSectionInputSchema).min(1).max(30),
});
export type LessonSectionsInput = z.infer<typeof lessonSectionsInputSchema>;
export const lessonListQuerySchema = paginationQuerySchema.extend({
  status: z.enum(CONTENT_STATUSES).optional(),
  chapterId: id.optional(),
  subjectId: id.optional(),
  gradeId: id.optional(),
});
export type LessonListQuery = z.infer<typeof lessonListQuerySchema>;

// ---------------------------------------------------------------------------
// Student learning
// ---------------------------------------------------------------------------
export const lessonProgressSchema = z.object({
  sectionId: id,
  timeSpentSec: z
    .number()
    .int()
    .min(0)
    .max(4 * 3600)
    .default(0),
});
export type LessonProgressInput = z.infer<typeof lessonProgressSchema>;

export const knowledgeCheckSchema = z.object({ questionId: id, response: responseSchema });
export type KnowledgeCheckInput = z.infer<typeof knowledgeCheckSchema>;

// ---------------------------------------------------------------------------
// Practice
// ---------------------------------------------------------------------------
export const createPracticeSessionSchema = z
  .object({
    mode: z.enum(PRACTICE_MODES),
    subjectId: id.optional(),
    chapterId: id.optional(),
    topicId: id.optional(),
    questionCount: z.number().int().min(1).max(PRACTICE_MAX_QUESTIONS).default(10),
  })
  .superRefine((v, ctx) => {
    const need: Record<string, keyof typeof v | undefined> = {
      TOPIC: 'topicId',
      CHAPTER: 'chapterId',
      CHAPTER_ASSESSMENT: 'chapterId',
      SUBJECT: 'subjectId',
    };
    const field = need[v.mode];
    if (field && !v[field])
      ctx.addIssue({
        code: 'custom',
        path: [field],
        message: `${field} is required for ${v.mode}`,
      });
  });
export type CreatePracticeSessionInput = z.infer<typeof createPracticeSessionSchema>;

export const practiceAnswerSchema = z.object({
  questionId: id,
  response: responseSchema,
  timeTakenMs: z
    .number()
    .int()
    .min(0)
    .max(60 * 60 * 1000),
  hintUsed: z.boolean().default(false),
  /** Client-generated UUID; retries with the same key return the original result. */
  idempotencyKey: id,
});
export type PracticeAnswerInput = z.infer<typeof practiceAnswerSchema>;

export const practiceHintSchema = z.object({ questionId: id });

// ---------------------------------------------------------------------------
// Exams
// ---------------------------------------------------------------------------
export const startExamAttemptSchema = z.object({ idempotencyKey: id });
export type StartExamAttemptInput = z.infer<typeof startExamAttemptSchema>;

export const examAnswerItemSchema = z.object({
  attemptQuestionId: id,
  /** null clears the answer. */
  response: responseSchema.nullable(),
  markedForReview: z.boolean().default(false),
  /** Monotonic per-question counter from the client; stale writes (lower seq) are ignored. */
  clientSeq: z.number().int().min(0),
});
export const saveExamAnswersSchema = z.object({
  answers: z.array(examAnswerItemSchema).min(1).max(200),
  idempotencyKey: id,
});
export type SaveExamAnswersInput = z.infer<typeof saveExamAnswersSchema>;

export const submitExamAttemptSchema = z.object({ idempotencyKey: id });

// ---------------------------------------------------------------------------- assignments
const L = ASSIGNMENT_LIMITS;
export const createAssignmentSchema = z
  .object({
    title: z.string().trim().min(3).max(120),
    kind: z.enum(ASSIGNMENT_KINDS),
    selection: z.enum(ASSIGNMENT_SELECTIONS),
    startsAt: z.coerce.date(),
    endsAt: z.coerce.date(),
    /** MOCK: a published mock test. */
    templateId: id.optional(),
    /** PRACTICE: grade and subject, optionally narrowed to a chapter or a skill. */
    gradeId: id.optional(),
    subjectId: id.optional(),
    chapterId: id.optional(),
    topicId: id.optional(),
    difficulty: z.enum(DIFFICULTIES).optional(),
    questionCount: z.number().int().min(L.minQuestions).max(L.maxQuestions).optional(),
    durationMinutes: z.number().int().min(L.minMinutes).max(L.maxMinutes).optional(),
    /** The students it is for (all in the assignment's class). */
    studentIds: z.array(id).min(1, 'Choose at least one student').max(L.maxStudents),
  })
  .superRefine((v, ctx) => {
    if (v.endsAt <= v.startsAt)
      ctx.addIssue({ code: 'custom', path: ['endsAt'], message: 'End must be after the start' });
    else if (v.endsAt.getTime() - v.startsAt.getTime() > L.maxDays * 86_400_000)
      ctx.addIssue({
        code: 'custom',
        path: ['endsAt'],
        message: `Keep it open for at most ${L.maxDays} days`,
      });
    if (v.endsAt <= new Date())
      ctx.addIssue({ code: 'custom', path: ['endsAt'], message: 'End must be in the future' });
    if (v.kind === 'MOCK' && !v.templateId)
      ctx.addIssue({ code: 'custom', path: ['templateId'], message: 'Choose a mock test' });
    if (v.kind === 'PRACTICE') {
      if (!v.gradeId)
        ctx.addIssue({ code: 'custom', path: ['gradeId'], message: 'Choose a class' });
      if (!v.subjectId)
        ctx.addIssue({ code: 'custom', path: ['subjectId'], message: 'Choose a subject' });
      if (!v.questionCount)
        ctx.addIssue({ code: 'custom', path: ['questionCount'], message: 'How many questions?' });
      if (!v.durationMinutes)
        ctx.addIssue({ code: 'custom', path: ['durationMinutes'], message: 'How many minutes?' });
    }
  });
export type CreateAssignmentInput = z.infer<typeof createAssignmentSchema>;

export const assignmentListQuerySchema = z.object({
  status: z.enum(['current', 'past', 'all']).default('all'),
});
export type AssignmentListQuery = z.infer<typeof assignmentListQuerySchema>;
export type SubmitExamAttemptInput = z.infer<typeof submitExamAttemptSchema>;

export const examTemplateInputSchema = z.object({
  title: trimmed(2, 160),
  description: z.string().max(4000).optional().nullable(),
  instructions: z.string().max(4000).optional().nullable(),
  examinationId: optionalId,
  gradeId: id,
  durationMinutes: z.number().int().min(1).max(600),
  pausePolicy: z.enum([PausePolicy.NONE, PausePolicy.ALLOW_PAUSE]).default('NONE'),
  maxPauses: z.number().int().min(0).max(20).default(0),
  shuffleQuestions: z.boolean().default(true),
  shuffleOptions: z.boolean().default(false),
  maxAttempts: z.number().int().min(1).max(100).optional().nullable(),
  isFree: z.boolean().default(false),
});
export type ExamTemplateInput = z.infer<typeof examTemplateInputSchema>;

/** Most questions one exam rule may draw (passage-set rules: passages × questions per passage). */
const MAX_RULE_QUESTIONS = 200;
export const examRuleInputSchema = z
  .object({
    id: id.optional(),
    chapterId: optionalId,
    topicId: optionalId,
    /** Pin a specific question (count must be 1). */
    questionId: optionalId,
    difficulty: z.enum(DIFFICULTIES).optional().nullable(),
    questionType: z.enum(QUESTION_TYPES).optional().nullable(),
    count: z.number().int().min(1).max(MAX_RULE_QUESTIONS),
    marksPerQuestion: z.number().min(0).max(100),
    negativeMarksPerQuestion: z.number().min(0).max(100).default(0),
    /**
     * Passage-set rule: draw this many whole passages from the rule's chapter/topic, taking
     * `questionsPerPassage` questions of each (kept together, in passage order). Set both or
     * neither; `count` must equal passageSets × questionsPerPassage. The caps (10 × 20) keep the
     * product within the 200-question rule limit, so a mismatch always gets the clear message.
     */
    passageSets: z.number().int().min(1).max(10).optional().nullable(),
    questionsPerPassage: z.number().int().min(1).max(20).optional().nullable(),
  })
  .superRefine((r, ctx) => {
    const sets = r.passageSets ?? null;
    const per = r.questionsPerPassage ?? null;
    if (sets === null && per === null) return;
    if (sets === null || per === null) {
      ctx.addIssue({
        code: 'custom',
        path: [sets === null ? 'passageSets' : 'questionsPerPassage'],
        message: 'A passage-set rule needs both the number of passages and questions per passage',
      });
      return;
    }
    if (r.count !== sets * per)
      ctx.addIssue({
        code: 'custom',
        path: ['count'],
        message: `Questions must equal passages × questions per passage (${sets} × ${per} = ${sets * per})`,
      });
  });
export const examSectionInputSchema = z.object({
  id: id.optional(),
  title: trimmed(1, 120),
  subjectId: optionalId,
  instructions: z.string().max(2000).optional().nullable(),
  rules: z.array(examRuleInputSchema).min(1).max(50),
});
export const examStructureInputSchema = z.object({
  sections: z.array(examSectionInputSchema).min(1).max(10),
});
export type ExamRuleInput = z.infer<typeof examRuleInputSchema>;
export type ExamSectionInput = z.infer<typeof examSectionInputSchema>;
export type ExamStructureInput = z.infer<typeof examStructureInputSchema>;

// ---------------------------------------------------------------------------
// AI
// ---------------------------------------------------------------------------
export const aiGenerateQuestionsSchema = z.object({
  topicId: id,
  difficulty: z.enum(DIFFICULTIES),
  questionType: z.enum(QUESTION_TYPES),
  count: z.number().int().min(1).max(10),
  examinationId: optionalId,
  extraInstructions: z.string().max(1000).optional(),
});
export type AiGenerateQuestionsInput = z.infer<typeof aiGenerateQuestionsSchema>;

/** The strict shape every AI-generated question must satisfy before it is stored as a draft. */
export const aiGeneratedQuestionSchema = withConsistency(
  z.object({
    type: z.enum(QUESTION_TYPES),
    stem: richText(3000),
    options: z.array(questionOptionInputSchema).max(8).default([]),
    answerKey: answerKeySchema,
    explanation: richText(3000),
    hint: z.string().max(600),
    difficulty: z.enum(DIFFICULTIES),
    learningObjective: z.string().max(300),
    suggestedMarks: z.number().min(0.5).max(10),
  }),
);
export type AiGeneratedQuestion = z.infer<typeof aiGeneratedQuestionSchema>;

export const aiTutorMessageSchema = z.object({
  message: z.string().trim().min(1).max(1000),
  /** Short client-held history; the server does not persist conversation content. */
  history: z
    .array(z.object({ role: z.enum(['student', 'tutor']), text: z.string().max(2000) }))
    .max(10)
    .default([]),
  mode: z.enum(['explain', 'hint', 'why_wrong']).default('explain'),
  questionId: id.optional(),
  topicId: id.optional(),
  /** For why_wrong: the practice session in which the question was answered. */
  practiceSessionId: id.optional(),
});
export type AiTutorMessageInput = z.infer<typeof aiTutorMessageSchema>;

// ---------------------------------------------------------------------------
// Billing
// ---------------------------------------------------------------------------
/** Promo codes are case-insensitive; stored and compared upper-case. */
export const promoCodeString = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z0-9][A-Z0-9_-]{2,31}$/, 'Use 3–32 letters, numbers, - or _');

export const checkoutSchema = z.object({
  planCode: trimmed(1, 40),
  interval: z.enum([BillingInterval.MONTH, BillingInterval.YEAR]),
  promoCode: promoCodeString.optional(),
});
export const promoPreviewSchema = z.object({ code: promoCodeString });

const currencyCode = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z]{3}$/, 'Use a 3-letter currency code')
  .refine((c) => !THREE_DECIMAL_CURRENCIES.has(c), {
    message: 'Currencies with 3 decimal places are not supported; use USD instead',
  });
const intervalEnum = z.enum([BillingInterval.MONTH, BillingInterval.YEAR]);

/** Admin: set one country's (or the default) prices for any number of plans/intervals. */
export const adminPricesSchema = z.object({
  /** Null = the default price (countries without their own price). */
  countryId: id.nullable(),
  currency: currencyCode,
  prices: z
    .array(
      z.object({
        planId: id,
        interval: intervalEnum,
        /** Minor units; null removes the price (the country falls back to the default). */
        amountMinor: z.number().int().min(1).max(100_000_000).nullable(),
      }),
    )
    .min(1)
    .max(20),
});
export type AdminPricesInput = z.infer<typeof adminPricesSchema>;

const promoLimits = {
  description: z.string().trim().max(200).nullable().optional(),
  planCodes: z.array(trimmed(1, 40).toUpperCase()).max(20).optional(),
  intervals: z.array(intervalEnum).max(2).optional(),
  countryCodes: z
    .array(
      z
        .string()
        .trim()
        .toUpperCase()
        .regex(/^[A-Z0-9]{2}$/, 'Use 2-character country codes'),
    )
    .max(100)
    .optional(),
  maxRedemptions: z.number().int().min(1).max(1_000_000).nullable().optional(),
  startsAt: z.iso.datetime({ offset: true }).nullable().optional(),
  expiresAt: z.iso.datetime({ offset: true }).nullable().optional(),
  isActive: z.boolean().optional(),
  /** Advertise on the public site; featuring a code un-features any other. */
  featured: z.boolean().optional(),
  /** Can also be used when buying a gift. */
  allowGifts: z.boolean().optional(),
};

export const promoCodeCreateSchema = z
  .object({
    code: promoCodeString,
    discountType: z.enum(['PERCENT', 'FIXED']),
    percentOff: z.number().int().min(1).max(100).nullable().optional(),
    amountOffMinor: z.number().int().min(1).max(100_000_000).nullable().optional(),
    currency: currencyCode.nullable().optional(),
    duration: z.enum(['ONCE', 'REPEATING', 'FOREVER']),
    durationMonths: z.number().int().min(1).max(36).nullable().optional(),
    ...promoLimits,
  })
  .superRefine((v, ctx) => {
    if (v.discountType === 'PERCENT' && !v.percentOff)
      ctx.addIssue({ code: 'custom', path: ['percentOff'], message: 'Enter a percentage (1–100)' });
    if (v.discountType === 'FIXED' && !v.amountOffMinor)
      ctx.addIssue({ code: 'custom', path: ['amountOffMinor'], message: 'Enter an amount' });
    if (v.discountType === 'FIXED' && !v.currency)
      ctx.addIssue({ code: 'custom', path: ['currency'], message: 'Choose the currency' });
    if (v.duration === 'REPEATING' && !v.durationMonths)
      ctx.addIssue({
        code: 'custom',
        path: ['durationMonths'],
        message: 'Enter the number of months',
      });
    if (v.startsAt && v.expiresAt && new Date(v.expiresAt) <= new Date(v.startsAt))
      ctx.addIssue({ code: 'custom', path: ['expiresAt'], message: 'Must be after the start' });
  });
export type PromoCodeCreateInput = z.infer<typeof promoCodeCreateSchema>;

/** Discount terms can't change after creation (Stripe coupons are immutable); limits can. */
export const promoCodeUpdateSchema = z.object(promoLimits);
export type PromoCodeUpdateInput = z.infer<typeof promoCodeUpdateSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;

// ---------------------------------------------------------------------------
// Gifts (one-time purchase of a plan for someone else)
// ---------------------------------------------------------------------------
const giftEmail = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email('Enter a valid email address').max(254));
/** POST /gifts/checkout — a guest or a signed-in parent buys a gift. */
export const giftCheckoutSchema = z.object({
  planCode: trimmed(1, 40),
  months: z
    .number()
    .int()
    .refine(
      (m) => (GIFT_MONTHS as readonly number[]).includes(m),
      'Choose how long the gift lasts',
    ),
  /** Whose prices to use (the buyer's country); default prices when missing or unpriced. */
  countryCode: z.string().length(2).toUpperCase().optional(),
  theme: z.enum(GIFT_THEMES),
  recipientName: trimmed(1, 60),
  recipientEmail: giftEmail,
  message: z.string().trim().max(GIFT.messageMax).optional(),
  /** Required for guests; a signed-in parent's account name and email are used otherwise. */
  purchaserName: trimmed(1, 80).optional(),
  purchaserEmail: giftEmail.optional(),
  /** YYYY-MM-DD (UTC): send the gift email that day instead of straight away. */
  deliverOn: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a date')
    .optional(),
  promoCode: promoCodeString.optional(),
});
export type GiftCheckoutInput = z.infer<typeof giftCheckoutSchema>;

/** POST /gifts/promo — checks a promo code against a gift before paying. */
export const giftPromoPreviewSchema = z.object({
  code: promoCodeString,
  planCode: trimmed(1, 40),
  months: giftCheckoutSchema.shape.months,
  countryCode: z.string().length(2).toUpperCase().optional(),
});
export type GiftPromoPreviewInput = z.infer<typeof giftPromoPreviewSchema>;

export const mockCheckoutCompleteSchema = z.object({ checkoutId: z.string().min(1) });

// ---------------------------------------------------------------------------
// Admin: testimonials
// ---------------------------------------------------------------------------
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => v || null)
    .nullable()
    .optional();
const testimonialFields = {
  authorName: trimmed(2, 80),
  authorRole: optionalText(120),
  city: optionalText(80),
  countryCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2}$/, 'Use a 2-letter country code, e.g. IN')
    .nullable()
    .optional(),
  rating: z.number().int().min(1).max(5).nullable().optional(),
  body: trimmed(10, 1500),
  status: z.enum(['SUBMITTED', 'PUBLISHED', 'HIDDEN']),
  featured: z.boolean().optional(),
  sortOrder: z.number().int().min(0).max(9999).optional(),
  sourceNote: optionalText(1000),
  /** When the author gave it (defaults to now). */
  submittedAt: z.iso.datetime({ offset: true }).nullable().optional(),
};
export const testimonialCreateSchema = z.object(testimonialFields);
export type TestimonialCreateInput = z.infer<typeof testimonialCreateSchema>;
export const testimonialUpdateSchema = z.object(testimonialFields).partial();
export type TestimonialUpdateInput = z.infer<typeof testimonialUpdateSchema>;
export const testimonialCandidatesQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
});
export const testimonialRequestSchema = z.object({
  userIds: z.array(z.uuid()).min(1, 'Choose at least one parent').max(200),
});
export type TestimonialRequestInput = z.infer<typeof testimonialRequestSchema>;
/** What a parent submits on /testimonial/<token>. */
export const testimonialSubmitSchema = z.object({
  authorName: trimmed(2, 80),
  authorRole: testimonialFields.authorRole,
  city: testimonialFields.city,
  countryCode: testimonialFields.countryCode,
  rating: z.number().int().min(1).max(5),
  body: trimmed(10, 1500),
  consent: z.literal(true, { error: 'Please tick the box so we can show it on our website' }),
});
export type TestimonialSubmitInput = z.infer<typeof testimonialSubmitSchema>;

// ---------------------------------------------------------------------------
// Admin: users, flags, settings
// ---------------------------------------------------------------------------
export const adminUserUpdateSchema = z.object({
  status: z.enum([UserStatus.ACTIVE, UserStatus.SUSPENDED]).optional(),
  roles: z.array(z.enum(ROLE_CODES)).optional(),
});
export type AdminUserUpdateInput = z.infer<typeof adminUserUpdateSchema>;
export const adminInviteStaffSchema = z.object({
  email: z.email(),
  name: trimmed(2, 80),
  roles: z.array(z.enum(ROLE_CODES)).min(1),
});
export type AdminInviteStaffInput = z.infer<typeof adminInviteStaffSchema>;
export const featureFlagUpdateSchema = z.object({
  enabled: z.boolean(),
  description: z.string().max(500).optional(),
});
export const appSettingUpdateSchema = z.object({ value: z.unknown() });
export const planUpdateSchema = z.object({
  name: trimmed(2, 80).optional(),
  description: z.string().max(1000).optional(),
  isActive: z.boolean().optional(),
  featureKeys: z.array(z.enum(FEATURE_KEYS)).optional(),
});

// ---------------------------------------------------------------------------
// Printables (offline exam papers and worksheets)
// ---------------------------------------------------------------------------
export const WORKSHEET_MIN_QUESTIONS = 5;
export const WORKSHEET_MAX_QUESTIONS = 40;
export const WORKSHEET_DEFAULT_QUESTIONS = 15;

/** Re-download key for a printable: the same seed regenerates the same paper. */
export const printableSeedSchema = z
  .string()
  .trim()
  .regex(/^[A-Za-z0-9-]{1,32}$/, 'Seed may contain letters, digits and dashes (max 32)');

export const examPaperQuerySchema = z.object({ seed: printableSeedSchema.optional() });
export type ExamPaperQuery = z.infer<typeof examPaperQuerySchema>;

export const worksheetQuerySchema = z
  .object({
    chapterId: id.optional(),
    topicId: id.optional(),
    count: z.coerce
      .number()
      .int()
      .min(WORKSHEET_MIN_QUESTIONS)
      .max(WORKSHEET_MAX_QUESTIONS)
      .default(WORKSHEET_DEFAULT_QUESTIONS),
    /** Omitted = a balanced mix of difficulties (easiest first). */
    difficulty: z.enum(DIFFICULTIES).optional(),
    seed: printableSeedSchema.optional(),
  })
  .refine((v) => Boolean(v.chapterId) !== Boolean(v.topicId), {
    message: 'Provide exactly one of chapterId or topicId',
    path: ['chapterId'],
  });
export type WorksheetQuery = z.infer<typeof worksheetQuerySchema>;
/** Client-side shape (count/difficulty/seed optional). */
export type WorksheetQueryInput = Partial<Pick<WorksheetQuery, 'count' | 'difficulty' | 'seed'>> &
  ({ chapterId: string; topicId?: never } | { topicId: string; chapterId?: never });

// ---------------------------------------------------------------------------
// Free public assessment & leads
// ---------------------------------------------------------------------------
const subjectChoice = z
  .string()
  .trim()
  .min(1)
  .max(40)
  .regex(/^[A-Za-z0-9_-]+$/);

export const assessmentStartSchema = z.object({
  email: z.string().trim().pipe(z.email('Enter a valid email address').max(254)),
  /** Parent's mobile number (E.164), required on the form. */
  phone: phoneSchema,
  gradeLevel: z.number().int().min(1).max(10),
  /** A subject code, or `MIXED` for every subject of the class. */
  subject: subjectChoice,
  questionCount: z
    .number()
    .int()
    .refine((n) => (ASSESSMENT.questionCounts as readonly number[]).includes(n), {
      message: `Choose ${ASSESSMENT.questionCounts.join(', ')} questions`,
    }),
  /** Optional, separate consent to emails about SATGenius. */
  marketingOptIn: z.boolean().default(false),
});
export type AssessmentStartInput = z.infer<typeof assessmentStartSchema>;

export const assessmentSubmitSchema = z.object({
  token: z.string().min(16).max(128),
  answers: z
    .array(z.object({ questionId: id, response: responseSchema.nullable() }))
    .max(Math.max(...ASSESSMENT.questionCounts)),
});
export type AssessmentSubmitInput = z.infer<typeof assessmentSubmitSchema>;

export const leadFilterSchema = z.object({
  q: z.string().trim().max(200).optional(),
  grade: z.coerce.number().int().min(1).max(12).optional(),
  /** Subject code or `MIXED`. */
  subject: subjectChoice.optional(),
  status: z.enum(['completed', 'started']).optional(),
  optIn: z.enum(['yes', 'no']).optional(),
  registered: z.enum(['yes', 'no']).optional(),
});
export type LeadFilter = z.infer<typeof leadFilterSchema>;

// ---------------------------------------------------------------- staff view of children
export const staffStudentListQuerySchema = paginationQuerySchema.extend({
  /** active (default), deleted (awaiting erasure) or all. */
  status: z.enum(['active', 'deleted', 'all']).default('active'),
});
export type StaffStudentListQuery = z.infer<typeof staffStudentListQuerySchema>;

export const staffCalendarQuerySchema = z.object({
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM'),
});
export const staffActivityQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(50),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD')
    .optional(),
  type: z.enum(ACTIVITY_TYPES).optional(),
});
export type StaffActivityQuery = z.infer<typeof staffActivityQuerySchema>;

export const leadListQuerySchema = paginationQuerySchema.extend(leadFilterSchema.shape);
export type LeadListQuery = z.infer<typeof leadListQuerySchema>;

const httpsUrl = z.url({ protocol: /^https$/, message: 'Use a full https:// link' }).max(500);

export const leadEmailContentSchema = z.discriminatedUnion('template', [
  z.object({ template: z.literal('lead-invite') }),
  /** The richer parent invitation (same content as the parent outreach email). */
  z.object({ template: z.literal('lead-parent-invite') }),
  z.object({
    template: z.literal('lead-offer'),
    promoCodeId: id,
    /** Optional short line shown above the code. */
    note: z.string().trim().max(300).optional(),
  }),
  z.object({
    template: z.literal('lead-message'),
    subject: trimmed(3, 150),
    heading: z.string().trim().max(150).optional(),
    /** Plain text; blank lines separate paragraphs. */
    body: z.string().trim().min(1).max(5000),
    buttonLabel: z.string().trim().max(40).optional(),
    buttonUrl: httpsUrl.optional(),
  }),
]);
export type LeadEmailContent = z.infer<typeof leadEmailContentSchema>;

export const leadRecipientsSchema = z
  .object({
    /** Explicit selection from the list. */
    leadIds: z.array(id).min(1).max(1000).optional(),
    /** Everyone matching the list filter. */
    filter: leadFilterSchema.optional(),
    /** Also email leads who already have a parent account (off by default). */
    includeRegistered: z.boolean().default(false),
  })
  .refine((r) => !!r.leadIds !== !!r.filter, { message: 'Choose leads or a filter' });
export type LeadRecipients = z.infer<typeof leadRecipientsSchema>;

export const leadEmailSendSchema = z.object({
  content: leadEmailContentSchema,
  recipients: leadRecipientsSchema,
});
export type LeadEmailSendInput = z.infer<typeof leadEmailSendSchema>;

export const leadEmailTestSchema = z.object({
  content: leadEmailContentSchema,
  /** The test uses the first of these leads' real details (sample details when absent). */
  recipients: leadRecipientsSchema.optional(),
});
export type LeadEmailTestInput = z.infer<typeof leadEmailTestSchema>;

const isoDay = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD');

export const revenueQuerySchema = z.object({
  months: z.coerce
    .number()
    .int()
    .pipe(z.union([z.literal(6), z.literal(12), z.literal(24)]))
    .default(12),
});
export type RevenueQuery = z.infer<typeof revenueQuerySchema>;

// ---------------------------------------------------------------------------
// Admin payment requests (payment links and invoices) and manual plans
// ---------------------------------------------------------------------------
export const adminPaymentRequestSchema = z.object({
  method: z.enum(['LINK', 'INVOICE']),
  planCode: trimmed(2, 40),
  /** Defaults to monthly. */
  interval: z.enum([BillingInterval.MONTH, BillingInterval.YEAR]).optional(),
  promoCode: promoCodeString.optional(),
  /**
   * Parents' payment links only: "checkout-reminder" sends the finish-your-checkout email (with
   * the promo and price) instead of the plain payment-link email. Needs product-email consent.
   */
  email: z.enum(['standard', 'checkout-reminder']).optional(),
});
export type AdminPaymentRequestInput = z.infer<typeof adminPaymentRequestSchema>;

export const adminManualPlanSchema = z.object({
  planCode: trimmed(2, 40),
  /** Last day of access (UTC). */
  until: isoDay,
});
export type AdminManualPlanInput = z.infer<typeof adminManualPlanSchema>;

/** Admin → Users → Invite parent. Arrangements other than NONE also need billing.manage. */
export const adminParentInviteSchema = z.object({
  email: z.email().trim().toLowerCase(),
  name: trimmed(2, 80).optional(),
  arrangement: z
    .discriminatedUnion('kind', [
      z.object({ kind: z.literal('NONE') }),
      /** Give the plan by hand until the end of `until` (UTC) once the parent has signed up. */
      z.object({ kind: z.literal('GRANT'), planCode: trimmed(2, 40), until: isoDay }),
      /** Once the parent has signed up, a payment link for the plan (no second email). */
      z.object({
        kind: z.literal('PAYMENT_LINK'),
        planCode: trimmed(2, 40),
        interval: z.enum([BillingInterval.MONTH, BillingInterval.YEAR]),
        promoCode: promoCodeString.optional(),
      }),
    ])
    .default({ kind: 'NONE' }),
});
export type AdminParentInviteInput = z.infer<typeof adminParentInviteSchema>;
