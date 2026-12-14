import { connection } from 'next/server';
import { c } from '@/server/container';
import { runCron } from '@/server/cron';

/**
 * Daily 04:00 UTC (≈ 09:30 IST, vercel.json): queues "your plan renews/ends in 7 days" emails for
 * paid subscriptions whose current period ends 6.5–7.5 days from now. Deduped per period.
 */
export async function GET(req: Request): Promise<Response> {
  await connection();
  return runCron(req, 'subscription-reminders', async () => ({
    ...(await c().subscriptionReminders.run()),
    // "Your gift ends in 7 days" for gifts with nothing lined up after them.
    gifts: await c().gifts.endingReminders(),
  }));
}
