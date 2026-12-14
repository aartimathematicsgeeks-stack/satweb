import { connection } from 'next/server';
import { c } from '@/server/container';
import { runCron } from '@/server/cron';

/**
 * Daily at 03:00 UTC (vercel.json; Vercel Hobby allows daily crons only): auto-submits exam attempts whose time has run out. A safety net only —
 * every read/write of an attempt enforces the deadline lazily.
 */
export async function GET(req: Request): Promise<Response> {
  await connection();
  return runCron(req, 'exam-sweep', async () => ({ finalized: await c().examFinalizer.sweep() }));
}
