import { after, connection } from 'next/server';
import { c } from '@/server/container';
import { withEmailDelivery } from '@/server/email/delivery-scope';
import { apiRouter } from '@/server/routes';

/**
 * The whole REST API (`/api/v1/*`) is served by one catch-all route handler that delegates to the
 * typed server router (src/server/http/router.ts; routes in src/server/routes.ts).
 *
 * Runs on the Node.js runtime (the default; with Cache Components a `runtime` export is not
 * allowed). `await connection()` opts every method out of prerendering/caching explicitly, so no
 * API response is ever generated at build time or cached.
 */
async function handle(req: Request): Promise<Response> {
  await connection();
  const { result, enqueued } = await withEmailDelivery(() => apiRouter().handle(req));
  // Emails queued by this request (transactional outbox) go out right after the response;
  // the send-emails cron retries anything that fails here.
  if (enqueued.length)
    after(() =>
      c()
        .emailOutbox.deliver(enqueued)
        .then(() => undefined),
    );
  return result;
}

/** Large bulk imports run a long transaction; allow up to 5 minutes (Vercel Pro). */
export const maxDuration = 300;

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const PATCH = handle;
export const DELETE = handle;
export const OPTIONS = handle;
