import type { PromoTerms } from '@/shared/billing/promo';
import type { PromoCodeDto, PromoPreviewDto, PublicOfferDto } from '@/shared/types';
import type { PromoCodeCreateInput, PromoCodeUpdateInput } from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { PrismaService, type Prisma, type Tx } from '@/server/db/prisma';
import { Errors } from '@/server/http/errors';
import { revalidatePublicOffer } from '@/server/lib/public-cache';

type PromoRow = Prisma.PromoCodeGetPayload<object>;

/** A code a parent can't use, as a field error on `field` (the billing form shows it inline). */
function unusable(message: string, field = 'promoCode') {
  return Errors.validation(message, [{ path: field, message }]);
}

export function toPromoTerms(p: PromoRow): PromoTerms {
  return {
    code: p.code,
    description: p.description,
    discountType: p.discountType,
    percentOff: p.percentOff,
    amountOffMinor: p.amountOffMinor,
    currency: p.currency,
    duration: p.duration,
    durationMonths: p.durationMonths,
    planCodes: p.planCodes,
    intervals: p.intervals,
  };
}

/** Marks the checkout's promo redemption as paid. Idempotent. */
export async function markPromoRedeemed(tx: Tx, subscriptionId: string, at = new Date()) {
  await tx.promoRedemption.updateMany({
    where: { subscriptionId, status: 'PENDING' },
    data: { status: 'REDEEMED', redeemedAt: at },
  });
}

/**
 * Promo codes: admin management, and the checks a parent's code must pass. Plan, interval and
 * currency restrictions are checked per price with `promoMismatch` (shared with the billing page).
 * Each parent can redeem a code once; `maxRedemptions` counts paid redemptions, so a burst of
 * simultaneous checkouts can exceed it slightly.
 */
export class PromoService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  // ------------------------------------------------------------------ parent
  /** The code's terms if this parent can use it now (plan/interval checked at checkout). */
  async preview(userId: string, code: string): Promise<PromoPreviewDto> {
    return toPromoTerms(await this.findUsable(userId, code, 'code'));
  }

  /** Loads a code and checks it is live, within its limits, in the parent's country and unused by them. */
  async findUsable(userId: string, code: string, field = 'promoCode'): Promise<PromoRow> {
    const promo = await this.prisma.promoCode.findUnique({
      where: { code: code.trim().toUpperCase() },
    });
    const now = new Date();
    if (!promo || !promo.isActive) throw unusable('That promo code isn’t valid.', field);
    if (promo.startsAt && promo.startsAt > now)
      throw unusable('That promo code isn’t active yet.', field);
    if (promo.expiresAt && promo.expiresAt <= now)
      throw unusable('That promo code has expired.', field);
    if (promo.countryCodes.length) {
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
        select: { country: { select: { code: true } } },
      });
      if (!user?.country || !promo.countryCodes.includes(user.country.code))
        throw unusable('That promo code isn’t available in your country.', field);
    }
    const [mine, redeemed] = await Promise.all([
      this.prisma.promoRedemption.count({
        where: { promoCodeId: promo.id, userId, status: 'REDEEMED' },
      }),
      promo.maxRedemptions == null ? Promise.resolve(0) : this.paidUses(promo.id),
    ]);
    if (mine > 0) throw unusable('You’ve already used this promo code.', field);
    if (promo.maxRedemptions != null && redeemed >= promo.maxRedemptions)
      throw unusable('That promo code has reached its limit.', field);
    return promo;
  }

  /**
   * A code for a gift: live, switched on for gifts, within its limit and for the country the gift
   * is priced in. Anyone may use it (guests too), any number of times: a gift doesn't use up the
   * buyer's own once-per-parent redemption. Plan, length and currency are checked by the caller.
   */
  async findUsableForGift(
    code: string,
    countryCode: string | null,
    field = 'promoCode',
  ): Promise<PromoRow> {
    const promo = await this.prisma.promoCode.findUnique({
      where: { code: code.trim().toUpperCase() },
    });
    const now = new Date();
    if (!promo || !promo.isActive) throw unusable('That promo code isn’t valid.', field);
    if (promo.startsAt && promo.startsAt > now)
      throw unusable('That promo code isn’t active yet.', field);
    if (promo.expiresAt && promo.expiresAt <= now)
      throw unusable('That promo code has expired.', field);
    if (!promo.allowGifts) throw unusable('This promo code can’t be used on gifts.', field);
    if (promo.countryCodes.length && (!countryCode || !promo.countryCodes.includes(countryCode)))
      throw unusable('That promo code isn’t available in this country.', field);
    if (promo.maxRedemptions != null && (await this.paidUses(promo.id)) >= promo.maxRedemptions)
      throw unusable('That promo code has reached its limit.', field);
    return promo;
  }

  /** Paid uses of a code: subscriptions paid with it plus gifts bought with it (not refunded). */
  private async paidUses(promoCodeId: string): Promise<number> {
    const [subs, gifts] = await Promise.all([
      this.prisma.promoRedemption.count({ where: { promoCodeId, status: 'REDEEMED' } }),
      this.prisma.gift.count({ where: { promoCodeId, status: { in: ['PAID', 'REDEEMED'] } } }),
    ]);
    return subs + gifts;
  }

  // ------------------------------------------------------------------ admin
  async list(): Promise<PromoCodeDto[]> {
    const [rows, counts, giftCounts] = await Promise.all([
      this.prisma.promoCode.findMany({ orderBy: { createdAt: 'desc' } }),
      this.prisma.promoRedemption.groupBy({
        by: ['promoCodeId', 'status'],
        _count: { _all: true },
      }),
      this.prisma.gift.groupBy({
        by: ['promoCodeId', 'status'],
        where: { promoCodeId: { not: null } },
        _count: { _all: true },
      }),
    ]);
    const gifts = (id: string, statuses: string[]) =>
      giftCounts
        .filter((c) => c.promoCodeId === id && statuses.includes(c.status))
        .reduce((n, c) => n + c._count._all, 0);
    const count = (id: string, status: 'PENDING' | 'REDEEMED') =>
      (counts.find((c) => c.promoCodeId === id && c.status === status)?._count._all ?? 0) +
      gifts(id, status === 'REDEEMED' ? ['PAID', 'REDEEMED'] : ['PENDING']);
    return rows.map((p) => this.toDto(p, count(p.id, 'REDEEMED'), count(p.id, 'PENDING')));
  }

  async create(principal: UserPrincipal, input: PromoCodeCreateInput): Promise<PromoCodeDto> {
    const code = input.code.toUpperCase();
    if (await this.prisma.promoCode.findUnique({ where: { code }, select: { id: true } }))
      throw Errors.validation('Some fields are invalid', [
        { path: 'code', message: 'A promo code with this name already exists' },
      ]);
    const percent = input.discountType === 'PERCENT';
    const promo = await this.prisma.$transaction(async (tx) => {
      const row = await tx.promoCode.create({
        data: {
          code,
          description: input.description ?? null,
          discountType: input.discountType,
          percentOff: percent ? input.percentOff! : null,
          amountOffMinor: percent ? null : input.amountOffMinor!,
          currency: percent ? null : input.currency!,
          duration: input.duration,
          durationMonths: input.duration === 'REPEATING' ? input.durationMonths! : null,
          planCodes: input.planCodes ?? [],
          intervals: input.intervals ?? [],
          countryCodes: input.countryCodes ?? [],
          maxRedemptions: input.maxRedemptions ?? null,
          startsAt: input.startsAt ? new Date(input.startsAt) : null,
          expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
          isActive: input.isActive ?? true,
          featured: input.featured ?? false,
          allowGifts: input.allowGifts ?? false,
          createdById: principal.userId,
        },
      });
      if (row.featured) await this.unfeatureOthers(tx, row.id);
      await this.audit.record(
        principal,
        {
          action: 'promo.create',
          entityType: 'PromoCode',
          entityId: row.id,
          metadata: { code },
        },
        tx,
      );
      return row;
    });
    revalidatePublicOffer();
    return this.toDto(promo, 0, 0);
  }

  async update(
    principal: UserPrincipal,
    id: string,
    input: PromoCodeUpdateInput,
  ): Promise<PromoCodeDto> {
    const existing = await this.prisma.promoCode.findUnique({ where: { id } });
    if (!existing) throw Errors.notFound('Promo code');
    const startsAt =
      input.startsAt === undefined
        ? existing.startsAt
        : input.startsAt
          ? new Date(input.startsAt)
          : null;
    const expiresAt =
      input.expiresAt === undefined
        ? existing.expiresAt
        : input.expiresAt
          ? new Date(input.expiresAt)
          : null;
    if (startsAt && expiresAt && expiresAt <= startsAt)
      throw Errors.validation('Some fields are invalid', [
        { path: 'expiresAt', message: 'Must be after the start' },
      ]);
    const promo = await this.prisma.$transaction(async (tx) => {
      const row = await tx.promoCode.update({
        where: { id },
        data: {
          description: input.description,
          planCodes: input.planCodes,
          intervals: input.intervals,
          countryCodes: input.countryCodes,
          maxRedemptions: input.maxRedemptions,
          startsAt,
          expiresAt,
          isActive: input.isActive,
          featured: input.featured,
          allowGifts: input.allowGifts,
        },
      });
      if (row.featured) await this.unfeatureOthers(tx, row.id);
      await this.audit.record(
        principal,
        {
          action: 'promo.update',
          entityType: 'PromoCode',
          entityId: id,
          metadata: { changes: Object.keys(input) },
        },
        tx,
      );
      return row;
    });
    revalidatePublicOffer();
    const [redeemed, pendingSubs, pendingGifts] = await Promise.all([
      this.paidUses(id),
      this.prisma.promoRedemption.count({ where: { promoCodeId: id, status: 'PENDING' } }),
      this.prisma.gift.count({ where: { promoCodeId: id, status: 'PENDING' } }),
    ]);
    const pending = pendingSubs + pendingGifts;
    return this.toDto(promo, redeemed, pending);
  }

  // ------------------------------------------------------------------ public
  /**
   * The featured code while it can actually be redeemed: active, started, not expired and under its
   * redemption limit. Null when nothing is featured (the site then shows no offer).
   */
  async featuredOffer(now = new Date()): Promise<PublicOfferDto | null> {
    const promo = await this.prisma.promoCode.findFirst({
      where: {
        featured: true,
        isActive: true,
        AND: [
          { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
          { OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] },
        ],
      },
      orderBy: { updatedAt: 'desc' },
    });
    if (!promo) return null;
    if (promo.maxRedemptions != null && (await this.paidUses(promo.id)) >= promo.maxRedemptions)
      return null;
    return {
      ...toPromoTerms(promo),
      allowGifts: promo.allowGifts,
      countryCodes: promo.countryCodes,
      expiresAt: promo.expiresAt?.toISOString() ?? null,
    };
  }

  /** Only one code is advertised at a time. */
  private async unfeatureOthers(tx: Tx, id: string): Promise<void> {
    await tx.promoCode.updateMany({
      where: { featured: true, id: { not: id } },
      data: { featured: false },
    });
  }

  /** Remembers the Stripe coupon made for a code (created lazily on its first live checkout). */
  async saveStripeCoupon(id: string, couponId: string): Promise<void> {
    await this.prisma.promoCode.update({ where: { id }, data: { stripeCouponId: couponId } });
  }

  private toDto(p: PromoRow, redeemedCount: number, pendingCount: number): PromoCodeDto {
    return {
      id: p.id,
      ...toPromoTerms(p),
      countryCodes: p.countryCodes,
      maxRedemptions: p.maxRedemptions,
      startsAt: p.startsAt?.toISOString() ?? null,
      expiresAt: p.expiresAt?.toISOString() ?? null,
      isActive: p.isActive,
      featured: p.featured,
      allowGifts: p.allowGifts,
      redeemedCount,
      pendingCount,
      createdAt: p.createdAt.toISOString(),
    };
  }
}
