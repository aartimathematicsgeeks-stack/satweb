'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { ExamAnswerStateDto } from '@/shared/types';
import {
  AutosaveEngine,
  browserStorage,
  type AutosaveDeps,
  type AutosaveHandlers,
  type KeyValueStorage,
} from './autosave';
import { monotonicNow } from './timer';

export interface UseExamAutosaveOptions extends AutosaveHandlers {
  attemptId: string;
  /** Server answers from the attempt; the engine restores once they are available. */
  serverAnswers: ExamAnswerStateDto[] | undefined;
  /** True while the attempt accepts answers (IN_PROGRESS). */
  active: boolean;
  send: AutosaveDeps['send'];
  newId: () => string;
  storage?: KeyValueStorage;
}

/**
 * React binding for the autosave engine.
 *
 * The engine lives for the lifetime of the component (React <Activity> keeps it while the route is
 * hidden). Timers and listeners are effects, so they are torn down when the route is hidden —
 * and that teardown flushes, so leaving the player never strands an edit in the debounce window.
 */
export function useExamAutosave({
  attemptId,
  serverAnswers,
  active,
  send,
  newId,
  storage = browserStorage,
  onSync,
  onClosed,
  onBlocked,
  onError,
}: UseExamAutosaveOptions) {
  const [engine] = useState(
    () => new AutosaveEngine({ attemptId, storage, send, newId, now: monotonicNow }),
  );
  const snapshot = useSyncExternalStore(engine.subscribe, engine.getSnapshot, engine.getSnapshot);
  const handlers = useRef<AutosaveHandlers>({});

  useEffect(() => {
    handlers.current = { onSync, onClosed, onBlocked, onError };
  }, [onSync, onClosed, onBlocked, onError]);

  useEffect(() => {
    engine.setHandlers({
      onSync: (s) => handlers.current.onSync?.(s),
      onClosed: () => handlers.current.onClosed?.(),
      onBlocked: (e) => handlers.current.onBlocked?.(e),
      onError: (e) => handlers.current.onError?.(e),
    });
  }, [engine]);

  const hasServer = !!serverAnswers;
  const serverRef = useRef(serverAnswers);
  useEffect(() => {
    serverRef.current = serverAnswers;
  }, [serverAnswers]);
  useEffect(() => {
    // Restore is one-shot per engine; later refetches must never overwrite local edits.
    if (hasServer && serverRef.current) void engine.restore(serverRef.current);
  }, [engine, hasServer]);

  useEffect(() => {
    if (!active) return;
    engine.start();
    return () => {
      engine.stop();
      void engine.flush();
    };
  }, [engine, active]);

  // Flush when the tab is hidden or the page is being unloaded (local copy is already persisted).
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') void engine.flush();
    };
    const onPageHide = () => void engine.flush();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, [engine]);

  return { engine, ...snapshot, ready: snapshot.status !== 'restoring' };
}
