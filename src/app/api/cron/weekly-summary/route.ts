import { connection } from 'next/server';
import { c } from '@/server/container';
import { runCron } from '@/server/cron';

/** Sundays 17:00 UTC (vercel.json): weekly progress summary notifications for parents. */
export async function GET(req: Request): Promise<Response> {
  await connection();
  return runCron(req, 'weekly-summary', () => c().weeklySummary.runWeeklySummaries());
}
