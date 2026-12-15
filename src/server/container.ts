import 'server-only';
import { AuditService } from './audit/audit.service';
import { Authenticator } from './auth/authenticate';
import { PermissionService } from './auth/permission.service';
import { StudentAccessService } from './auth/student-access.service';
import { TokenService } from './auth/token.service';
import { AppConfig } from './config/app-config';
import { getPrisma, type PrismaService } from './db/prisma';
import { EmailOutboxService } from './email/email-outbox.service';
import {
  ConsoleEmailProvider,
  EmailService,
  ResendEmailProvider,
  type EmailProvider,
} from './email/email.service';
import { FeatureFlagsService } from './flags/feature-flags.service';
import { createRateLimiter, InMemoryRateLimiter, type RateLimiter } from './http/ratelimit';
import { AcademicsAdminService } from './modules/academics/academics-admin.service';
import { CatalogService } from './modules/academics/catalog.service';
import { AdminService } from './modules/admin/admin.service';
import { ParentInvitesService } from './modules/admin/parent-invites.service';
import { AiGenerationService } from './modules/ai/ai-generation.service';
import { AiTutorService } from './modules/ai/ai-tutor.service';
import { LlmService } from './modules/ai/llm/llm.service';
import { AnalyticsService } from './modules/analytics/analytics.service';
import { StudentScopeService } from './modules/analytics/student-scope.service';
import { AccountService } from './modules/auth/account.service';
import { ConsentService } from './modules/auth/consent.service';
import { DataExportService } from './modules/auth/data-export.service';
import { DeletionService } from './modules/auth/deletion.service';
import { StudentSessionService } from './modules/auth/student-session.service';
import { SupabaseAdminService } from './modules/auth/supabase-admin.service';
import { AdminAccountBillingService } from './modules/billing/admin-account-billing.service';
import { BillingService } from './modules/billing/billing.service';
import { GiftsService } from './modules/billing/gifts.service';
import { PaymentRequestsService } from './modules/billing/payment-requests.service';
import { EntitlementsService } from './modules/billing/entitlements.service';
import { MockBillingProvider } from './modules/billing/providers/mock-billing.provider';
import { StripeBillingProvider } from './modules/billing/providers/stripe-billing.provider';
import { PromoService } from './modules/billing/promo.service';
import { RevenueService } from './modules/billing/revenue.service';
import { StripeWebhookService } from './modules/billing/stripe-webhook.service';
import { SubscriptionRemindersService } from './modules/billing/subscription-reminders.service';
import { UpgradeNudgeService } from './modules/billing/upgrade-nudge.service';
import { LifecycleEmailsService } from './modules/lifecycle/lifecycle-emails.service';
import { AssetsService } from './modules/content/assets/assets.service';
import { ContentWorkflowService } from './modules/content/content-workflow.service';
import { QuestionImportService } from './modules/content/import/question-import.service';
import { ReviewQueueService } from './modules/content/review/review-queue.service';
import { InMemoryStorageProvider } from './modules/content/storage/in-memory-storage.provider';
import type { StorageProvider } from './modules/content/storage/storage.provider';
import { SupabaseStorageProvider } from './modules/content/storage/supabase-storage.provider';
import { AppSettingsService } from './settings/app-settings.service';
import { AssignmentsService } from './modules/assignments/assignments.service';
import { ExamAttemptService } from './modules/exams/exam-attempt.service';
import { ExamCatalogService } from './modules/exams/exam-catalog.service';
import { ExamFinalizerService } from './modules/exams/exam-finalizer.service';
import { ExamPoolService } from './modules/exams/exam-pool.service';
import { ExamTemplateAdminService } from './modules/exams/exam-template-admin.service';
import { GamificationService } from './modules/gamification/gamification.service';
import { AssessmentService } from './modules/leads/assessment.service';
import { LeadsAdminService } from './modules/leads/leads-admin.service';
import { LearnService } from './modules/learn/learn.service';
import { LessonsService } from './modules/lessons/lessons.service';
import { NotificationsService } from './modules/notifications/notifications.service';
import { WeeklySummaryService } from './modules/notifications/weekly-summary.service';
import { PracticeService } from './modules/practice/practice.service';
import { MistakesService } from './modules/mistakes/mistakes.service';
import { PrintablesService } from './modules/printables/printables.service';
import { PassagesService } from './modules/questions/passages.service';
import { QuestionsService } from './modules/questions/questions.service';
import { StudentsService } from './modules/students/students.service';
import { StaffStudentsService } from './modules/students/staff-students.service';
import { TestimonialsService } from './modules/testimonials/testimonials.service';

/**
 * Manual dependency injection (replaces Nest modules/providers). Every service is a lazily
 * created process-wide singleton with the same constructor dependencies it had under Nest.
 *
 * To add a service: add a getter in its module's section that calls `this.once('<name>', …)`,
 * passing dependencies as other getters. Never construct services elsewhere — use `c().<name>`.
 */
export class Container {
  private readonly instances = new Map<string, unknown>();

  private once<T>(key: string, make: () => T): T {
    if (!this.instances.has(key)) this.instances.set(key, make());
    return this.instances.get(key) as T;
  }

  // ------------------------------------------------------------------ core
  get config(): AppConfig {
    return this.once('config', () => new AppConfig());
  }
  get prisma(): PrismaService {
    return this.once('prisma', () => getPrisma());
  }
  get tokens(): TokenService {
    return this.once('tokens', () => new TokenService(this.config));
  }
  get permissions(): PermissionService {
    return this.once('permissions', () => new PermissionService(this.prisma));
  }
  get studentAccess(): StudentAccessService {
    return this.once('studentAccess', () => new StudentAccessService(this.prisma));
  }
  get audit(): AuditService {
    return this.once('audit', () => new AuditService(this.prisma));
  }
  get settings(): AppSettingsService {
    return this.once('settings', () => new AppSettingsService(this.prisma));
  }
  get flags(): FeatureFlagsService {
    return this.once('flags', () => new FeatureFlagsService(this.prisma));
  }
  get authenticator(): Authenticator {
    return this.once(
      'authenticator',
      () => new Authenticator(this.tokens, this.prisma, this.permissions),
    );
  }
  /** Explicit per-route limits: Upstash when configured, else in-memory. */
  get rateLimiter(): RateLimiter {
    return this.once('rateLimiter', () => createRateLimiter(this.config.env));
  }
  /** The global default per-IP limit is always per instance (no Redis round-trip per request). */
  get defaultRateLimiter(): InMemoryRateLimiter {
    return this.once('defaultRateLimiter', () => new InMemoryRateLimiter());
  }

  // ------------------------------------------------------------------ email (outbox + delivery)
  /** Resend when RESEND_API_KEY is set, else the dev/test console provider (tmp/emails). */
  get emailProvider(): EmailProvider {
    return this.once('emailProvider', (): EmailProvider => {
      const key = this.config.env.RESEND_API_KEY;
      return key ? new ResendEmailProvider(key) : new ConsoleEmailProvider();
    });
  }
  get email(): EmailService {
    return this.once('email', () => new EmailService(this.prisma, this.config));
  }
  get emailOutbox(): EmailOutboxService {
    return this.once(
      'emailOutbox',
      () => new EmailOutboxService(this.prisma, this.email, this.emailProvider),
    );
  }

  // ------------------------------------------------------------------ auth (account, consents, sessions)
  get supabaseAdmin(): SupabaseAdminService {
    return this.once('supabaseAdmin', () => new SupabaseAdminService(this.config));
  }
  get consents(): ConsentService {
    return this.once('consents', () => new ConsentService(this.prisma, this.audit));
  }
  get account(): AccountService {
    return this.once(
      'account',
      () =>
        new AccountService(
          this.prisma,
          this.config,
          this.flags,
          this.permissions,
          this.consents,
          this.audit,
          this.email,
          this.parentInvites,
        ),
    );
  }
  get parentInvites(): ParentInvitesService {
    return this.once(
      'parentInvites',
      () =>
        new ParentInvitesService(
          this.prisma,
          this.config,
          this.email,
          this.audit,
          this.adminAccountBilling,
          this.paymentRequests,
        ),
    );
  }
  get dataExport(): DataExportService {
    return this.once('dataExport', () => new DataExportService(this.prisma, this.audit));
  }
  get deletion(): DeletionService {
    return this.once(
      'deletion',
      () => new DeletionService(this.prisma, this.audit, this.supabaseAdmin),
    );
  }
  get studentSessions(): StudentSessionService {
    return this.once(
      'studentSessions',
      () => new StudentSessionService(this.prisma, this.studentAccess, this.tokens, this.audit),
    );
  }

  // ------------------------------------------------------------------ students
  get students(): StudentsService {
    return this.once(
      'students',
      () =>
        new StudentsService(
          this.prisma,
          this.studentAccess,
          this.entitlements,
          this.consents,
          this.deletion,
          this.audit,
          this.email,
        ),
    );
  }

  get catalog(): CatalogService {
    return this.once('catalog', () => new CatalogService(this.prisma));
  }
  get academicsAdmin(): AcademicsAdminService {
    return this.once(
      'academicsAdmin',
      () => new AcademicsAdminService(this.prisma, this.audit, this.catalog),
    );
  }

  // ------------------------------------------------------------------ shared domain services (Phase 1)
  get contentWorkflow(): ContentWorkflowService {
    return this.once('contentWorkflow', () => new ContentWorkflowService());
  }
  get entitlements(): EntitlementsService {
    return this.once('entitlements', () => new EntitlementsService(this.prisma));
  }
  get notifications(): NotificationsService {
    return this.once('notifications', () => new NotificationsService(this.prisma));
  }
  get upgradeNudges(): UpgradeNudgeService {
    return this.once(
      'upgradeNudges',
      () => new UpgradeNudgeService(this.prisma, this.notifications, this.email),
    );
  }
  get staffStudents(): StaffStudentsService {
    return this.once('staffStudents', () => new StaffStudentsService(this.prisma, this.audit));
  }
  get studentScope(): StudentScopeService {
    return this.once('studentScope', () => new StudentScopeService(this.prisma));
  }
  get examPool(): ExamPoolService {
    return this.once('examPool', () => new ExamPoolService(this.prisma));
  }

  // ------------------------------------------------------------------ Phase 2B
  // gamification, analytics, notifications, practice, learn, printables
  get gamification(): GamificationService {
    return this.once(
      'gamification',
      () => new GamificationService(this.prisma, this.flags, this.notifications, this.email),
    );
  }
  get analytics(): AnalyticsService {
    return this.once('analytics', () => new AnalyticsService(this.prisma, this.studentScope));
  }
  get weeklySummary(): WeeklySummaryService {
    return this.once(
      'weeklySummary',
      () => new WeeklySummaryService(this.prisma, this.notifications, this.email, this.analytics),
    );
  }
  get practice(): PracticeService {
    return this.once(
      'practice',
      () =>
        new PracticeService(
          this.prisma,
          this.studentScope,
          this.gamification,
          this.entitlements,
          this.mistakes,
        ),
    );
  }
  get mistakes(): MistakesService {
    return this.once('mistakes', () => new MistakesService(this.prisma));
  }
  get learn(): LearnService {
    return this.once(
      'learn',
      () =>
        new LearnService(
          this.prisma,
          this.studentScope,
          this.analytics,
          this.gamification,
          this.practice,
          this.examCatalog,
          this.settings,
        ),
    );
  }
  get assignments(): AssignmentsService {
    return this.once(
      'assignments',
      () =>
        new AssignmentsService(
          this.prisma,
          this.studentScope,
          this.examAttempts,
          this.examFinalizer,
          this.printables,
          this.audit,
          this.email,
        ),
    );
  }
  get printables(): PrintablesService {
    return this.once(
      'printables',
      () =>
        new PrintablesService(
          this.prisma,
          this.studentScope,
          this.examCatalog,
          this.examPool,
          this.entitlements,
          this.flags,
        ),
    );
  }

  // ------------------------------------------------------------------ billing (Phase 2C)
  get revenue(): RevenueService {
    return this.once(
      'revenue',
      () => new RevenueService(this.prisma, this.config, this.stripeBillingProvider),
    );
  }
  get mockBillingProvider(): MockBillingProvider {
    return this.once('mockBillingProvider', () => new MockBillingProvider(this.config));
  }
  get stripeBillingProvider(): StripeBillingProvider {
    return this.once('stripeBillingProvider', () => new StripeBillingProvider(this.config));
  }
  get billing(): BillingService {
    return this.once(
      'billing',
      () =>
        new BillingService(
          this.prisma,
          this.config,
          this.entitlements,
          this.audit,
          this.mockBillingProvider,
          this.stripeBillingProvider,
          this.email,
          this.promos,
        ),
    );
  }
  get promos(): PromoService {
    return this.once('promos', () => new PromoService(this.prisma, this.audit));
  }
  get testimonials(): TestimonialsService {
    return this.once(
      'testimonials',
      () => new TestimonialsService(this.prisma, this.audit, this.email),
    );
  }
  get stripeWebhooks(): StripeWebhookService {
    return this.once(
      'stripeWebhooks',
      () =>
        new StripeWebhookService(
          this.prisma,
          this.config,
          this.entitlements,
          this.audit,
          this.email,
          this.paymentRequests,
          this.gifts,
        ),
    );
  }
  get gifts(): GiftsService {
    return this.once(
      'gifts',
      () =>
        new GiftsService(
          this.prisma,
          this.config,
          this.entitlements,
          this.audit,
          this.email,
          this.mockBillingProvider,
          this.stripeBillingProvider,
          this.promos,
        ),
    );
  }
  get paymentRequests(): PaymentRequestsService {
    return this.once(
      'paymentRequests',
      () =>
        new PaymentRequestsService(
          this.prisma,
          this.config,
          this.billing,
          this.entitlements,
          this.promos,
          this.mockBillingProvider,
          this.stripeBillingProvider,
          this.email,
          this.audit,
        ),
    );
  }
  get adminAccountBilling(): AdminAccountBillingService {
    return this.once(
      'adminAccountBilling',
      () => new AdminAccountBillingService(this.prisma, this.billing, this.audit),
    );
  }
  get lifecycleEmails(): LifecycleEmailsService {
    return this.once('lifecycleEmails', () => new LifecycleEmailsService(this.prisma, this.email));
  }
  get subscriptionReminders(): SubscriptionRemindersService {
    return this.once(
      'subscriptionReminders',
      () => new SubscriptionRemindersService(this.prisma, this.email),
    );
  }

  // ------------------------------------------------------------------ leads (free public assessment)
  get assessment(): AssessmentService {
    return this.once('assessment', () => new AssessmentService(this.prisma, this.email));
  }
  get leadsAdmin(): LeadsAdminService {
    return this.once(
      'leadsAdmin',
      () => new LeadsAdminService(this.prisma, this.email, this.audit),
    );
  }

  // ------------------------------------------------------------------ exams (Phase 2C)
  get examFinalizer(): ExamFinalizerService {
    return this.once(
      'examFinalizer',
      () =>
        new ExamFinalizerService(this.prisma, this.gamification, this.notifications, this.mistakes),
    );
  }
  get examCatalog(): ExamCatalogService {
    return this.once(
      'examCatalog',
      () =>
        new ExamCatalogService(
          this.prisma,
          this.studentScope,
          this.entitlements,
          this.flags,
          this.examFinalizer,
        ),
    );
  }
  get examAttempts(): ExamAttemptService {
    return this.once(
      'examAttempts',
      () =>
        new ExamAttemptService(
          this.prisma,
          this.studentScope,
          this.examCatalog,
          this.examPool,
          this.examFinalizer,
          this.gamification,
          this.analytics,
        ),
    );
  }
  get examTemplateAdmin(): ExamTemplateAdminService {
    return this.once(
      'examTemplateAdmin',
      () =>
        new ExamTemplateAdminService(this.prisma, this.examPool, this.contentWorkflow, this.audit),
    );
  }

  // ------------------------------------------------------------------ content, lessons, questions, ai, admin (Phase 2A)
  /** Supabase Storage when the service-role key is set, else the in-memory dev/test mock. */
  get storage(): StorageProvider {
    return this.once('storage', (): StorageProvider => {
      const env = this.config.env;
      return env.SUPABASE_SERVICE_ROLE_KEY
        ? new SupabaseStorageProvider(
            env.SUPABASE_URL,
            env.SUPABASE_SERVICE_ROLE_KEY,
            env.SUPABASE_STORAGE_BUCKET,
          )
        : new InMemoryStorageProvider();
    });
  }
  get reviewQueue(): ReviewQueueService {
    return this.once('reviewQueue', () => new ReviewQueueService(this.prisma));
  }
  get assets(): AssetsService {
    return this.once('assets', () => new AssetsService(this.prisma, this.audit, this.storage));
  }
  get questionImport(): QuestionImportService {
    return this.once('questionImport', () => new QuestionImportService(this.prisma, this.audit));
  }
  get lessons(): LessonsService {
    return this.once(
      'lessons',
      () => new LessonsService(this.prisma, this.contentWorkflow, this.audit),
    );
  }
  get questions(): QuestionsService {
    return this.once(
      'questions',
      () => new QuestionsService(this.prisma, this.contentWorkflow, this.audit),
    );
  }
  get passages(): PassagesService {
    return this.once('passages', () => new PassagesService(this.prisma, this.audit));
  }
  get llm(): LlmService {
    return this.once('llm', () => new LlmService(this.config));
  }
  get aiGeneration(): AiGenerationService {
    return this.once(
      'aiGeneration',
      () => new AiGenerationService(this.prisma, this.llm, this.flags, this.audit, this.questions),
    );
  }
  get aiTutor(): AiTutorService {
    return this.once(
      'aiTutor',
      () => new AiTutorService(this.prisma, this.llm, this.flags, this.entitlements, this.config),
    );
  }
  get admin(): AdminService {
    return this.once(
      'admin',
      () =>
        new AdminService(
          this.prisma,
          this.audit,
          this.permissions,
          this.flags,
          this.supabaseAdmin,
          this.settings,
        ),
    );
  }
}

let instance: Container | null = null;

/**
 * The process-wide container: `c().students.list(principal)`. Module-scoped (not on globalThis)
 * so edited services are picked up by dev hot reloads; the PrismaClient itself is reused.
 */
export function c(): Container {
  instance ??= new Container();
  return instance;
}
