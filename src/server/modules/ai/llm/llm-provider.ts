import type { GenerationSpec, TutorSpec } from '../domain/specs';

export interface LlmMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface LlmRequest {
  system: string;
  messages: LlmMessage[];
  maxTokens: number;
  /** Ask the provider for a strict JSON object response. */
  json?: boolean;
  /** Reasoning effort on models that support it (ignored elsewhere). */
  effort?: 'low' | 'medium' | 'high';
  /**
   * Structured description of the task, consumed ONLY by the offline MockLlmProvider so it can
   * produce a deterministic, correct response without parsing prose. Live providers ignore it;
   * they receive the same information in `system`/`messages`. Never contains personal data.
   */
  mockTask?: { kind: 'generate'; spec: GenerationSpec } | { kind: 'tutor'; spec: TutorSpec };
}

export interface LlmResponse {
  text: string;
  usage: { inputTokens: number; outputTokens: number };
  model: string;
}

export interface LlmProvider {
  /** Short provider id stored in AiRequestLog (e.g. "anthropic", "openai", "mock"). */
  readonly name: string;
  readonly mode: 'live' | 'mock';
  complete(req: LlmRequest): Promise<LlmResponse>;
}

export type LlmErrorCode =
  | 'TIMEOUT'
  | 'NETWORK'
  | 'RATE_LIMITED'
  | 'AUTH'
  | 'BAD_REQUEST'
  | 'UPSTREAM'
  | 'BAD_RESPONSE'
  /** The model declined the request (safety). */
  | 'REFUSED';

/** Provider failure with a stable code (logged in AiRequestLog.errorCode, never the payload). */
export class LlmError extends Error {
  constructor(
    public readonly code: LlmErrorCode,
    message: string,
    /** Provider's own error type and message, sanitised (no quoted text), for diagnosis. */
    public readonly detail: string | null = null,
  ) {
    super(message);
    this.name = 'LlmError';
  }
}

/**
 * The provider's error type and message, short and with anything in quotes removed (the message
 * could quote request text, and children's messages must never reach logs).
 */
export function providerErrorDetail(body: unknown): string | null {
  const err = (body as { error?: { type?: unknown; message?: unknown } } | null)?.error;
  if (!err || typeof err !== 'object') return null;
  const type = typeof err.type === 'string' ? err.type : 'error';
  const message =
    typeof err.message === 'string'
      ? err.message
          .replace(/(["'`‘“]).*?(["'`’”])/g, '…')
          .replace(/\s+/g, ' ')
          .slice(0, 160)
      : '';
  return message ? `${type}: ${message}` : type;
}

export function mapHttpStatus(status: number): LlmErrorCode {
  if (status === 401 || status === 403) return 'AUTH';
  if (status === 429) return 'RATE_LIMITED';
  if (status >= 400 && status < 500) return 'BAD_REQUEST';
  return 'UPSTREAM';
}

/** fetch with an AbortController timeout and LlmError mapping. */
export async function fetchJson(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let res: Response;
  try {
    res = await fetch(url, { ...init, signal: controller.signal });
  } catch (e) {
    if (controller.signal.aborted)
      throw new LlmError('TIMEOUT', `AI provider timed out after ${timeoutMs}ms`);
    throw new LlmError('NETWORK', e instanceof Error ? e.message : 'Network error');
  } finally {
    clearTimeout(timer);
  }
  if (!res.ok) {
    // Only the provider's (sanitised) error type and message are kept, never the body itself.
    let detail: string | null = null;
    try {
      detail = providerErrorDetail(await res.json());
    } catch {
      // Not JSON: no detail.
    }
    throw new LlmError(
      mapHttpStatus(res.status),
      `AI provider returned HTTP ${res.status}${detail ? ` (${detail})` : ''}`,
      detail,
    );
  }
  try {
    return (await res.json()) as unknown;
  } catch {
    throw new LlmError('BAD_RESPONSE', 'AI provider returned invalid JSON');
  }
}
