import {
  ConsentType,
  CURRENT_CONSENT_VERSION,
  SubscriptionStatus,
  UserStatus,
} from '@/shared/constants';
import { AppConfig } from '@/server/config/app-config';
import { PrismaService, type Prisma, type Tx } from '@/server/db/prisma';
import { Errors } from '@/server/http/errors';
import { resolvePrice } from '@/server/modules/billing/pricing';
import { noteEnqueued } from './delivery-scope';
import type { EmailContext, RenderedEmail } from './layout';
import {
  giftAudience,
  isInviteTemplate,
  isLeadTemplate,
  prospectAudience,
  renderEmail,
  unsubscribeKindOf,
  type EmailTemplateKey,
  type EmailTemplates,
  type UnsubscribeKind,
} from './templates';
import type { EarnedBadge } from './templates/badges';
import type { LimitKind } from './templates/upgrade';
import { signUnsubscribeToken, unsubscribeKey, verifyUnsubscribeToken } from './unsubscribe-token';
import { gradeName } from '@/shared/copy/grade';

export { ConsoleEmailProvider, ResendEmailProvider } from './email-provider';
export type { EmailProvider } from './email-provider';

type Db = Tx | PrismaService;

export interface EnqueueInput<K extends EmailTemplateKey> {
  userId: string | null;
  /** Lead recipient (public assessment, no account). */
  leadId?: string | null;
  to: string;
  template: K;
  data: EmailTemplates[K];
  /** At most one email per key, ever (e.g. `welcome:<userId>`). */
  dedupeKey: string;
  sendAfter?: Date;
  /**
   * Default true: the request that queued it tries to send it right after the response. Bulk
   * sends pass false and leave delivery to the paced send-emails cron.
   */
  deliverNow?: boolean;
}

/** Preference column on ParentProfile for each optional email kind. */
const PREFERENCE: Record<
  Exclude<UnsubscribeKind, 'leads' | 'product'>,
  'emailAchievements' | 'emailWeeklySummary'
> = {
  achievements: 'emailAchievements',
  weekly: 'emailWeeklySummary',
};

const PLAN_STARTED_MAX_AGE_MS = 3 * 86_400_000;
const PLAN_STARTED_STATUSES: string[] = [SubscriptionStatus.ACTIVE, SubscriptionStatus.TRIALING];

/**
 * App emails. Domain services call the event methods (`welcome`, `childAdded`, `badgesEarned`, …)
 * with their own transaction, so the email row commits or rolls back with the event (transactional
 * outbox). Delivery happens later in EmailOutboxService. Emails only ever go to parent/guardian
 * accounts — children have no email address in the system.
 */
export class EmailService {
  private readonly key: Buffer;

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: AppConfig,
  ) {
    this.key = unsubscribeKey(config.env);
  }

  get from(): string {
    const { productName, supportEmail } = this.config.brand;
    return `${productName} <${supportEmail}>`;
  }
  get replyTo(): string {
    return this.config.brand.supportEmail;
  }

  get webUrl(): string {
    return this.config.env.PUBLIC_WEB_URL.replace(/\/+$/, '');
  }

  context(unsubscribeUrl?: string, audience?: EmailContext['audience']): EmailContext {
    const brand = this.config.brand;
    return {
      audience,
      webUrl: this.webUrl,
      supportEmail: brand.supportEmail,
      productName: brand.productName,
      companyName: brand.companyName,
      unsubscribeUrl,
    };
  }

  unsubscribeUrl(userId: string, kind: UnsubscribeKind): string {
    const token = signUnsubscribeToken({ userId, kind }, this.key);
    return `${this.webUrl}/api/v1/email/unsubscribe?token=${encodeURIComponent(token)}`;
  }

  /**
   * Renders an outbox row (optional emails get their recipient's unsubscribe link + headers).
   * Lead emails are signed with the lead id (a test send to staff has none, so no link).
   */
  render(
    template: EmailTemplateKey,
    payload: unknown,
    userId: string | null,
    leadId: string | null = null,
  ): RenderedEmail {
    const kind = unsubscribeKindOf(template);
    const lead = isLeadTemplate(template);
    const recipient = lead ? leadId : userId;
    const ctx = this.context(
      kind && recipient ? this.unsubscribeUrl(recipient, kind) : undefined,
      lead
        ? 'lead'
        : giftAudience(template)
          ? giftAudience(template)!
          : isInviteTemplate(template)
            ? 'invitee'
            : (prospectAudience(template) ?? 'parent'),
    );
    return renderEmail(template, payload as EmailTemplates[typeof template], ctx);
  }

  /** Inserts one outbox row unless the dedupe key already exists. Returns the new id or null. */
  async enqueue<K extends EmailTemplateKey>(
    db: Db,
    input: EnqueueInput<K>,
  ): Promise<string | null> {
    const { subject } = this.render(input.template, input.data, input.userId, input.leadId ?? null);
    const rows = await db.emailOutbox.createManyAndReturn({
      data: [
        {
          userId: input.userId,
          leadId: input.leadId ?? null,
          to: input.to,
          template: input.template,
          payload: input.data as unknown as Prisma.InputJsonValue,
          subject,
          dedupeKey: input.dedupeKey,
          sendAfter: input.sendAfter ?? new Date(),
        },
      ],
      skipDuplicates: true, // ON CONFLICT DO NOTHING keeps the caller's transaction usable
      select: { id: true },
    });
    const id = rows[0]?.id ?? null;
    if (id && input.deliverNow !== false) noteEnqueued(id);
    return id;
  }

  // ------------------------------------------------------------------ events

  /** #2 — first-time parent onboarding. */
  async welcome(tx: Tx, userId: string): Promise<void> {
    const user = await this.activeUser(tx, userId);
    if (!user) return;
    await this.enqueue(tx, {
      userId,
      to: user.email,
      template: 'welcome',
      data: { parentName: user.name },
      dedupeKey: `welcome:${userId}`,
    });
  }

  /** #3a — a parent added a child profile. */
  async childAdded(tx: Tx, parentUserId: string, studentId: string): Promise<void> {
    const user = await this.activeUser(tx, parentUserId);
    if (!user) return;
    const s = await tx.studentProfile.findUniqueOrThrow({
      where: { id: studentId },
      select: {
        displayName: true,
        dailyGoalMinutes: true,
        grade: { select: { level: true } },
        country: { select: { gradeLabel: true } },
        examinations: { select: { examination: { select: { name: true } } } },
      },
    });
    await this.enqueue(tx, {
      userId: parentUserId,
      to: user.email,
      template: 'child-added',
      data: {
        parentName: user.name,
        childName: s.displayName,
        gradeName: gradeName(s.grade.level, s.country.gradeLabel),
        examNames: s.examinations.map((e) => e.examination.name),
        dailyGoalMinutes: s.dailyGoalMinutes,
      },
      dedupeKey: `child-added:${studentId}`,
    });
  }

  /** #3b — a parent removed a child profile (erased permanently on `eraseOn`). */
  async childRemoved(
    tx: Tx,
    parentUserId: string,
    studentId: string,
    eraseOn: Date,
  ): Promise<void> {
    const user = await this.activeUser(tx, parentUserId);
    if (!user) return;
    const s = await tx.studentProfile.findUniqueOrThrow({
      where: { id: studentId },
      select: { displayName: true },
    });
    await this.enqueue(tx, {
      userId: parentUserId,
      to: user.email,
      template: 'child-removed',
      data: { parentName: user.name, childName: s.displayName, eraseOn: eraseOn.toISOString() },
      dedupeKey: `child-removed:${studentId}`,
    });
  }

  /**
   * #4 — one email per unlocking event to every linked parent who has badge emails switched on,
   * listing all badges earned together.
   */
  async badgesEarned(
    tx: Tx,
    studentId: string,
    badges: (EarnedBadge & { id: string })[],
    /** The class they were earned in (the same medal can be earned again in a new class). */
    gradeId: string,
  ): Promise<void> {
    if (!badges.length) return;
    const student = await tx.studentProfile.findUnique({
      where: { id: studentId },
      select: {
        displayName: true,
        deletedAt: true,
        parents: {
          select: {
            parent: {
              select: {
                emailAchievements: true,
                user: { select: { id: true, email: true, name: true, status: true } },
              },
            },
          },
        },
      },
    });
    if (!student || student.deletedAt) return;
    const ids = badges
      .map((b) => b.id)
      .sort()
      .join(',');
    for (const { parent } of student.parents) {
      if (!parent.emailAchievements || parent.user.status !== UserStatus.ACTIVE) continue;
      await this.enqueue(tx, {
        userId: parent.user.id,
        to: parent.user.email,
        template: 'badges',
        data: {
          parentName: parent.user.name,
          childName: student.displayName,
          studentId,
          badges: badges.map(({ name, criterion, threshold }) => ({ name, criterion, threshold })),
        },
        dedupeKey: `badges:${studentId}:${gradeId}:${ids}:${parent.user.id}`,
      });
    }
  }

  /**
   * A teacher set an assignment: one email per active parent of the students it was set for,
   * naming each of their children on it. Sent after the commit; large classes go through the
   * paced cron rather than the request.
   */
  async assignmentSet(tx: Tx, assignmentId: string): Promise<void> {
    const a = await tx.assignment.findUniqueOrThrow({
      where: { id: assignmentId },
      select: {
        id: true,
        title: true,
        kind: true,
        selection: true,
        durationSec: true,
        startsAt: true,
        endsAt: true,
        subject: { select: { name: true } },
        chapter: { select: { title: true } },
        topic: { select: { title: true } },
        template: {
          select: { title: true, sections: { select: { rules: { select: { count: true } } } } },
        },
        createdBy: { select: { name: true } },
        _count: { select: { questions: true } },
        students: {
          where: { student: { deletedAt: null } },
          select: {
            student: {
              select: {
                id: true,
                displayName: true,
                timezone: true,
                parents: {
                  select: {
                    parent: {
                      select: {
                        user: { select: { id: true, email: true, name: true, status: true } },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });
    type Kid = { id: string; name: string; timezone: string };
    const byParent = new Map<string, { email: string; name: string | null; kids: Kid[] }>();
    for (const { student } of a.students)
      for (const { parent } of student.parents) {
        const u = parent.user;
        if (u.status !== UserStatus.ACTIVE) continue;
        const entry = byParent.get(u.id) ?? { email: u.email, name: u.name, kids: [] };
        entry.kids.push({ id: student.id, name: student.displayName, timezone: student.timezone });
        byParent.set(u.id, entry);
      }
    const totalQuestions =
      a.selection === 'FIXED'
        ? a._count.questions
        : a.template.sections.reduce((n, s) => n + s.rules.reduce((m, r) => m + r.count, 0), 0);
    const scope =
      a.kind === 'MOCK'
        ? a.template.title
        : [a.subject?.name, a.chapter?.title, a.topic?.title].filter(Boolean).join(' · ');
    const deliverNow = byParent.size <= 25;
    for (const [userId, p] of byParent)
      await this.enqueue(tx, {
        userId,
        to: p.email,
        template: 'assignment-set',
        data: {
          parentName: p.name,
          children: p.kids.map(({ id, name }) => ({ id, name })),
          assignmentId: a.id,
          title: a.title,
          kind: a.kind as 'PRACTICE' | 'MOCK',
          scope,
          totalQuestions,
          durationMinutes: Math.round(a.durationSec / 60),
          startsAt: a.startsAt.toISOString(),
          endsAt: a.endsAt.toISOString(),
          timezone: p.kids[0]?.timezone ?? 'UTC',
          setBy: a.createdBy?.name ?? null,
        },
        dedupeKey: `assignment-set:${a.id}:${userId}`,
        deliverNow,
      });
  }

  /**
   * #7 — the subscription is ACTIVE/TRIALING (called from every billing path that may activate
   * it; the dedupe key keeps it to one email per subscription).
   */
  async planStarted(tx: Tx, subscriptionId: string): Promise<void> {
    const sub = await tx.subscription.findUnique({
      where: { id: subscriptionId },
      include: {
        plan: { include: { prices: { where: { isActive: true } } } },
        user: { select: { id: true, email: true, name: true, status: true, countryId: true } },
        payments: {
          where: { status: 'SUCCEEDED' },
          orderBy: { createdAt: 'asc' },
          take: 1,
          select: { amountMinor: true, currency: true },
        },
      },
    });
    if (!sub || !PLAN_STARTED_STATUSES.includes(sub.status) || sub.plan.isFree) return;
    // Only new subscriptions: a late webhook (e.g. a renewal) for a subscription that started
    // before this email existed must not announce it as new.
    if (Date.now() - sub.createdAt.getTime() > PLAN_STARTED_MAX_AGE_MS) return;
    if (sub.user.status !== UserStatus.ACTIVE) return;
    const listed = resolvePrice(sub.plan.prices, sub.user.countryId, sub.interval);
    const paid = sub.payments[0];
    const price = paid
      ? { amountMinor: paid.amountMinor, currency: paid.currency }
      : listed
        ? { amountMinor: listed.amountMinor, currency: listed.currency }
        : null;
    await this.enqueue(tx, {
      userId: sub.user.id,
      to: sub.user.email,
      template: 'plan-started',
      data: {
        parentName: sub.user.name,
        planName: sub.plan.name,
        interval: sub.interval,
        price,
        periodEnd: sub.currentPeriodEnd?.toISOString() ?? null,
        featureKeys: sub.plan.featureKeys,
        provider: sub.provider,
        trial: sub.status === SubscriptionStatus.TRIALING,
      },
      dedupeKey: `plan-started:${sub.id}`,
    });
  }

  // ------------------------------------------------------------------ preferences

  /** Applies a signed unsubscribe link: turns that email type off. Idempotent. */
  async unsubscribe(token: string): Promise<{ kind: UnsubscribeKind }> {
    const payload = verifyUnsubscribeToken(token, this.key);
    if (!payload) throw Errors.validation('This unsubscribe link is not valid');
    if (payload.kind === 'leads') {
      // A deleted lead simply has nothing to update.
      await this.prisma.lead.updateMany({
        where: { id: payload.userId, unsubscribedAt: null },
        data: { unsubscribedAt: new Date(), marketingOptIn: false },
      });
      return { kind: payload.kind };
    }
    if (payload.kind === 'product') {
      // Withdraws the optional product-emails consent (also switchable in parent settings).
      await this.withdrawProductEmails(payload.userId);
      return { kind: payload.kind };
    }
    // A deleted account simply has nothing to update.
    await this.prisma.parentProfile.updateMany({
      where: { userId: payload.userId },
      data: { [PREFERENCE[payload.kind]]: false },
    });
    return { kind: payload.kind };
  }

  /** True when the parent's latest product-emails consent is granted. */
  async productEmailsAllowed(db: Db, userId: string): Promise<boolean> {
    const latest = await db.consentRecord.findFirst({
      where: { userId, type: ConsentType.PRODUCT_EMAILS },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: { granted: true },
    });
    return latest?.granted === true;
  }

  private async withdrawProductEmails(userId: string): Promise<void> {
    if (!(await this.productEmailsAllowed(this.prisma, userId))) return;
    const user = await this.prisma.user.findUnique({ where: { id: userId }, select: { id: true } });
    if (!user) return; // deleted account: nothing to withdraw
    await this.prisma.consentRecord.create({
      data: {
        userId,
        type: ConsentType.PRODUCT_EMAILS,
        granted: false,
        version: CURRENT_CONSENT_VERSION,
        ipAddress: null,
        userAgent: 'email unsubscribe link',
      },
    });
  }

  /**
   * A child reached a free-plan limit: one email per parent per child per week, only to parents
   * who opted in to product emails. `weekKey` identifies the week (the dedupe window).
   */
  async upgradeNudge(
    db: Db,
    input: {
      parentUserId: string;
      studentId: string;
      childName: string;
      limit: LimitKind;
      dailyQuestions: number;
      weekKey: string;
    },
  ): Promise<void> {
    const user = await this.activeUser(db, input.parentUserId);
    if (!user || !(await this.productEmailsAllowed(db, input.parentUserId))) return;
    await this.enqueue(db, {
      userId: input.parentUserId,
      to: user.email,
      template: 'upgrade-nudge',
      data: {
        parentName: user.name,
        childName: input.childName,
        limit: input.limit,
        dailyQuestions: input.dailyQuestions,
      },
      dedupeKey: `upgrade-nudge:${input.studentId}:${input.parentUserId}:${input.weekKey}`,
    });
  }

  private async activeUser(db: Db, userId: string) {
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { email: true, name: true, status: true },
    });
    return user && user.status === UserStatus.ACTIVE ? user : null;
  }
}
