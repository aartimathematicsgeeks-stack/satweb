import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';
import { ApiError } from '@/shared/api-client';
import type { ExamAnswerStateDto, SaveExamAnswersResponse } from '@/shared/types';
import type { SaveExamAnswersInput } from '@/shared/validation';
import {
  AutosaveEngine,
  backoffDelay,
  browserStorage,
  mergeWithServer,
  nextSeq,
  storageKey,
  type KeyValueStorage,
  type PersistedAutosave,
} from '../autosave';

const ATTEMPT = 'attempt-1';
const Q1 = 'q-1';
const Q2 = 'q-2';

type Send = (id: string, body: SaveExamAnswersInput) => Promise<SaveExamAnswersResponse>;

function memoryStorage(
  initial: Record<string, string> = {},
): KeyValueStorage & { data: Record<string, string> } {
  const data = { ...initial };
  return {
    data,
    getItem: async (k) => data[k] ?? null,
    setItem: async (k, v) => {
      data[k] = v;
    },
    removeItem: async (k) => {
      delete data[k];
    },
  };
}

function ok(
  body: SaveExamAnswersInput,
  over: Partial<SaveExamAnswersResponse> = {},
): SaveExamAnswersResponse {
  return {
    saved: body.answers.map((a) => ({
      attemptQuestionId: a.attemptQuestionId,
      clientSeq: a.clientSeq,
      applied: true,
    })),
    serverNow: new Date().toISOString(),
    remainingMs: 600_000,
    status: 'IN_PROGRESS',
    ...over,
  };
}
const okSend = () => vi.fn<Send>((_id, body) => Promise.resolve(ok(body)));

let ids = 0;
const newId = () => `key-${++ids}`;
const networkError = () => new ApiError(0, 'NETWORK_ERROR', 'offline');
const bodyOf = (send: Mock<Send>, call: number) => send.mock.calls[call]![1];

function makeEngine(storage: KeyValueStorage, send: Send, now = () => 1_000) {
  return new AutosaveEngine({
    attemptId: ATTEMPT,
    storage,
    send,
    newId,
    now,
    debounceMs: 800,
    intervalMs: 5000,
    backoffBaseMs: 1000,
    backoffMaxMs: 8000,
  });
}

beforeEach(() => {
  ids = 0;
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

describe('autosave pure helpers', () => {
  it('nextSeq is strictly greater than local and acknowledged seqs', () => {
    expect(nextSeq(undefined, undefined)).toBe(1);
    expect(nextSeq({ response: null, markedForReview: false, clientSeq: 3 }, 1)).toBe(4);
    expect(nextSeq({ response: null, markedForReview: false, clientSeq: 2 }, 7)).toBe(8);
  });

  it('backoff grows exponentially and is capped', () => {
    expect([1, 2, 3, 4, 5, 6].map((n) => backoffDelay(n, 1000, 8000))).toEqual([
      1000, 2000, 4000, 8000, 8000, 8000,
    ]);
  });

  it('merge: higher clientSeq wins and newer local answers stay pending', () => {
    const server: ExamAnswerStateDto[] = [
      {
        attemptQuestionId: Q1,
        response: { type: 'SINGLE_CHOICE', optionKey: 'A' },
        markedForReview: false,
        clientSeq: 5,
        updatedAt: '',
      },
      {
        attemptQuestionId: Q2,
        response: { type: 'SINGLE_CHOICE', optionKey: 'B' },
        markedForReview: true,
        clientSeq: 2,
        updatedAt: '',
      },
    ];
    const local: PersistedAutosave = {
      v: 1,
      attemptId: ATTEMPT,
      answers: {
        [Q1]: {
          response: { type: 'SINGLE_CHOICE', optionKey: 'C' },
          markedForReview: false,
          clientSeq: 4,
        }, // stale
        [Q2]: {
          response: { type: 'SINGLE_CHOICE', optionKey: 'D' },
          markedForReview: false,
          clientSeq: 3,
        }, // newer
        'q-3': {
          response: { type: 'TRUE_FALSE', value: true },
          markedForReview: false,
          clientSeq: 1,
        }, // server never saw it
      },
      acked: {},
      inflight: null,
      savedAt: 0,
    };
    const m = mergeWithServer(server, local);
    expect(m.answers[Q1]!.response).toEqual({ type: 'SINGLE_CHOICE', optionKey: 'A' });
    expect(m.answers[Q2]!.response).toEqual({ type: 'SINGLE_CHOICE', optionKey: 'D' });
    expect(m.answers['q-3']!.clientSeq).toBe(1);
    expect(m.acked).toEqual({ [Q1]: 5, [Q2]: 2 });
  });

  it('merge drops an in-flight batch the server already applied', () => {
    const server: ExamAnswerStateDto[] = [
      {
        attemptQuestionId: Q1,
        response: null,
        markedForReview: false,
        clientSeq: 2,
        updatedAt: '',
      },
    ];
    const local: PersistedAutosave = {
      v: 1,
      attemptId: ATTEMPT,
      answers: { [Q1]: { response: null, markedForReview: false, clientSeq: 2 } },
      acked: {},
      inflight: {
        idempotencyKey: 'k',
        items: [{ attemptQuestionId: Q1, response: null, markedForReview: false, clientSeq: 2 }],
      },
      savedAt: 0,
    };
    expect(mergeWithServer(server, local).inflight).toBeNull();
    expect(mergeWithServer([], local).inflight?.idempotencyKey).toBe('k');
  });
});

describe('AutosaveEngine', () => {
  it('assigns increasing per-question seqs and debounces edits into one batch with the latest value', async () => {
    const send = okSend();
    const engine = makeEngine(memoryStorage(), send);
    await engine.restore([]);
    engine.setResponse(Q1, { type: 'SINGLE_CHOICE', optionKey: 'A' });
    engine.setResponse(Q1, { type: 'SINGLE_CHOICE', optionKey: 'B' });
    engine.toggleMarked(Q1);
    engine.setResponse(Q2, { type: 'NUMERIC', value: '12' });
    expect(engine.getSnapshot().answers[Q1]!.clientSeq).toBe(3);
    expect(engine.getSnapshot().status).toBe('pending');

    await vi.advanceTimersByTimeAsync(799);
    expect(send).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(send).toHaveBeenCalledTimes(1);
    expect(bodyOf(send, 0).answers).toEqual([
      {
        attemptQuestionId: Q1,
        response: { type: 'SINGLE_CHOICE', optionKey: 'B' },
        markedForReview: true,
        clientSeq: 3,
      },
      {
        attemptQuestionId: Q2,
        response: { type: 'NUMERIC', value: '12' },
        markedForReview: false,
        clientSeq: 1,
      },
    ]);
    expect(engine.getSnapshot().status).toBe('saved');
    expect(engine.getSnapshot().pendingCount).toBe(0);

    // The next edit continues the sequence above the acknowledged one.
    engine.setResponse(Q1, null);
    expect(engine.getSnapshot().answers[Q1]!.clientSeq).toBe(4);
  });

  it('an edit made while a batch is in flight stays pending and goes out with a higher seq', async () => {
    let release: () => void = () => undefined;
    const send = vi.fn<Send>((_id, body) => new Promise((r) => (release = () => r(ok(body)))));
    const engine = makeEngine(memoryStorage(), send);
    await engine.restore([]);
    engine.setResponse(Q1, { type: 'SINGLE_CHOICE', optionKey: 'A' });
    const first = engine.flush();
    await vi.advanceTimersByTimeAsync(0);
    engine.setResponse(Q1, { type: 'SINGLE_CHOICE', optionKey: 'B' });
    release();
    await vi.advanceTimersByTimeAsync(0);
    release();
    await first;
    expect(send).toHaveBeenCalledTimes(2);
    expect(bodyOf(send, 0).answers[0]!.clientSeq).toBe(1);
    expect(bodyOf(send, 1).answers[0]).toMatchObject({
      response: { type: 'SINGLE_CHOICE', optionKey: 'B' },
      clientSeq: 2,
    });
    expect(engine.getSnapshot().pendingCount).toBe(0);
  });

  it('reuses the same idempotency key and items when retrying a failed batch, with backoff', async () => {
    const send = vi
      .fn<Send>()
      .mockRejectedValueOnce(networkError())
      .mockRejectedValueOnce(networkError())
      .mockImplementation((_id, body) => Promise.resolve(ok(body)));
    const engine = makeEngine(memoryStorage(), send);
    await engine.restore([]);
    engine.setResponse(Q1, { type: 'TRUE_FALSE', value: false });
    await vi.advanceTimersByTimeAsync(800);
    expect(send).toHaveBeenCalledTimes(1);
    expect(engine.getSnapshot().status).toBe('offline');

    // An edit to another question while offline must not change the batch being retried.
    engine.setResponse(Q2, { type: 'TRUE_FALSE', value: true });

    await vi.advanceTimersByTimeAsync(1000); // first backoff
    expect(send).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(1999);
    expect(send).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(1); // second backoff (2 s)
    // The retry of batch 1 succeeds, then the newer edit goes out as a new batch.
    expect(send).toHaveBeenCalledTimes(4);
    const keys = send.mock.calls.map((c) => c[1].idempotencyKey);
    expect(keys[0]).toBe(keys[1]);
    expect(keys[1]).toBe(keys[2]);
    expect(keys[3]).not.toBe(keys[0]);
    expect(bodyOf(send, 2).answers.map((a) => a.attemptQuestionId)).toEqual([Q1]);
    expect(bodyOf(send, 3).answers.map((a) => a.attemptQuestionId)).toEqual([Q2]);
    expect(engine.getSnapshot().status).toBe('saved');
  });

  it('persists answers and the in-flight batch; after a reload a new engine re-sends it with the same key', async () => {
    const storage = memoryStorage();
    const failing = vi.fn<Send>().mockRejectedValue(networkError());
    const first = makeEngine(storage, failing);
    await first.restore([]);
    first.setResponse(Q1, { type: 'SINGLE_CHOICE', optionKey: 'C' });
    await vi.advanceTimersByTimeAsync(800);
    first.stop();
    await first.settled();
    const persisted = JSON.parse(storage.data[storageKey(ATTEMPT)]!) as PersistedAutosave;
    expect(persisted.answers[Q1]!.response).toEqual({ type: 'SINGLE_CHOICE', optionKey: 'C' });
    const key = persisted.inflight!.idempotencyKey;

    // "Refresh": the server never received the answer.
    const send = okSend();
    const second = makeEngine(storage, send);
    await second.restore([]);
    expect(second.getSnapshot().answers[Q1]!.response).toEqual({
      type: 'SINGLE_CHOICE',
      optionKey: 'C',
    });
    await vi.advanceTimersByTimeAsync(0);
    expect(send).toHaveBeenCalledTimes(1);
    expect(bodyOf(send, 0).idempotencyKey).toBe(key);
    expect(second.getSnapshot().status).toBe('saved');
    await second.settled();
    expect(
      (JSON.parse(storage.data[storageKey(ATTEMPT)]!) as PersistedAutosave).inflight,
    ).toBeNull();
  });

  it('prefers newer server answers on restore and does not re-send them', async () => {
    const storage = memoryStorage();
    const local: PersistedAutosave = {
      v: 1,
      attemptId: ATTEMPT,
      answers: {
        [Q1]: {
          response: { type: 'SINGLE_CHOICE', optionKey: 'A' },
          markedForReview: false,
          clientSeq: 1,
        },
      },
      acked: {},
      inflight: null,
      savedAt: 0,
    };
    storage.data[storageKey(ATTEMPT)] = JSON.stringify(local);
    const send = vi.fn<Send>();
    const engine = makeEngine(storage, send);
    engine.start();
    await engine.restore([
      {
        attemptQuestionId: Q1,
        response: { type: 'SINGLE_CHOICE', optionKey: 'B' },
        markedForReview: false,
        clientSeq: 4,
        updatedAt: '',
      },
    ]);
    await vi.advanceTimersByTimeAsync(6000);
    expect(send).not.toHaveBeenCalled();
    expect(engine.getSnapshot().answers[Q1]!.response).toEqual({
      type: 'SINGLE_CHOICE',
      optionKey: 'B',
    });
    engine.setResponse(Q1, null);
    expect(engine.getSnapshot().answers[Q1]!.clientSeq).toBe(5);
    engine.stop();
  });

  it('re-sends newer local answers on restore (merge with server state)', async () => {
    const storage = memoryStorage();
    storage.data[storageKey(ATTEMPT)] = JSON.stringify({
      v: 1,
      attemptId: ATTEMPT,
      answers: {
        [Q1]: { response: { type: 'NUMERIC', value: '7' }, markedForReview: true, clientSeq: 6 },
      },
      acked: { [Q1]: 5 },
      inflight: null,
      savedAt: 0,
    } satisfies PersistedAutosave);
    const send = okSend();
    const engine = makeEngine(storage, send);
    await engine.restore([
      {
        attemptQuestionId: Q1,
        response: { type: 'NUMERIC', value: '3' },
        markedForReview: false,
        clientSeq: 5,
        updatedAt: '',
      },
    ]);
    await vi.advanceTimersByTimeAsync(0);
    expect(send).toHaveBeenCalledTimes(1);
    expect(bodyOf(send, 0).answers).toEqual([
      {
        attemptQuestionId: Q1,
        response: { type: 'NUMERIC', value: '7' },
        markedForReview: true,
        clientSeq: 6,
      },
    ]);
  });

  it('re-syncs the timer from every save and closes when the server says the attempt is over', async () => {
    let t = 50_000;
    const onSync = vi.fn();
    const onClosed = vi.fn();
    const send = vi.fn<Send>((_id, body) =>
      Promise.resolve(ok(body, { remainingMs: 1234, status: 'AUTO_SUBMITTED' })),
    );
    const engine = makeEngine(memoryStorage(), send, () => t);
    engine.setHandlers({ onSync, onClosed });
    await engine.restore([]);
    engine.setResponse(Q1, { type: 'NUMERIC', value: '3' });
    t = 51_000;
    await expect(engine.flush()).resolves.toBe(false);
    expect(onSync).toHaveBeenCalledWith({
      remainingMs: 1234,
      status: 'AUTO_SUBMITTED',
      receivedAt: 51_000,
    });
    expect(onClosed).toHaveBeenCalledTimes(1);
    expect(engine.getSnapshot().status).toBe('closed');
    engine.setResponse(Q1, { type: 'NUMERIC', value: '4' });
    expect(engine.getSnapshot().answers[Q1]!.response).toEqual({ type: 'NUMERIC', value: '3' });
  });

  it('EXAM_CLOSED blocks sending but keeps the batch and key; unblock re-sends the same batch', async () => {
    const onBlocked = vi.fn();
    const send = vi
      .fn<Send>()
      .mockRejectedValueOnce(new ApiError(409, 'EXAM_CLOSED', 'This test is paused'))
      .mockImplementation((_id, body) => Promise.resolve(ok(body)));
    const engine = makeEngine(memoryStorage(), send);
    engine.setHandlers({ onBlocked });
    await engine.restore([]);
    engine.setResponse(Q1, { type: 'TRUE_FALSE', value: true });
    await expect(engine.flush()).resolves.toBe(false);
    expect(onBlocked).toHaveBeenCalledTimes(1);
    expect(engine.getSnapshot().status).toBe('blocked');
    // Edits are refused while blocked (paused): nothing changes behind the student's back.
    engine.setResponse(Q1, { type: 'TRUE_FALSE', value: false });
    expect(engine.getSnapshot().answers[Q1]!.response).toEqual({ type: 'TRUE_FALSE', value: true });
    await vi.advanceTimersByTimeAsync(10_000);
    expect(send).toHaveBeenCalledTimes(1);

    await expect(engine.unblock()).resolves.toBe(true);
    expect(send).toHaveBeenCalledTimes(2);
    expect(bodyOf(send, 1).idempotencyKey).toBe(bodyOf(send, 0).idempotencyKey);
    expect(engine.getSnapshot().status).toBe('saved');
  });

  it('keeps answers pending on non-transient errors and lets the student retry', async () => {
    const onError = vi.fn();
    const send = vi
      .fn<Send>()
      .mockRejectedValueOnce(new ApiError(400, 'VALIDATION_FAILED', 'bad'))
      .mockImplementation((_id, body) => Promise.resolve(ok(body)));
    const engine = makeEngine(memoryStorage(), send);
    engine.setHandlers({ onError });
    await engine.restore([]);
    engine.setResponse(Q1, { type: 'TRUE_FALSE', value: true });
    await expect(engine.flush()).resolves.toBe(false);
    expect(engine.getSnapshot().status).toBe('error');
    expect(engine.getSnapshot().pendingCount).toBe(1);
    expect(onError).toHaveBeenCalled();
    await expect(engine.retry()).resolves.toBe(true);
    expect(engine.getSnapshot().status).toBe('saved');
  });

  it('flush() waits for an in-flight request instead of sending a duplicate', async () => {
    let resolveSend: () => void = () => undefined;
    const send = vi.fn<Send>(
      (_id, body) => new Promise<SaveExamAnswersResponse>((r) => (resolveSend = () => r(ok(body)))),
    );
    const engine = makeEngine(memoryStorage(), send);
    await engine.restore([]);
    engine.setResponse(Q1, { type: 'TRUE_FALSE', value: true });
    const a = engine.flush();
    const b = engine.flush();
    await vi.advanceTimersByTimeAsync(0);
    expect(send).toHaveBeenCalledTimes(1);
    resolveSend();
    await expect(Promise.all([a, b])).resolves.toEqual([true, true]);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('browserStorage round-trips through localStorage', async () => {
    await browserStorage.setItem('oa.test', 'x');
    expect(window.localStorage.getItem('oa.test')).toBe('x');
    expect(await browserStorage.getItem('oa.test')).toBe('x');
    await browserStorage.removeItem('oa.test');
    expect(await browserStorage.getItem('oa.test')).toBeNull();
  });
});
