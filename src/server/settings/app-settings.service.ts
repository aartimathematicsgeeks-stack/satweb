import { KNOWLEDGE_CHECK_LIMITS, KNOWLEDGE_CHECK_QUESTIONS, SettingKey } from '@/shared/constants';
import type { PrismaService } from '../db/prisma';

/** A typed admin setting: its default and the values it accepts. */
interface NumberSetting {
  default: number;
  min: number;
  max: number;
}

/** Settings the app reads (edited under Admin → Settings); anything else is free-form JSON. */
export const TYPED_SETTINGS: Record<string, NumberSetting> = {
  [SettingKey.KNOWLEDGE_CHECK_QUESTIONS]: {
    default: KNOWLEDGE_CHECK_QUESTIONS,
    min: KNOWLEDGE_CHECK_LIMITS.min,
    max: KNOWLEDGE_CHECK_LIMITS.max,
  },
};

/** The error for a value a typed setting doesn't accept, or null when it is fine (or untyped). */
export function settingProblem(key: string, value: unknown): string | null {
  const spec = TYPED_SETTINGS[key];
  if (!spec) return null;
  if (typeof value !== 'number' || !Number.isInteger(value)) return `${key} must be a whole number`;
  if (value < spec.min || value > spec.max)
    return `${key} must be between ${spec.min} and ${spec.max}`;
  return null;
}

/** Reads typed app settings, cached briefly (an admin change shows within a minute everywhere). */
export class AppSettingsService {
  private cache: { at: number; values: Map<string, unknown> } | null = null;
  private static readonly TTL_MS = 60_000;

  constructor(private readonly prisma: PrismaService) {}

  invalidate() {
    this.cache = null;
  }

  async number(key: keyof typeof TYPED_SETTINGS & string): Promise<number> {
    const spec = TYPED_SETTINGS[key];
    if (!spec) throw new Error(`Unknown setting ${key}`);
    const value = (await this.load()).get(key);
    return settingProblem(key, value) === null && typeof value === 'number' ? value : spec.default;
  }

  private async load() {
    if (this.cache && Date.now() - this.cache.at < AppSettingsService.TTL_MS)
      return this.cache.values;
    const rows = await this.prisma.appSetting.findMany({
      where: { key: { in: Object.keys(TYPED_SETTINGS) } },
    });
    const values = new Map<string, unknown>(rows.map((r) => [r.key, r.value]));
    this.cache = { at: Date.now(), values };
    return values;
  }
}
