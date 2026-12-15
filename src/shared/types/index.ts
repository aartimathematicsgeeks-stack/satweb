/**
 * Response DTOs returned by the API (`/api/v1`). These are the wire contract.
 * Dates are ISO-8601 strings. Money is in minor units (e.g. paise / cents).
 */
import type { PromoTerms } from '@/shared/billing/promo';
import type { MistakeType } from '@/shared/mistakes';
import type {
  AchievementCriterion,
  ActivityType,
  AssignmentKind,
  AssignmentSelection,
  AvatarKey,
  BillingInterval,
  BillingProvider,
  ConsentType,
  ContentEntityType,
  ContentStatus,
  Difficulty,
  ErrorCode,
  ExamAttemptStatus,
  FeatureKey,
  LessonSectionKind,
  NotificationType,
  PausePolicy,
  PaymentRequestKind,
  PaymentRequestMethod,
  PaymentRequestStatus,
  ParentInviteStatus,
  Permission,
  PracticeMode,
  PracticeSessionStatus,
  QuestionFormat,
  QuestionSource,
  QuestionType,
  RoleCode,
  SubscriptionStatus,
  UserStatus,
  PracticeLevel,
  PlanAudience,
} from '@/shared/constants';
import type { AnswerKey, LessonBlock, QuestionResponse } from '@/shared/validation';

export type ISODate = string;

export interface ApiErrorBody {
  error: { code: ErrorCode; message: string; details?: unknown; requestId?: string };
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

// ---------------------------------------------------------------------------
// Identity
// ---------------------------------------------------------------------------
export interface MeResponse {
  user: {
    id: string;
    email: string;
    name: string | null;
    roles: RoleCode[];
    permissions: Permission[];
    status: UserStatus;
    countryCode: string | null;
    /** Mobile number in E.164, when given. */
    phone: string | null;
  };
  parent: {
    id: string;
    preferredLanguage: string;
    studentCount: number;
    /** Email when a child earns badges. */
    emailAchievements: boolean;
    /** Sunday summary email covering all children. */
    emailWeeklySummary: boolean;
  } | null;
  /** True when the Supabase user exists but the parent profile/consents are not yet recorded. */
  onboardingRequired: boolean;
  /** True when the parent must re-accept updated legal terms. */
  consentRenewalRequired: boolean;
}

export interface StudentSessionResponse {
  accessToken: string;
  expiresAt: ISODate;
  student: StudentSummary;
}

export interface ConsentRecordDto {
  type: ConsentType;
  granted: boolean;
  version: string;
  updatedAt: ISODate;
}

// ---------------------------------------------------------------------------
// Academics
// ---------------------------------------------------------------------------
export interface CountryDto {
  id: string;
  code: string;
  name: string;
  currency: string;
  defaultLocale: string;
  gradeLabel: string;
  isActive: boolean;
}
export interface CurriculumDto {
  id: string;
  countryId: string;
  code: string;
  name: string;
  description: string | null;
  isActive: boolean;
}
export interface ExaminationProviderDto {
  id: string;
  countryId: string | null;
  code: string;
  name: string;
  website: string | null;
  description: string | null;
  isActive: boolean;
}
export interface ExaminationDto {
  id: string;
  providerId: string;
  providerName: string;
  subjectId: string | null;
  code: string;
  name: string;
  description: string | null;
  gradeIds: string[];
  isActive: boolean;
}
export interface GradeDto {
  id: string;
  level: number;
  name: string;
  isActive: boolean;
}
export interface SubjectDto {
  id: string;
  code: string;
  name: string;
  description: string | null;
  icon: string;
  color: string;
  order: number;
  isActive: boolean;
}
export interface SyllabusVersionDto {
  id: string;
  curriculumId: string;
  examinationId: string | null;
  gradeId: string;
  subjectId: string;
  version: string;
  effectiveFrom: ISODate;
  effectiveTo: ISODate | null;
  chapterIds: string[];
}
export interface ChapterDto {
  id: string;
  subjectId: string;
  gradeId: string;
  title: string;
  slug: string;
  description: string | null;
  order: number;
  isActive: boolean;
  topicCount: number;
}
export interface TopicDto {
  id: string;
  chapterId: string;
  title: string;
  slug: string;
  description: string | null;
  order: number;
  isActive: boolean;
}
export interface ConceptDto {
  id: string;
  topicId: string;
  title: string;
  summary: string | null;
  order: number;
}
/** GET /academics/catalog — everything needed for onboarding and public pages. */
export interface CatalogResponse {
  countries: CountryDto[];
  curricula: CurriculumDto[];
  providers: ExaminationProviderDto[];
  examinations: ExaminationDto[];
  grades: GradeDto[];
  subjects: SubjectDto[];
}

// ---------------------------------------------------------------------------
// Students
// ---------------------------------------------------------------------------
export interface StudentSummary {
  id: string;
  displayName: string;
  avatar: AvatarKey;
  grade: { id: string; level: number; name: string };
  country: { id: string; code: string; name: string; gradeLabel: string };
  curriculum: { id: string; name: string };
  examinations: { id: string; code: string; name: string }[];
  interests: string[];
  dailyGoalMinutes: number;
  aiTutorEnabled: boolean;
  /** Show the short chapter video on chapter pages. */
  lessonVideosEnabled: boolean;
  practiceLevel: PracticeLevel;
  createdAt: ISODate;
  /** Total SAT score the student is aiming for (null = not set). */
  targetScore: number | null;
  /** Next official SAT date, YYYY-MM-DD (null = not booked yet). */
  testDate: string | null;
}

// ---------------------------------------------------------------------------
// Questions (student-safe vs admin)
// ---------------------------------------------------------------------------
export interface QuestionOptionDto {
  key: string;
  label: string;
  imageUrl: string | null;
  side: 'LEFT' | 'RIGHT' | null;
}
export interface QuestionAssetDto {
  url: string;
  alt: string;
  role: 'STEM' | 'EXPLANATION';
}
/** A reading passage shared by the questions of a passage set. */
export interface PassageDto {
  id: string;
  title: string;
  /** Light markup, like question stems. */
  body: string;
  source: string | null;
}
/** Never contains the answer key, explanation or hint text. */
export interface StudentQuestionDto {
  questionId: string;
  versionId: string;
  type: QuestionType;
  format: QuestionFormat;
  difficulty: Difficulty;
  stem: string;
  options: QuestionOptionDto[];
  assets: QuestionAssetDto[];
  marks: number;
  expectedTimeSec: number;
  hasHint: boolean;
  /** FILL_BLANK: number of blanks. */
  blankCount: number;
  /** NUMERIC: expected unit, if any. */
  unit: string | null;
  topic: { id: string; title: string };
  /** Passage set: the passage to read first (shown above the question). Absent/null otherwise. */
  passage?: PassageDto | null;
  /** 1-based position of the question inside its passage set. */
  passageOrder?: number | null;
}
/** Revealed after answering (practice) or after submission (exams). */
export interface AnswerRevealDto {
  isCorrect: boolean;
  /** Fraction of marks earned (0–1). */
  scoreFraction: number;
  correctAnswer: AnswerKey;
  explanation: string;
  explanationAssets: QuestionAssetDto[];
}

export interface QuestionVersionDto {
  id: string;
  version: number;
  status: ContentStatus;
  type: QuestionType;
  format: QuestionFormat;
  difficulty: Difficulty;
  stem: string;
  options: QuestionOptionDto[];
  answerKey: AnswerKey;
  explanation: string;
  hint: string | null;
  marks: number;
  expectedTimeSec: number;
  learningObjective: string | null;
  assets: QuestionAssetDto[];
  changeNote: string | null;
  createdAt: ISODate;
  createdBy: { id: string; name: string | null } | null;
  passage?: PassageDto | null;
  passageOrder?: number | null;
}
export interface AdminPassageListItem extends PassageDto {
  externalId: string | null;
  /** Question versions that use this passage. */
  questionCount: number;
  createdAt: ISODate;
}
export interface AdminQuestionListItem {
  id: string;
  status: ContentStatus;
  type: QuestionType;
  difficulty: Difficulty;
  source: QuestionSource;
  stemPreview: string;
  topic: { id: string; title: string };
  chapter: { id: string; title: string };
  subject: { id: string; name: string };
  grade: { id: string; level: number };
  currentVersion: number;
  publishedVersion: number | null;
  tags: string[];
  updatedAt: ISODate;
}
export interface AdminQuestionDetail extends AdminQuestionListItem {
  topicId: string;
  conceptId: string | null;
  sourceReference: string | null;
  examinationIds: string[];
  /** The working (latest) version. */
  current: QuestionVersionDto;
  allowedTransitions: ContentStatus[];
}
export interface ContentReviewDto {
  id: string;
  entityType: ContentEntityType;
  entityId: string;
  fromStatus: ContentStatus;
  toStatus: ContentStatus;
  comment: string | null;
  actor: { id: string; name: string | null };
  createdAt: ISODate;
}
export interface ReviewQueueItem {
  entityType: ContentEntityType;
  entityId: string;
  title: string;
  status: ContentStatus;
  submittedAt: ISODate;
  submittedBy: { id: string; name: string | null } | null;
  context: string;
}

export interface ImportRowError {
  row: number;
  externalId?: string;
  errors: string[];
}
export interface ImportReport {
  importId: string | null;
  dryRun: boolean;
  fileName: string;
  totalRows: number;
  validRows: number;
  createdCount: number;
  duplicateCount: number;
  errors: ImportRowError[];
  /** Set when the exact same file content was already imported. */
  duplicateOfImportId: string | null;
}
export interface ImportJobDto {
  id: string;
  fileName: string;
  format: 'csv' | 'json';
  status: 'COMPLETED' | 'FAILED';
  totalRows: number;
  createdCount: number;
  errorCount: number;
  createdAt: ISODate;
  createdBy: { id: string; name: string | null } | null;
}

export interface AssetDto {
  id: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  alt: string | null;
  createdAt: ISODate;
}

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------
/** Lesson blocks as served to students: question blocks are resolved to safe DTOs. */
export type ServedLessonBlock =
  | Exclude<LessonBlock, { type: 'question' }>
  | { type: 'question'; questionId: string; question: StudentQuestionDto | null };

export interface LessonSectionDto {
  id: string;
  kind: LessonSectionKind;
  title: string;
  order: number;
  blocks: ServedLessonBlock[];
}
export interface AdminLessonSectionDto {
  id: string;
  kind: LessonSectionKind;
  title: string;
  order: number;
  blocks: LessonBlock[];
}
export interface AdminLessonListItem {
  id: string;
  title: string;
  status: ContentStatus;
  chapter: { id: string; title: string };
  topic: { id: string; title: string } | null;
  subject: { id: string; name: string };
  grade: { id: string; level: number };
  sectionCount: number;
  isLive: boolean;
  version: number;
  updatedAt: ISODate;
}
export interface AdminLessonDetail extends AdminLessonListItem {
  chapterId: string;
  topicId: string | null;
  summary: string | null;
  objectives: string[];
  estimatedMinutes: number;
  order: number;
  sections: AdminLessonSectionDto[];
  allowedTransitions: ContentStatus[];
}

// ---------------------------------------------------------------------------
// Student learning
// ---------------------------------------------------------------------------
export interface LearnSubjectDto {
  subject: SubjectDto;
  chapterCount: number;
  lessonsCompleted: number;
  lessonsTotal: number;
  /**
   * 0–1 through the subject's lessons (each lesson counts by the parts done), from lessons only:
   * practice answers never move it. Null before any lesson is started.
   */
  lessonProgress: number | null;
}
export interface LearnChapterListItem {
  id: string;
  title: string;
  description: string | null;
  order: number;
  topicCount: number;
  lessonsTotal: number;
  lessonsCompleted: number;
  questionsAvailable: number;
  /** 0–1 through the chapter's lessons (lessons only, as for subjects); null before any start. */
  lessonProgress: number | null;
}
export interface LearnChapterDetail {
  id: string;
  title: string;
  description: string | null;
  subject: SubjectDto;
  /** The chapter's "Chapter in Minutes" video (self-hosted MP4 + poster), unless none or switched off. */
  video?: { src: string; poster: string } | null;
  topics: {
    id: string;
    title: string;
    description: string | null;
    mastery: number | null;
    attempted: number;
    questionsAvailable: number;
  }[];
  lessons: {
    id: string;
    title: string;
    summary: string | null;
    estimatedMinutes: number;
    topicId: string | null;
    status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
    sectionsCompleted: number;
    sectionsTotal: number;
  }[];
  assessment: { bestScorePercent: number | null; attempts: number };
}
export interface LessonDetailDto {
  id: string;
  title: string;
  summary: string | null;
  objectives: string[];
  estimatedMinutes: number;
  chapter: { id: string; title: string };
  /** The chapter's video, for a teacher presenting the lesson (not sent to students). */
  video?: { src: string; poster: string } | null;
  subject: { id: string; name: string; color: string };
  sections: LessonSectionDto[];
  progress: { completedSectionIds: string[]; status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' };
  nextLessonId: string | null;
}
export interface LessonProgressResponse {
  completedSectionIds: string[];
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
  xpAwarded: number;
}

// ---------------------------------------------------------------------------
// Practice
// ---------------------------------------------------------------------------
export interface PracticeQuestionState {
  order: number;
  question: StudentQuestionDto;
  /** Present once answered. */
  answer: {
    response: QuestionResponse;
    hintUsed: boolean;
    timeTakenMs: number;
    reveal: AnswerRevealDto;
  } | null;
}
export interface PracticeSessionDetail {
  id: string;
  mode: PracticeMode;
  status: PracticeSessionStatus;
  title: string;
  /** The chapter a chapter, chapter-test or topic session belongs to (for the back link). */
  chapter?: { id: string; title: string } | null;
  startedAt: ISODate;
  completedAt: ISODate | null;
  questions: PracticeQuestionState[];
  correctCount: number;
  answeredCount: number;
  xpEarned: number;
}
export interface PracticeAnswerFeedback extends AnswerRevealDto {
  questionId: string;
  xpAwarded: number;
  /** Updated topic mastery 0–1 after this answer. */
  topicMastery: number;
  newAchievements: AchievementDto[];
  /** Mistake Detective: why this answer was wrong and how it will be retested (wrong answers). */
  mistake?: MistakeDiagnosisDto | null;
  /** Review Lab: how this retest moved the mistake it retests. */
  review?: ReviewProgressDto | null;
}

// ---------------------------------------------------------------- Mistake Detective
export type MistakePace = 'RUSHED' | 'TIME_PRESSURE';

export interface MistakeDiagnosisDto {
  mistakeId: string;
  /** What counts: the student's own answer to "what went wrong?", else the diagnosis. */
  type: MistakeType;
  diagnosis: MistakeType;
  selfReport: MistakeType | null;
  /** Why the chosen answer is tempting (authored with the question), when known. */
  why: string | null;
  pace: MistakePace | null;
  /** Times this exact question has been missed. */
  missCount: number;
  /** The skill lesson to relearn. */
  lesson: { id: string; title: string } | null;
  reviewStep: number;
  reviewSteps: number;
  nextReviewAt: string;
}

export interface ReviewProgressDto {
  mistakeId: string;
  correct: boolean;
  reviewStep: number;
  reviewSteps: number;
  fixed: boolean;
  nextReviewAt: string | null;
}

export type MistakeStatusDto = 'OPEN' | 'FIXED';

export interface MistakeListItem {
  id: string;
  status: MistakeStatusDto;
  type: MistakeType;
  diagnosis: MistakeType;
  selfReport: MistakeType | null;
  pace: MistakePace | null;
  source: 'PRACTICE' | 'EXAM';
  missCount: number;
  reviewStep: number;
  reviewSteps: number;
  /** Null once fixed. */
  nextReviewAt: string | null;
  due: boolean;
  lastMissedAt: string;
  fixedAt: string | null;
  difficulty: Difficulty;
  /** Plain-text start of the question (markup removed), for the list. */
  preview: string;
  topic: { id: string; title: string };
  chapter: { id: string; title: string };
  subject: { id: string; name: string; code: string };
}

export interface MistakeDetail extends MistakeListItem {
  question: StudentQuestionDto;
  response: QuestionResponse | null;
  reveal: AnswerRevealDto;
  why: string | null;
  lesson: { id: string; title: string } | null;
}

export interface MistakeLeak {
  chapterId: string;
  title: string;
  subject: { code: string; name: string };
  /** Misses in the window (each missed question counts once). */
  misses: number;
  open: number;
  byType: Partial<Record<MistakeType, number>>;
  /** The most common reason in this domain. */
  topType: MistakeType | null;
}

export interface MistakeSummary {
  windowDays: number;
  open: number;
  dueNow: number;
  fixed: number;
  /** Questions missed more than once. */
  repeated: number;
  /** Fixed in the window. */
  fixedInWindow: number;
  missesInWindow: number;
  nextDueAt: string | null;
  byType: Partial<Record<MistakeType, number>>;
  /** Domains ordered by misses in the window, most first. */
  leaks: MistakeLeak[];
}
export interface PracticeSummary {
  sessionId: string;
  mode: PracticeMode;
  total: number;
  answered: number;
  correct: number;
  accuracy: number;
  timeSpentSec: number;
  xpEarned: number;
  topicBreakdown: { topicId: string; title: string; attempted: number; correct: number }[];
  newAchievements: AchievementDto[];
  isPersonalBest: boolean;
}
export interface PracticeSessionListItem {
  id: string;
  mode: PracticeMode;
  title: string;
  status: PracticeSessionStatus;
  total: number;
  correct: number;
  startedAt: ISODate;
  completedAt: ISODate | null;
}
export interface DailyChallengeStatus {
  date: string;
  questionCount: number;
  completed: boolean;
  sessionId: string | null;
  correct: number | null;
}

// ---------------------------------------------------------------------------
// Exams
// ---------------------------------------------------------------------------
export interface ExamListItem {
  id: string;
  title: string;
  description: string | null;
  examination: { id: string; code: string; name: string } | null;
  durationMinutes: number;
  totalQuestions: number;
  totalMarks: number;
  hasNegativeMarking: boolean;
  isFree: boolean;
  /** False if the student's plan does not include it (free-tier limit). */
  accessible: boolean;
  attemptsUsed: number;
  maxAttempts: number | null;
  inProgressAttemptId: string | null;
  bestScorePercent: number | null;
}
export interface ExamTemplateDetail extends ExamListItem {
  instructions: string | null;
  pausePolicy: PausePolicy;
  sections: {
    id: string;
    title: string;
    subjectName: string | null;
    questionCount: number;
    marks: number;
    negativeMarks: number;
  }[];
}
export interface ExamAttemptQuestionDto {
  attemptQuestionId: string;
  order: number;
  sectionId: string;
  marks: number;
  negativeMarks: number;
  question: StudentQuestionDto;
}
export interface ExamAnswerStateDto {
  attemptQuestionId: string;
  response: QuestionResponse | null;
  markedForReview: boolean;
  clientSeq: number;
  updatedAt: ISODate;
}
export interface ExamAttemptState {
  id: string;
  templateId: string;
  title: string;
  status: ExamAttemptStatus;
  pausePolicy: PausePolicy;
  pausesRemaining: number;
  startedAt: ISODate;
  /** Server-authoritative. Clients compute a countdown from remainingMs + local receipt time. */
  deadlineAt: ISODate | null;
  serverNow: ISODate;
  remainingMs: number;
  sections: { id: string; title: string; instructions: string | null }[];
  questions: ExamAttemptQuestionDto[];
  answers: ExamAnswerStateDto[];
}
export interface SaveExamAnswersResponse {
  saved: { attemptQuestionId: string; clientSeq: number; applied: boolean }[];
  serverNow: ISODate;
  remainingMs: number;
  status: ExamAttemptStatus;
}
export interface SubmitExamResponse {
  attemptId: string;
  status: ExamAttemptStatus;
  submittedAt: ISODate;
}
export interface ExamResultDetail {
  attemptId: string;
  templateId: string;
  title: string;
  status: ExamAttemptStatus;
  submittedAt: ISODate;
  score: number;
  maxScore: number;
  percentage: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  timeSpentSec: number;
  sections: {
    sectionId: string;
    title: string;
    score: number;
    maxScore: number;
    correct: number;
    incorrect: number;
    unanswered: number;
  }[];
  subjects: {
    subjectId: string;
    name: string;
    score: number;
    maxScore: number;
    accuracy: number;
  }[];
  topics: { topicId: string; title: string; correct: number; total: number; accuracy: number }[];
  questions: {
    attemptQuestionId: string;
    order: number;
    question: StudentQuestionDto;
    response: QuestionResponse | null;
    marksAwarded: number;
    reveal: AnswerRevealDto;
  }[];
  recommendations: RecommendationDto[];
  isPersonalBest: boolean;
}
export interface ExamAttemptListItem {
  id: string;
  templateId: string;
  title: string;
  status: ExamAttemptStatus;
  startedAt: ISODate;
  submittedAt: ISODate | null;
  percentage: number | null;
  score: number | null;
  maxScore: number | null;
}

/** Teacher assignments ------------------------------------------------------------------------ */
export type AssignmentStatus = 'UPCOMING' | 'OPEN' | 'CLOSED' | 'CANCELLED';

export interface AssignmentSummary {
  id: string;
  title: string;
  kind: AssignmentKind;
  selection: AssignmentSelection;
  status: AssignmentStatus;
  startsAt: ISODate;
  endsAt: ISODate;
  durationMinutes: number;
  totalQuestions: number;
  totalMarks: number;
  /** "Math · Algebra · Linear functions" for a practice, the mock test's title for a mock. */
  scope: string;
  difficulty: Difficulty | null;
  /** Students who can take it / have submitted / are absent (only after it closes). */
  counts: { eligible: number; submitted: number; absent: number };
}

export interface AssignmentStaffItem extends AssignmentSummary {
  createdBy: string | null;
  cancelledAt: ISODate | null;
}

/** One leaderboard line. Equal scores share a rank; absent students have no rank. */
export interface LeaderboardRow {
  rank: number | null;
  /** Staff views only. */
  studentId: string | null;
  displayName: string;
  avatar: string;
  status: 'SUBMITTED' | 'IN_PROGRESS' | 'NOT_STARTED' | 'ABSENT';
  score: number | null;
  maxScore: number | null;
  percentage: number | null;
  timeSpentSec: number | null;
  submittedAt: ISODate | null;
  /** Staff views: the attempt, for the result page. */
  attemptId: string | null;
  /** The child this view is for. */
  isYou: boolean;
}

export interface AssignmentDetail extends AssignmentSummary {
  /** Ranks can still change while it is open. */
  provisional: boolean;
  leaderboard: LeaderboardRow[];
  /** The viewing child's own line (parent and student views). */
  you: LeaderboardRow | null;
  /** Staff only. */
  createdBy: string | null;
  cancelledAt: ISODate | null;
}

/** A child's line in their list of assignments. */
export interface StudentAssignmentItem extends AssignmentSummary {
  you: LeaderboardRow;
  /** Students ranked (submitted) so far. */
  rankedCount: number;
  provisional: boolean;
}

export interface RankPoint {
  assignmentId: string;
  title: string;
  kind: AssignmentKind;
  /** When the child submitted. */
  date: ISODate;
  rank: number;
  rankedCount: number;
  percentage: number;
  provisional: boolean;
}

/** What a teacher can choose from when setting an assignment. */
export interface AssignmentOptions {
  grades: {
    id: string;
    name: string;
    subjects: {
      id: string;
      name: string;
      questionCount: number;
      chapters: {
        id: string;
        title: string;
        questionCount: number;
        topics: { id: string; title: string; questionCount: number }[];
      }[];
    }[];
  }[];
  mocks: {
    id: string;
    title: string;
    gradeId: string;
    durationMinutes: number;
    totalQuestions: number;
  }[];
  /** Every active student, for choosing who it is for (filtered by class in the form). */
  students: {
    id: string;
    displayName: string;
    avatar: string;
    gradeId: string;
    /** The (primary) parent's name or email, to tell same-named students apart. */
    parent: string | null;
  }[];
}

export interface StudentAssignments {
  items: StudentAssignmentItem[];
  /** Oldest first. */
  timeline: RankPoint[];
}

/** Admin */
export interface AdminExamTemplateListItem {
  id: string;
  title: string;
  status: ContentStatus;
  grade: { id: string; level: number };
  examination: { id: string; code: string } | null;
  durationMinutes: number;
  totalQuestions: number;
  totalMarks: number;
  version: number;
  updatedAt: ISODate;
}
export interface AdminExamTemplateDetail extends AdminExamTemplateListItem {
  description: string | null;
  instructions: string | null;
  examinationId: string | null;
  gradeId: string;
  pausePolicy: PausePolicy;
  maxPauses: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  maxAttempts: number | null;
  isFree: boolean;
  sections: {
    id: string;
    title: string;
    subjectId: string | null;
    instructions: string | null;
    order: number;
    rules: {
      id: string;
      chapterId: string | null;
      topicId: string | null;
      questionId: string | null;
      difficulty: Difficulty | null;
      questionType: QuestionType | null;
      count: number;
      marksPerQuestion: number;
      negativeMarksPerQuestion: number;
      /** Passage-set rule (both set or both null). */
      passageSets?: number | null;
      questionsPerPassage?: number | null;
    }[];
  }[];
  allowedTransitions: ContentStatus[];
}
export interface ExamTemplatePreview {
  templateId: string;
  totalQuestions: number;
  totalMarks: number;
  durationMinutes: number;
  isValid: boolean;
  sections: {
    sectionId: string;
    title: string;
    rules: {
      ruleId: string;
      description: string;
      requested: number;
      available: number;
      ok: boolean;
      /** Passage-set rules: passages wanted, and passages with enough questions available. */
      passages?: { requested: number; available: number } | null;
    }[];
  }[];
  difficultyDistribution: Record<Difficulty, number>;
  warnings: string[];
}

// ---------------------------------------------------------------------------
// Analytics, gamification, recommendations
// ---------------------------------------------------------------------------
export interface AchievementDto {
  id: string;
  code: string;
  name: string;
  description: string;
  icon: string;
  criterion: AchievementCriterion;
  threshold: number;
  xpReward: number;
  earnedAt: ISODate | null;
  /** 0–1 progress towards the threshold. */
  progress: number;
}
export interface LevelInfo {
  level: number;
  totalXp: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
  title: string;
}
export interface DailyActivityPoint {
  date: string;
  minutes: number;
  questionsAttempted: number;
  questionsCorrect: number;
  lessonsCompleted: number;
  xp: number;
}
export interface StudentProgressReport {
  studentId: string;
  level: LevelInfo;
  streak: { current: number; longest: number; activeToday: boolean };
  todayMinutes: number;
  dailyGoalMinutes: number;
  totals: {
    questionsAttempted: number;
    questionsCorrect: number;
    accuracy: number | null;
    lessonsCompleted: number;
    examsCompleted: number;
    learningMinutes: number;
  };
  week: DailyActivityPoint[];
  achievementsEarned: number;
  achievementsTotal: number;
}
export interface PerformanceEntry {
  id: string;
  name: string;
  attempted: number;
  correct: number;
  /** null when attempted < MIN_ATTEMPTS_FOR_INSIGHT. */
  accuracy: number | null;
  mastery: number | null;
  band: 'STRONG' | 'DEVELOPING' | 'NEEDS_PRACTICE' | 'NOT_ENOUGH_DATA';
}
export interface StudentPerformanceReport {
  studentId: string;
  subjects: PerformanceEntry[];
  chapters: (PerformanceEntry & { subjectId: string })[];
  topics: (PerformanceEntry & { chapterId: string; subjectId: string })[];
  exams: {
    attemptId: string;
    title: string;
    submittedAt: ISODate;
    percentage: number;
    score: number;
    maxScore: number;
  }[];
}
export interface RecommendationDto {
  kind:
    'PRACTICE_TOPIC' | 'CONTINUE_LESSON' | 'START_CHAPTER' | 'TAKE_MOCK' | 'REVISE' | 'KEEP_STREAK';
  title: string;
  /** Plain-language reason grounded in the student's real data. */
  reason: string;
  /** Parent-facing phrasing, e.g. "doing well in fractions but needs practice in decimals". */
  parentMessage: string;
  priority: number;
  target: {
    subjectId?: string;
    chapterId?: string;
    topicId?: string;
    lessonId?: string;
    examTemplateId?: string;
  };
  /** Evidence numbers backing the reason. */
  evidence: { attempted?: number; correct?: number; accuracy?: number; daysSincePractice?: number };
}
export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  occurredAt: ISODate;
  durationSec: number;
  detail: string | null;
}
export interface StudentDashboard {
  student: StudentSummary;
  progress: StudentProgressReport;
  subjects: LearnSubjectDto[];
  continueLearning: {
    lessonId: string;
    title: string;
    chapterTitle: string;
    subjectName: string;
    sectionsCompleted: number;
    sectionsTotal: number;
  } | null;
  recommendations: RecommendationDto[];
  upcomingExams: ExamListItem[];
  dailyChallenge: DailyChallengeStatus;
  recentAchievements: AchievementDto[];
}
/** Parent overview for one child. */
/** A class a child has learnt in (progress is kept per class), newest class first. */
export interface ChildClassDto {
  gradeId: string;
  level: number;
  /** The class the child is in now; the others are earlier classes to look back at. */
  current: boolean;
  totalXp: number;
  achievementsEarned: number;
  /** Student-local date (YYYY-MM-DD) of the last learning in that class. */
  lastActiveDate: string | null;
}

export interface ParentChildOverview {
  student: StudentSummary;
  progress: StudentProgressReport;
  strengths: PerformanceEntry[];
  needsPractice: PerformanceEntry[];
  recentExams: ExamAttemptListItem[];
  recommendations: RecommendationDto[];
  /** Parent-only hint to change the practice level; null when the current level fits. */
  levelSuggestion: PracticeLevelSuggestion | null;
}

export interface PracticeLevelSuggestion {
  direction: 'UP' | 'DOWN';
  to: PracticeLevel;
  /** Share correct over the answers considered. */
  accuracyPercent: number;
  answers: number;
}

// ---------------------------------------------------------------------------
// Billing
// ---------------------------------------------------------------------------
export interface PlanPriceDto {
  id: string;
  currency: string;
  amountMinor: number;
  interval: BillingInterval;
  /** Admin listing only: the country this price is for (null = default price). */
  countryId?: string | null;
}

/** A promo code's terms as shown to a parent who entered it (see shared/billing/promo). */
export type PromoPreviewDto = PromoTerms;
/** The promo code advertised on the public site, while it is live. */
export interface PublicOfferDto extends PromoTerms {
  /** Empty = every country. */
  countryCodes: string[];
  /** Also works on gifts. */
  allowGifts: boolean;
  expiresAt: ISODate | null;
}

/** A published testimonial as shown on the public site. */
export interface PublicTestimonialDto {
  id: string;
  authorName: string;
  authorRole: string | null;
  city: string | null;
  /** ISO 3166-1 alpha-2. */
  countryCode: string | null;
  /** 1–5, or null when the author gave no rating. */
  rating: number | null;
  /** Empty only for a REQUESTED testimonial that hasn't been written yet (admin view). */
  body: string;
}

export type TestimonialStatus = 'REQUESTED' | 'SUBMITTED' | 'PUBLISHED' | 'HIDDEN';

/** Admin view of a testimonial. */
export interface TestimonialDto extends PublicTestimonialDto {
  status: TestimonialStatus;
  featured: boolean;
  sortOrder: number;
  /** Admin only: where it came from and how the author agreed to publication. */
  sourceNote: string | null;
  /** The account it was requested from or written by (null for entries added by hand). */
  userEmail: string | null;
  requestedAt: ISODate | null;
  submittedAt: ISODate | null;
  publishedAt: ISODate | null;
  createdAt: ISODate;
  updatedAt: ISODate;
}

/** A parent account that can be asked for a testimonial (Admin → Testimonials → Request). */
export interface TestimonialCandidateDto {
  userId: string;
  name: string | null;
  email: string;
  childCount: number;
  lastSeenAt: ISODate | null;
  createdAt: ISODate;
  /** Status of this account's existing testimonial, if any (then it can't be asked again). */
  testimonialStatus: TestimonialStatus | null;
}

/** Result of sending testimonial requests. */
export interface TestimonialRequestResultDto {
  requested: number;
  /** Accounts skipped: already asked or written one, inactive, or not found. */
  skipped: number;
}

/** The public /testimonial/<token> form. */
export interface TestimonialFormDto {
  /** OPEN: not written yet; SUBMITTED: written, can still be edited; CLOSED: already reviewed. */
  state: 'OPEN' | 'SUBMITTED' | 'CLOSED';
  /** First name for the greeting. */
  firstName: string | null;
  authorName: string;
  authorRole: string | null;
  city: string | null;
  countryCode: string | null;
  rating: number | null;
  body: string;
}

/** Admin view of a promo code with usage. */
export interface PromoCodeDto extends PromoTerms {
  id: string;
  countryCodes: string[];
  maxRedemptions: number | null;
  startsAt: ISODate | null;
  expiresAt: ISODate | null;
  isActive: boolean;
  /** Advertised on the public site (top bar and pricing page). */
  featured: boolean;
  /** Can also be used when buying a gift. */
  allowGifts: boolean;
  /** Paid redemptions (subscriptions and gifts). */
  redeemedCount: number;
  /** Checkouts started with the code but not (yet) paid. */
  pendingCount: number;
  createdAt: ISODate;
}
export interface PlanDto {
  id: string;
  code: string;
  name: string;
  description: string;
  featureKeys: FeatureKey[];
  /** Student profiles the parent may create. */
  maxStudents: number;
  audience: PlanAudience;
  isFree: boolean;
  prices: PlanPriceDto[];
  highlighted: boolean;
  /** Inactive plans are hidden from new checkouts (admin listing includes them). */
  isActive: boolean;
}
export interface SubscriptionDto {
  id: string;
  plan: { code: string; name: string };
  status: SubscriptionStatus;
  provider: BillingProvider;
  interval: BillingInterval;
  currentPeriodEnd: ISODate | null;
  cancelAtPeriodEnd: boolean;
}
export interface BillingOverview {
  subscription: SubscriptionDto | null;
  entitlements: { featureKey: FeatureKey; validUntil: ISODate | null }[];
  freeTier: {
    practiceQuestionsPerDay: number;
    worksheetsPerDay: number;
    mockExamsPerMonth: number;
    maxStudents: number;
  };
  payments: {
    id: string;
    amountMinor: number;
    currency: string;
    status: string;
    createdAt: ISODate;
    /** A PDF invoice can be downloaded (GET /billing/payments/:id/invoice). */
    hasInvoice: boolean;
  }[];
  /** 'live' when Stripe is configured; 'mock' in development without credentials. */
  providerMode: 'live' | 'mock';
  /** A pla SATGenius gave the account by hand (ADMIN entitlements), when one is in force. */
  adminGrant: { plan: { code: string; name: string }; validUntil: ISODate | null } | null;
  /** Gifts claimed by this account that are running or still to come, soonest first. */
  gifts: GiftGrantDto[];
}
export interface CheckoutResponse {
  checkoutUrl: string;
  checkoutId: string;
  providerMode: 'live' | 'mock';
}

// ---------------------------------------------------------------------------
// AI
// ---------------------------------------------------------------------------
export interface AiTutorReply {
  reply: string;
  /** Remaining tutor messages today. */
  remainingToday: number;
  providerMode: 'live' | 'mock';
}
export interface AiGenerationResult {
  created: AdminQuestionListItem[];
  rejected: { index: number; errors: string[] }[];
  providerMode: 'live' | 'mock';
}

// ---------------------------------------------------------------------------
// Notifications & admin ops
// ---------------------------------------------------------------------------
export interface NotificationDto {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  studentId: string | null;
  readAt: ISODate | null;
  createdAt: ISODate;
}
export interface AdminUserDto {
  id: string;
  email: string;
  name: string | null;
  /** E.164, when given at sign-up. */
  phone: string | null;
  roles: RoleCode[];
  status: UserStatus;
  studentCount: number;
  createdAt: ISODate;
  lastSeenAt: ISODate | null;
}
// ---------------------------------------------------------------- staff view of children
/** A parent linked to a child, as staff see them. */
export interface StaffParentDto {
  userId: string;
  name: string | null;
  email: string;
  phone: string | null;
}
export interface StaffStudentListItem {
  id: string;
  displayName: string;
  avatar: string;
  /** e.g. "SAT" programme label, as gradeLabel() renders it. */
  grade: StudentSummary['grade'];
  country: StudentSummary['country'];
  parents: StaffParentDto[];
  createdAt: ISODate;
  /** Student-local date of the last learning activity. */
  lastActiveDate: string | null;
  totalXp: number;
  questionsAttempted: number;
  /** Set when a parent deleted the child; the data is erased on `erasesAt`. */
  deletedAt: ISODate | null;
  erasesAt: ISODate | null;
}
export interface StaffStudentDetail {
  student: StudentSummary;
  parents: StaffParentDto[];
  timezone: string;
  deletedAt: ISODate | null;
  erasesAt: ISODate | null;
  /** First and last student-local dates with any activity (bounds the calendar). */
  firstActiveDate: string | null;
  lastActiveDate: string | null;
}
/** One day of the activity calendar (all classes together). */
export interface StaffCalendarDay extends DailyActivityPoint {
  /** Number of recorded activities (answers included). */
  activities: number;
}
export interface StaffCalendarMonth {
  month: string;
  dailyGoalMinutes: number;
  days: StaffCalendarDay[];
}
export interface StaffActivityItem extends ActivityItem {
  /** Student-local date. */
  date: string;
  xp: number;
}

export interface AuditLogDto {
  id: string;
  action: string;
  entityType: string;
  entityId: string | null;
  actor: { id: string; name: string | null; email: string | null } | null;
  metadata: unknown;
  createdAt: ISODate;
}
export interface FeatureFlagDto {
  key: string;
  enabled: boolean;
  description: string | null;
  updatedAt: ISODate;
}
export interface AppSettingDto {
  key: string;
  value: unknown;
  updatedAt: ISODate;
}
export interface AdminStats {
  users: { parents: number; students: number; staff: number };
  content: {
    questionsPublished: number;
    questionsPendingReview: number;
    lessonsPublished: number;
    examTemplatesPublished: number;
  };
  activity: { practiceAnswers7d: number; examsSubmitted7d: number; activeStudents7d: number };
  subscriptions: { active: number };
}
export interface PublicConfig {
  brand: { productName: string; companyName: string; tagline: string; supportEmail: string };
  features: Record<string, boolean>;
  supabase: { url: string; anonKey: string } | null;
}

// ---------------------------------------------------------------------------
// Printables: offline exam papers and worksheets (rendered to PDF by the browser)
// ---------------------------------------------------------------------------
export type PrintableKind = 'EXAM' | 'WORKSHEET';
export interface PrintableQuestionDto {
  /** Continuous numbering across sections (1-based). */
  number: number;
  marks: number;
  /** Marks deducted for a wrong answer (0 = no penalty). */
  negativeMarks: number;
  question: StudentQuestionDto;
}
export interface PrintableSectionDto {
  title: string;
  instructions: string | null;
  questions: PrintableQuestionDto[];
}
export interface PrintableAnswerDto {
  number: number;
  correctAnswer: AnswerKey;
  explanation: string | null;
  /** Pictures that belong to the worked explanation (printed with it). */
  explanationAssets: QuestionAssetDto[];
}
/**
 * A generated offline paper. Unlike the online exam endpoints this DOES include the answer key
 * (printed on separate pages); generating one never creates an attempt.
 */
export interface PrintablePaperDto {
  kind: PrintableKind;
  title: string;
  subtitle: string | null;
  /** e.g. "Digital SAT". */
  className: string;
  subjectName: string | null;
  /** Exam duration, or a suggested time for worksheets. */
  durationMinutes: number | null;
  totalMarks: number | null;
  instructions: string | null;
  /** Pass back as `?seed=` to regenerate exactly this paper. */
  seed: string;
  /** The child's name, printed on the paper's Name line (null = a blank line, e.g. class papers). */
  studentName: string | null;
  generatedAt: ISODate;
  sections: PrintableSectionDto[];
  answerKey: PrintableAnswerDto[];
}
export interface PrintableExamItem {
  id: string;
  title: string;
  examination: { id: string; code: string; name: string } | null;
  durationMinutes: number;
  totalQuestions: number;
  totalMarks: number;
  isFree: boolean;
  /** False when the paper needs a plan the family doesn't have. */
  downloadable: boolean;
}
export interface PrintableTopicItem {
  id: string;
  title: string;
  questionsAvailable: number;
}
export interface PrintableChapterItem {
  id: string;
  title: string;
  questionsAvailable: number;
  topics: PrintableTopicItem[];
}
export interface PrintableSubjectItem {
  id: string;
  name: string;
  color: string;
  chapters: PrintableChapterItem[];
}
/** What can be printed for a child: mock test papers and chapter/topic worksheets. */
export interface PrintablesCatalogDto {
  studentId: string;
  displayName: string;
  className: string;
  exams: PrintableExamItem[];
  subjects: PrintableSubjectItem[];
  /** Free plan: different chapter/topic worksheets allowed and opened today; null = unlimited. */
  worksheetsToday: { limit: number; used: number } | null;
}
// ---------------------------------------------------------------------------
// Free public assessment & leads
// ---------------------------------------------------------------------------

export interface AssessmentOptionsDto {
  /** "Class" or "Grade" for the visitor's country; `grades[].name` already uses it. */
  gradeLabel: string;
  grades: { level: number; name: string }[];
  subjects: { code: string; name: string }[];
  /** Published questions by grade level, then subject code. Missing = none. */
  available: Record<number, Record<string, number>>;
  questionCounts: number[];
}

export interface AssessmentStartResponse {
  assessmentId: string;
  /** Needed to submit; only the browser that started the assessment has it. */
  token: string;
  gradeName: string;
  /** Null = mixed subjects. */
  subjectName: string | null;
  questions: StudentQuestionDto[];
}

export type AssessmentBand = 'strong' | 'developing' | 'needs_practice';

export interface AssessmentTopicResult {
  title: string;
  subjectName: string;
  total: number;
  correct: number;
}

export interface AssessmentResultDto {
  assessmentId: string;
  /** Class level (1–10), for the sign-up hand-off. */
  gradeLevel: number;
  gradeName: string;
  /** Null = mixed subjects. */
  subjectCode: string | null;
  subjectName: string | null;
  total: number;
  correct: number;
  scorePercent: number;
  band: AssessmentBand;
  subjects: { code: string; name: string; total: number; correct: number }[];
  /** Topics answered fully right. */
  strengths: AssessmentTopicResult[];
  /** Topics with at least one wrong answer. */
  focus: AssessmentTopicResult[];
  review: {
    question: StudentQuestionDto;
    response: QuestionResponse | null;
    reveal: AnswerRevealDto;
  }[];
}

export interface AdminLeadDto {
  id: string;
  email: string;
  /** E.164; null for leads from before the number was asked for. */
  phone: string | null;
  gradeLevel: number;
  /** Null = mixed subjects. */
  subjectCode: string | null;
  subjectName: string | null;
  countryCode: string | null;
  marketingOptIn: boolean;
  unsubscribedAt: ISODate | null;
  /** A parent account exists with this email. */
  hasAccount: boolean;
  assessment: {
    status: 'IN_PROGRESS' | 'COMPLETED';
    questionCount: number;
    correctCount: number | null;
    scorePercent: number | null;
    startedAt: ISODate;
    completedAt: ISODate | null;
  } | null;
  emailCount: number;
  lastEmailAt: ISODate | null;
  createdAt: ISODate;
}

export interface AdminLeadDetailDto extends AdminLeadDto {
  source: string;
  noticeVersion: string;
  strengths: AssessmentTopicResult[];
  focus: AssessmentTopicResult[];
  emails: {
    id: string;
    template: string;
    subject: string;
    status: string;
    createdAt: ISODate;
    sentAt: ISODate | null;
  }[];
}

export interface LeadStatsDto {
  total: number;
  last7Days: number;
  completed: number;
  /** Opted in and not unsubscribed. */
  reachable: number;
  registered: number;
}

export interface LeadEmailPreviewDto {
  subject: string;
  html: string;
  text: string;
  /** Leads that will receive it. */
  recipientCount: number;
  /** Matched leads left out, by reason. */
  excluded: { notOptedIn: number; unsubscribed: number; registered: number };
}

export interface LeadCampaignDto {
  id: string;
  template: string;
  subject: string;
  recipientCount: number;
  sent: number;
  pending: number;
  failed: number;
  skipped: number;
  createdByEmail: string | null;
  createdAt: ISODate;
}

// ---------------------------------------------------------------------------
// Admin: revenue dashboard
// ---------------------------------------------------------------------------
export interface CountSlice {
  key: string;
  label: string;
  count: number;
}

/** Money in one currency (minor units). Currencies are never converted or summed together. */
export interface CurrencyRevenueDto {
  currency: string;
  /** Collected from paid invoices, real payments only. */
  thisMonthMinor: number;
  last30DaysMinor: number;
  allTimeMinor: number;
  /** Monthly recurring revenue estimate from running paid plans (yearly ÷ 12). */
  mrrMinor: number;
  /** Part of mrrMinor from parents (all of it, while parents are the only buyers). */
  mrrParentsMinor: number;
}

export interface RevenueMonthDto {
  /** YYYY-MM (UTC). */
  month: string;
  currency: string;
  parentsMinor: number;
}

export interface GrowthMonthDto {
  month: string;
  newParents: number;
  newPaidParents: number;
  cancellations: number;
}

export interface RecentPaymentDto {
  at: ISODate;
  kind: 'PARENT';
  /** Parent email (admin-only view). */
  who: string;
  plan: string;
  amountMinor: number;
  currency: string;
  status: string;
}

export interface RevenueDashboardDto {
  generatedAt: ISODate;
  months: number;
  parents: {
    total: number;
    free: number;
    paid: number;
    trialing: number;
    pastDue: number;
    /** Paid, but renewal switched off. */
    cancelling: number;
    byPlan: CountSlice[];
    byInterval: CountSlice[];
  };
  revenue: CurrencyRevenueDto[];
  monthly: RevenueMonthDto[];
  growth: GrowthMonthDto[];
  recent: RecentPaymentDto[];
  /** Mock/test-mode payments left out of every money figure. */
  testPaymentsExcluded: number;
  /** What Stripe actually paid out, in the payout (bank) currency. Null when Stripe isn't configured. */
  settlement: SettlementDto | null;
}

export interface SettlementTotalsDto {
  grossMinor: number;
  feeMinor: number;
  /** Gross minus Stripe fees minus refunds: what reaches the bank. */
  netMinor: number;
  refundsMinor: number;
  payments: number;
}

/** From Stripe balance transactions (charges and refunds), already converted by Stripe. */
export interface SettlementDto {
  /** Payout currency, e.g. "USD". */
  currency: string;
  thisMonth: SettlementTotalsDto;
  last30Days: SettlementTotalsDto;
  /** The selected window (months). */
  period: SettlementTotalsDto;
  monthly: (SettlementTotalsDto & { month: string })[];
  /** Average rate Stripe used per charged currency (payout minor units per charged minor unit). */
  rates: { currency: string; rate: number; payments: number }[];
  /** Running plans' monthly value converted at `rates` (same-currency plans need no rate). */
  mrrMinor: number;
  /** Currencies with running plans but no Stripe payment yet to take a rate from. */
  unconverted: { currency: string; mrrMinor: number }[];
  /** Set when Stripe could not be read; the rest of the dashboard still works. */
  error: string | null;
}

// ---------------------------------------------------------------------------
// Payment requests (admin-sent payment links and invoices)
// ---------------------------------------------------------------------------
export interface PaymentRequestDto {
  id: string;
  kind: PaymentRequestKind;
  method: PaymentRequestMethod;
  status: PaymentRequestStatus;
  planCode: string;
  planName: string;
  interval: BillingInterval;
  currency: string;
  /** Price of one period, before the promo discount. */
  amountMinor: number;
  discountMinor: number;
  promoCode: string | null;
  sentTo: string[];
  sentAt: ISODate;
  sendCount: number;
  /** LINK: link validity; INVOICE: due date. */
  expiresAt: ISODate;
  openedAt: ISODate | null;
  paidAt: ISODate | null;
  cancelledAt: ISODate | null;
  createdAt: ISODate;
  /** Where the payer pays: the /pay link, or the hosted invoice page. */
  payUrl: string;
  invoicePdfUrl: string | null;
}

export interface PaymentRequestsDto {
  /** Who an email would go to now (the parent). */
  recipients: string[];
  requests: PaymentRequestDto[];
  providerMode: 'live' | 'mock';
}

/** What a gift is, as the recipient and the buyer see it. */
export interface GiftSummaryDto {
  planCode: string;
  planName: string;
  /** Child profiles the plan allows. */
  maxStudents: number;
  featureKeys: FeatureKey[];
  months: number;
  theme: string;
  purchaserName: string;
  recipientName: string;
  message: string | null;
}

/** GET /gifts/:code — the recipient's page (/gift/redeem/<code>). */
export interface GiftViewDto extends GiftSummaryDto {
  code: string;
  /** READY: can be claimed; CLAIMED: already added to an account. */
  state: 'READY' | 'CLAIMED' | 'EXPIRED' | 'REFUNDED' | 'UNPAID';
  claimBy: ISODate | null;
  /** True when the signed-in parent is the one who claimed it. */
  claimedByYou: boolean;
  /** Set when claimed by the signed-in parent: the gifted period. */
  startsAt: ISODate | null;
  endsAt: ISODate | null;
}

/** GET /gifts/orders/:token — the buyer's private page (/gift/order/<token>). */
export interface GiftOrderDto extends GiftSummaryDto {
  status: 'PENDING' | 'PAID' | 'REDEEMED' | 'REFUNDED';
  /** What the buyer paid (after any promo code). */
  amountMinor: number;
  /** Promo discount included in the price (0 = none), and its code. */
  discountMinor: number;
  promoCode: string | null;
  currency: string;
  recipientEmail: string;
  /** Null until paid (the code is only shown once it works). */
  code: string | null;
  /** /gift/redeem/<code> (null until paid). */
  claimUrl: string | null;
  /** When the recipient's email goes out (null = straight after payment). */
  deliverAt: ISODate | null;
  emailSent: boolean;
  paidAt: ISODate | null;
  claimBy: ISODate | null;
  redeemedAt: ISODate | null;
  providerMode: 'live' | 'mock';
}

/** A signed-in parent's sent gifts (GET /gifts/sent). */
export interface SentGiftDto {
  orderToken: string;
  status: GiftOrderDto['status'];
  planName: string;
  months: number;
  theme: string;
  recipientName: string;
  amountMinor: number;
  currency: string;
  paidAt: ISODate | null;
  redeemedAt: ISODate | null;
}

/** A gifted period on the recipient's account (billing overview). */
export interface GiftGrantDto {
  planCode: string;
  planName: string;
  purchaserName: string;
  months: number;
  startsAt: ISODate;
  endsAt: ISODate;
}

/** POST /gifts/promo — a promo code applied to a gift before paying. */
export interface GiftPromoPreviewDto extends PromoTerms {
  /** The gift's price before the code. */
  priceMinor: number;
  discountMinor: number;
  /** What the buyer pays. */
  totalMinor: number;
  currency: string;
}

export interface GiftCheckoutResponse extends CheckoutResponse {
  /** The buyer's private page token (/gift/order/<token>). */
  orderToken: string;
}

export interface GiftRedeemResponse {
  planName: string;
  months: number;
  startsAt: ISODate;
  endsAt: ISODate;
  /** True when a running subscription's next payment moved back by the gift's length. */
  renewalPushedTo: ISODate | null;
}

/** The public /pay/<token> page. */
export interface PaymentLinkDto {
  /**
   * READY: can be paid now. ALREADY_ACTIVE: the family already has a paid plan, so
   * nothing is charged. The other states mean the link can't be used.
   */
  state: 'READY' | 'PAID' | 'EXPIRED' | 'CANCELLED' | 'ALREADY_ACTIVE';
  kind: PaymentRequestKind;
  method: PaymentRequestMethod;
  planName: string;
  interval: BillingInterval;
  currency: string;
  amountMinor: number;
  discountMinor: number;
  promoCode: string | null;
  expiresAt: ISODate;
  /** INVOICE (live): the provider's page where the invoice is paid. */
  invoiceUrl: string | null;
  providerMode: 'live' | 'mock';
}

/** What an admin arranged for an invited family (applied when the parent finishes sign-up). */
export type ParentInviteArrangementDto =
  | { kind: 'NONE' }
  | { kind: 'GRANT'; planCode: string; planName: string; until: ISODate }
  | {
      kind: 'PAYMENT_LINK';
      planCode: string;
      planName: string;
      interval: BillingInterval;
      promoCode: string | null;
      /** e.g. "25% off" or "USD 5.00 off" (null without a promo). */
      discountLabel: string | null;
    };

/** Admin → Users → Parent invitations. */
export interface ParentInviteDto {
  id: string;
  email: string;
  name: string | null;
  status: ParentInviteStatus;
  arrangement: ParentInviteArrangementDto;
  sentAt: ISODate;
  sendCount: number;
  expiresAt: ISODate;
  createdAt: ISODate;
  createdBy: string | null;
  acceptedAt: ISODate | null;
  acceptedUserId: string | null;
  cancelledAt: ISODate | null;
  /** The /invite/<token> page (for Copy link). */
  url: string;
}

export interface ParentInvitesDto {
  invites: ParentInviteDto[];
}

/** /invite/<token>: what the invited parent sees before signing up. */
export interface ParentInviteViewDto {
  /** READY: sign-up can go ahead. The other states explain why the link can't be used. */
  state: 'READY' | 'EXPIRED' | 'CANCELLED' | 'ACCEPTED';
  email: string;
  name: string | null;
  arrangement: ParentInviteArrangementDto;
  expiresAt: ISODate;
}

/** POST /account/parent-onboarding: the account, plus where to go when an invitation set up a payment link. */
export interface ParentOnboardingResponse extends MeResponse {
  invite: {
    /** An SATGenius invitation for this address was accepted by this call (or earlier). */
    accepted: boolean;
    /** PAYMENT_LINK: the /pay/<token> path to send the parent to (null otherwise). */
    payPath: string | null;
  } | null;
}

/** Admin → Users → one account's plan, payments and payment requests. */
export interface AdminUserBillingDto {
  user: {
    id: string;
    email: string;
    name: string | null;
    status: UserStatus;
    isParent: boolean;
    country: { code: string; name: string } | null;
    createdAt: ISODate;
  };
  overview: BillingOverview;
  /** The running subscription can be set to stop at period end (Stripe or mock). */
  canCancelSubscription: boolean;
}
