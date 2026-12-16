import 'server-only';
import { z } from 'zod';

/** Empty strings in .env files mean "not set" for optional values. */
const optional = z
  .string()
  .optional()
  .transform((v) => (v ? v : undefined));

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  APP_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  PUBLIC_WEB_URL: z.string().url().default('http://localhost:8081'),

  BRAND_PRODUCT_NAME: z.string().default('SATGenius'),
  BRAND_COMPANY_NAME: z.string().default('Mathematics Geek'),

  DATABASE_URL: z.string().min(1),

  SUPABASE_URL: z.string().url(),
  SUPABASE_ANON_KEY: z.string().default(''),
  SUPABASE_SERVICE_ROLE_KEY: z.string().default(''),
  SUPABASE_JWT_SECRET: z.string().default(''),
  SUPABASE_STORAGE_BUCKET: z.string().default('content-assets'),

  STUDENT_TOKEN_SECRET: z.string().min(32),
  STUDENT_TOKEN_TTL_MINUTES: z.coerce
    .number()
    .int()
    .min(5)
    .max(24 * 60)
    .default(240),

  /** Bearer secret Vercel Cron sends to /api/cron/*. Cron routes refuse to run without it. */
  CRON_SECRET: optional,
  /** Upstash Redis REST credentials for rate limiting; in-memory fallback when absent. */
  UPSTASH_REDIS_REST_URL: optional,
  UPSTASH_REDIS_REST_TOKEN: optional,

  /** Resend API key for app emails. Without it emails are rendered to tmp/emails (dev/test). */
  RESEND_API_KEY: optional,
  /** HMAC key for unsubscribe links (min 32 chars). Falls back to a key derived from STUDENT_TOKEN_SECRET. */
  EMAIL_SIGNING_SECRET: z
    .string()
    .optional()
    .transform((v) => (v ? v : undefined))
    .pipe(z.string().min(32).optional()),

  STRIPE_SECRET_KEY: z.string().default(''),
  STRIPE_WEBHOOK_SECRET: z.string().default(''),

  AI_PROVIDER: z.enum(['mock', 'anthropic', 'openai', 'openrouter']).default('mock'),
  AI_API_KEY: z.string().default(''),
  AI_MODEL: z.string().default(''),
  AI_TUTOR_DAILY_LIMIT: z.coerce.number().int().min(0).default(40),
  AI_MAX_OUTPUT_TOKENS: z.coerce.number().int().min(100).max(4000).default(800),
  /** OpenRouter: also require zero data retention (no-training is always required). */
  AI_ZERO_RETENTION: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'),
  /**
   * OpenRouter: comma-separated backup models, tried in order when AI_MODEL is down, throttled
   * or out of free quota (e.g. AI_MODEL=z-ai/glm-5.3:free, AI_FALLBACK_MODELS=z-ai/glm-5.3).
   */
  AI_FALLBACK_MODELS: z
    .string()
    .default('')
    .transform((v) =>
      v
        .split(',')
        .map((m) => m.trim())
        .filter(Boolean),
    )
    .pipe(z.array(z.string()).max(2, 'AI_FALLBACK_MODELS: at most 2 backup models')),

  ERROR_MONITORING_DSN: z.string().default(''),

  /**
   * Where lesson videos are served from (e.g. the public R2 bucket URL), holding <lesson id>.mp4
   * and .jpg. Unset: /lesson-videos in development (public/lesson-videos, made by
   * scripts/youtube-library/site-videos.ts), and no videos in production.
   */
  LESSON_VIDEO_BASE_URL: optional,
});

export type Env = z.infer<typeof schema>;

let cached: Env | null = null;

/** Parses and validates process.env once. Throws a readable error on misconfiguration. */
export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  if (cached && source === process.env) return cached;
  const parsed = schema.safeParse(source);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join('.')}: ${i.message}`)
      .join('\n');
    throw new Error(`Invalid environment configuration:\n${issues}`);
  }
  if (parsed.data.APP_ENV === 'production') {
    if (!parsed.data.SUPABASE_SERVICE_ROLE_KEY)
      throw new Error('SUPABASE_SERVICE_ROLE_KEY is required in production');
  }
  if (source === process.env) cached = parsed.data;
  return parsed.data;
}

/** For tests that mutate process.env. */
export function resetEnvCache() {
  cached = null;
}
