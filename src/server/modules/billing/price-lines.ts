import { formatMoney } from '@/features/billing/format';
import type { PrismaService } from '@/server/db/prisma';
import { resolvePrice } from './pricing';

export type PriceLine = (countryCode: string | null | undefined) => string | null;

async function countryIds(prisma: PrismaService): Promise<Map<string, string>> {
  const rows = await prisma.country.findMany({ select: { id: true, code: true } });
  return new Map(rows.map((c) => [c.code, c.id]));
}

/** "$29": the Premium monthly price for a country (default price when it has none). */
export async function premiumMonthlyLine(prisma: PrismaService): Promise<PriceLine> {
  const [ids, plan] = await Promise.all([
    countryIds(prisma),
    prisma.subscriptionPlan.findUnique({
      where: { code: 'PREMIUM' },
      include: { prices: { where: { isActive: true } } },
    }),
  ]);
  return (code) => {
    if (!plan) return null;
    const price = resolvePrice(plan.prices, (code && ids.get(code.toUpperCase())) || null, 'MONTH');
    return price ? formatMoney(price.amountMinor, price.currency) : null;
  };
}
