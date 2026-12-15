/**
 * Typed HTTP client for the SATGenius API (`/api/v1`).
 *
 * This file is the endpoint catalogue: every route the clients use is declared here,
 * and the NestJS controllers implement exactly these paths, bodies and responses.
 */
import { API_PREFIX, type ErrorCode, type PracticeMode } from '@/shared/constants';
import type * as T from '@/shared/types';
import type * as V from '@/shared/validation';
import type { SelfReportType } from '@/shared/mistakes';

export type { T as Types };

export type MistakeListQuery = {
  page?: number;
  pageSize?: number;
  status?: 'OPEN' | 'FIXED';
  due?: 'true' | 'false';
};

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: ErrorCode | 'NETWORK_ERROR',
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
  get isNetworkError() {
    return this.code === 'NETWORK_ERROR';
  }
}

export interface ApiClientOptions {
  baseUrl: string;
  /** Returns the bearer token to use (parent/staff Supabase JWT or student session token). */
  getAccessToken: () => Promise<string | null> | string | null;
  /** Called once on a 401; return true if the token was refreshed and the request should retry. */
  onUnauthorized?: () => Promise<boolean>;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

type Query = Record<string, string | number | boolean | undefined | null>;
interface RequestOptions {
  query?: Query;
  body?: unknown;
  formData?: FormData;
  auth?: boolean;
  signal?: AbortSignal;
  /** Return the body as text (CSV downloads) instead of parsing JSON. */
  text?: boolean;
}

function qs(query?: Query): string {
  if (!query) return '';
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query))
    if (v !== undefined && v !== null && v !== '') params.set(k, String(v));
  const s = params.toString();
  return s ? `?${s}` : '';
}

/** Generic CRUD helper for admin academic resources. */
function crud<TDto, TInput>(c: ApiClient, path: string) {
  return {
    list: (query?: Partial<V.AcademicListQuery>) =>
      c.request<T.Paginated<TDto>>('GET', path, { query }),
    get: (id: string) => c.request<TDto>('GET', `${path}/${id}`),
    create: (body: TInput) => c.request<TDto>('POST', path, { body }),
    update: (id: string, body: Partial<TInput>) =>
      c.request<TDto>('PATCH', `${path}/${id}`, { body }),
    remove: (id: string) => c.request<void>('DELETE', `${path}/${id}`),
  };
}

export class ApiClient {
  private readonly fetchImpl: typeof fetch;
  constructor(private readonly opts: ApiClientOptions) {
    this.fetchImpl = opts.fetchImpl ?? ((...args) => fetch(...args));
  }

  async request<R>(
    method: string,
    path: string,
    o: RequestOptions = {},
    retried = false,
  ): Promise<R> {
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (o.auth !== false) {
      const token = await this.opts.getAccessToken();
      if (token) headers.Authorization = `Bearer ${token}`;
    }
    let body: BodyInit | undefined;
    if (o.formData) body = o.formData;
    else if (o.body !== undefined) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(o.body);
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.opts.timeoutMs ?? 30_000);
    o.signal?.addEventListener('abort', () => controller.abort());
    let res: Response;
    try {
      res = await this.fetchImpl(`${this.opts.baseUrl}${API_PREFIX}${path}${qs(o.query)}`, {
        method,
        headers,
        body,
        signal: controller.signal,
      });
    } catch (e) {
      throw new ApiError(0, 'NETWORK_ERROR', e instanceof Error ? e.message : 'Network error');
    } finally {
      clearTimeout(timer);
    }
    if (res.status === 401 && !retried && o.auth !== false && this.opts.onUnauthorized) {
      if (await this.opts.onUnauthorized()) return this.request<R>(method, path, o, true);
    }
    if (res.status === 204) return undefined as R;
    const text = await res.text();
    if (o.text && res.ok) return text as R;
    const data: unknown = text ? JSON.parse(text) : undefined;
    if (!res.ok) {
      const err = (data as T.ApiErrorBody | undefined)?.error;
      throw new ApiError(
        res.status,
        err?.code ?? 'INTERNAL',
        err?.message ?? res.statusText,
        err?.details,
      );
    }
    return data as R;
  }

  // ---------------------------------------------------------------- public
  readonly public = {
    config: () => this.request<T.PublicConfig>('GET', '/public/config', { auth: false }),
    testimonials: () =>
      this.request<T.PublicTestimonialDto[]>('GET', '/public/testimonials', { auth: false }),
    geo: () => this.request<{ countryCode: string | null }>('GET', '/public/geo', { auth: false }),
    catalog: () => this.request<T.CatalogResponse>('GET', '/academics/catalog', { auth: false }),
    plans: (countryCode?: string) =>
      this.request<T.PlanDto[]>('GET', '/plans', { auth: false, query: { countryCode } }),
  };

  // ---------------------------------------------------------------- admin-sent payment links / invoices
  /** /invite/<token>: a SATGenius invitation to create a parent account (no sign-in). */
  readonly invite = {
    get: (token: string) =>
      this.request<T.ParentInviteViewDto>('GET', `/invite/${encodeURIComponent(token)}`, {
        auth: false,
      }),
  };

  /** Gifts: buying (guests or parents), the buyer's page, and claiming one. */
  readonly gifts = {
    checkout: (body: V.GiftCheckoutInput) =>
      this.request<T.GiftCheckoutResponse>('POST', '/gifts/checkout', { body }),
    previewPromo: (body: V.GiftPromoPreviewInput) =>
      this.request<T.GiftPromoPreviewDto>('POST', '/gifts/promo', { body }),
    mockComplete: (checkoutId: string) =>
      this.request<{ orderToken: string }>('POST', '/gifts/mock/complete', {
        body: { checkoutId },
        auth: false,
      }),
    order: (token: string) =>
      this.request<T.GiftOrderDto>('GET', `/gifts/orders/${encodeURIComponent(token)}`, {
        auth: false,
      }),
    sent: () => this.request<T.SentGiftDto[]>('GET', '/gifts/sent'),
    get: (code: string) => this.request<T.GiftViewDto>('GET', `/gifts/${encodeURIComponent(code)}`),
    redeem: (code: string) =>
      this.request<T.GiftRedeemResponse>('POST', `/gifts/${encodeURIComponent(code)}/redeem`),
  };

  /** /testimonial/<token>: the form a parent was emailed to write a testimonial (no sign-in). */
  readonly testimonialRequest = {
    get: (token: string) =>
      this.request<T.TestimonialFormDto>(
        'GET',
        `/testimonial-requests/${encodeURIComponent(token)}`,
        { auth: false },
      ),
    submit: (token: string, body: V.TestimonialSubmitInput) =>
      this.request<T.TestimonialFormDto>(
        'POST',
        `/testimonial-requests/${encodeURIComponent(token)}`,
        { auth: false, body },
      ),
  };

  readonly pay = {
    get: (token: string) =>
      this.request<T.PaymentLinkDto>('GET', `/pay/${encodeURIComponent(token)}`, { auth: false }),
    checkout: (token: string) =>
      this.request<T.CheckoutResponse>('POST', `/pay/${encodeURIComponent(token)}/checkout`, {
        auth: false,
      }),
    mockPay: (token: string) =>
      this.request<T.PaymentLinkDto>('POST', `/pay/${encodeURIComponent(token)}/mock-pay`, {
        auth: false,
      }),
  };

  // ---------------------------------------------------------------- free public assessment
  readonly assessment = {
    options: () =>
      this.request<T.AssessmentOptionsDto>('GET', '/assessment/options', { auth: false }),
    start: (body: V.AssessmentStartInput) =>
      this.request<T.AssessmentStartResponse>('POST', '/assessment/start', { body, auth: false }),
    submit: (id: string, body: V.AssessmentSubmitInput) =>
      this.request<T.AssessmentResultDto>('POST', `/assessment/${id}/submit`, {
        body,
        auth: false,
      }),
  };

  // ---------------------------------------------------------------- account
  readonly account = {
    me: () => this.request<T.MeResponse>('GET', '/me'),
    updateMe: (body: V.UpdateMeInput) => this.request<T.MeResponse>('PATCH', '/me', { body }),
    onboardParent: (body: V.ParentOnboardingInput) =>
      this.request<T.ParentOnboardingResponse>('POST', '/account/parent-onboarding', { body }),
    consents: () => this.request<T.ConsentRecordDto[]>('GET', '/account/consents'),
    updateConsent: (body: V.ConsentUpdateInput) =>
      this.request<T.ConsentRecordDto[]>('POST', '/account/consents', { body }),
    renewConsents: () => this.request<T.MeResponse>('POST', '/account/consents/renew'),
    exportData: () => this.request<Record<string, unknown>>('GET', '/account/export'),
    requestDeletion: (body: V.AccountDeletionInput) =>
      this.request<{ scheduledFor: string }>('POST', '/account/deletion', { body }),
    /** Parent opens a child profile; returns a student-scoped token. */
    startStudentSession: (body: V.StudentSessionInput) =>
      this.request<T.StudentSessionResponse>('POST', '/auth/student-session', { body }),
  };

  // ---------------------------------------------------------------- students (parent)
  /**
   * Reports about one child. Parents read them under /students; staff (teachers) read the same
   * reports for any child under /admin/students.
   */
  studentReads(base: '/students' | '/admin/students') {
    return {
      /** The classes a child has learnt in (progress is kept per class), newest first. */
      classes: (id: string) => this.request<T.ChildClassDto[]>('GET', `${base}/${id}/classes`),
      /** `gradeId`: an earlier class to look back at (default: the current class). */
      overview: (id: string, gradeId?: string) =>
        this.request<T.ParentChildOverview>('GET', `${base}/${id}/overview`, {
          query: { gradeId },
        }),
      progress: (id: string, gradeId?: string) =>
        this.request<T.StudentProgressReport>('GET', `${base}/${id}/progress`, {
          query: { gradeId },
        }),
      performance: (id: string, gradeId?: string) =>
        this.request<T.StudentPerformanceReport>('GET', `${base}/${id}/performance`, {
          query: { gradeId },
        }),
      recommendations: (id: string) =>
        this.request<T.RecommendationDto[]>('GET', `${base}/${id}/recommendations`),
      activity: (id: string, days = 30, gradeId?: string) =>
        this.request<{ daily: T.DailyActivityPoint[]; items: T.ActivityItem[] }>(
          'GET',
          `${base}/${id}/activity`,
          {
            query: { days, gradeId },
          },
        ),
      achievements: (id: string, gradeId?: string) =>
        this.request<T.AchievementDto[]>('GET', `${base}/${id}/achievements`, {
          query: { gradeId },
        }),
      examAttempts: (id: string, gradeId?: string) =>
        this.request<T.ExamAttemptListItem[]>('GET', `${base}/${id}/exam-attempts`, {
          query: { gradeId },
        }),
      examResult: (id: string, attemptId: string) =>
        this.request<T.ExamResultDetail>('GET', `${base}/${id}/exam-attempts/${attemptId}/result`),
      /** Teacher assignments: each with the child's rank, plus the rank timeline. */
      assignments: (id: string) =>
        this.request<T.StudentAssignments>('GET', `${base}/${id}/assignments`),
      /** Mistake Detective: where this student's points leak. */
      mistakeSummary: (id: string) =>
        this.request<T.MistakeSummary>('GET', `${base}/${id}/mistakes/summary`),
    };
  }

  /** Admin → Students: every child, read-only (students.view_all). */
  readonly staffStudents = {
    ...this.studentReads('/admin/students'),
    list: (query: Partial<V.StaffStudentListQuery> = {}) =>
      this.request<T.Paginated<T.StaffStudentListItem>>('GET', '/admin/students', { query }),
    get: (id: string) => this.request<T.StaffStudentDetail>('GET', `/admin/students/${id}`),
    calendar: (id: string, month: string) =>
      this.request<T.StaffCalendarMonth>('GET', `/admin/students/${id}/calendar`, {
        query: { month },
      }),
    activities: (id: string, query: Partial<V.StaffActivityQuery> = {}) =>
      this.request<T.Paginated<T.StaffActivityItem>>('GET', `/admin/students/${id}/activities`, {
        query,
      }),
  };

  readonly students = {
    list: () => this.request<T.StudentSummary[]>('GET', '/students'),
    get: (id: string) => this.request<T.StudentSummary>('GET', `/students/${id}`),
    create: (body: V.CreateStudentInput) =>
      this.request<T.StudentSummary>('POST', '/students', { body }),
    update: (id: string, body: V.UpdateStudentInput) =>
      this.request<T.StudentSummary>('PATCH', `/students/${id}`, { body }),
    remove: (id: string) => this.request<void>('DELETE', `/students/${id}`),
    ...this.studentReads('/students'),
    /** One teacher assignment's leaderboard, with this child's line. */
    assignment: (id: string, assignmentId: string) =>
      this.request<T.AssignmentDetail>('GET', `/students/${id}/assignments/${assignmentId}`),
    /** Mock tests and chapters/topics that can be printed for this child. */
    printables: (id: string) =>
      this.request<T.PrintablesCatalogDto>('GET', `/students/${id}/printables`),
    /** A fresh offline paper (with answer key) — never creates an attempt. */
    examPaper: (id: string, templateId: string, query: V.ExamPaperQuery = {}) =>
      this.request<T.PrintablePaperDto>('GET', `/students/${id}/exams/${templateId}/paper`, {
        query,
      }),
    worksheet: (id: string, query: V.WorksheetQueryInput) =>
      this.request<T.PrintablePaperDto>('GET', `/students/${id}/worksheet`, { query }),
    mistakes: (id: string, query: MistakeListQuery = {}) =>
      this.request<T.Paginated<T.MistakeListItem>>('GET', `/students/${id}/mistakes`, { query }),
    mistake: (id: string, mistakeId: string) =>
      this.request<T.MistakeDetail>('GET', `/students/${id}/mistakes/${mistakeId}`),
  };

  // ---------------------------------------------------------------- Mistake Detective (student token)
  readonly mistakes = {
    summary: () => this.request<T.MistakeSummary>('GET', '/student/mistakes/summary'),
    list: (query: MistakeListQuery = {}) =>
      this.request<T.Paginated<T.MistakeListItem>>('GET', '/student/mistakes', { query }),
    get: (mistakeId: string) =>
      this.request<T.MistakeDetail>('GET', `/student/mistakes/${mistakeId}`),
    report: (mistakeId: string, type: SelfReportType) =>
      this.request<T.MistakeDiagnosisDto>('POST', `/mistakes/${mistakeId}/report`, {
        body: { type },
      }),
  };

  // ---------------------------------------------------------------- student self (student token)
  readonly learn = {
    me: () => this.request<T.StudentSummary>('GET', '/student/me'),
    dashboard: () => this.request<T.StudentDashboard>('GET', '/student/dashboard'),
    achievements: () => this.request<T.AchievementDto[]>('GET', '/student/achievements'),
    progress: () => this.request<T.StudentProgressReport>('GET', '/student/progress'),
    performance: () => this.request<T.StudentPerformanceReport>('GET', '/student/performance'),
    subjects: () => this.request<T.LearnSubjectDto[]>('GET', '/learn/subjects'),
    chapters: (subjectId: string) =>
      this.request<T.LearnChapterListItem[]>('GET', `/learn/subjects/${subjectId}/chapters`),
    chapter: (chapterId: string) =>
      this.request<T.LearnChapterDetail>('GET', `/learn/chapters/${chapterId}`),
    lesson: (lessonId: string) =>
      this.request<T.LessonDetailDto>('GET', `/learn/lessons/${lessonId}`),
    completeSection: (lessonId: string, body: V.LessonProgressInput) =>
      this.request<T.LessonProgressResponse>('POST', `/learn/lessons/${lessonId}/progress`, {
        body,
      }),
    checkKnowledge: (lessonId: string, body: V.KnowledgeCheckInput) =>
      this.request<T.AnswerRevealDto>('POST', `/learn/lessons/${lessonId}/check`, { body }),
    /** Printable chapter/topic worksheet with answer key. */
    worksheet: (query: V.WorksheetQueryInput) =>
      this.request<T.PrintablePaperDto>('GET', '/learn/worksheet', { query }),
  };

  // ---------------------------------------------------------------- practice
  readonly practice = {
    create: (body: V.CreatePracticeSessionInput) =>
      this.request<T.PracticeSessionDetail>('POST', '/practice/sessions', { body }),
    list: (query?: { page?: number; pageSize?: number; mode?: PracticeMode }) =>
      this.request<T.Paginated<T.PracticeSessionListItem>>('GET', '/practice/sessions', { query }),
    get: (id: string) => this.request<T.PracticeSessionDetail>('GET', `/practice/sessions/${id}`),
    answer: (id: string, body: V.PracticeAnswerInput) =>
      this.request<T.PracticeAnswerFeedback>('POST', `/practice/sessions/${id}/answers`, { body }),
    hint: (id: string, questionId: string) =>
      this.request<{ hint: string }>('POST', `/practice/sessions/${id}/hint`, {
        body: { questionId },
      }),
    complete: (id: string) =>
      this.request<T.PracticeSummary>('POST', `/practice/sessions/${id}/complete`),
    dailyChallenge: () => this.request<T.DailyChallengeStatus>('GET', '/practice/daily-challenge'),
  };

  // ---------------------------------------------------------------- exams
  /** The signed-in student's teacher assignments. */
  readonly assignments = {
    list: () => this.request<T.StudentAssignments>('GET', '/assignments'),
    get: (id: string) => this.request<T.AssignmentDetail>('GET', `/assignments/${id}`),
    start: (id: string, body: V.StartExamAttemptInput) =>
      this.request<T.ExamAttemptState>('POST', `/assignments/${id}/start`, { body }),
  };

  /** Admin → Assignments (assignments.manage): teachers set and follow them. */
  readonly teacherAssignments = {
    options: () => this.request<T.AssignmentOptions>('GET', '/admin/assignments/options'),
    list: (query: Partial<V.AssignmentListQuery> = {}) =>
      this.request<T.AssignmentStaffItem[]>('GET', '/admin/assignments', { query }),
    create: (body: V.CreateAssignmentInput) =>
      this.request<T.AssignmentDetail>('POST', '/admin/assignments', { body }),
    get: (id: string) => this.request<T.AssignmentDetail>('GET', `/admin/assignments/${id}`),
    cancel: (id: string) =>
      this.request<T.AssignmentDetail>('POST', `/admin/assignments/${id}/cancel`),
    paper: (id: string) =>
      this.request<T.PrintablePaperDto>('GET', `/admin/assignments/${id}/paper`),
  };

  readonly exams = {
    list: () => this.request<T.ExamListItem[]>('GET', '/exams'),
    get: (templateId: string) => this.request<T.ExamTemplateDetail>('GET', `/exams/${templateId}`),
    start: (templateId: string, body: V.StartExamAttemptInput) =>
      this.request<T.ExamAttemptState>('POST', `/exams/${templateId}/attempts`, { body }),
    attempts: () => this.request<T.ExamAttemptListItem[]>('GET', '/exam-attempts'),
    attempt: (attemptId: string) =>
      this.request<T.ExamAttemptState>('GET', `/exam-attempts/${attemptId}`),
    saveAnswers: (attemptId: string, body: V.SaveExamAnswersInput) =>
      this.request<T.SaveExamAnswersResponse>('POST', `/exam-attempts/${attemptId}/answers`, {
        body,
      }),
    pause: (attemptId: string) =>
      this.request<T.ExamAttemptState>('POST', `/exam-attempts/${attemptId}/pause`),
    resume: (attemptId: string) =>
      this.request<T.ExamAttemptState>('POST', `/exam-attempts/${attemptId}/resume`),
    submit: (attemptId: string, body: V.SubmitExamAttemptInput) =>
      this.request<T.SubmitExamResponse>('POST', `/exam-attempts/${attemptId}/submit`, { body }),
    result: (attemptId: string) =>
      this.request<T.ExamResultDetail>('GET', `/exam-attempts/${attemptId}/result`),
    /** A fresh offline paper (with answer key) — never creates an attempt. */
    paper: (templateId: string, query: V.ExamPaperQuery = {}) =>
      this.request<T.PrintablePaperDto>('GET', `/exams/${templateId}/paper`, { query }),
  };

  // ---------------------------------------------------------------- AI (student)
  readonly ai = {
    tutor: (body: V.AiTutorMessageInput) =>
      this.request<T.AiTutorReply>('POST', '/ai/tutor', { body }),
  };

  // ---------------------------------------------------------------- billing (parent)
  readonly billing = {
    overview: () => this.request<T.BillingOverview>('GET', '/billing'),
    checkout: (body: V.CheckoutInput) =>
      this.request<T.CheckoutResponse>('POST', '/billing/checkout', { body }),
    portal: () => this.request<{ url: string }>('POST', '/billing/portal'),
    invoice: (paymentId: string) =>
      this.request<{ url: string }>(
        'GET',
        `/billing/payments/${encodeURIComponent(paymentId)}/invoice`,
      ),
    cancel: () => this.request<T.BillingOverview>('POST', '/billing/cancel'),
    /** Checks a promo code; resolves with its terms or rejects with a field error on `code`. */
    promo: (code: string) =>
      this.request<T.PromoPreviewDto>('POST', '/billing/promo', { body: { code } }),
    /** Development only: completes a mock checkout (404 when Stripe is live). */
    completeMockCheckout: (checkoutId: string) =>
      this.request<T.BillingOverview>('POST', '/billing/mock/complete', { body: { checkoutId } }),
  };

  // ---------------------------------------------------------------- notifications (parent)
  readonly notifications = {
    list: () => this.request<T.NotificationDto[]>('GET', '/notifications'),
    markRead: (id: string) => this.request<void>('POST', `/notifications/${id}/read`),
    markAllRead: () => this.request<void>('POST', '/notifications/read-all'),
  };

  // ---------------------------------------------------------------- admin CMS
  readonly admin = {
    stats: () => this.request<T.AdminStats>('GET', '/admin/stats'),
    countries: crud<T.CountryDto, V.CountryInput>(this, '/admin/countries'),
    curricula: crud<T.CurriculumDto, V.CurriculumInput>(this, '/admin/curricula'),
    providers: crud<T.ExaminationProviderDto, V.ExaminationProviderInput>(
      this,
      '/admin/examination-providers',
    ),
    examinations: crud<T.ExaminationDto, V.ExaminationInput>(this, '/admin/examinations'),
    grades: crud<T.GradeDto, V.GradeInput>(this, '/admin/grades'),
    subjects: crud<T.SubjectDto, V.SubjectInput>(this, '/admin/subjects'),
    syllabusVersions: crud<T.SyllabusVersionDto, V.SyllabusVersionInput>(
      this,
      '/admin/syllabus-versions',
    ),
    chapters: crud<T.ChapterDto, V.ChapterInput>(this, '/admin/chapters'),
    topics: crud<T.TopicDto, V.TopicInput>(this, '/admin/topics'),
    concepts: crud<T.ConceptDto, V.ConceptInput>(this, '/admin/concepts'),

    lessons: {
      list: (query?: Partial<V.LessonListQuery>) =>
        this.request<T.Paginated<T.AdminLessonListItem>>('GET', '/admin/lessons', { query }),
      get: (id: string) => this.request<T.AdminLessonDetail>('GET', `/admin/lessons/${id}`),
      create: (body: V.LessonInput) =>
        this.request<T.AdminLessonDetail>('POST', '/admin/lessons', { body }),
      update: (id: string, body: Partial<V.LessonInput>) =>
        this.request<T.AdminLessonDetail>('PATCH', `/admin/lessons/${id}`, { body }),
      replaceSections: (id: string, body: V.LessonSectionsInput) =>
        this.request<T.AdminLessonDetail>('PUT', `/admin/lessons/${id}/sections`, { body }),
      /** Renders the working copy exactly as a student would see it. */
      preview: (id: string) =>
        this.request<T.LessonDetailDto>('GET', `/admin/lessons/${id}/preview`),
      transition: (id: string, body: V.ContentTransitionInput) =>
        this.request<T.AdminLessonDetail>('POST', `/admin/lessons/${id}/transition`, { body }),
      reviews: (id: string) =>
        this.request<T.ContentReviewDto[]>('GET', `/admin/lessons/${id}/reviews`),
      remove: (id: string) => this.request<void>('DELETE', `/admin/lessons/${id}`),
    },

    passages: {
      list: (query?: Partial<V.PassageListQuery>) =>
        this.request<T.Paginated<T.AdminPassageListItem>>('GET', '/admin/passages', { query }),
      get: (id: string) => this.request<T.AdminPassageListItem>('GET', `/admin/passages/${id}`),
      create: (body: V.PassageInput) =>
        this.request<T.AdminPassageListItem>('POST', '/admin/passages', { body }),
    },
    questions: {
      list: (query?: Partial<V.QuestionListQuery>) =>
        this.request<T.Paginated<T.AdminQuestionListItem>>('GET', '/admin/questions', { query }),
      get: (id: string) => this.request<T.AdminQuestionDetail>('GET', `/admin/questions/${id}`),
      create: (body: V.CreateQuestionInput) =>
        this.request<T.AdminQuestionDetail>('POST', '/admin/questions', { body }),
      update: (id: string, body: V.UpdateQuestionInput) =>
        this.request<T.AdminQuestionDetail>('PUT', `/admin/questions/${id}`, { body }),
      transition: (id: string, body: V.ContentTransitionInput) =>
        this.request<T.AdminQuestionDetail>('POST', `/admin/questions/${id}/transition`, { body }),
      versions: (id: string) =>
        this.request<T.QuestionVersionDto[]>('GET', `/admin/questions/${id}/versions`),
      reviews: (id: string) =>
        this.request<T.ContentReviewDto[]>('GET', `/admin/questions/${id}/reviews`),
      preview: (id: string) =>
        this.request<{
          question: T.StudentQuestionDto;
          reveal: T.AnswerRevealDto;
          hint: string | null;
        }>('GET', `/admin/questions/${id}/preview`),
    },

    imports: {
      questions: (body: V.QuestionImportInput) =>
        this.request<T.ImportReport>('POST', '/admin/imports/questions', { body }),
      list: () => this.request<T.ImportJobDto[]>('GET', '/admin/imports'),
    },

    assets: {
      upload: (formData: FormData) =>
        this.request<T.AssetDto>('POST', '/admin/assets', { formData }),
      list: (query?: { page?: number; pageSize?: number }) =>
        this.request<T.Paginated<T.AssetDto>>('GET', '/admin/assets', { query }),
    },

    examTemplates: {
      list: (query?: Partial<V.PaginationQuery> & { status?: string; gradeId?: string }) =>
        this.request<T.Paginated<T.AdminExamTemplateListItem>>('GET', '/admin/exam-templates', {
          query,
        }),
      get: (id: string) =>
        this.request<T.AdminExamTemplateDetail>('GET', `/admin/exam-templates/${id}`),
      create: (body: V.ExamTemplateInput) =>
        this.request<T.AdminExamTemplateDetail>('POST', '/admin/exam-templates', { body }),
      update: (id: string, body: Partial<V.ExamTemplateInput>) =>
        this.request<T.AdminExamTemplateDetail>('PATCH', `/admin/exam-templates/${id}`, { body }),
      replaceStructure: (id: string, body: V.ExamStructureInput) =>
        this.request<T.AdminExamTemplateDetail>('PUT', `/admin/exam-templates/${id}/structure`, {
          body,
        }),
      preview: (id: string) =>
        this.request<T.ExamTemplatePreview>('GET', `/admin/exam-templates/${id}/preview`),
      transition: (id: string, body: V.ContentTransitionInput) =>
        this.request<T.AdminExamTemplateDetail>('POST', `/admin/exam-templates/${id}/transition`, {
          body,
        }),
      remove: (id: string) => this.request<void>('DELETE', `/admin/exam-templates/${id}`),
    },

    reviewQueue: () => this.request<T.ReviewQueueItem[]>('GET', '/admin/review-queue'),

    ai: {
      generateQuestions: (body: V.AiGenerateQuestionsInput) =>
        this.request<T.AiGenerationResult>('POST', '/admin/ai/generate-questions', { body }),
    },

    users: {
      list: (query?: Partial<V.PaginationQuery> & { role?: string }) =>
        this.request<T.Paginated<T.AdminUserDto>>('GET', '/admin/users', { query }),
      update: (id: string, body: V.AdminUserUpdateInput) =>
        this.request<T.AdminUserDto>('PATCH', `/admin/users/${id}`, { body }),
      inviteStaff: (body: V.AdminInviteStaffInput) =>
        this.request<T.AdminUserDto>('POST', '/admin/users/staff', { body }),
      billing: (id: string) =>
        this.request<T.AdminUserBillingDto>('GET', `/admin/users/${id}/billing`),
      grantPlan: (id: string, body: V.AdminManualPlanInput) =>
        this.request<T.AdminUserBillingDto>('POST', `/admin/users/${id}/plan-grant`, { body }),
      revokePlan: (id: string) =>
        this.request<T.AdminUserBillingDto>('DELETE', `/admin/users/${id}/plan-grant`),
      cancelSubscription: (id: string) =>
        this.request<T.AdminUserBillingDto>('POST', `/admin/users/${id}/cancel-subscription`),
      paymentRequests: (id: string) =>
        this.request<T.PaymentRequestsDto>('GET', `/admin/users/${id}/payment-requests`),
      sendPaymentRequest: (id: string, body: V.AdminPaymentRequestInput) =>
        this.request<T.PaymentRequestsDto>('POST', `/admin/users/${id}/payment-requests`, {
          body,
        }),
    },
    parentInvites: {
      list: () => this.request<T.ParentInvitesDto>('GET', '/admin/parent-invites'),
      create: (body: V.AdminParentInviteInput) =>
        this.request<T.ParentInvitesDto>('POST', '/admin/parent-invites', { body }),
      resend: (id: string) =>
        this.request<T.ParentInvitesDto>('POST', `/admin/parent-invites/${id}/resend`),
      cancel: (id: string) =>
        this.request<T.ParentInvitesDto>('POST', `/admin/parent-invites/${id}/cancel`),
    },
    paymentRequests: {
      resend: (id: string) =>
        this.request<T.PaymentRequestsDto>('POST', `/admin/payment-requests/${id}/resend`),
      cancel: (id: string) =>
        this.request<T.PaymentRequestsDto>('POST', `/admin/payment-requests/${id}/cancel`),
    },

    featureFlags: {
      list: () => this.request<T.FeatureFlagDto[]>('GET', '/admin/feature-flags'),
      update: (key: string, body: { enabled: boolean; description?: string }) =>
        this.request<T.FeatureFlagDto>('PATCH', `/admin/feature-flags/${key}`, { body }),
    },
    settings: {
      list: () => this.request<T.AppSettingDto[]>('GET', '/admin/settings'),
      update: (key: string, value: unknown) =>
        this.request<T.AppSettingDto>('PATCH', `/admin/settings/${key}`, { body: { value } }),
    },
    plans: {
      list: () => this.request<T.PlanDto[]>('GET', '/admin/plans'),
      update: (
        id: string,
        body: { name?: string; description?: string; isActive?: boolean; featureKeys?: string[] },
      ) => this.request<T.PlanDto>('PATCH', `/admin/plans/${id}`, { body }),
      setPrices: (body: V.AdminPricesInput) =>
        this.request<T.PlanDto[]>('PUT', '/admin/prices', { body }),
    },
    promoCodes: {
      list: () => this.request<T.PromoCodeDto[]>('GET', '/admin/promo-codes'),
      create: (body: V.PromoCodeCreateInput) =>
        this.request<T.PromoCodeDto>('POST', '/admin/promo-codes', { body }),
      update: (id: string, body: V.PromoCodeUpdateInput) =>
        this.request<T.PromoCodeDto>('PATCH', `/admin/promo-codes/${id}`, { body }),
    },
    testimonials: {
      list: () => this.request<T.TestimonialDto[]>('GET', '/admin/testimonials'),
      create: (body: V.TestimonialCreateInput) =>
        this.request<T.TestimonialDto>('POST', '/admin/testimonials', { body }),
      update: (id: string, body: V.TestimonialUpdateInput) =>
        this.request<T.TestimonialDto>('PATCH', `/admin/testimonials/${id}`, { body }),
      remove: (id: string) => this.request<void>('DELETE', `/admin/testimonials/${id}`),
      candidates: (q?: string) =>
        this.request<T.TestimonialCandidateDto[]>('GET', '/admin/testimonials/candidates', {
          query: { q },
        }),
      request: (body: V.TestimonialRequestInput) =>
        this.request<T.TestimonialRequestResultDto>('POST', '/admin/testimonials/requests', {
          body,
        }),
      resend: (id: string) =>
        this.request<T.TestimonialDto>('POST', `/admin/testimonials/${id}/resend`),
    },
    leads: {
      list: (query?: Partial<V.LeadListQuery>) =>
        this.request<T.Paginated<T.AdminLeadDto>>('GET', '/admin/leads', { query }),
      stats: () => this.request<T.LeadStatsDto>('GET', '/admin/leads/stats'),
      get: (id: string) => this.request<T.AdminLeadDetailDto>('GET', `/admin/leads/${id}`),
      remove: (id: string) => this.request<void>('DELETE', `/admin/leads/${id}`),
      /** CSV text of the leads matching the filter. */
      exportCsv: (query?: Partial<V.LeadFilter>) =>
        this.request<string>('GET', '/admin/leads/export', { query, text: true }),
      campaigns: () => this.request<T.LeadCampaignDto[]>('GET', '/admin/leads/campaigns'),
      preview: (body: V.LeadEmailSendInput) =>
        this.request<T.LeadEmailPreviewDto>('POST', '/admin/leads/emails/preview', { body }),
      sendTest: (body: V.LeadEmailTestInput) =>
        this.request<{ to: string; basedOn: string | null }>('POST', '/admin/leads/emails/test', {
          body,
        }),
      send: (body: V.LeadEmailSendInput) =>
        this.request<{ campaignId: string; queued: number }>('POST', '/admin/leads/emails', {
          body,
        }),
    },
    auditLogs: (query?: Partial<V.PaginationQuery> & { entityType?: string; entityId?: string }) =>
      this.request<T.Paginated<T.AuditLogDto>>('GET', '/admin/audit-logs', { query }),
    revenue: (months = 12) =>
      this.request<T.RevenueDashboardDto>('GET', '/admin/revenue', { query: { months } }),
  };
}
