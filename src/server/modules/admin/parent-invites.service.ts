import { randomBytes } from 'node:crypto';
import {
  PARENT_INVITE,
  ParentInviteStatus,
  Permission,
  type BillingInterval,
} from '@/shared/constants';
import { PromoDiscountType, promoDurationLabel, promoMismatch } from '@/shared/billing/promo';
import type {
  ParentInviteArrangementDto,
  ParentInviteDto,
  ParentInvitesDto,
  ParentInviteViewDto,
} from '@/shared/types';
import type { AdminParentInviteInput } from '@/shared/validation';
import { formatMoney } from '@/features/billing/format';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { AppConfig } from '@/server/config/app-config';
import { PrismaService, type Prisma, type Tx } from '@/server/db/prisma';
import { EmailService } from '@/server/email/email.service';
import type { ParentInviteEmailArrangement } from '@/server/email/templates/parent-invite';
import { Errors } from '@/server/http/errors';
import { createLogger } from '@/server/lib/logger';
import { AdminAccountBillingService, endOfDay } from '../billing/admin-account-billing.service';
import { PaymentRequestsService } from '../billing/payment-requests.service';

const DAY_MS = 86_400_000;
const INCLUDE = {
  plan: { select: { id: true, code: true, name: true, featureKeys: true } },
  promoCode: true,
  createdBy: { select: { name: true, email: true } },
} as const satisfies Prisma.ParentInviteInclude;
type InviteRow = Prisma.ParentInviteGetPayload<{ include: typeof INCLUDE }>;

/** Invitations an admin can still resend or cancel. */
const OPEN: ParentInviteStatus[] = [ParentInviteStatus.PENDING, ParentInviteStatus.EXPIRED];

/** "25% off on the first payment" / "$10 off for the first 3 months". */
export function promoLabel(promo: Prisma.PromoCodeGetPayload<object>): string {
  const off =
    promo.discountType === PromoDiscountType.PERCENT
      ? `${promo.percentOff ?? 0}% off`
      : `${formatMoney(promo.amountOffMinor ?? 0, promo.currency ?? 'USD')} off`;
  return `${off} ${promoDurationLabel(promo)}`;
}

/**
 * Admin → Users → Invite parent. An invitation is only an email and a row: no Supabase or
 * database account is created, because consent has to come from the parent. The parent signs
 * up themselves (password or Google) from /invite/<token>, and parent onboarding accepts the
 * invitation when their verified email is the invited one, applying what the admin arranged:
 * a plan given by hand (GRANT) or a payment link they are sent straight to (PAYMENT_LINK).
 */
export class ParentInvitesService {
  private readonly logger = createLogger(ParentInvitesService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: AppConfig,
    private readonly email: EmailService,
    private readonly audit: AuditService,
    private readonly accountBilling: AdminAccountBillingService,
    private readonly paymentRequests: PaymentRequestsService,
  ) {}

  private get webUrl(): string {
    return this.config.env.PUBLIC_WEB_URL.replace(/\/+$/, '');
  }

  // ------------------------------------------------------------------ admin

  async list(): Promise<ParentInvitesDto> {
    await this.expire();
    const rows = await this.prisma.parentInvite.findMany({
      include: INCLUDE,
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
    return { invites: rows.map((r) => this.toDto(r)) };
  }

  async create(principal: UserPrincipal, input: AdminParentInviteInput): Promise<ParentInvitesDto> {
    const email = input.email.trim().toLowerCase();
    const a = input.arrangement;
    if (a.kind !== 'NONE' && !principal.permissions.has(Permission.BILLING_MANAGE))
      throw Errors.forbidden('Arranging a plan for the family needs billing access.');
    await this.refuseExistingAccount(email);
    const waiting = await this.prisma.parentInvite.findFirst({
      where: { email, status: ParentInviteStatus.PENDING, expiresAt: { gt: new Date() } },
      select: { id: true },
    });
    if (waiting)
      throw Errors.conflict(
        'An invitation to this address is already waiting. Resend it from the list instead.',
      );

    let arrangement: Pick<
      Prisma.ParentInviteUncheckedCreateInput,
      'arrangement' | 'planId' | 'grantUntil' | 'interval' | 'promoCodeId'
    > = { arrangement: 'NONE' };
    if (a.kind === 'GRANT') {
      const plan = await this.prisma.subscriptionPlan.findFirst({
        where: { code: a.planCode.toUpperCase(), audience: 'PARENT', isFree: false },
      });
      if (!plan) throw invalid('arrangement.planCode', 'Choose a paid parent plan');
      if (!plan.featureKeys.length) throw Errors.conflict('This plan has no features to give.');
      const until = endOfDay(a.until);
      if (Number.isNaN(until.getTime()) || until <= new Date())
        throw invalid('arrangement.until', 'Choose a date after today');
      arrangement = { arrangement: 'GRANT', planId: plan.id, grantUntil: until };
    } else if (a.kind === 'PAYMENT_LINK') {
      const plan = await this.prisma.subscriptionPlan.findFirst({
        where: {
          code: a.planCode.toUpperCase(),
          audience: 'PARENT',
          isFree: false,
          isActive: true,
        },
        include: { prices: { where: { isActive: true, interval: a.interval } } },
      });
      if (!plan) throw invalid('arrangement.planCode', 'Choose one of the plans on sale');
      if (!plan.prices.length)
        throw invalid(
          'arrangement.planCode',
          `${plan.name} has no ${a.interval === 'YEAR' ? 'yearly' : 'monthly'} price`,
        );
      let promoCodeId: string | null = null;
      if (a.promoCode) {
        const promo = await this.livePromo(a.promoCode);
        // A fixed discount needs a price in its currency; the parent's country picks the price.
        const currency =
          plan.prices.find((p) => p.currency.toUpperCase() === promo.currency?.toUpperCase())
            ?.currency ?? plan.prices[0]!.currency;
        const mismatch = promoMismatch(promo, {
          planCode: plan.code,
          interval: a.interval,
          currency,
        });
        if (mismatch) throw invalid('arrangement.promoCode', mismatch);
        promoCodeId = promo.id;
      }
      arrangement = {
        arrangement: 'PAYMENT_LINK',
        planId: plan.id,
        interval: a.interval,
        promoCodeId,
      };
    }

    const now = new Date();
    await this.prisma.$transaction(async (tx) => {
      const row = await tx.parentInvite.create({
        data: {
          email,
          name: input.name ?? null,
          token: randomBytes(24).toString('base64url'),
          status: ParentInviteStatus.PENDING,
          expiresAt: new Date(now.getTime() + PARENT_INVITE.validDays * DAY_MS),
          createdById: principal.userId,
          lastSentAt: now,
          sendCount: 1,
          ...arrangement,
        },
        include: INCLUDE,
      });
      await this.sendEmail(tx, row);
      await this.audit.record(
        principal,
        {
          action: 'parent_invite.create',
          entityType: 'ParentInvite',
          entityId: row.id,
          metadata: { email, ...this.auditArrangement(row) },
        },
        tx,
      );
    });
    return this.list();
  }

  /** Emails the invitation again with a fresh 14 days (also revives an expired one). */
  async resend(principal: UserPrincipal, id: string): Promise<ParentInvitesDto> {
    const row = await this.row(id);
    if (!OPEN.includes(row.status as ParentInviteStatus))
      throw Errors.conflict(
        'This invitation has been accepted or canceled, so it can’t be sent again.',
      );
    await this.refuseExistingAccount(row.email);
    const now = new Date();
    await this.prisma.$transaction(async (tx) => {
      const updated = await tx.parentInvite.update({
        where: { id },
        data: {
          status: ParentInviteStatus.PENDING,
          expiresAt: new Date(now.getTime() + PARENT_INVITE.validDays * DAY_MS),
          lastSentAt: now,
          sendCount: { increment: 1 },
        },
        include: INCLUDE,
      });
      await this.sendEmail(tx, updated);
      await this.audit.record(
        principal,
        {
          action: 'parent_invite.resend',
          entityType: 'ParentInvite',
          entityId: id,
          metadata: { email: row.email, sendCount: updated.sendCount },
        },
        tx,
      );
    });
    return this.list();
  }

  /** The link stops working straight away (nothing is emailed). */
  async cancel(principal: UserPrincipal, id: string): Promise<ParentInvitesDto> {
    const row = await this.row(id);
    await this.prisma.$transaction(async (tx) => {
      const { count } = await tx.parentInvite.updateMany({
        where: { id, status: { in: OPEN } },
        data: { status: ParentInviteStatus.CANCELLED, cancelledAt: new Date() },
      });
      if (!count) throw Errors.conflict('This invitation has already been accepted or canceled.');
      await this.audit.record(
        principal,
        {
          action: 'parent_invite.cancel',
          entityType: 'ParentInvite',
          entityId: id,
          metadata: { email: row.email },
        },
        tx,
      );
    });
    return this.list();
  }

  // ------------------------------------------------------------------ public (/invite/<token>)

  async publicView(token: string): Promise<ParentInviteViewDto> {
    const row = await this.byToken(token);
    return {
      state: this.state(row),
      email: row.email,
      name: row.name,
      arrangement: this.arrangementDto(row),
      expiresAt: row.expiresAt.toISOString(),
    };
  }

  // ------------------------------------------------------------------ onboarding

  /**
   * Called after parent onboarding has committed. Accepts the invitation for this account when
   * the account's (verified) email is the invited address: the one behind `token` when given,
   * else the newest waiting invitation for the address (the parent may have used the normal
   * sign-up page). Only the call that moves the invitation to ACCEPTED applies the arrangement;
   * repeating onboarding returns the same answer. Null when there is no invitation.
   */
  async acceptOnOnboarding(
    principal: Pick<UserPrincipal, 'userId' | 'email'> & Partial<UserPrincipal>,
    token: string | undefined,
  ): Promise<{ accepted: boolean; payPath: string | null } | null> {
    const email = principal.email.trim().toLowerCase();
    if (!email) return null;
    const earlier = await this.prisma.parentInvite.findFirst({
      where: { acceptedUserId: principal.userId, status: ParentInviteStatus.ACCEPTED },
      orderBy: { acceptedAt: 'desc' },
      select: { paymentRequestId: true },
    });
    if (earlier)
      return {
        accepted: true,
        payPath: earlier.paymentRequestId
          ? await this.paymentRequests.payPathIfOpen(earlier.paymentRequestId)
          : null,
      };

    const now = new Date();
    let invite: InviteRow | null = null;
    if (token && /^[A-Za-z0-9_-]{20,64}$/.test(token)) {
      const byToken = await this.prisma.parentInvite.findUnique({
        where: { token },
        include: INCLUDE,
      });
      // Another address signed up with this link: the invitation stays for its owner.
      if (byToken && byToken.email !== email)
        this.logger.warn(`Invitation ${byToken.id} used by a different email; not accepted`);
      else if (byToken && this.state(byToken) === 'READY') invite = byToken;
    }
    invite ??= await this.prisma.parentInvite.findFirst({
      where: { email, status: ParentInviteStatus.PENDING, expiresAt: { gt: now } },
      orderBy: { createdAt: 'desc' },
      include: INCLUDE,
    });
    if (!invite || invite.email !== email) return null;
    const row = invite;

    const accepted = await this.prisma.$transaction(async (tx) => {
      const { count } = await tx.parentInvite.updateMany({
        where: { id: row.id, status: ParentInviteStatus.PENDING, expiresAt: { gt: now } },
        data: {
          status: ParentInviteStatus.ACCEPTED,
          acceptedUserId: principal.userId,
          acceptedAt: now,
        },
      });
      if (!count) return false;
      // Any other invitation still waiting for this address is no longer needed.
      await tx.parentInvite.updateMany({
        where: { email, id: { not: row.id }, status: { in: OPEN } },
        data: { status: ParentInviteStatus.CANCELLED, cancelledAt: now },
      });
      await this.audit.record(
        'SYSTEM',
        {
          action: 'parent_invite.accept',
          entityType: 'ParentInvite',
          entityId: row.id,
          metadata: {
            userId: principal.userId,
            via: token && token === row.token ? 'link' : 'email',
            ...this.auditArrangement(row),
          },
        },
        tx,
      );
      if (row.arrangement === 'GRANT' && row.plan && row.grantUntil) {
        if (row.grantUntil > now && row.plan.featureKeys.length)
          await this.accountBilling.applyGrant(
            tx,
            'SYSTEM',
            principal.userId,
            row.plan,
            row.grantUntil,
            now,
            { parentInviteId: row.id, invitedById: row.createdById },
          );
        else
          await this.audit.record(
            'SYSTEM',
            {
              action: 'parent_invite.grant_skipped',
              entityType: 'ParentInvite',
              entityId: row.id,
              metadata: { reason: 'The arranged end date had already passed' },
            },
            tx,
          );
      }
      return true;
    });
    if (!accepted) return null;

    let payPath: string | null = null;
    if (row.arrangement === 'PAYMENT_LINK' && row.plan && row.interval) {
      try {
        const link = await this.paymentRequests.createInvitedParentLink(
          principal.userId,
          {
            planCode: row.plan.code,
            interval: row.interval as BillingInterval,
            promoCode: row.promoCode?.code,
          },
          { createdById: row.createdById, parentInviteId: row.id },
        );
        await this.prisma.parentInvite.update({
          where: { id: row.id },
          data: { paymentRequestId: link.id },
        });
        payPath = link.payPath;
      } catch (e) {
        // The account is ready either way; an admin can send a payment link from their page.
        this.logger.warn(`Invitation ${row.id}: payment link not created: ${(e as Error).message}`);
        payPath = null;
        await this.audit.record('SYSTEM', {
          action: 'parent_invite.payment_link_failed',
          entityType: 'ParentInvite',
          entityId: row.id,
          metadata: { userId: principal.userId, error: (e as Error).message },
        });
      }
    }
    return { accepted: true, payPath };
  }

  // ------------------------------------------------------------------ helpers

  /** Any account with this address (parent, staff, or one still finishing sign-up we know of). */
  private async refuseExistingAccount(email: string) {
    const user = await this.prisma.user.findFirst({
      where: { email: { equals: email, mode: 'insensitive' } },
      select: { id: true },
    });
    if (user)
      throw Errors.conflict(
        'This parent already has an account: use Send payment link on their page instead.',
        { userId: user.id, path: `/admin/users/${user.id}` },
      );
  }

  /** A promo that is live now (per-parent limits are checked when the link is created). */
  private async livePromo(code: string) {
    const promo = await this.prisma.promoCode.findUnique({
      where: { code: code.trim().toUpperCase() },
    });
    const now = new Date();
    const path = 'arrangement.promoCode';
    if (!promo || !promo.isActive) throw invalid(path, 'That promo code isn’t valid.');
    if (promo.startsAt && promo.startsAt > now)
      throw invalid(path, 'That promo code isn’t active yet.');
    if (promo.expiresAt && promo.expiresAt <= now)
      throw invalid(path, 'That promo code has expired.');
    return promo;
  }

  private async sendEmail(tx: Tx, row: InviteRow) {
    await this.email.enqueue(tx, {
      userId: null,
      to: row.email,
      template: 'parent-invite',
      data: {
        name: row.name,
        email: row.email,
        url: this.url(row),
        expiresAt: row.expiresAt.toISOString(),
        arrangement: this.emailArrangement(row),
      },
      dedupeKey: `parent-invite:${row.id}:${row.sendCount}`,
    });
  }

  private emailArrangement(row: InviteRow): ParentInviteEmailArrangement {
    const a = this.arrangementDto(row);
    if (a.kind === 'GRANT') return { kind: 'GRANT', planName: a.planName, until: a.until };
    if (a.kind === 'PAYMENT_LINK')
      return {
        kind: 'PAYMENT_LINK',
        planName: a.planName,
        interval: a.interval,
        discountLabel: a.discountLabel,
      };
    return { kind: 'NONE' };
  }

  private arrangementDto(row: InviteRow): ParentInviteArrangementDto {
    if (row.arrangement === 'GRANT' && row.plan && row.grantUntil)
      return {
        kind: 'GRANT',
        planCode: row.plan.code,
        planName: row.plan.name,
        until: row.grantUntil.toISOString(),
      };
    if (row.arrangement === 'PAYMENT_LINK' && row.plan && row.interval)
      return {
        kind: 'PAYMENT_LINK',
        planCode: row.plan.code,
        planName: row.plan.name,
        interval: row.interval as BillingInterval,
        promoCode: row.promoCode?.code ?? null,
        discountLabel: row.promoCode ? promoLabel(row.promoCode) : null,
      };
    return { kind: 'NONE' };
  }

  private auditArrangement(row: InviteRow): Record<string, unknown> {
    return {
      arrangement: row.arrangement,
      ...(row.plan ? { plan: row.plan.code } : {}),
      ...(row.grantUntil ? { until: row.grantUntil.toISOString() } : {}),
      ...(row.interval ? { interval: row.interval } : {}),
      ...(row.promoCode ? { promoCode: row.promoCode.code } : {}),
    };
  }

  private state(row: InviteRow): ParentInviteViewDto['state'] {
    if (row.status === ParentInviteStatus.ACCEPTED) return 'ACCEPTED';
    if (row.status === ParentInviteStatus.CANCELLED) return 'CANCELLED';
    if (row.status === ParentInviteStatus.EXPIRED || row.expiresAt <= new Date()) return 'EXPIRED';
    return 'READY';
  }

  /** Waiting invitations past their date become EXPIRED. */
  private async expire() {
    await this.prisma.parentInvite.updateMany({
      where: { status: ParentInviteStatus.PENDING, expiresAt: { lte: new Date() } },
      data: { status: ParentInviteStatus.EXPIRED },
    });
  }

  private url(row: { token: string }): string {
    return `${this.webUrl}/invite/${row.token}`;
  }

  private toDto(r: InviteRow): ParentInviteDto {
    return {
      id: r.id,
      email: r.email,
      name: r.name,
      status: r.status as ParentInviteStatus,
      arrangement: this.arrangementDto(r),
      sentAt: r.lastSentAt.toISOString(),
      sendCount: r.sendCount,
      expiresAt: r.expiresAt.toISOString(),
      createdAt: r.createdAt.toISOString(),
      createdBy: r.createdBy?.name ?? r.createdBy?.email ?? null,
      acceptedAt: r.acceptedAt?.toISOString() ?? null,
      acceptedUserId: r.acceptedUserId,
      cancelledAt: r.cancelledAt?.toISOString() ?? null,
      url: this.url(r),
    };
  }

  private async row(id: string): Promise<InviteRow> {
    const row = await this.prisma.parentInvite.findUnique({ where: { id }, include: INCLUDE });
    if (!row) throw Errors.notFound('Invitation');
    return row;
  }

  private async byToken(token: string): Promise<InviteRow> {
    if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) throw Errors.notFound('Invitation');
    const row = await this.prisma.parentInvite.findUnique({ where: { token }, include: INCLUDE });
    if (!row) throw Errors.notFound('Invitation');
    return row;
  }
}

function invalid(path: string, message: string) {
  return Errors.validation('Some fields are invalid', [{ path, message }]);
}
