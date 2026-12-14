/**
 * Exam answer autosave engine (framework-free, unit-tested with fake timers).
 *
 * Guarantees:
 *  - Every edit gets a per-question, monotonically increasing `clientSeq`. The server ignores
 *    writes with a lower seq than it already has, so out-of-order or duplicated batches are harmless.
 *  - Local state (answers + the seqs the server has acknowledged + the batch in flight) is
 *    persisted (localStorage) under the attempt id before anything is sent, so a refresh, crash or
 *    lost connection never loses an answer.
 *  - Edits are debounced (~800 ms), flushed on an interval and on demand (question change,
 *    tab hidden, pagehide, submit).
 *  - At most one batch is in flight. A batch gets a fresh idempotency key when it is created and
 *    keeps that key for every retry (including after a reload), so the server can de-duplicate.
 *  - Transient failures (offline, 5xx, 429) back off exponentially and retry automatically.
 *  - On load, server answers are merged with local ones: the higher `clientSeq` wins, and local
 *    answers the server hasn't seen are re-sent.
 *  - EXAM_CLOSED (paused or finished on the server) blocks sending without dropping anything; the
 *    caller checks the attempt and either unblocks (resumed) or closes (submitted).
 */
import type { ExamAttemptStatus } from '@/shared/constants';
import type { ExamAnswerStateDto, SaveExamAnswersResponse } from '@/shared/types';
import type { QuestionResponse, SaveExamAnswersInput } from '@/shared/validation';
import { classifyError, isTransient } from '@/features/student/errors';

export type ExamAnswerItem = SaveExamAnswersInput['answers'][number];

export interface LocalAnswer {
  response: QuestionResponse | null;
  markedForReview: boolean;
  clientSeq: number;
}

export interface PendingBatch {
  idempotencyKey: string;
  items: ExamAnswerItem[];
}

export interface PersistedAutosave {
  v: 1;
  attemptId: string;
  answers: Record<string, LocalAnswer>;
  /** Highest clientSeq per question the server has acknowledged. */
  acked: Record<string, number>;
  /** The batch currently being sent; re-sent with the same key after a reload. */
  inflight: PendingBatch | null;
  savedAt: number;
}

export interface KeyValueStorage {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

/** localStorage behind the async storage interface (quota/private-mode errors are swallowed). */
export const browserStorage: KeyValueStorage = {
  getItem: async (k) => {
    try {
      return typeof window === 'undefined' ? null : window.localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  setItem: async (k, v) => {
    try {
      if (typeof window !== 'undefined') window.localStorage.setItem(k, v);
    } catch {
      // Storage full or unavailable: the server copy is still the source of truth.
    }
  },
  removeItem: async (k) => {
    try {
      if (typeof window !== 'undefined') window.localStorage.removeItem(k);
    } catch {
      // ignore
    }
  },
};

export type SaveStatus =
  'restoring' | 'saved' | 'pending' | 'saving' | 'offline' | 'error' | 'blocked' | 'closed';

export interface AutosaveSnapshot {
  answers: Record<string, LocalAnswer>;
  status: SaveStatus;
  /** Questions whose latest local change the server hasn't confirmed. */
  pendingCount: number;
  lastSavedAt: number | null;
  lastError: unknown;
}

export interface ServerSync {
  remainingMs: number;
  status: ExamAttemptStatus;
  /** Local (monotonic) time the response arrived. */
  receivedAt: number;
}

export interface AutosaveDeps {
  attemptId: string;
  storage: KeyValueStorage;
  send: (attemptId: string, body: SaveExamAnswersInput) => Promise<SaveExamAnswersResponse>;
  newId: () => string;
  /** Monotonic clock for timer re-sync (performance.now in the browser). */
  now?: () => number;
  debounceMs?: number;
  intervalMs?: number;
  backoffBaseMs?: number;
  backoffMaxMs?: number;
  maxBatch?: number;
}

export interface AutosaveHandlers {
  /** Every successful save carries the server's remaining time; use it to re-sync the timer. */
  onSync?: (sync: ServerSync) => void;
  /** The server reported the attempt finished (SUBMITTED / AUTO_SUBMITTED) in a save response. */
  onClosed?: () => void;
  /** The server refused answers with EXAM_CLOSED (paused or finished). Sending is blocked. */
  onBlocked?: (e: unknown) => void;
  /** Non-transient error (e.g. 401, validation) — the caller decides what to do. */
  onError?: (e: unknown) => void;
}

export const storageKey = (attemptId: string) => `oa.exam.autosave.v1.${attemptId}`;

const FINAL_STATUSES: ExamAttemptStatus[] = ['SUBMITTED', 'AUTO_SUBMITTED'];

// ---------------------------------------------------------------------------- pure helpers

/** Next clientSeq for a question: strictly greater than anything seen locally or on the server. */
export function nextSeq(current: LocalAnswer | undefined, acked: number | undefined): number {
  return Math.max(current?.clientSeq ?? 0, acked ?? 0) + 1;
}

export function isPending(
  q: string,
  answers: Record<string, LocalAnswer>,
  acked: Record<string, number>,
): boolean {
  const a = answers[q];
  return !!a && a.clientSeq > (acked[q] ?? -1);
}

export function pendingIds(
  answers: Record<string, LocalAnswer>,
  acked: Record<string, number>,
): string[] {
  return Object.keys(answers).filter((q) => isPending(q, answers, acked));
}

/**
 * Merges server answers with locally persisted state. For each question the higher clientSeq wins.
 * Local answers newer than the server stay pending (they are re-sent); the persisted in-flight
 * batch is kept only while it still contains something the server hasn't acknowledged.
 */
export function mergeWithServer(
  server: ExamAnswerStateDto[],
  local: PersistedAutosave | null,
): Pick<PersistedAutosave, 'answers' | 'acked' | 'inflight'> {
  const answers: Record<string, LocalAnswer> = {};
  const acked: Record<string, number> = {};
  const serverById = new Map(server.map((s) => [s.attemptQuestionId, s]));
  const ids = new Set<string>([...serverById.keys(), ...Object.keys(local?.answers ?? {})]);
  for (const q of ids) {
    const s = serverById.get(q);
    const l = local?.answers[q];
    if (s) acked[q] = s.clientSeq;
    if (l && (!s || l.clientSeq > s.clientSeq)) answers[q] = l;
    else if (s)
      answers[q] = {
        response: s.response,
        markedForReview: s.markedForReview,
        clientSeq: s.clientSeq,
      };
  }
  const inflight =
    local?.inflight &&
    local.inflight.items.some((i) => i.clientSeq > (acked[i.attemptQuestionId] ?? -1))
      ? local.inflight
      : null;
  return { answers, acked, inflight };
}

export function backoffDelay(failures: number, baseMs: number, maxMs: number): number {
  return Math.min(maxMs, baseMs * 2 ** Math.max(0, failures - 1));
}

// ---------------------------------------------------------------------------- engine

export class AutosaveEngine {
  private readonly deps: Required<AutosaveDeps>;
  private handlers: AutosaveHandlers = {};
  private answers: Record<string, LocalAnswer> = {};
  private acked: Record<string, number> = {};
  private inflight: PendingBatch | null = null;
  private status: SaveStatus = 'restoring';
  private lastSavedAt: number | null = null;
  private lastError: unknown = null;
  private failures = 0;
  private closed = false;
  private blocked = false;
  private restorePromise: Promise<void> | null = null;
  private sending: Promise<boolean> | null = null;
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private intervalTimer: ReturnType<typeof setInterval> | null = null;
  private writeChain: Promise<void> = Promise.resolve();
  private listeners = new Set<() => void>();
  private snapshot: AutosaveSnapshot;

  constructor(deps: AutosaveDeps) {
    this.deps = {
      now: Date.now,
      debounceMs: 800,
      intervalMs: 5000,
      backoffBaseMs: 1000,
      backoffMaxMs: 30_000,
      maxBatch: 200,
      ...deps,
    };
    this.snapshot = this.buildSnapshot();
  }

  // ------------------------------------------------------------ external store (useSyncExternalStore)
  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  getSnapshot = (): AutosaveSnapshot => this.snapshot;

  setHandlers(h: AutosaveHandlers) {
    this.handlers = h;
  }

  private buildSnapshot(): AutosaveSnapshot {
    return {
      answers: this.answers,
      status: this.status,
      pendingCount: pendingIds(this.answers, this.acked).length,
      lastSavedAt: this.lastSavedAt,
      lastError: this.lastError,
    };
  }
  private emit() {
    this.snapshot = this.buildSnapshot();
    for (const l of this.listeners) l();
  }
  private setStatus(s: SaveStatus) {
    this.status = s;
    this.emit();
  }
  private idleStatus(): SaveStatus {
    return this.hasWork() ? 'pending' : 'saved';
  }
  private hasWork(): boolean {
    return !!this.inflight || pendingIds(this.answers, this.acked).length > 0;
  }

  // ------------------------------------------------------------ persistence
  private persist(): Promise<void> {
    const state: PersistedAutosave = {
      v: 1,
      attemptId: this.deps.attemptId,
      answers: this.answers,
      acked: this.acked,
      inflight: this.inflight,
      savedAt: Date.now(),
    };
    const raw = JSON.stringify(state);
    // Writes are serialised so an older snapshot can never overwrite a newer one.
    this.writeChain = this.writeChain
      .then(() => this.deps.storage.setItem(storageKey(this.deps.attemptId), raw))
      .catch(() => undefined);
    return this.writeChain;
  }

  static async load(
    storage: KeyValueStorage,
    attemptId: string,
  ): Promise<PersistedAutosave | null> {
    try {
      const raw = await storage.getItem(storageKey(attemptId));
      if (!raw) return null;
      const parsed = JSON.parse(raw) as PersistedAutosave;
      return parsed &&
        parsed.v === 1 &&
        parsed.attemptId === attemptId &&
        typeof parsed.answers === 'object'
        ? parsed
        : null;
    } catch {
      return null;
    }
  }

  /** Removes the local copy (after a confirmed submit or when the attempt is final). */
  static discard(storage: KeyValueStorage, attemptId: string): Promise<void> {
    return storage.removeItem(storageKey(attemptId)).catch(() => undefined);
  }

  // ------------------------------------------------------------ lifecycle
  /** Loads local state and merges it with the server's answers. Idempotent. */
  restore(server: ExamAnswerStateDto[]): Promise<void> {
    if (!this.restorePromise) {
      this.restorePromise = (async () => {
        const local = await AutosaveEngine.load(this.deps.storage, this.deps.attemptId);
        const merged = mergeWithServer(server, local);
        this.answers = merged.answers;
        this.acked = merged.acked;
        this.inflight = merged.inflight;
        this.status = this.blocked ? 'blocked' : this.idleStatus();
        this.emit();
        await this.persist();
        if (this.hasWork() && !this.blocked) void this.flush();
      })();
    }
    return this.restorePromise;
  }

  get isRestored() {
    return this.status !== 'restoring';
  }

  /** Starts the periodic flush. */
  start() {
    if (this.intervalTimer || this.closed) return;
    this.intervalTimer = setInterval(() => {
      if (!this.sending && !this.retryTimer && !this.blocked && this.hasWork()) void this.flush();
    }, this.deps.intervalMs);
  }

  /** Stops all timers (local state stays persisted). */
  stop() {
    if (this.intervalTimer) clearInterval(this.intervalTimer);
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    if (this.retryTimer) clearTimeout(this.retryTimer);
    this.intervalTimer = this.debounceTimer = this.retryTimer = null;
  }

  /** Marks the attempt finished: no more edits or sends. */
  close() {
    if (this.closed) return;
    this.closed = true;
    this.stop();
    this.setStatus('closed');
    this.handlers.onClosed?.();
  }

  /** Stops sending (paused / refused by the server) while keeping every answer pending. */
  block() {
    if (this.closed) return;
    this.blocked = true;
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    if (this.retryTimer) clearTimeout(this.retryTimer);
    this.debounceTimer = this.retryTimer = null;
    if (this.status !== 'restoring') this.setStatus('blocked');
  }

  /** Allows sending again (after resume) and flushes anything pending. */
  unblock(): Promise<boolean> {
    if (this.closed) return Promise.resolve(false);
    this.blocked = false;
    this.failures = 0;
    if (this.status !== 'restoring') this.setStatus(this.idleStatus());
    return this.flush();
  }

  get isClosed() {
    return this.closed;
  }
  get isBlocked() {
    return this.blocked;
  }

  // ------------------------------------------------------------ edits
  private edit(q: string, patch: Partial<Omit<LocalAnswer, 'clientSeq'>>) {
    if (this.closed || this.blocked || this.status === 'restoring') return;
    const current = this.answers[q];
    const next: LocalAnswer = {
      response: patch.response !== undefined ? patch.response : (current?.response ?? null),
      markedForReview: patch.markedForReview ?? current?.markedForReview ?? false,
      clientSeq: nextSeq(current, this.acked[q]),
    };
    this.answers = { ...this.answers, [q]: next };
    if (this.status !== 'saving' && this.status !== 'offline' && this.status !== 'error')
      this.status = 'pending';
    this.emit();
    void this.persist();
    this.scheduleDebounce();
  }

  setResponse(q: string, response: QuestionResponse | null) {
    this.edit(q, { response });
  }
  setMarked(q: string, markedForReview: boolean) {
    this.edit(q, { markedForReview });
  }
  toggleMarked(q: string) {
    this.edit(q, { markedForReview: !(this.answers[q]?.markedForReview ?? false) });
  }

  private scheduleDebounce() {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.debounceTimer = null;
      // While backing off after a failure, the retry timer owns the next send.
      if (!this.retryTimer) void this.flush();
    }, this.deps.debounceMs);
  }

  // ------------------------------------------------------------ sending
  private buildBatch(): PendingBatch | null {
    const ids = pendingIds(this.answers, this.acked).slice(0, this.deps.maxBatch);
    if (!ids.length) return null;
    return {
      idempotencyKey: this.deps.newId(),
      items: ids.map((q) => {
        const a = this.answers[q]!;
        return {
          attemptQuestionId: q,
          response: a.response,
          markedForReview: a.markedForReview,
          clientSeq: a.clientSeq,
        };
      }),
    };
  }

  private sendOnce(): Promise<boolean> {
    if (!this.sending) {
      this.sending = this.doSend().finally(() => {
        this.sending = null;
      });
    }
    return this.sending;
  }

  private async doSend(): Promise<boolean> {
    if (this.closed || this.blocked) return false;
    const batch = this.inflight ?? this.buildBatch();
    if (!batch) return true;
    if (!this.inflight) {
      this.inflight = batch;
      // Persist the batch (and its key) before sending so a crash mid-request re-sends the same key.
      await this.persist();
    }
    this.setStatus('saving');
    let res: SaveExamAnswersResponse;
    try {
      res = await this.deps.send(this.deps.attemptId, {
        answers: batch.items,
        idempotencyKey: batch.idempotencyKey,
      });
    } catch (e) {
      return this.onSendError(e);
    }
    const receivedAt = this.deps.now();
    const acked = { ...this.acked };
    for (const s of res.saved)
      acked[s.attemptQuestionId] = Math.max(acked[s.attemptQuestionId] ?? -1, s.clientSeq);
    // Items the server didn't echo back were still part of an accepted batch.
    for (const i of batch.items)
      acked[i.attemptQuestionId] = Math.max(acked[i.attemptQuestionId] ?? -1, i.clientSeq);
    this.acked = acked;
    this.inflight = null;
    this.failures = 0;
    this.lastError = null;
    this.lastSavedAt = Date.now();
    void this.persist();
    this.handlers.onSync?.({ remainingMs: res.remainingMs, status: res.status, receivedAt });
    if (FINAL_STATUSES.includes(res.status)) {
      this.close();
      return false;
    }
    this.setStatus(this.blocked ? 'blocked' : this.idleStatus());
    return true;
  }

  private onSendError(e: unknown): boolean {
    this.lastError = e;
    if (classifyError(e) === 'exam-closed') {
      // Keep the in-flight batch and its key: if the attempt resumes, the same batch is re-sent.
      this.block();
      this.handlers.onBlocked?.(e);
      return false;
    }
    if (isTransient(e)) {
      this.failures += 1;
      this.setStatus('offline');
      this.scheduleRetry();
      return false;
    }
    // Non-transient: the server rejected the batch outright, so its key was not consumed.
    // Keep the answers pending (never drop them) and wait for a manual retry or the next edit.
    this.inflight = null;
    void this.persist();
    this.setStatus('error');
    this.handlers.onError?.(e);
    return false;
  }

  private scheduleRetry() {
    if (this.retryTimer) clearTimeout(this.retryTimer);
    const delay = backoffDelay(this.failures, this.deps.backoffBaseMs, this.deps.backoffMaxMs);
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      void this.flush();
    }, delay);
  }

  /**
   * Sends everything pending. Resolves true once the server has acknowledged all local changes,
   * false if a send failed (state stays persisted and retries continue in the background).
   */
  async flush(): Promise<boolean> {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    if (this.restorePromise) await this.restorePromise;
    else return false;
    while (!this.closed && !this.blocked && this.hasWork()) {
      const ok = await this.sendOnce();
      if (!ok) return false;
    }
    return !this.closed && !this.blocked;
  }

  /** Manual retry (the student taps the save indicator). Resets the backoff. */
  retry(): Promise<boolean> {
    if (this.retryTimer) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
    this.failures = 0;
    return this.flush();
  }

  /** Waits for pending storage writes. */
  settled(): Promise<void> {
    return this.writeChain;
  }
}
