import { describe, expect, it, vi } from 'vitest';
import { AppConfig } from '@/server/config/app-config';
import { loadEnv } from '@/server/config/env';
import type { PrismaService } from '@/server/db/prisma';
import {
  EmailSendError,
  ResendEmailProvider,
  type EmailProvider,
  type OutgoingEmail,
} from '@/server/email/email-provider';
import {
  BACKOFF_MINUTES,
  EmailOutboxService,
  MAX_ATTEMPTS,
} from '@/server/email/email-outbox.service';
import { EmailService } from '@/server/email/email.service';

const env = loadEnv({
  DATABASE_URL: 'postgresql://x/y',
  SUPABASE_URL: 'http://127.0.0.1:54321',
  STUDENT_TOKEN_SECRET: 's'.repeat(40),
  PUBLIC_WEB_URL: 'https://sat.mathematicsgeek.com',
} as unknown as NodeJS.ProcessEnv);

interface Row {
  id: string;
  userId: string | null;
  to: string;
  template: string;
  payload: unknown;
  subject: string;
  status: string;
  attempts: number;
  lastError: string | null;
  providerMessageId: string | null;
  sendAfter: Date;
  sentAt: Date | null;
}

/** Just enough of Prisma's emailOutbox delegate for the sender. */
function fakePrisma(
  rows: Row[],
  user: { status: string; prefs?: Partial<Record<string, boolean>> } = { status: 'ACTIVE' },
) {
  const find = (id: string) => rows.find((r) => r.id === id);
  const emailOutbox = {
    findMany: async ({ where, take }: { where: { sendAfter: { lte: Date } }; take: number }) =>
      rows
        .filter((r) => r.status === 'PENDING' && r.sendAfter <= where.sendAfter.lte)
        .slice(0, take)
        .map((r) => ({ id: r.id })),
    updateMany: async ({
      where,
      data,
    }: {
      where: { id: string; sendAfter: { lte: Date } };
      data: { sendAfter: Date };
    }) => {
      const r = find(where.id);
      if (!r || r.status !== 'PENDING' || r.sendAfter > where.sendAfter.lte) return { count: 0 };
      r.sendAfter = data.sendAfter;
      r.attempts++;
      return { count: 1 };
    },
    findUniqueOrThrow: async ({ where }: { where: { id: string } }) => ({
      ...find(where.id)!,
      user: {
        status: user.status,
        parentProfile: { emailAchievements: true, emailWeeklySummary: true, ...user.prefs },
      },
    }),
    update: async ({ where, data }: { where: { id: string }; data: Partial<Row> }) =>
      Object.assign(find(where.id)!, data),
  };
  return { emailOutbox } as unknown as PrismaService;
}

const row = (over: Partial<Row> = {}): Row => ({
  id: '019a0000-0000-7000-8000-00000000000a',
  userId: '019a0000-0000-7000-8000-0000000000aa',
  to: 'parent@example.test',
  template: 'welcome',
  payload: { parentName: 'Priya' },
  subject: 'Welcome to SATGenius',
  status: 'PENDING',
  attempts: 0,
  lastError: null,
  providerMessageId: null,
  sendAfter: new Date(0),
  sentAt: null,
  ...over,
});

class FakeProvider implements EmailProvider {
  readonly name = 'fake';
  readonly minIntervalMs = 0;
  sent: OutgoingEmail[] = [];
  constructor(private readonly fail: (n: number) => EmailSendError | null = () => null) {}
  async send(email: OutgoingEmail) {
    const err = this.fail(this.sent.length + 1);
    this.sent.push(email);
    if (err) throw err;
    return { messageId: `msg-${this.sent.length}` };
  }
}

function setup(rows: Row[], provider: EmailProvider, user?: Parameters<typeof fakePrisma>[1]) {
  const prisma = fakePrisma(rows, user);
  const emails = new EmailService(prisma, new AppConfig(env));
  return new EmailOutboxService(prisma, emails, provider);
}

describe('EmailOutboxService', () => {
  it('sends a due row once, with from/reply-to, text part and the row id as idempotency key', async () => {
    const r = row();
    const provider = new FakeProvider();
    const outbox = setup([r], provider);
    expect(await outbox.sendDue()).toEqual({ sent: 1, retried: 0, failed: 0, skipped: 0 });
    expect(r.status).toBe('SENT');
    expect(r.providerMessageId).toBe('msg-1');
    expect(provider.sent[0]).toMatchObject({
      id: r.id,
      from: 'SATGenius <satgenius@sat.mathematicsgeek.com>',
      replyTo: 'satgenius@mathematicsgeek.com',
      to: 'parent@example.test',
      subject: 'Welcome to SATGenius',
    });
    expect(provider.sent[0]!.text).toContain('Hi Priya,');
    // Already SENT: neither the cron nor a late after() hook sends it again.
    expect(await outbox.sendDue()).toEqual({ sent: 0, retried: 0, failed: 0, skipped: 0 });
    await outbox.deliver([r.id]);
    expect(provider.sent).toHaveLength(1);
  });

  it('retries transient failures with backoff and gives up after MAX_ATTEMPTS', async () => {
    const r = row();
    const provider = new FakeProvider(() => new EmailSendError('Resend 500: boom', false));
    const outbox = setup([r], provider);
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      const before = Date.now();
      const res = await outbox.sendOne(r.id, new Date(r.sendAfter.getTime()));
      if (attempt < MAX_ATTEMPTS) {
        expect(res).toBe('retry');
        expect(r.status).toBe('PENDING');
        const wait = r.sendAfter.getTime() - before;
        expect(wait).toBeGreaterThanOrEqual(BACKOFF_MINUTES[attempt - 1]! * 60_000 - 1000);
        // Not due yet → nothing happens.
        expect(await outbox.sendOne(r.id, new Date(before))).toBeNull();
      } else {
        expect(res).toBe('failed');
      }
    }
    expect(r.status).toBe('FAILED');
    expect(r.attempts).toBe(MAX_ATTEMPTS);
    expect(r.lastError).toContain('boom');
    expect(provider.sent).toHaveLength(MAX_ATTEMPTS);
    // Every attempt reused the same idempotency key.
    expect(new Set(provider.sent.map((e) => e.id))).toEqual(new Set([r.id]));
  });

  it('fails permanently on a rejected request and succeeds after one transient failure', async () => {
    const bad = row();
    await setup([bad], new FakeProvider(() => new EmailSendError('Resend 422', true))).sendDue();
    expect(bad.status).toBe('FAILED');
    expect(bad.attempts).toBe(1);

    const flaky = row();
    const provider = new FakeProvider((n) =>
      n === 1 ? new EmailSendError('timeout', false) : null,
    );
    const outbox = setup([flaky], provider);
    await outbox.sendOne(flaky.id);
    expect(flaky.status).toBe('PENDING');
    await outbox.sendOne(flaky.id, new Date(flaky.sendAfter.getTime() + 1));
    expect(flaky.status).toBe('SENT');
    expect(flaky.attempts).toBe(2);
  });

  it('stops the batch on a provider rate limit and honours Retry-After', async () => {
    const rows = [row({ id: 'a' }), row({ id: 'b' })];
    const provider = new FakeProvider(() => new EmailSendError('Resend 429', false, 600));
    const res = await setup(rows, provider).sendDue();
    expect(res).toEqual({ sent: 0, retried: 0, failed: 0, skipped: 0 });
    expect(provider.sent).toHaveLength(1);
    expect(rows[0]!.sendAfter.getTime() - Date.now()).toBeGreaterThan(590_000);
    expect(rows[1]!.attempts).toBe(0);
  });

  it('skips rows for opted-out, inactive or deleted recipients', async () => {
    const weekly = row({ template: 'weekly-summary' });
    await setup([weekly], new FakeProvider(), {
      status: 'ACTIVE',
      prefs: { emailWeeklySummary: false },
    }).sendDue();
    expect(weekly.status).toBe('SKIPPED');
    const inactive = row();
    await setup([inactive], new FakeProvider(), { status: 'PENDING_DELETION' }).sendDue();
    expect(inactive.status).toBe('SKIPPED');
    const orphan = row({ userId: null });
    await setup([orphan], new FakeProvider()).sendDue();
    expect(orphan.status).toBe('SKIPPED');
  });
});

describe('ResendEmailProvider', () => {
  const email: OutgoingEmail = {
    id: 'outbox-1',
    from: 'SATGenius <satgenius@mathematicsgeek.com>',
    replyTo: 'satgenius@mathematicsgeek.com',
    to: 'p@example.test',
    subject: 'S',
    html: '<p>h</p>',
    text: 't',
    headers: { 'List-Unsubscribe': '<https://x>' },
  };

  it('posts JSON with the idempotency key and returns the message id', async () => {
    const fetchImpl = vi.fn(async () => Response.json({ id: 'msg_1' }));
    const provider = new ResendEmailProvider('re_key', fetchImpl as unknown as typeof fetch);
    expect(await provider.send(email)).toEqual({ messageId: 'msg_1' });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.resend.com/emails');
    const headers = init.headers as Record<string, string>;
    expect(headers['idempotency-key']).toBe('outbox-1');
    expect(headers.authorization).toBe('Bearer re_key');
    expect(JSON.parse(init.body as string)).toEqual({
      from: email.from,
      to: ['p@example.test'],
      reply_to: 'satgenius@mathematicsgeek.com',
      subject: 'S',
      html: '<p>h</p>',
      text: 't',
      headers: { 'List-Unsubscribe': '<https://x>' },
    });
  });

  it('classifies failures', async () => {
    const respond = (status: number, headers?: Record<string, string>) =>
      new ResendEmailProvider('k', (async () =>
        Response.json(
          { name: 'err', message: 'nope' },
          { status, headers },
        )) as unknown as typeof fetch);
    await expect(respond(422).send(email)).rejects.toMatchObject({ permanent: true });
    await expect(respond(500).send(email)).rejects.toMatchObject({ permanent: false });
    await expect(respond(429, { 'retry-after': '30' }).send(email)).rejects.toMatchObject({
      permanent: false,
      retryAfterSec: 30,
    });
    const offline = new ResendEmailProvider('k', (async () => {
      throw new TypeError('fetch failed');
    }) as unknown as typeof fetch);
    await expect(offline.send(email)).rejects.toMatchObject({ permanent: false });
  });
});
