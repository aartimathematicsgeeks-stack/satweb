import 'server-only';
import { timingSafeEqual } from 'node:crypto';
import { loadEnv } from './config/env';
import { toErrorPayload } from './http/error-response';
import { Errors } from './http/errors';
import { createLogger } from './lib/logger';

const logger = createLogger('Cron');

function authorized(header: string | null, secret: string | undefined): boolean {
  if (!secret || !header) return false;
  const expected = Buffer.from(`Bearer ${secret}`);
  const given = Buffer.from(header);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/**
 * Wraps a Vercel Cron job (vercel.json → `crons`). Vercel calls the path with GET and
 * `Authorization: Bearer $CRON_SECRET`; anything else gets 401. Without CRON_SECRET configured
 * every call is refused. Returns `{ ok: true, job, result, ms }`.
 */
export async function runCron(
  req: Request,
  job: string,
  run: () => Promise<unknown>,
): Promise<Response> {
  const started = Date.now();
  const requestId = crypto.randomUUID();
  try {
    if (!authorized(req.headers.get('authorization'), loadEnv().CRON_SECRET))
      throw Errors.unauthenticated();
    const result = await run();
    const ms = Date.now() - started;
    logger.log('cron job finished', { job, ms, result });
    return Response.json(
      { ok: true, job, result, ms },
      { headers: { 'cache-control': 'no-store' } },
    );
  } catch (e) {
    const { status, body } = toErrorPayload(e, { requestId, path: `/api/cron/${job}` });
    if (status !== 401) logger.error('cron job failed', { job, err: e });
    return Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
  }
}
