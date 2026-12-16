import { createLogger } from '@/server/lib/logger';
import { AppConfig } from '@/server/config/app-config';
import { AnthropicProvider } from './anthropic.provider';
import type { LlmProvider, LlmRequest, LlmResponse } from './llm-provider';
import { MockLlmProvider } from './mock.provider';
import { OpenAIProvider } from './openai.provider';
import { OpenRouterProvider } from './openrouter.provider';

/**
 * Selects the configured LLM provider (AI_PROVIDER / AI_API_KEY / AI_MODEL).
 * Falls back to the offline mock — and says so in the logs and in `mode` — when no key is set.
 */
export class LlmService {
  private readonly logger = createLogger(LlmService.name);
  readonly provider: LlmProvider;

  constructor(config: AppConfig) {
    const { AI_PROVIDER, AI_API_KEY, AI_MODEL } = config.env;
    if (AI_PROVIDER === 'mock') {
      this.provider = new MockLlmProvider();
    } else if (!AI_API_KEY) {
      this.logger.warn(
        `AI_PROVIDER=${AI_PROVIDER} but AI_API_KEY is empty; using the offline mock AI provider`,
      );
      this.provider = new MockLlmProvider();
    } else if (AI_PROVIDER === 'anthropic') {
      this.provider = new AnthropicProvider(
        AI_API_KEY,
        AI_MODEL || AnthropicProvider.DEFAULT_MODEL,
      );
    } else if (AI_PROVIDER === 'openrouter') {
      this.provider = new OpenRouterProvider(
        AI_API_KEY,
        AI_MODEL || OpenRouterProvider.DEFAULT_MODEL,
        config.env.PUBLIC_WEB_URL,
        config.brand.productName,
        config.env.AI_ZERO_RETENTION,
        config.env.AI_FALLBACK_MODELS,
      );
    } else {
      this.provider = new OpenAIProvider(AI_API_KEY, AI_MODEL || OpenAIProvider.DEFAULT_MODEL);
    }
    this.logger.log(`AI provider: ${this.provider.name} (${this.provider.mode})`);
  }

  get mode(): 'live' | 'mock' {
    return this.provider.mode;
  }

  get name(): string {
    return this.provider.name;
  }

  complete(req: LlmRequest): Promise<LlmResponse> {
    return this.provider.complete(req);
  }
}
