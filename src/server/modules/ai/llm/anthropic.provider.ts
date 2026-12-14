import {
  fetchJson,
  LlmError,
  type LlmProvider,
  type LlmRequest,
  type LlmResponse,
} from './llm-provider';

interface AnthropicResponse {
  model?: string;
  stop_reason?: string;
  content?: { type: string; text?: string }[];
  usage?: { input_tokens?: number; output_tokens?: number };
}

/**
 * Models older than the Claude 4.6 generation: no `output_config.effort`, no built-in thinking.
 * Everything newer reasons before answering, and that reasoning counts towards `max_tokens`.
 */
const LEGACY_MODEL = /^claude-(?:[0-3]|instant|(?:opus|sonnet|haiku)-4(?:-[0-5])?(?:-\d{8})?$)/;

/** Output room for the model's reasoning on top of the visible reply. */
const REASONING_HEADROOM_TOKENS = 4000;

/** Anthropic Messages API via plain fetch (no SDK). */
export class AnthropicProvider implements LlmProvider {
  readonly name = 'anthropic';
  readonly mode = 'live' as const;
  static readonly DEFAULT_MODEL = 'claude-opus-5-5';

  constructor(
    private readonly apiKey: string,
    private readonly model: string = AnthropicProvider.DEFAULT_MODEL,
    private readonly timeoutMs = 45_000,
    private readonly baseUrl = 'https://api.anthropic.com',
  ) {}

  async complete(req: LlmRequest): Promise<LlmResponse> {
    const system = req.json
      ? `${req.system}\nReturn only valid JSON. Do not wrap it in code fences.`
      : req.system;
    const legacy = LEGACY_MODEL.test(this.model);
    const withEffort = !legacy && !!req.effort;
    const body = {
      model: this.model,
      max_tokens: legacy ? req.maxTokens : req.maxTokens + REASONING_HEADROOM_TOKENS,
      ...(withEffort ? { output_config: { effort: req.effort } } : {}),
      system,
      // Empty text blocks are rejected by the API.
      messages: req.messages
        .filter((m) => m.content.trim())
        .map((m) => ({ role: m.role, content: m.content })),
    };
    let data: AnthropicResponse;
    try {
      data = await this.post(body);
    } catch (e) {
      // Effort is an optimisation: if the request was rejected with it, try once without.
      // Billing problems (e.g. "credit balance is too low") also come back as HTTP 400:
      // retrying can't help, so those fail straight away.
      if (
        !(withEffort && e instanceof LlmError && e.code === 'BAD_REQUEST') ||
        /credit|billing|balance/i.test(e.detail ?? '')
      )
        throw e;
      const { output_config: _dropped, ...plain } = body as typeof body & {
        output_config?: unknown;
      };
      data = await this.post(plain);
    }
    if (data.stop_reason === 'refusal')
      throw new LlmError('REFUSED', 'Anthropic declined the request');
    const text = (data.content ?? [])
      .filter((c) => c.type === 'text' && typeof c.text === 'string')
      .map((c) => c.text)
      .join('');
    if (!text) throw new LlmError('BAD_RESPONSE', 'Anthropic returned no text content');
    return {
      text,
      usage: {
        inputTokens: data.usage?.input_tokens ?? 0,
        outputTokens: data.usage?.output_tokens ?? 0,
      },
      model: data.model ?? this.model,
    };
  }

  private async post(body: object): Promise<AnthropicResponse> {
    return (await fetchJson(
      `${this.baseUrl}/v1/messages`,
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-api-key': this.apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify(body),
      },
      this.timeoutMs,
    )) as AnthropicResponse;
  }
}
