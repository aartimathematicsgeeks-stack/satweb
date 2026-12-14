import { connection } from 'next/server';
import { c } from '@/server/container';
import { runCron } from '@/server/cron';

/**
 * Daily 04:30 UTC (≈ 10:00 IST, vercel.json): queues the day's follow-up emails for recent
 * assessment leads who opted in, and first-week emails for new parents who agreed to product
 * emails. At most one per recipient per day; deduped per step.
 */
export async function GET(req: Request): Promise<Response> {
  await connection();
  return runCron(req, 'lifecycle-emails', () => c().lifecycleEmails.run());
}
