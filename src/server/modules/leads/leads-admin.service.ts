import { randomUUID } from 'node:crypto';
import { ASSESSMENT, paymentsEnabled } from '@/shared/constants';
import { gradeName } from '@/shared/copy/grade';
import { promoDurationLabel } from '@/shared/billing/promo';
import type {
  AdminLeadDetailDto,
  AdminLeadDto,
  LeadCampaignDto,
  LeadEmailPreviewDto,
  LeadStatsDto,
  Paginated,
} from '@/shared/types';
import type {
  LeadEmailContent,
  LeadEmailSendInput,
  LeadFilter,
  LeadListQuery,
  LeadRecipients,
} from '@/shared/validation';
import { formatMoney } from '@/features/billing/format';
import { premiumMonthlyLine } from '../billing/price-lines';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { EmailService } from '@/server/email/email.service';
import type { EmailTemplates, LeadPersonal } from '@/server/email/templates';
import { Errors } from '@/server/http/errors';
import { orderBy, pageArgs, paginated } from '@/server/http/pagination';
import { json, Prisma, PrismaService } from '@/server/db/prisma';
import { focusOf, strengthsOf, type LeadAssessmentBreakdown } from './domain/assessment';

/** Largest single send; split bigger audiences with filters. */
export const MAX_CAMPAIGN_RECIPIENTS = 5000;
const SORTABLE = ['createdAt', 'email', 'gradeLevel'] as const;

const LEAD_INCLUDE = {
  assessment: {
    select: {
      status: true,
      questionCount: true,
      correctCount: true,
      scorePercent: true,
      breakdown: true,
      startedAt: true,
      completedAt: true,
    },
  },
} as const satisfies Prisma.LeadInclude;
type LeadRow = Prisma.LeadGetPayload<{ include: typeof LEAD_INCLUDE }>;

type SharedData =
  | { template: 'lead-invite'; data: Record<string, never> }
  | { template: 'lead-parent-invite'; data: Record<string, never> }
  | { template: 'lead-offer'; data: Omit<EmailTemplates['lead-offer'], keyof LeadPersonal> }
  | { template: 'lead-message'; data: Omit<EmailTemplates['lead-message'], keyof LeadPersonal> };

/** Neutral facts for previews and test sends when no real lead is at hand. */
const SAMPLE_PERSONAL: LeadPersonal = {
  gradeName: 'Digital SAT',
  subjectName: 'Math',
  completed: true,
  correct: 7,
  total: 10,
  scorePercent: 70,
  strengths: ['Linear functions'],
  focus: ['Circles', 'Percentages'],
};

/** Spreadsheet-safe CSV cell (quotes, and no formula injection). */
function csvCell(v: unknown): string {
  let s = v === null || v === undefined ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Admin → Leads: list, export and delete leads, and email them. */
export class LeadsAdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly email: EmailService,
    private readonly audit: AuditService,
  ) {}

  // ---------------------------------------------------------------- reading

  async list(q: LeadListQuery): Promise<Paginated<AdminLeadDto>> {
    const where = await this.where(q);
    const [rows, total] = await Promise.all([
      this.prisma.lead.findMany({
        where,
        include: LEAD_INCLUDE,
        orderBy: [orderBy(q.sort, SORTABLE, { createdAt: 'desc' }), { id: 'asc' }],
        ...pageArgs(q),
      }),
      this.prisma.lead.count({ where }),
    ]);
    return paginated(await this.toDtos(rows), total, q);
  }

  async stats(): Promise<LeadStatsDto> {
    const weekAgo = new Date(Date.now() - 7 * 86_400_000);
    const [total, last7Days, completed, reachable, registered] = await Promise.all([
      this.prisma.lead.count(),
      this.prisma.lead.count({ where: { createdAt: { gte: weekAgo } } }),
      this.prisma.lead.count({ where: { assessment: { status: 'COMPLETED' } } }),
      this.prisma.lead.count({ where: { marketingOptIn: true, unsubscribedAt: null } }),
      this.registeredLeadIds().then((ids) => ids.length),
    ]);
    return { total, last7Days, completed, reachable, registered };
  }

  async detail(id: string): Promise<AdminLeadDetailDto> {
    const lead = await this.prisma.lead.findUnique({ where: { id }, include: LEAD_INCLUDE });
    if (!lead) throw Errors.notFound('Lead');
    const [dto] = await this.toDtos([lead]);
    const emails = await this.prisma.emailOutbox.findMany({
      where: { leadId: id },
      orderBy: { createdAt: 'desc' },
      take: 50,
      select: {
        id: true,
        template: true,
        subject: true,
        status: true,
        createdAt: true,
        sentAt: true,
      },
    });
    const b = json<LeadAssessmentBreakdown | null>(lead.assessment?.breakdown ?? null);
    return {
      ...dto!,
      source: lead.source,
      noticeVersion: lead.noticeVersion,
      strengths: b ? strengthsOf(b, 10) : [],
      focus: b ? focusOf(b, 10) : [],
      emails: emails.map((e) => ({
        ...e,
        createdAt: e.createdAt.toISOString(),
        sentAt: e.sentAt?.toISOString() ?? null,
      })),
    };
  }

  /** CSV of every lead matching the filter. */
  async exportCsv(principal: UserPrincipal, filter: LeadFilter): Promise<Response> {
    const rows = await this.prisma.lead.findMany({
      where: await this.where(filter),
      include: LEAD_INCLUDE,
      orderBy: { createdAt: 'desc' },
      take: 50_000,
    });
    const dtos = await this.toDtos(rows);
    const header = [
      'email',
      'phone',
      'program',
      'subject',
      'country',
      'marketing_opt_in',
      'unsubscribed_at',
      'has_account',
      'assessment',
      'score_percent',
      'correct',
      'questions',
      'created_at',
    ];
    const lines = dtos.map((d) =>
      [
        d.email,
        d.phone,
        gradeName(d.gradeLevel),
        d.subjectName ?? 'Mixed',
        d.countryCode,
        d.marketingOptIn ? 'yes' : 'no',
        d.unsubscribedAt,
        d.hasAccount ? 'yes' : 'no',
        d.assessment?.status ?? 'none',
        d.assessment?.scorePercent,
        d.assessment?.correctCount,
        d.assessment?.questionCount,
        d.createdAt,
      ]
        .map(csvCell)
        .join(','),
    );
    await this.audit.record(principal, {
      action: 'lead.export',
      entityType: 'Lead',
      metadata: { count: dtos.length, filter },
    });
    const day = new Date().toISOString().slice(0, 10);
    return new Response(`﻿${[header.join(','), ...lines].join('\r\n')}\r\n`, {
      headers: {
        'content-type': 'text/csv; charset=utf-8',
        'content-disposition': `attachment; filename="leads-${day}.csv"`,
        'cache-control': 'no-store',
      },
    });
  }

  /** Erases a lead, its assessment and its emails (e.g. on a deletion request). */
  async remove(principal: UserPrincipal, id: string): Promise<void> {
    const lead = await this.prisma.lead.findUnique({ where: { id }, select: { id: true } });
    if (!lead) throw Errors.notFound('Lead');
    await this.prisma.$transaction(async (tx) => {
      await tx.lead.delete({ where: { id } });
      // The email address is not logged: the point of erasing is that it's gone.
      await this.audit.record(
        principal,
        { action: 'lead.delete', entityType: 'Lead', entityId: id },
        tx,
      );
    });
  }

  // ---------------------------------------------------------------- emails

  /** Renders the email for the first recipient and counts who would get it. */
  async preview(
    content: LeadEmailContent,
    recipients: LeadRecipients,
  ): Promise<LeadEmailPreviewDto> {
    const shared = await this.shared(content);
    const { eligible, matched, excluded } = await this.audience(recipients);
    const sample = eligible[0] ?? matched[0];
    const personal = sample
      ? await this.personal([sample]).then((m) => m.get(sample.id)!)
      : SAMPLE_PERSONAL;
    const r = this.email.render(
      shared.template,
      { ...shared.data, ...personal },
      null,
      sample?.id ?? null,
    );
    return {
      subject: r.subject,
      html: r.html,
      text: r.text,
      recipientCount: eligible.length,
      excluded,
    };
  }

  /**
   * Sends the email to the signed-in admin, filled in with the first recipient's real details
   * (sample details when no lead is selected). No unsubscribe link: it isn't a lead email.
   */
  async sendTest(
    principal: UserPrincipal,
    content: LeadEmailContent,
    recipients?: LeadRecipients,
  ): Promise<{ to: string; basedOn: string | null }> {
    const shared = await this.shared(content);
    let sample: LeadRow | undefined;
    if (recipients) {
      const { eligible, matched } = await this.audience(recipients);
      sample = eligible[0] ?? matched[0];
    }
    const personal = sample
      ? await this.personal([sample]).then((m) => m.get(sample.id)!)
      : SAMPLE_PERSONAL;
    await this.email.enqueue(this.prisma, {
      userId: principal.userId,
      to: principal.email,
      template: shared.template,
      data: { ...shared.data, ...personal } as EmailTemplates[typeof shared.template],
      dedupeKey: `lead-test:${randomUUID()}`,
    });
    return { to: principal.email, basedOn: sample?.email ?? null };
  }

  /** Queues one email per eligible lead; the send-emails cron delivers them at a steady pace. */
  async send(
    principal: UserPrincipal,
    input: LeadEmailSendInput,
  ): Promise<{ campaignId: string; queued: number }> {
    const shared = await this.shared(input.content);
    const { eligible } = await this.audience(input.recipients);
    if (!eligible.length)
      throw Errors.validation(
        'No one to send to. Only leads who opted in to emails and haven’t unsubscribed can be emailed.',
      );
    if (eligible.length > MAX_CAMPAIGN_RECIPIENTS)
      throw Errors.validation(
        `That's ${eligible.length} leads. Send to at most ${MAX_CAMPAIGN_RECIPIENTS} at a time: narrow the filter.`,
      );
    const personal = await this.personal(eligible);
    const subject = this.email.render(
      shared.template,
      { ...shared.data, ...personal.get(eligible[0]!.id)! },
      null,
    ).subject;

    const campaign = await this.prisma.leadEmailCampaign.create({
      data: {
        template: shared.template,
        subject,
        payload: shared.data as Prisma.InputJsonValue,
        recipients: input.recipients as unknown as Prisma.InputJsonValue,
        recipientCount: eligible.length,
        createdById: principal.userId,
      },
      select: { id: true },
    });
    let queued = 0;
    for (let i = 0; i < eligible.length; i += 200) {
      const chunk = eligible.slice(i, i + 200);
      await this.prisma.$transaction(async (tx) => {
        for (const lead of chunk) {
          const id = await this.email.enqueue(tx, {
            userId: null,
            leadId: lead.id,
            to: lead.email,
            template: shared.template,
            data: {
              ...shared.data,
              ...personal.get(lead.id)!,
            } as EmailTemplates[typeof shared.template],
            dedupeKey: `lead-campaign:${campaign.id}:${lead.id}`,
            deliverNow: false,
          });
          if (id) queued++;
        }
      });
    }
    await this.audit.record(principal, {
      action: 'lead.email',
      entityType: 'LeadEmailCampaign',
      entityId: campaign.id,
      metadata: { template: shared.template, subject, recipients: queued },
    });
    return { campaignId: campaign.id, queued };
  }

  async campaigns(): Promise<LeadCampaignDto[]> {
    const rows = await this.prisma.leadEmailCampaign.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    if (!rows.length) return [];
    const [counts, users] = await Promise.all([
      this.prisma.$queryRaw<{ campaign: string; status: string; n: number }[]>`
        SELECT split_part(dedupe_key, ':', 2) AS campaign, status::text AS status, count(*)::int AS n
        FROM email_outbox
        WHERE dedupe_key LIKE 'lead-campaign:%'
          AND split_part(dedupe_key, ':', 2) = ANY(${rows.map((r) => r.id)})
        GROUP BY 1, 2`,
      this.prisma.user.findMany({
        where: { id: { in: rows.map((r) => r.createdById).filter((x): x is string => !!x) } },
        select: { id: true, email: true },
      }),
    ]);
    const emailOf = new Map(users.map((u) => [u.id, u.email]));
    const count = (id: string, status: string) =>
      counts.find((c) => c.campaign === id && c.status === status)?.n ?? 0;
    return rows.map((r) => ({
      id: r.id,
      template: r.template,
      subject: r.subject,
      recipientCount: r.recipientCount,
      sent: count(r.id, 'SENT'),
      pending: count(r.id, 'PENDING'),
      failed: count(r.id, 'FAILED'),
      skipped: count(r.id, 'SKIPPED'),
      createdByEmail: r.createdById ? (emailOf.get(r.createdById) ?? null) : null,
      createdAt: r.createdAt.toISOString(),
    }));
  }

  // ---------------------------------------------------------------- helpers

  private async where(f: LeadFilter): Promise<Prisma.LeadWhereInput> {
    const and: Prisma.LeadWhereInput[] = [];
    if (f.q) {
      const q = f.q.trim().toLowerCase();
      // Digits in the search also match the mobile number ("98765" or "+91 98765").
      const digits = q.replace(/\D/g, '');
      and.push({
        OR: [
          { email: { contains: q, mode: 'insensitive' } },
          ...(digits.length >= 3 ? [{ phone: { contains: digits } }] : []),
        ],
      });
    }
    if (f.grade) and.push({ gradeLevel: f.grade });
    if (f.subject)
      and.push({ subjectCode: f.subject.toUpperCase() === ASSESSMENT.mixed ? null : f.subject });
    if (f.status === 'completed') and.push({ assessment: { status: 'COMPLETED' } });
    if (f.status === 'started') and.push({ assessment: { status: 'IN_PROGRESS' } });
    if (f.optIn === 'yes') and.push({ marketingOptIn: true, unsubscribedAt: null });
    if (f.optIn === 'no')
      and.push({ OR: [{ marketingOptIn: false }, { unsubscribedAt: { not: null } }] });
    if (f.registered) {
      const ids = await this.registeredLeadIds();
      and.push(f.registered === 'yes' ? { id: { in: ids } } : { id: { notIn: ids } });
    }
    return { AND: and };
  }

  /** Leads whose email now belongs to an account. */
  private async registeredLeadIds(): Promise<string[]> {
    const rows = await this.prisma.$queryRaw<{ id: string }[]>`
      SELECT l.id FROM leads l JOIN users u ON lower(u.email) = l.email`;
    return rows.map((r) => r.id);
  }

  private async toDtos(rows: LeadRow[]): Promise<AdminLeadDto[]> {
    if (!rows.length) return [];
    const ids = rows.map((r) => r.id);
    const [subjects, accounts, emails] = await Promise.all([
      this.prisma.subject.findMany({ select: { code: true, name: true } }),
      this.prisma.user.findMany({
        where: { email: { in: rows.map((r) => r.email), mode: 'insensitive' } },
        select: { email: true },
      }),
      this.prisma.emailOutbox.groupBy({
        by: ['leadId'],
        where: { leadId: { in: ids } },
        _count: { _all: true },
        _max: { createdAt: true },
      }),
    ]);
    const subjectName = new Map(subjects.map((s) => [s.code, s.name]));
    const registered = new Set(accounts.map((a) => a.email.toLowerCase()));
    const sent = new Map(emails.map((e) => [e.leadId, e]));
    return rows.map((r) => ({
      id: r.id,
      email: r.email,
      phone: r.phone,
      gradeLevel: r.gradeLevel,
      subjectCode: r.subjectCode,
      subjectName: r.subjectCode ? (subjectName.get(r.subjectCode) ?? r.subjectCode) : null,
      countryCode: r.countryCode,
      marketingOptIn: r.marketingOptIn,
      unsubscribedAt: r.unsubscribedAt?.toISOString() ?? null,
      hasAccount: registered.has(r.email),
      assessment: r.assessment
        ? {
            status: r.assessment.status,
            questionCount: r.assessment.questionCount,
            correctCount: r.assessment.correctCount,
            scorePercent: r.assessment.scorePercent,
            startedAt: r.assessment.startedAt.toISOString(),
            completedAt: r.assessment.completedAt?.toISOString() ?? null,
          }
        : null,
      emailCount: sent.get(r.id)?._count._all ?? 0,
      lastEmailAt: sent.get(r.id)?._max.createdAt?.toISOString() ?? null,
      createdAt: r.createdAt.toISOString(),
    }));
  }

  /** Splits the selected leads into who gets the email and who is left out (and why). */
  private async audience(r: LeadRecipients) {
    const where = r.leadIds ? { id: { in: r.leadIds } } : await this.where(r.filter ?? {});
    const leads = await this.prisma.lead.findMany({
      where,
      include: LEAD_INCLUDE,
      orderBy: { createdAt: 'asc' },
    });
    const registered = r.includeRegistered
      ? new Set<string>()
      : new Set(await this.registeredLeadIds());
    const excluded = { notOptedIn: 0, unsubscribed: 0, registered: 0 };
    const eligible: LeadRow[] = [];
    for (const l of leads) {
      if (l.unsubscribedAt) excluded.unsubscribed++;
      else if (!l.marketingOptIn) excluded.notOptedIn++;
      else if (registered.has(l.id)) excluded.registered++;
      else eligible.push(l);
    }
    return { eligible, matched: leads, excluded };
  }

  /** Per-lead facts for the templates. */
  private async personal(leads: LeadRow[]): Promise<Map<string, LeadPersonal>> {
    const [grades, subjects, premium] = await Promise.all([
      this.prisma.grade.findMany({ select: { level: true, name: true } }),
      this.prisma.subject.findMany({ select: { code: true, name: true } }),
      premiumMonthlyLine(this.prisma),
    ]);
    const gradeName = new Map(grades.map((g) => [g.level, g.name]));
    const subjectName = new Map(subjects.map((s) => [s.code, s.name]));
    return new Map(
      leads.map((l) => {
        const a = l.assessment;
        const done = a?.status === 'COMPLETED';
        const b = done ? json<LeadAssessmentBreakdown | null>(a.breakdown) : null;
        return [
          l.id,
          {
            gradeName: gradeName.get(l.gradeLevel) ?? `Level ${l.gradeLevel}`,
            gradeLevel: l.gradeLevel,
            subjectName: l.subjectCode ? (subjectName.get(l.subjectCode) ?? null) : null,
            subjectCode: l.subjectCode,
            completed: done,
            correct: done ? a.correctCount : null,
            total: done ? a.questionCount : null,
            scorePercent: done ? a.scorePercent : null,
            strengths: b ? strengthsOf(b).map((t) => t.title) : [],
            focus: b ? focusOf(b).map((t) => t.title) : [],
            premiumPerMonth: premium(l.countryCode),
          },
        ];
      }),
    );
  }

  /** Template data shared by every recipient (validates the promo code for offers). */
  private async shared(content: LeadEmailContent): Promise<SharedData> {
    switch (content.template) {
      case 'lead-invite':
        return { template: 'lead-invite', data: {} };
      case 'lead-parent-invite':
        return { template: 'lead-parent-invite', data: {} };
      case 'lead-message': {
        const { template, ...data } = content;
        return { template, data };
      }
      case 'lead-offer': {
        if (!paymentsEnabled()) throw Errors.featureDisabled('Payments');
        const promo = await this.prisma.promoCode.findUnique({
          where: { id: content.promoCodeId },
        });
        const now = new Date();
        if (!promo || !promo.isActive || (promo.expiresAt && promo.expiresAt <= now))
          throw Errors.validation('Choose an active promo code', [
            { path: 'content.promoCodeId', message: 'This promo code is not active' },
          ]);
        const plans = promo.planCodes.length
          ? await this.prisma.subscriptionPlan.findMany({
              where: { code: { in: promo.planCodes } },
              orderBy: { order: 'asc' },
              select: { name: true },
            })
          : [];
        return {
          template: 'lead-offer',
          data: {
            code: promo.code,
            discount:
              promo.discountType === 'PERCENT'
                ? `${promo.percentOff}% off`
                : `${formatMoney(promo.amountOffMinor ?? 0, promo.currency ?? 'USD')} off`,
            duration: promoDurationLabel(promo),
            plans: plans.length ? plans.map((p) => p.name).join(' or ') : null,
            expiresAt: promo.expiresAt?.toISOString() ?? null,
            ...(content.note ? { note: content.note } : {}),
          },
        };
      }
    }
  }
}
