import { connection } from 'next/server';
import { c } from '@/server/container';
import { runCron } from '@/server/cron';

/**
 * Every minute (vercel.json): delivers due PENDING rows of the email outbox (retries with backoff,
 * max 5 attempts). Most emails are already sent right after the request that queued them; this
 * catches failures, the weekly summary batch and anything an instance didn't get to.
 */
export async function GET(req: Request): Promise<Response> {
  await connection();
  return runCron(req, 'send-emails', () => c().emailOutbox.sendDue());
}

/** Allows a full batch of paced sends. */
export const maxDuration = 60;
