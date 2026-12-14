import { connection } from 'next/server';
import { c } from '@/server/container';
import { runCron } from '@/server/cron';

/** Daily at 02:00 UTC (vercel.json): hard-deletes accounts/children whose 30-day grace period has passed. */
export async function GET(req: Request): Promise<Response> {
  await connection();
  return runCron(req, 'process-deletions', async () => ({
    processed: await c().deletion.processDue(),
  }));
}
