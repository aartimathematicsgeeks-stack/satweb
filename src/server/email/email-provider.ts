import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createLogger } from '@/server/lib/logger';

export interface OutgoingEmail {
  /** Outbox row id — also the provider idempotency key. */
  id: string;
  from: string;
  replyTo: string;
  to: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
}

export interface SendResult {
  messageId: string;
}

/** A failed send. `permanent` failures are not retried (e.g. the provider rejected the address). */
export class EmailSendError extends Error {
  constructor(
    message: string,
    readonly permanent: boolean,
    /** Seconds the provider asked us to wait (HTTP 429 Retry-After). */
    readonly retryAfterSec?: number,
  ) {
    super(message);
    this.name = 'EmailSendError';
  }
}

export interface EmailProvider {
  readonly name: string;
  /** Minimum gap between sends in one batch (provider rate limits). */
  readonly minIntervalMs: number;
  send(email: OutgoingEmail): Promise<SendResult>;
}

/**
 * Resend HTTP API (https://resend.com/docs/api-reference/emails/send-email). The outbox id is sent
 * as `Idempotency-Key`, so a retry after a timeout never produces a second email (Resend keeps
 * keys for 24 hours).
 */
export class ResendEmailProvider implements EmailProvider {
  readonly name = 'resend';
  /** Resend's default team limit is a few requests per second. */
  readonly minIntervalMs = 600;

  constructor(
    private readonly apiKey: string,
    private readonly fetchImpl: typeof fetch = fetch,
    private readonly endpoint = 'https://api.resend.com/emails',
  ) {}

  async send(email: OutgoingEmail): Promise<SendResult> {
    let res: Response;
    try {
      res = await this.fetchImpl(this.endpoint, {
        method: 'POST',
        headers: {
          authorization: `Bearer ${this.apiKey}`,
          'content-type': 'application/json',
          'idempotency-key': email.id,
        },
        body: JSON.stringify({
          from: email.from,
          to: [email.to],
          reply_to: email.replyTo,
          subject: email.subject,
          html: email.html,
          text: email.text,
          ...(email.headers ? { headers: email.headers } : {}),
        }),
        signal: AbortSignal.timeout(15_000),
      });
    } catch (e) {
      throw new EmailSendError(`Network error: ${(e as Error).message}`, false);
    }
    const body = (await res.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
      name?: string;
    };
    if (res.ok && body.id) return { messageId: body.id };
    const detail = `Resend ${res.status}${body.name ? ` ${body.name}` : ''}: ${body.message ?? 'no message'}`;
    if (res.status === 429) {
      const retry = Number(res.headers.get('retry-after'));
      throw new EmailSendError(detail, false, Number.isFinite(retry) && retry > 0 ? retry : 60);
    }
    // 400/422: the request itself is invalid (bad address, bad payload) — retrying won't help.
    // 401/403 (key problems), 409 (concurrent idempotent request), 5xx: retry with backoff.
    throw new EmailSendError(detail, res.status === 400 || res.status === 422);
  }
}

/**
 * Development/test provider used when RESEND_API_KEY is not set: logs the subject and recipient and
 * writes the rendered email to `tmp/emails/<id>.html` (+ `.txt`) for previewing. Nothing is sent.
 */
export class ConsoleEmailProvider implements EmailProvider {
  readonly name = 'console';
  readonly minIntervalMs = 0;
  private readonly logger = createLogger('ConsoleEmail');

  constructor(private readonly dir = path.join(process.cwd(), 'tmp', 'emails')) {}

  async send(email: OutgoingEmail): Promise<SendResult> {
    let file: string | null = path.join(this.dir, `${email.id}.html`);
    try {
      await mkdir(this.dir, { recursive: true });
      await writeFile(file, email.html, 'utf8');
      await writeFile(path.join(this.dir, `${email.id}.txt`), email.text, 'utf8');
    } catch {
      file = null; // read-only file system (e.g. a deployment without an email key)
    }
    this.logger.log('email (not sent: RESEND_API_KEY is not set)', {
      to: email.to,
      subject: email.subject,
      file,
    });
    return { messageId: `console-${email.id}` };
  }
}
