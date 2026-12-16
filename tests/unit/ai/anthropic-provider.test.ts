import { afterEach, describe, expect, it, vi } from 'vitest';
import { AnthropicProvider } from '@/server/modules/ai/llm/anthropic.provider';
import { LlmError, providerErrorDetail } from '@/server/modules/ai/llm/llm-provider';

const ok = () =>
  new Response(
    JSON.stringify({
      model: 'claude-opus-5-5',
      content: [{ type: 'text', text: 'Hi!' }],
      usage: { input_tokens: 5, output_tokens: 2 },
    }),
    { status: 200 },
  );
const bad = (message: string) =>
  new Response(
    JSON.stringify({ type: 'error', error: { type: 'invalid_request_error', message } }),
    {
      status: 400,
    },
  );

afterEach(() => vi.unstubAllGlobals());

describe('AnthropicProvider', () => {
  const req = {
    system: 'sys',
    messages: [
      { role: 'assistant' as const, content: '' },
      { role: 'user' as const, content: 'What is 2+2?' },
    ],
    maxTokens: 800,
    effort: 'medium' as const,
  };

  it('retries once without effort when the request is rejected, and drops empty messages', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(bad('output_config: Extra inputs are not permitted'))
      .mockResolvedValueOnce(ok());
    vi.stubGlobal('fetch', fetchMock);
    const r = await new AnthropicProvider('k', 'claude-opus-5-5').complete(req);
    expect(r.text).toBe('Hi!');
    const first = JSON.parse(fetchMock.mock.calls[0]![1].body);
    const second = JSON.parse(fetchMock.mock.calls[1]![1].body);
    expect(first.output_config).toEqual({ effort: 'medium' });
    expect(second.output_config).toBeUndefined();
    expect(first.messages).toEqual([{ role: 'user', content: 'What is 2+2?' }]);
  });

  it('surfaces a sanitised reason when it still fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async () => bad('model: "my secret text" is not valid')),
    );
    const e = await new AnthropicProvider('k', 'claude-opus-5-5').complete(req).catch((x) => x);
    expect(e).toBeInstanceOf(LlmError);
    expect(e.code).toBe('BAD_REQUEST');
    expect(e.detail).toBe('invalid_request_error: model: … is not valid');
    expect(e.detail).not.toContain('secret');
  });

  it('does not retry when the account has no credit', async () => {
    const fetchMock = vi
      .fn()
      .mockImplementation(async () =>
        bad('Your credit balance is too low to access the Anthropic API.'),
      );
    vi.stubGlobal('fetch', fetchMock);
    const e = await new AnthropicProvider('k', 'claude-opus-5-5').complete(req).catch((x) => x);
    expect(e.detail).toContain('credit balance is too low');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('does not retry other errors', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status: 401 }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(new AnthropicProvider('k').complete(req)).rejects.toMatchObject({ code: 'AUTH' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

describe('providerErrorDetail', () => {
  it('keeps type and message, never quoted text', () => {
    expect(
      providerErrorDetail({
        error: { type: 'invalid_request_error', message: "messages.0: text 'hello there' empty" },
      }),
    ).toBe('invalid_request_error: messages.0: text … empty');
    expect(providerErrorDetail('nope')).toBeNull();
  });
});

describe('OpenRouterProvider', () => {
  it('always refuses providers that train on prompts; zero retention only when asked', async () => {
    const { OpenRouterProvider } = await import('@/server/modules/ai/llm/openrouter.provider');
    const fetchMock = vi.fn().mockImplementation(
      async () =>
        new Response(
          JSON.stringify({
            model: 'anthropic/claude-haiku-5.5',
            choices: [{ message: { content: 'Hello!' }, finish_reason: 'stop' }],
            usage: { prompt_tokens: 10, completion_tokens: 3 },
          }),
          { status: 200 },
        ),
    );
    vi.stubGlobal('fetch', fetchMock);
    const r = await new OpenRouterProvider('k').complete({
      system: 'sys',
      messages: [{ role: 'user', content: 'Hi' }],
      maxTokens: 800,
      effort: 'medium',
    });
    expect(r).toMatchObject({ text: 'Hello!', model: 'anthropic/claude-haiku-5.5' });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('https://openrouter.ai/api/v1/chat/completions');
    const body = JSON.parse(init.body);
    expect(body.provider).toMatchObject({ data_collection: 'deny' });
    expect(body.provider.zdr).toBeUndefined();
    expect(body.reasoning).toEqual({ effort: 'medium', exclude: true });
    expect(body.messages[0]).toEqual({ role: 'system', content: 'sys' });

    await new OpenRouterProvider('k', 'm', 'https://x.test', 'App', true).complete({
      system: 'sys',
      messages: [{ role: 'user', content: 'Hi' }],
      maxTokens: 100,
    });
    expect(JSON.parse(fetchMock.mock.calls[1]![1].body).provider).toMatchObject({
      data_collection: 'deny',
      zdr: true,
    });
    expect(body.model).toBe('anthropic/claude-haiku-5.5');
    expect(body.models).toBeUndefined();

    // Backups: the whole list goes as `models`, primary first, under the same privacy rules.
    await new OpenRouterProvider('k', 'z-ai/glm-5.3:free', 'https://x.test', 'App', false, [
      'z-ai/glm-5.3',
      'z-ai/glm-5.3:free',
    ]).complete({ system: 'sys', messages: [{ role: 'user', content: 'Hi' }], maxTokens: 100 });
    const withBackup = JSON.parse(fetchMock.mock.calls[2]![1].body);
    expect(withBackup.models).toEqual(['z-ai/glm-5.3:free', 'z-ai/glm-5.3']);
    expect(withBackup.model).toBeUndefined();
    expect(withBackup.provider).toMatchObject({ data_collection: 'deny' });
  });
});
