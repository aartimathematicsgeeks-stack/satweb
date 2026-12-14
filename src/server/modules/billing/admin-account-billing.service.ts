import { SubscriptionStatus, type UserStatus } from '@/shared/constants';
import type { AdminUserBillingDto } from '@/shared/types';
import type { AdminManualPlanInput } from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { PrismaService, type Tx } from '@/server/db/prisma';
import { Errors } from '@/server/http/errors';
import { BillingService } from './billing.service';
import { ACTIVE_STATUSES } from './entitlements.service';

/** Last moment of a YYYY-MM-DD day (UTC), like institution licences. */
export const endOfDay = (d: string) => new Date(`${d}T23:59:59.999Z`);

/**
 * Admin → Users → one parent's plan: what they have and have paid, a plan given by hand
 * (ADMIN entitlements with an end date, revocable) and cancelling a subscription at period end.
 */
export class AdminAccountBillingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly billing: BillingService,
    private readonly audit: AuditService,
  ) {}

  async get(userId: string): Promise<AdminUserBillingDto> {
    const u = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        status: true,
        createdAt: true,
        parentProfile: { select: { id: true } },
        country: { select: { code: true, name: true } },
      },
    });
    if (!u) throw Errors.notFound('User');
    const overview = await this.billing.overview(userId);
    const sub = overview.subscription;
    return {
      user: {
        id: u.id,
        email: u.email,
        name: u.name,
        status: u.status as UserStatus,
        isParent: !!u.parentProfile,
        country: u.country,
        createdAt: u.createdAt.toISOString(),
      },
      overview,
      canCancelSubscription:
        !!sub &&
        ACTIVE_STATUSES.includes(sub.status) &&
        !sub.cancelAtPeriodEnd &&
        (sub.provider === 'STRIPE' || sub.provider === 'MOCK'),
    };
  }

  /** Gives the plan's features until the end of `until` (replaces an earlier hand-given plan). */
  async grant(
    principal: UserPrincipal,
    userId: string,
    input: AdminManualPlanInput,
  ): Promise<AdminUserBillingDto> {
    await this.parent(userId);
    const plan = await this.prisma.subscriptionPlan.findFirst({
      where: { code: input.planCode.toUpperCase(), audience: 'PARENT', isFree: false },
    });
    if (!plan)
      throw Errors.validation('Some fields are invalid', [
        { path: 'planCode', message: 'Choose a paid parent plan' },
      ]);
    if (!plan.featureKeys.length) throw Errors.conflict('This plan has no features to give.');
    const now = new Date();
    const until = endOfDay(input.until);
    if (Number.isNaN(until.getTime()) || until <= now)
      throw Errors.validation('Some fields are invalid', [
        { path: 'until', message: 'Choose a date after today' },
      ]);
    await this.prisma.$transaction((tx) =>
      this.applyGrant(tx, principal, userId, plan, until, now),
    );
    return this.get(userId);
  }

  /**
   * Replaces any earlier hand-given plan with `plan`'s features until `until` (also used when an
   * invited parent finishes sign-up). The caller has checked the plan and the date.
   */
  async applyGrant(
    tx: Tx,
    actor: UserPrincipal | 'SYSTEM',
    userId: string,
    plan: { id: string; code: string; featureKeys: string[] },
    until: Date,
    now = new Date(),
    metadata: Record<string, unknown> = {},
  ): Promise<void> {
    await tx.entitlement.updateMany({
      where: { userId, source: 'ADMIN', revokedAt: null },
      data: { revokedAt: now },
    });
    await tx.entitlement.createMany({
      data: plan.featureKeys.map((featureKey) => ({
        userId,
        featureKey,
        source: 'ADMIN' as const,
        planId: plan.id,
        validFrom: now,
        validUntil: until,
      })),
    });
    await this.audit.record(
      actor,
      {
        action: 'billing.manual_grant',
        entityType: 'User',
        entityId: userId,
        metadata: { plan: plan.code, until: until.toISOString(), ...metadata },
      },
      tx,
    );
  }

  async revokeGrant(principal: UserPrincipal, userId: string): Promise<AdminUserBillingDto> {
    await this.parent(userId);
    const { count } = await this.prisma.entitlement.updateMany({
      where: { userId, source: 'ADMIN', revokedAt: null },
      data: { revokedAt: new Date() },
    });
    if (!count) throw Errors.conflict('There is no plan given by hand to take back.');
    await this.audit.record(principal, {
      action: 'billing.manual_grant_revoke',
      entityType: 'User',
      entityId: userId,
    });
    return this.get(userId);
  }

  /** Stops renewal of the parent's subscription; access continues until the period ends. */
  async cancelSubscription(principal: UserPrincipal, userId: string): Promise<AdminUserBillingDto> {
    await this.parent(userId);
    const sub = await this.prisma.subscription.findFirst({
      where: { userId, status: { in: ACTIVE_STATUSES } },
      orderBy: { createdAt: 'desc' },
      select: { provider: true, status: true },
    });
    if (!sub || sub.status === SubscriptionStatus.PENDING)
      throw Errors.conflict('This parent has no running subscription.');
    if (sub.provider === 'INVOICE')
      throw Errors.conflict('This plan was paid by invoice and doesn’t renew anyway.');
    await this.billing.cancelFor(userId, principal);
    return this.get(userId);
  }

  private async parent(userId: string) {
    const u = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { parentProfile: { select: { id: true } } },
    });
    if (!u) throw Errors.notFound('User');
    if (!u.parentProfile) throw Errors.conflict('This account is not a parent account.');
  }
}
