import { DEFAULT_BRAND } from '@/shared/constants';
import {
  fetchJson,
  LlmError,
  type LlmProvider,
  type LlmRequest,
  type LlmResponse,
} from './llm-provider';

interface OpenRouterResponse {
  model?: string;
  choices?: { message?: { content?: string | null }; finish_reason?: string | null }[];
  usage?: { prompt_tokens?: number; completion_tokens?: number };
}

/** Output room for reasoning on top of the visible reply (reasoning counts towards max_tokens). */
const REASONING_HEADROOM_TOKENS = 2000;

/**
 * OpenRouter (OpenAI-compatible Chat Completions) via plain fetch.
 *
 * Privacy: every request asks OpenRouter to route only to providers that do not train on or
 * sell prompts (`data_collection: "deny"`). Short retention (abuse monitoring, debugging) is
 * allowed unless `zeroRetention` is on (AI_ZERO_RETENTION), which also requires zero data
 * retention (`zdr`). If no matching provider can serve the model, the request fails instead of
 * falling back, so students' messages never reach a provider that trains on them (Privacy
 * Policy, AI section).
 */
export class OpenRouterProvider implements LlmProvider {
  readonly name = 'openrouter';
  readonly mode = 'live' as const;
  static readonly DEFAULT_MODEL = 'anthropic/claude-haiku-5.5';

  constructor(
    private readonly apiKey: string,
    private readonly model: string = OpenRouterProvider.DEFAULT_MODEL,
    private readonly siteUrl = 'https://sat.mathematicsgeek.com',
    private readonly appName: string = DEFAULT_BRAND.productName,
    private readonly zeroRetention = false,
    private readonly timeoutMs = 45_000,
    private readonly baseUrl = 'https://openrouter.ai/api/v1',
  ) {}

  async complete(req: LlmRequest): Promise<LlmResponse> {
    const system = req.json
      ? `${req.system}\nReturn only valid JSON. Do not wrap it in code fences.`
      : req.system;
    const body = {
      model: this.model,
      max_tokens: req.maxTokens + (req.effort ? REASONING_HEADROOM_TOKENS : 0),
      messages: [
        { role: 'system', content: system },
        ...req.messages
          .filter((m) => m.content.trim())
          .map((m) => ({ role: m.role, content: m.content })),
      ],
      ...(req.effort ? { reasoning: { effort: req.effort, exclude: true } } : {}),
      ...(req.json ? { response_format: { type: 'json_object' } } : {}),
      provider: {
        data_collection: 'deny',
        ...(this.zeroRetention ? { zdr: true } : {}),
        allow_fallbacks: true,
      },
    };
    const data = (await fetchJson(
      `${this.baseUrl}/chat/completions`,
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${this.apiKey}`,
          // Attribution headers OpenRouter uses for app rankings (no user data).
          'http-referer': this.siteUrl,
          'x-title': this.appName,
        },
        body: JSON.stringify(body),
      },
      this.timeoutMs,
    )) as OpenRouterResponse;
    const choice = data.choices?.[0];
    if (choice?.finish_reason === 'content_filter')
      throw new LlmError('REFUSED', 'The model declined the request');
    const text = choice?.message?.content ?? '';
    if (!text) throw new LlmError('BAD_RESPONSE', 'OpenRouter returned no content');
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
