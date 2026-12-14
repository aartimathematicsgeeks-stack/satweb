import { ConsentType, UserStatus } from '@/shared/constants';
import { json, PrismaService } from '@/server/db/prisma';
import { EmailService } from '@/server/email/email.service';
import type { ActivationStep, LeadFollowUpStep } from '@/server/email/templates/lifecycle';
import { createLogger } from '@/server/lib/logger';
import { gradeNameFor } from '../academics/grade-label';
import { premiumMonthlyLine, type PriceLine } from '../billing/price-lines';
import { focusOf, strengthsOf, type LeadAssessmentBreakdown } from '../leads/domain/assessment';
import {
  activationKey,
  ACTIVATION_LAST_DAY,
  ACTIVATION_FIRST_DAY,
  DAY_MS,
  LEAD_STEP_DAY,
  LEAD_WINDOW_DAYS,
  leadFollowUpKey,
  nextActivationStep,
  nextLeadStep,
  stepOfKey,
} from './domain/sequences';
import { FAMILY_STUDENT_SELECT, familyUserIds, isFreeFamily, paidUserIds } from './free-family';

const PAGE = 200;
/** Product emails that count towards "at most one a day" for a parent. */
const PRODUCT_TEMPLATES = ['welcome', 'activation', 'upgrade-nudge'];

export interface LifecycleRunResult {
  leads: { checked: number; enqueued: number };
  activation: { checked: number; enqueued: number };
}

/**
 * Daily `lifecycle-emails` cron. Looks at the current state of recent leads and new parents and
 * queues at most one email each (outbox, deduped per step), so content always reflects what the
 * family has done by today rather than a schedule fixed at sign-up.
 *
 * - Lead follow-ups (kind `leads`): leads who opted in to emails, have not unsubscribed and whose
 *   address has no account; steps on days 1, 3 and 7 after the result. Signing up or
 *   unsubscribing stops them (and the outbox re-checks the opt-in before sending).
 * - Activation (kind `product`): parents in days 1 to 7 after sign-up whose latest product-emails
 *   consent is granted, on the free plan. Emails go to the parent's address only.
 */
export class LifecycleEmailsService {
  private readonly logger = createLogger(LifecycleEmailsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly email: EmailService,
  ) {}

  async run(now = new Date()): Promise<LifecycleRunResult> {
    const premium = lazy(() => premiumMonthlyLine(this.prisma));
    const leads = await this.runLeadFollowUps(now);
    const activation = await this.runActivation(now, premium);
    this.logger.log('lifecycle emails', { leads, activation });
    return { leads, activation };
  }

  // -------------------------------------------------------------------------- lead follow-ups

  async runLeadFollowUps(now = new Date()): Promise<{ checked: number; enqueued: number }> {
    let checked = 0;
    let enqueued = 0;
    let cursor: string | undefined;
    for (;;) {
      const rows = await this.prisma.leadAssessment.findMany({
        where: {
          status: 'COMPLETED',
          completedAt: {
            gte: new Date(now.getTime() - LEAD_WINDOW_DAYS * DAY_MS),
            lte: new Date(now.getTime() - LEAD_STEP_DAY[1] * DAY_MS),
          },
          lead: { marketingOptIn: true, unsubscribedAt: null },
        },
        select: {
          id: true,
          completedAt: true,
          questionCount: true,
          correctCount: true,
          scorePercent: true,
          breakdown: true,
          grade: { select: { level: true } },
          subject: { select: { code: true, name: true } },
          lead: { select: { id: true, email: true, countryCode: true } },
        },
        orderBy: { id: 'asc' },
        take: PAGE,
        ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      });
      if (!rows.length) break;
      checked += rows.length;
      const leadIds = rows.map((r) => r.lead.id);
      const [accounts, emails] = await Promise.all([
        this.prisma.user.findMany({
          where: { email: { in: rows.map((r) => r.lead.email), mode: 'insensitive' } },
          select: { email: true },
        }),
        this.prisma.emailOutbox.findMany({
          where: {
            leadId: { in: leadIds },
            createdAt: { gte: new Date(now.getTime() - (LEAD_WINDOW_DAYS + 1) * DAY_MS) },
          },
          select: { leadId: true, template: true, dedupeKey: true, createdAt: true },
        }),
      ]);
      const registered = new Set(accounts.map((a) => a.email.toLowerCase()));

      for (const r of rows) {
        if (registered.has(r.lead.email.toLowerCase())) continue;
        const mine = emails.filter((e) => e.leadId === r.lead.id);
        const sent = mine
          .filter((e) => e.template === 'lead-follow-up')
          .map((e) => Number(stepOfKey(e.dedupeKey)) as LeadFollowUpStep)
          .filter((s) => s >= 1 && s <= 3);
        const step = nextLeadStep({
          completedAt: r.completedAt!,
          now,
          sent,
          lastEmailAt: latest(mine.map((e) => e.createdAt)),
        });
        if (!step) continue;
        const b = json<LeadAssessmentBreakdown | null>(r.breakdown);
        const id = await this.email.enqueue(this.prisma, {
          userId: null,
          leadId: r.lead.id,
          to: r.lead.email,
          template: 'lead-follow-up',
          data: {
            step,
            gradeName: await gradeNameFor(this.prisma, r.grade.level, r.lead.countryCode),
            gradeLevel: r.grade.level,
            subjectName: r.subject?.name ?? null,
            subjectCode: r.subject?.code ?? null,
            completed: true,
            correct: r.correctCount,
            total: r.questionCount,
            scorePercent: r.scorePercent,
            strengths: b ? strengthsOf(b).map((t) => t.title) : [],
            focus: b ? focusOf(b).map((t) => t.title) : [],
          },
          dedupeKey: leadFollowUpKey(r.lead.id, step),
          deliverNow: false,
        });
        if (id) enqueued++;
      }
      cursor = rows[rows.length - 1]!.id;
      if (rows.length < PAGE) break;
    }
    return { checked, enqueued };
  }

  // ------------------------------------------------------------------------------- activation

  async runActivation(
    now = new Date(),
    premium = lazy(() => premiumMonthlyLine(this.prisma)),
  ): Promise<{ checked: number; enqueued: number }> {
    let checked = 0;
    let enqueued = 0;
    let cursor: string | undefined;
    for (;;) {
      const users = await this.prisma.user.findMany({
        where: {
          createdAt: {
            gt: new Date(now.getTime() - ACTIVATION_LAST_DAY * DAY_MS),
            lte: new Date(now.getTime() - ACTIVATION_FIRST_DAY * DAY_MS),
          },
          status: UserStatus.ACTIVE,
          deletedAt: null,
          parentProfile: { isNot: null },
        },
        select: { id: true },
        orderBy: { id: 'asc' },
        take: PAGE,
        ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      });
      if (!users.length) break;
      checked += users.length;
      cursor = users[users.length - 1]!.id;

      // Consent first: everything else is only read for parents who said yes.
      const consenting = await this.withProductConsent(users.map((u) => u.id));
      if (consenting.length) enqueued += await this.activationPage(consenting, now, premium);
      if (users.length < PAGE) break;
    }
    return { checked, enqueued };
  }

  private async activationPage(
    userIds: string[],
    now: Date,
    premium: () => Promise<PriceLine>,
  ): Promise<number> {
    const parents = await this.prisma.user.findMany({
      where: { id: { in: userIds } },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        country: { select: { code: true } },
        parentProfile: {
          select: {
            students: {
              where: { student: { deletedAt: null } },
              orderBy: { createdAt: 'asc' },
              select: {
                student: { select: { id: true, displayName: true, ...FAMILY_STUDENT_SELECT } },
              },
            },
          },
        },
      },
    });
    const studentIds = parents.flatMap(
      (p) => p.parentProfile?.students.map((s) => s.student.id) ?? [],
    );
    const families = new Map(
      parents.map((p) => [p.id, p.parentProfile?.students.map((s) => s.student) ?? []]),
    );
    const [practiced, paid, emails] = await Promise.all([
      studentIds.length
        ? this.prisma.questionAttempt
            .groupBy({ by: ['studentId'], where: { studentId: { in: studentIds } } })
            .then((rows) => new Set(rows.map((r) => r.studentId)))
        : new Set<string>(),
      paidUserIds(
        this.prisma,
        [...new Set(parents.flatMap((p) => familyUserIds(p.id, families.get(p.id)!)))],
        now,
      ),
      this.prisma.emailOutbox.findMany({
        where: {
          userId: { in: userIds },
          template: { in: PRODUCT_TEMPLATES },
          createdAt: { gte: new Date(now.getTime() - (ACTIVATION_LAST_DAY + 1) * DAY_MS) },
        },
        select: { userId: true, template: true, dedupeKey: true, createdAt: true },
      }),
    ]);

    let enqueued = 0;
    for (const p of parents) {
      const family = families.get(p.id)!;
      const mine = emails.filter((e) => e.userId === p.id);
      const step = nextActivationStep({
        signedUpAt: p.createdAt,
        now,
        hasChild: family.length > 0,
        hasPracticed: family.some((s) => practiced.has(s.id)),
        freeFamily: isFreeFamily(p.id, family, paid),
        sent: mine
          .filter((e) => e.template === 'activation')
          .map((e) => stepOfKey(e.dedupeKey) as ActivationStep),
        lastEmailAt: latest(mine.map((e) => e.createdAt)),
      });
      if (!step) continue;
      const id = await this.email.enqueue(this.prisma, {
        userId: p.id,
        to: p.email,
        template: 'activation',
        data: {
          parentName: p.name,
          step,
          childNames: family.map((s) => s.displayName),
          premiumPerMonth: step === 'premium' ? (await premium())(p.country?.code) : null,
        },
        dedupeKey: activationKey(p.id, step),
        deliverNow: false,
      });
      if (id) enqueued++;
    }
    return enqueued;
  }

  /** The ids whose latest PRODUCT_EMAILS consent record is a grant (one query). */
  private async withProductConsent(userIds: string[]): Promise<string[]> {
    const rows = await this.prisma.consentRecord.findMany({
      where: { userId: { in: userIds }, type: ConsentType.PRODUCT_EMAILS },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: { userId: true, granted: true },
    });
    const latestGrant = new Map<string, boolean>();
    for (const r of rows) if (!latestGrant.has(r.userId)) latestGrant.set(r.userId, r.granted);
    return userIds.filter((id) => latestGrant.get(id) === true);
  }
}

function latest(dates: Date[]): Date | null {
  return dates.length ? new Date(Math.max(...dates.map((d) => d.getTime()))) : null;
}

/** Runs `load` at most once, on first use. */
function lazy<T>(load: () => Promise<T>): () => Promise<T> {
  let p: Promise<T> | null = null;
  return () => (p ??= load());
}
