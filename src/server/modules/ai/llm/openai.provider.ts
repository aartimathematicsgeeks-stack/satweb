import {
  fetchJson,
  LlmError,
  type LlmProvider,
  type LlmRequest,
  type LlmResponse,
} from './llm-provider';

interface OpenAiResponse {
  model?: string;
  choices?: { message?: { content?: string | null } }[];
  usage?: { prompt_tokens?: number; completion_tokens?: number };
}

/** OpenAI Chat Completions API via plain fetch (no SDK). */
export class OpenAIProvider implements LlmProvider {
  readonly name = 'openai';
  readonly mode = 'live' as const;
  static readonly DEFAULT_MODEL = 'gpt-4o-mini';

  constructor(
    private readonly apiKey: string,
    private readonly model: string = OpenAIProvider.DEFAULT_MODEL,
    private readonly timeoutMs = 45_000,
    private readonly baseUrl = 'https://api.openai.com',
  ) {}

  async complete(req: LlmRequest): Promise<LlmResponse> {
    const body = {
      model: this.model,
      max_tokens: req.maxTokens,
      messages: [
        { role: 'system', content: req.system },
        ...req.messages.map((m) => ({ role: m.role, content: m.content })),
      ],
      ...(req.json ? { response_format: { type: 'json_object' } } : {}),
    };
    const data = (await fetchJson(
      `${this.baseUrl}/v1/chat/completions`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${this.apiKey}` },
        body: JSON.stringify(body),
      },
      this.timeoutMs,
    )) as OpenAiResponse;
    const text = data.choices?.[0]?.message?.content ?? '';
    if (!text) throw new LlmError('BAD_RESPONSE', 'OpenAI returned no content');
    return {
      text,
      usage: {
        inputTokens: data.usage?.prompt_tokens ?? 0,
        outputTokens: data.usage?.completion_tokens ?? 0,
      },
      model: data.model ?? this.model,
    };
  }
}
