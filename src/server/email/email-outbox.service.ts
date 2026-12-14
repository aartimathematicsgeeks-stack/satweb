import { UserStatus } from '@/shared/constants';
import { PrismaService } from '@/server/db/prisma';
import { createLogger } from '@/server/lib/logger';
import { EmailSendError, type EmailProvider } from './email-provider';
import { EmailService } from './email.service';
import {
  giftAudience,
  isInviteTemplate,
  isLeadTemplate,
  isTemplateKey,
  prospectAudience,
  unsubscribeKindOf,
} from './templates';

export const MAX_ATTEMPTS = 5;
/** Wait before attempt n+1 after attempt n failed (n = 1…4). */
export const BACKOFF_MINUTES = [1, 5, 30, 120];
/** A claimed row is invisible to other senders for this long (crash safety; then retried). */
const LEASE_MS = 5 * 60_000;

export type SendOutcome = 'sent' | 'retry' | 'failed' | 'skipped' | 'busy';

export interface SendSummary {
  sent: number;
  retried: number;
  failed: number;
  skipped: number;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Delivers email_outbox rows. Each row is claimed with a conditional update (status PENDING and
 * due → push `sendAfter` out by a lease and count the attempt), so the per-request `after()` hook
 * and the `send-emails` cron never send the same row concurrently. The row id is the provider's
 * idempotency key, so even a crash between "sent" and "marked SENT" can't produce a duplicate.
 */
export class EmailOutboxService {
  private readonly logger = createLogger(EmailOutboxService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly emails: EmailService,
    private readonly provider: EmailProvider,
  ) {}

  /** Cron: sends due PENDING rows, oldest first, within a time budget. */
  async sendDue(
    opts: { limit?: number; budgetMs?: number; now?: () => Date } = {},
  ): Promise<SendSummary> {
    const limit = opts.limit ?? 50;
    const budgetMs = opts.budgetMs ?? 45_000;
    const now = opts.now ?? (() => new Date());
    const started = Date.now();
    const due = await this.prisma.emailOutbox.findMany({
      where: { status: 'PENDING', sendAfter: { lte: now() } },
      orderBy: { sendAfter: 'asc' },
      take: limit,
      select: { id: true },
    });
    return this.run(
      due.map((d) => d.id),
      now,
      () => Date.now() - started > budgetMs,
    );
  }

  /** After a request: tries the rows that request enqueued (anything left over goes to the cron). */
  async deliver(ids: string[]): Promise<SendSummary> {
    return this.run(
      ids,
      () => new Date(),
      () => false,
    );
  }

  private async run(ids: string[], now: () => Date, outOfTime: () => boolean) {
    const summary: SendSummary = { sent: 0, retried: 0, failed: 0, skipped: 0 };
    let first = true;
    for (const id of ids) {
      if (outOfTime()) break;
      if (!first && this.provider.minIntervalMs) await sleep(this.provider.minIntervalMs);
      first = false;
      const outcome = await this.sendOne(id, now());
      if (outcome === 'sent') summary.sent++;
      else if (outcome === 'retry') summary.retried++;
      else if (outcome === 'failed') summary.failed++;
      else if (outcome === 'skipped') summary.skipped++;
      if (outcome === 'busy') break; // provider rate limit: leave the rest for the next run
    }
    return summary;
  }

  /** One delivery attempt for one row. Never throws. */
  async sendOne(id: string, at = new Date()): Promise<SendOutcome | null> {
    const claimed = await this.prisma.emailOutbox.updateMany({
      where: { id, status: 'PENDING', sendAfter: { lte: at } },
      data: { sendAfter: new Date(at.getTime() + LEASE_MS), attempts: { increment: 1 } },
    });
    if (claimed.count === 0) return null; // already sent, not due, or claimed by someone else
    const row = await this.prisma.emailOutbox.findUniqueOrThrow({
      where: { id },
      include: {
        user: {
          select: {
            status: true,
            parentProfile: { select: { emailAchievements: true, emailWeeklySummary: true } },
          },
        },
        lead: { select: { marketingOptIn: true, unsubscribedAt: true } },
      },
    });

    const skip = this.skipReason(row);
    if (skip) {
      await this.prisma.emailOutbox.update({
        where: { id },
        data: { status: 'SKIPPED', lastError: skip },
      });
      return 'skipped';
    }

    try {
      const rendered = this.emails.render(
        row.template as Parameters<EmailService['render']>[0],
        row.payload,
        row.userId,
        row.leadId,
      );
      const result = await this.provider.send({
        id: row.id,
        from: this.emails.from,
        replyTo: this.emails.replyTo,
        to: row.to,
        subject: rendered.subject,
        html: rendered.html,
        text: rendered.text,
        headers: rendered.headers,
      });
      await this.prisma.emailOutbox.update({
        where: { id },
        data: {
          status: 'SENT',
          sentAt: new Date(),
          providerMessageId: result.messageId,
          subject: rendered.subject,
          lastError: null,
        },
      });
      return 'sent';
    } catch (e) {
      const err = e instanceof EmailSendError ? e : new EmailSendError((e as Error).message, false);
      const final = err.permanent || row.attempts >= MAX_ATTEMPTS;
      const waitMin = BACKOFF_MINUTES[Math.min(row.attempts, BACKOFF_MINUTES.length) - 1] ?? 1;
      const waitMs = Math.max(waitMin * 60_000, (err.retryAfterSec ?? 0) * 1000);
      await this.prisma.emailOutbox.update({
        where: { id },
        data: final
          ? { status: 'FAILED', lastError: err.message.slice(0, 500) }
          : {
              lastError: err.message.slice(0, 500),
              sendAfter: new Date(Date.now() + waitMs),
            },
      });
      this.logger.warn('email delivery failed', {
        id,
        template: row.template,
        attempt: row.attempts,
        final,
        error: err.message,
      });
      if (final) return 'failed';
      return err.retryAfterSec ? 'busy' : 'retry';
    }
  }

  private skipReason(row: {
    template: string;
    payload: unknown;
    userId: string | null;
    leadId: string | null;
    lead: { marketingOptIn: boolean; unsubscribedAt: Date | null } | null;
    user: {
      status: string;
      parentProfile: { emailAchievements: boolean; emailWeeklySummary: boolean } | null;
    } | null;
  }): string | null {
    if (!isTemplateKey(row.template)) return `unknown template ${row.template}`;
    if (isLeadTemplate(row.template) && row.lead) {
      // Lead emails other than the result email are marketing: opted-in, subscribed leads only.
      if (
        unsubscribeKindOf(row.template) === 'leads' &&
        (!row.lead.marketingOptIn || row.lead.unsubscribedAt)
      )
        return 'recipient opted out';
      return null;
    }
    // Parent invites go to people who may not have an account yet.
    if (
      (prospectAudience(row.template) ||
        isInviteTemplate(row.template) ||
        giftAudience(row.template)) &&
      !row.userId
    )
      return null;
    // A lead row whose lead is gone was deleted with it (cascade); a test send goes to staff.
    if (!row.userId || !row.user) return 'recipient account no longer exists';
    if (row.user.status !== UserStatus.ACTIVE) return `recipient account is ${row.user.status}`;
    const kind = unsubscribeKindOf(row.template);
    const prefs = row.user.parentProfile;
    if (kind === 'achievements' && !prefs?.emailAchievements) return 'recipient opted out';
    if (kind === 'weekly' && !prefs?.emailWeeklySummary) return 'recipient opted out';
    return null;
  }
}
