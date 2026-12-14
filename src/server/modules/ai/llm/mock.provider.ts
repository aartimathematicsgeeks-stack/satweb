import { generateMockQuestions } from '../domain/mock-generator';
import { mockTutorReply } from '../domain/tutor-text';
import type { LlmProvider, LlmRequest, LlmResponse } from './llm-provider';

/** Rough token estimate (≈4 characters per token) so usage metadata is plausible. */
const estimateTokens = (s: string) => Math.ceil(s.length / 4);

/**
 * Offline, deterministic provider used in development/tests or when no AI key is configured.
 * It makes NO network calls. Generation output is produced programmatically (answers computed in
 * code) and returned as JSON text, so it passes through exactly the same parsing and validation
 * as a live model's response. Responses are labelled providerMode "mock" to callers.
 */
export class MockLlmProvider implements LlmProvider {
  readonly name = 'mock';
  readonly mode = 'mock' as const;
  static readonly MODEL = 'mock-deterministic-1';

  async complete(req: LlmRequest): Promise<LlmResponse> {
    let text: string;
    if (req.mockTask?.kind === 'generate') {
      text = JSON.stringify({ questions: generateMockQuestions(req.mockTask.spec) });
    } else if (req.mockTask?.kind === 'tutor') {
      text = mockTutorReply(req.mockTask.spec);
    } else {
      text = req.json ? '{}' : 'Let’s think about this together. What do you already know?';
    }
    const input = req.system + req.messages.map((m) => m.content).join('\n');
    return {
      text,
      usage: { inputTokens: estimateTokens(input), outputTokens: estimateTokens(text) },
      model: MockLlmProvider.MODEL,
    };
  }
}
