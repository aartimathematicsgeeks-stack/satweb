/**
 * Shared constants and enumerations used by the API and every client.
 *
 * Values here MUST stay in sync with the Prisma enums in apps/api/prisma/schema.prisma.
 * The backend re-validates everything; clients use these for display and form options only.
 */

// ---------------------------------------------------------------------------
// Branding (defaults — every client can override via environment configuration)
// ---------------------------------------------------------------------------
export const DEFAULT_BRAND = {
  productName: 'SATGenius',
  companyName: 'Mathematics Geek',
  tagline: 'Your SAT. Your strategy. Your score.',
  supportEmail: 'satgenius@mathematicsgeek.com',
  youtubeUrl: '',
} as const;
/**
 * The From address of app emails. It must be on the domain verified in Resend
 * (sat.mathematicsgeek.com); replies still go to the support address.
 */
export const EMAIL_SENDER = 'satgenius@sat.mathematicsgeek.com';
/** The Mathematics Geek main site; this app is its SAT subdomain. */
export const MAIN_SITE_URL = 'https://www.mathematicsgeek.com';
/** This app's live address; used when NEXT_PUBLIC_SITE_URL is not a valid http(s) URL. */
export const PRODUCTION_SITE_URL = 'https://sat.mathematicsgeek.com';
export type BrandConfig = {
  productName: string;
  companyName: string;
  tagline: string;
  supportEmail: string;
  /** Optional channel with free lesson videos; linked from the site footer and emails when set. */
  youtubeUrl: string;
};

/**
 * Payments switch: pricing, checkout, gifts, payment links, the parent Plan page and every upgrade
 * prompt. Off (the default) means no payments at all and every family gets every feature, so no
 * one meets a limit they cannot lift. Turn on with NEXT_PUBLIC_PAYMENTS_ENABLED=true; it is read at
 * build time in the browser, so redeploy after changing it.
 */
export function paymentsEnabled(): boolean {
  return process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === 'true';
}

export const API_PREFIX = '/api/v1';

const values = <T extends Record<string, string>>(o: T) => Object.values(o) as T[keyof T][];

// ---------------------------------------------------------------------------
// Identity & access
// ---------------------------------------------------------------------------
export const RoleCode = {
  PARENT: 'PARENT',
  CONTENT_MANAGER: 'CONTENT_MANAGER',
  CONTENT_REVIEWER: 'CONTENT_REVIEWER',
  /** Staff who follow every child's profile and progress (read-only). Super Admins hold it too. */
  TEACHER: 'TEACHER',
  SUPER_ADMIN: 'SUPER_ADMIN',
} as const;
export type RoleCode = (typeof RoleCode)[keyof typeof RoleCode];
export const ROLE_CODES = values(RoleCode);

/** Student sessions are not Supabase users; they are scoped tokens issued by the API. */
export const PrincipalType = { USER: 'USER', STUDENT: 'STUDENT' } as const;
export type PrincipalType = (typeof PrincipalType)[keyof typeof PrincipalType];

export const Permission = {
  CONTENT_READ: 'content.read',
  CONTENT_WRITE: 'content.write',
  CONTENT_REVIEW: 'content.review',
  CONTENT_PUBLISH: 'content.publish',
  ACADEMICS_MANAGE: 'academics.manage',
  EXAMS_MANAGE: 'exams.manage',
  AI_GENERATE: 'ai.generate',
  USERS_MANAGE: 'users.manage',
  SETTINGS_MANAGE: 'settings.manage',
  BILLING_MANAGE: 'billing.manage',
  ANALYTICS_VIEW: 'analytics.view',
  AUDIT_VIEW: 'audit.view',
  LEADS_MANAGE: 'leads.manage',
  STUDENTS_MANAGE_OWN: 'students.manage_own',
  /** Read-only view of every child (deleted ones too, until erased), for teachers. */
  STUDENTS_VIEW_ALL: 'students.view_all',
  /** Set timed practices and mock tests for every student (teachers). */
  ASSIGNMENTS_MANAGE: 'assignments.manage',
} as const;
export type Permission = (typeof Permission)[keyof typeof Permission];
export const PERMISSIONS = values(Permission);

/** Default role → permission grants. Seeded into the Role/Permission tables. */
export const DEFAULT_ROLE_PERMISSIONS: Record<RoleCode, Permission[]> = {
  PARENT: [Permission.STUDENTS_MANAGE_OWN],
  CONTENT_MANAGER: [
    Permission.CONTENT_READ,
    Permission.CONTENT_WRITE,
    Permission.ACADEMICS_MANAGE,
    Permission.EXAMS_MANAGE,
    Permission.AI_GENERATE,
  ],
  CONTENT_REVIEWER: [
    Permission.CONTENT_READ,
    Permission.CONTENT_REVIEW,
    Permission.CONTENT_PUBLISH,
  ],
  TEACHER: [Permission.STUDENTS_VIEW_ALL, Permission.ASSIGNMENTS_MANAGE],
  SUPER_ADMIN: values(Permission).filter((p) => p !== Permission.STUDENTS_MANAGE_OWN),
};

export const UserStatus = {
  ACTIVE: 'ACTIVE',
  SUSPENDED: 'SUSPENDED',
  PENDING_DELETION: 'PENDING_DELETION',
  DELETED: 'DELETED',
} as const;
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];

export const ConsentType = {
  TERMS: 'TERMS',
  PRIVACY: 'PRIVACY',
  CHILD_DATA_PROCESSING: 'CHILD_DATA_PROCESSING',
  AI_FEATURES: 'AI_FEATURES',
  PRODUCT_EMAILS: 'PRODUCT_EMAILS',
} as const;
export type ConsentType = (typeof ConsentType)[keyof typeof ConsentType];
export const CONSENT_TYPES = values(ConsentType);
/** Bump when the legal text changes; parents are asked to re-accept. */
export const CURRENT_CONSENT_VERSION = '2026-11-16';

export const AVATARS = [
  'fox',
  'owl',
  'panda',
  'tiger',
  'koala',
  'penguin',
  'rabbit',
  'turtle',
  'lion',
  'whale',
] as const;
export type AvatarKey = (typeof AVATARS)[number];

export const LEARNING_INTERESTS = [
  'stem',
  'humanities',
  'business',
  'arts',
  'medicine',
  'engineering',
  'law',
  'undecided',
] as const;

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------
export const ContentStatus = {
  DRAFT: 'DRAFT',
  PENDING_REVIEW: 'PENDING_REVIEW',
  APPROVED: 'APPROVED',
  PUBLISHED: 'PUBLISHED',
  REJECTED: 'REJECTED',
  ARCHIVED: 'ARCHIVED',
} as const;
export type ContentStatus = (typeof ContentStatus)[keyof typeof ContentStatus];
export const CONTENT_STATUSES = values(ContentStatus);

/** Allowed workflow transitions and the permission each requires. Enforced by the API. */
export const CONTENT_TRANSITIONS: Record<
  ContentStatus,
  Partial<Record<ContentStatus, Permission>>
> = {
  DRAFT: { PENDING_REVIEW: Permission.CONTENT_WRITE, ARCHIVED: Permission.CONTENT_WRITE },
  PENDING_REVIEW: {
    APPROVED: Permission.CONTENT_REVIEW,
    REJECTED: Permission.CONTENT_REVIEW,
    DRAFT: Permission.CONTENT_WRITE,
  },
  APPROVED: { PUBLISHED: Permission.CONTENT_PUBLISH, DRAFT: Permission.CONTENT_WRITE },
  PUBLISHED: { ARCHIVED: Permission.CONTENT_PUBLISH },
  REJECTED: { DRAFT: Permission.CONTENT_WRITE, ARCHIVED: Permission.CONTENT_WRITE },
  ARCHIVED: { DRAFT: Permission.CONTENT_WRITE },
};

export const ContentEntityType = {
  QUESTION: 'QUESTION',
  LESSON: 'LESSON',
  EXAM_TEMPLATE: 'EXAM_TEMPLATE',
} as const;
export type ContentEntityType = (typeof ContentEntityType)[keyof typeof ContentEntityType];

export const QuestionType = {
  SINGLE_CHOICE: 'SINGLE_CHOICE',
  MULTIPLE_SELECT: 'MULTIPLE_SELECT',
  TRUE_FALSE: 'TRUE_FALSE',
  FILL_BLANK: 'FILL_BLANK',
  NUMERIC: 'NUMERIC',
  MATCH: 'MATCH',
} as const;
export type QuestionType = (typeof QuestionType)[keyof typeof QuestionType];
export const QUESTION_TYPES = values(QuestionType);
export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  SINGLE_CHOICE: 'Single choice',
  MULTIPLE_SELECT: 'Multiple select',
  TRUE_FALSE: 'True / False',
  FILL_BLANK: 'Fill in the blanks',
  NUMERIC: 'Numerical answer',
  MATCH: 'Match the following',
};

/** Presentation format: image- and diagram-based questions carry media in the stem. */
export const QuestionFormat = { TEXT: 'TEXT', IMAGE: 'IMAGE', DIAGRAM: 'DIAGRAM' } as const;
export type QuestionFormat = (typeof QuestionFormat)[keyof typeof QuestionFormat];
export const QUESTION_FORMATS = values(QuestionFormat);

export const Difficulty = {
  EASY: 'EASY',
  MEDIUM: 'MEDIUM',
  HARD: 'HARD',
  CHALLENGE: 'CHALLENGE',
} as const;
export type Difficulty = (typeof Difficulty)[keyof typeof Difficulty];
export const DIFFICULTIES = values(Difficulty);
export const DIFFICULTY_RANK: Record<Difficulty, number> = {
  EASY: 1,
  MEDIUM: 2,
  HARD: 3,
  CHALLENGE: 4,
};

/**
 * Per-child practice level, set by the parent. It changes the share of easy and hard questions in
 * everyday practice (topic, chapter, subject, mixed, weak topics). Chapter tests, challenge mode,
 * the daily challenge and mock tests keep their own mix.
 */
export const PracticeLevel = {
  FOUNDATION: 'FOUNDATION',
  STANDARD: 'STANDARD',
  ADVANCED: 'ADVANCED',
} as const;
export type PracticeLevel = (typeof PracticeLevel)[keyof typeof PracticeLevel];
export const PRACTICE_LEVELS = values(PracticeLevel);

/** Difficulty tiers used by the level mix: Hard and Challenge share the top tier. */
export type DifficultyTier = 'EASY' | 'MEDIUM' | 'HARD';
export const tierOf = (d: Difficulty): DifficultyTier =>
  d === Difficulty.EASY ? 'EASY' : d === Difficulty.MEDIUM ? 'MEDIUM' : 'HARD';

export const PRACTICE_LEVEL_INFO: Record<
  PracticeLevel,
  { label: string; description: string; mix: Record<DifficultyTier, number> }
> = {
  FOUNDATION: {
    label: 'Foundation',
    description: 'Mostly easier questions to build the basics. Good for a first look at the SAT.',
    mix: { EASY: 0.5, MEDIUM: 0.4, HARD: 0.1 },
  },
  STANDARD: {
    label: 'Standard',
    description: 'A balanced mix of easy, medium and hard questions. Suits most students.',
    mix: { EASY: 0.3, MEDIUM: 0.45, HARD: 0.25 },
  },
  ADVANCED: {
    label: 'Advanced',
    description:
      'Mostly hard questions, for students aiming at 1400+ and the harder second module.',
    mix: { EASY: 0.1, MEDIUM: 0.35, HARD: 0.55 },
  },
};

/** Practice modes that follow the child's level (tests and challenge mode keep their own mix). */
export const LEVEL_MIX_MODES: readonly PracticeMode[] = [
  'TOPIC',
  'CHAPTER',
  'SUBJECT',
  'MIXED',
  'WEAK_TOPICS',
];

/** When to suggest a level change to the parent (recent everyday-practice answers). */
export const PRACTICE_LEVEL_NUDGE = {
  /** Answers considered (most recent first). */
  window: 50,
  /** Fewer answers than this: no suggestion yet. */
  minAnswers: 30,
  /** Suggest moving up at or above this share correct. */
  up: 0.85,
  /** Suggest moving down below this share correct. */
  down: 0.5,
} as const;

export const QuestionSource = {
  ORIGINAL: 'ORIGINAL',
  AI_GENERATED: 'AI_GENERATED',
  IMPORTED: 'IMPORTED',
  LICENSED: 'LICENSED',
} as const;
export type QuestionSource = (typeof QuestionSource)[keyof typeof QuestionSource];
export const QUESTION_SOURCES = values(QuestionSource);

export const LessonSectionKind = {
  INTRODUCTION: 'INTRODUCTION',
  OBJECTIVES: 'OBJECTIVES',
  CONCEPT: 'CONCEPT',
  WORKED_EXAMPLE: 'WORKED_EXAMPLE',
  ILLUSTRATION: 'ILLUSTRATION',
  INTERACTIVE: 'INTERACTIVE',
  KNOWLEDGE_CHECK: 'KNOWLEDGE_CHECK',
  SUMMARY: 'SUMMARY',
} as const;
export type LessonSectionKind = (typeof LessonSectionKind)[keyof typeof LessonSectionKind];
export const LESSON_SECTION_KINDS = values(LessonSectionKind);

// ---------------------------------------------------------------------------
// Practice & exams
// ---------------------------------------------------------------------------
export const PracticeMode = {
  TOPIC: 'TOPIC',
  CHAPTER: 'CHAPTER',
  SUBJECT: 'SUBJECT',
  MIXED: 'MIXED',
  DAILY_CHALLENGE: 'DAILY_CHALLENGE',
  WEAK_TOPICS: 'WEAK_TOPICS',
  /** Review Lab: spaced retests of open mistakes. */
  REVIEW: 'REVIEW',
  DIFFICULT: 'DIFFICULT',
  CHAPTER_ASSESSMENT: 'CHAPTER_ASSESSMENT',
} as const;
export type PracticeMode = (typeof PracticeMode)[keyof typeof PracticeMode];
export const PRACTICE_MODES = values(PracticeMode);

export const PracticeSessionStatus = {
  ACTIVE: 'ACTIVE',
  COMPLETED: 'COMPLETED',
  ABANDONED: 'ABANDONED',
} as const;
export type PracticeSessionStatus =
  (typeof PracticeSessionStatus)[keyof typeof PracticeSessionStatus];

// ---------------------------------------------------------------------------
// Teacher assignments (timed practice or mock test for every student)
// ---------------------------------------------------------------------------
export const AssignmentKind = { PRACTICE: 'PRACTICE', MOCK: 'MOCK' } as const;
export type AssignmentKind = (typeof AssignmentKind)[keyof typeof AssignmentKind];
export const ASSIGNMENT_KINDS = values(AssignmentKind);

/** FIXED: every student gets the same questions. RANDOM: each student gets their own draw. */
export const AssignmentSelection = { FIXED: 'FIXED', RANDOM: 'RANDOM' } as const;
export type AssignmentSelection = (typeof AssignmentSelection)[keyof typeof AssignmentSelection];
export const ASSIGNMENT_SELECTIONS = values(AssignmentSelection);

export const ASSIGNMENT_LIMITS = {
  minQuestions: 5,
  maxQuestions: 100,
  minMinutes: 5,
  maxMinutes: 240,
  /** Longest window between start and end. */
  maxDays: 120,
  maxStudents: 5000,
} as const;

export const ExamAttemptStatus = {
  IN_PROGRESS: 'IN_PROGRESS',
  PAUSED: 'PAUSED',
  SUBMITTED: 'SUBMITTED',
  AUTO_SUBMITTED: 'AUTO_SUBMITTED',
} as const;
export type ExamAttemptStatus = (typeof ExamAttemptStatus)[keyof typeof ExamAttemptStatus];

export const PausePolicy = {
  /** Timer keeps running even if the student leaves (typical real exam). */
  NONE: 'NONE',
  /** Student may pause; paused time does not count against the duration. */
  ALLOW_PAUSE: 'ALLOW_PAUSE',
} as const;
export type PausePolicy = (typeof PausePolicy)[keyof typeof PausePolicy];

/** Seconds the server accepts answers after the deadline to absorb network latency. */
export const EXAM_SUBMISSION_GRACE_SECONDS = 10;

// ---------------------------------------------------------------------------
// Gamification & analytics
// ---------------------------------------------------------------------------
export const ActivityType = {
  LESSON_SECTION_COMPLETED: 'LESSON_SECTION_COMPLETED',
  LESSON_COMPLETED: 'LESSON_COMPLETED',
  PRACTICE_ANSWER: 'PRACTICE_ANSWER',
  PRACTICE_COMPLETED: 'PRACTICE_COMPLETED',
  EXAM_STARTED: 'EXAM_STARTED',
  EXAM_SUBMITTED: 'EXAM_SUBMITTED',
  ACHIEVEMENT_EARNED: 'ACHIEVEMENT_EARNED',
} as const;
export type ActivityType = (typeof ActivityType)[keyof typeof ActivityType];
export const ACTIVITY_TYPES = values(ActivityType);

export const AchievementCriterion = {
  STREAK_DAYS: 'STREAK_DAYS',
  QUESTIONS_CORRECT: 'QUESTIONS_CORRECT',
  LESSONS_COMPLETED: 'LESSONS_COMPLETED',
  EXAMS_COMPLETED: 'EXAMS_COMPLETED',
  EXAM_SCORE_PERCENT: 'EXAM_SCORE_PERCENT',
  TOPIC_MASTERY: 'TOPIC_MASTERY',
  DAILY_CHALLENGES: 'DAILY_CHALLENGES',
  XP_TOTAL: 'XP_TOTAL',
} as const;
export type AchievementCriterion = (typeof AchievementCriterion)[keyof typeof AchievementCriterion];

/**
 * Practice session sizes. "All" asks for every question in scope: the server takes what exists,
 * up to PRACTICE_MAX_QUESTIONS (more than the whole bank). Practice started from a lesson, chapter
 * or skill asks for LEARN_PRACTICE_QUESTIONS (fewer when the bank has fewer).
 */
export const PRACTICE_MAX_QUESTIONS = 2000;
export const LEARN_PRACTICE_QUESTIONS = 30;
/**
 * Questions in a lesson's "Check your understanding" part (the authored one plus more from its
 * skill), by default. Admins can change it under Settings (SettingKey.KNOWLEDGE_CHECK_QUESTIONS).
 */
export const KNOWLEDGE_CHECK_QUESTIONS = 30;
export const KNOWLEDGE_CHECK_LIMITS = { min: 1, max: 100 } as const;

/** App settings the code reads (Admin → Settings). */
export const SettingKey = {
  KNOWLEDGE_CHECK_QUESTIONS: 'learn.knowledge_check_questions',
} as const;

/** Mastery threshold (0–1) at which a topic counts as "strong". Below WEAK it is "needs practice". */
export const MASTERY_STRONG = 0.8;
export const MASTERY_WEAK = 0.5;
/** Minimum attempts before the system makes a strength/weakness claim about a topic. */
export const MIN_ATTEMPTS_FOR_INSIGHT = 5;

// ---------------------------------------------------------------------------
// Commercial
// ---------------------------------------------------------------------------
export const SubscriptionStatus = {
  PENDING: 'PENDING',
  TRIALING: 'TRIALING',
  ACTIVE: 'ACTIVE',
  PAST_DUE: 'PAST_DUE',
  CANCELED: 'CANCELED',
  EXPIRED: 'EXPIRED',
} as const;
export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus];

export const BillingProvider = {
  STRIPE: 'STRIPE',
  /** Development-safe provider used when Stripe credentials are not configured. */
  MOCK: 'MOCK',
  /** Invoiced outside the app (bank transfer); recorded by an admin. */
  MANUAL: 'MANUAL',
  /** Reserved for future native in-app purchase integrations. */
  APPLE_IAP: 'APPLE_IAP',
  GOOGLE_PLAY: 'GOOGLE_PLAY',
  /** Paid by a one-off invoice a SATGenius admin sent: one period, never renews. */
  INVOICE: 'INVOICE',
} as const;
export type BillingProvider = (typeof BillingProvider)[keyof typeof BillingProvider];

/** Admin-sent payment requests (Admin → Users): who, how, and where they stand. */
export const PaymentRequestKind = { PARENT: 'PARENT' } as const;
export type PaymentRequestKind = (typeof PaymentRequestKind)[keyof typeof PaymentRequestKind];
export const PaymentRequestMethod = { LINK: 'LINK', INVOICE: 'INVOICE' } as const;
export type PaymentRequestMethod = (typeof PaymentRequestMethod)[keyof typeof PaymentRequestMethod];
export const PaymentRequestStatus = {
  SENT: 'SENT',
  OPENED: 'OPENED',
  PAID: 'PAID',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
} as const;
export type PaymentRequestStatus = (typeof PaymentRequestStatus)[keyof typeof PaymentRequestStatus];
export const PAYMENT_REQUEST = {
  /** A payment link works for this many days. */
  linkValidDays: 14,
  /** Days the payer has to pay an invoice. */
  invoiceDueDays: 7,
} as const;

/** Admin → Users → Invite parent: the invitation and what was arranged for the family. */
export const ParentInviteStatus = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
} as const;
export type ParentInviteStatus = (typeof ParentInviteStatus)[keyof typeof ParentInviteStatus];
export const ParentInviteArrangement = {
  NONE: 'NONE',
  GRANT: 'GRANT',
  PAYMENT_LINK: 'PAYMENT_LINK',
} as const;
export type ParentInviteArrangement =
  (typeof ParentInviteArrangement)[keyof typeof ParentInviteArrangement];
export const PARENT_INVITE = {
  /** An invitation link works for this many days (Resend starts a new period). */
  validDays: 14,
} as const;

export const BillingInterval = { MONTH: 'MONTH', YEAR: 'YEAR' } as const;
export type BillingInterval = (typeof BillingInterval)[keyof typeof BillingInterval];

/** Feature keys granted by plans (Entitlement.featureKey). */
export const FeatureKey = {
  UNLIMITED_PRACTICE: 'practice.unlimited',
  MOCK_EXAMS: 'exams.mock',
  AI_TUTOR: 'ai.tutor',
  DETAILED_ANALYTICS: 'analytics.detailed',
  MULTI_CHILD: 'profiles.multi_child',
} as const;
export type FeatureKey = (typeof FeatureKey)[keyof typeof FeatureKey];
export const FEATURE_KEYS = values(FeatureKey);

/** Free-tier limits applied when a parent has no active entitlement for a feature. */
/** The free public assessment (lead capture). */
export const ASSESSMENT = {
  questionCounts: [5, 10, 15] as const,
  /** Section value for a mix of Reading and Writing and Math. */
  mixed: 'MIXED',
  /** Version of the notice shown on the assessment form; stored on each lead. */
  noticeVersion: '2026-12-15',
} as const;
export type AssessmentQuestionCount = (typeof ASSESSMENT.questionCounts)[number];

/** Emails the admin can send to leads (Admin → Leads). */
export const LEAD_EMAIL_TEMPLATES = [
  'lead-invite',
  'lead-parent-invite',
  'lead-offer',
  'lead-message',
] as const;
export type LeadEmailTemplate = (typeof LEAD_EMAIL_TEMPLATES)[number];

/** `details.feature` of the 402 a free-plan child gets once today's downloads are used up. */
export const WORKSHEET_DAILY_LIMIT = 'printables.worksheets_daily';

export const FREE_TIER = {
  practiceQuestionsPerDay: 30,
  mockExamsPerMonth: 1,
  /**
   * Free plan: downloads per child per local day, shared by chapter/topic worksheets and paid
   * mock papers (each different one counts once; free mock papers never count).
   */
  worksheetsPerDay: 2,
  aiTutorMessagesPerDay: 0,
  maxStudents: 1,
} as const;

// ---------------------------------------------------------------------------
// Plans
// ---------------------------------------------------------------------------
/** Who buys a plan. Only parents for now. */
export const PlanAudience = { PARENT: 'PARENT' } as const;
export type PlanAudience = (typeof PlanAudience)[keyof typeof PlanAudience];

export const AiFeature = {
  QUESTION_GENERATION: 'QUESTION_GENERATION',
  TUTOR: 'TUTOR',
  HINT: 'HINT',
  EXPLANATION: 'EXPLANATION',
} as const;
export type AiFeature = (typeof AiFeature)[keyof typeof AiFeature];

export const NotificationType = {
  EXAM_COMPLETED: 'EXAM_COMPLETED',
  ACHIEVEMENT_EARNED: 'ACHIEVEMENT_EARNED',
  WEEKLY_SUMMARY: 'WEEKLY_SUMMARY',
  SUBSCRIPTION: 'SUBSCRIPTION',
  SYSTEM: 'SYSTEM',
} as const;
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];

export const ErrorCode = {
  VALIDATION_FAILED: 'VALIDATION_FAILED',
  UNAUTHENTICATED: 'UNAUTHENTICATED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  RATE_LIMITED: 'RATE_LIMITED',
  ONBOARDING_REQUIRED: 'ONBOARDING_REQUIRED',
  ENTITLEMENT_REQUIRED: 'ENTITLEMENT_REQUIRED',
  EXAM_CLOSED: 'EXAM_CLOSED',
  INVALID_TRANSITION: 'INVALID_TRANSITION',
  FEATURE_DISABLED: 'FEATURE_DISABLED',
  INTERNAL: 'INTERNAL',
  /** Temporary: route group not yet ported to the single-app server (migration Phase 2). */
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];
