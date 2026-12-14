import type { PrismaService } from '../db/prisma';

/** Known flags with their defaults (rows in feature_flags override these). */
export const FLAG_DEFAULTS = {
  'ai.tutor': true,
  'ai.question_generation': true,
  'billing.enabled': true,
  'gamification.enabled': true,
  'exams.enabled': true,
} as const;
export type FlagKey = keyof typeof FLAG_DEFAULTS;

export class FeatureFlagsService {
  private cache: { at: number; values: Map<string, boolean> } | null = null;

  constructor(private readonly prisma: PrismaService) {}

  async isEnabled(key: FlagKey): Promise<boolean> {
    const values = await this.load();
    return values.get(key) ?? FLAG_DEFAULTS[key];
  }

  async all(): Promise<Record<string, boolean>> {
    const values = await this.load();
    const out: Record<string, boolean> = { ...FLAG_DEFAULTS };
    for (const [k, v] of values) out[k] = v;
    return out;
  }

  invalidate() {
    this.cache = null;
  }

  private async load() {
    if (this.cache && Date.now() - this.cache.at < 30_000) return this.cache.values;
    const rows = await this.prisma.featureFlag.findMany();
    const values = new Map(rows.map((r) => [r.key, r.enabled]));
    this.cache = { at: Date.now(), values };
    return values;
  }
}
