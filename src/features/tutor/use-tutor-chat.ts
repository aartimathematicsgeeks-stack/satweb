'use client';

import { useState } from 'react';
import type { AiTutorReply } from '@/shared/types';
import { newId } from '@/lib/ids';
import {
  MAX_MESSAGE,
  historyFor,
  isBlocking,
  tutorRefusal,
  type ChatMessage,
  type TutorMode,
  type TutorRefusal,
} from './chat';
import { useTutorMessage } from './hooks';

export interface TutorContext {
  questionId?: string;
  topicId?: string;
  practiceSessionId?: string;
}

/**
 * One tutor conversation held in memory (nothing is persisted): messages, the draft, the last
 * reply's quota and any refusal. Shared by the tutor page and the in-practice tutor panel.
 */
export function useTutorChat({ mode, context }: { mode: TutorMode; context: TutorContext }) {
  const send = useTutorMessage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [last, setLast] = useState<AiTutorReply | null>(null);
  const [refusal, setRefusal] = useState<TutorRefusal | null>(null);

  const needsQuestion = mode === 'why_wrong' && !(context.questionId && context.practiceSessionId);
  const blocked = (refusal !== null && isBlocking(refusal)) || last?.remainingToday === 0;
  const text = draft.trim();
  const canSend = !!text && !send.isPending && !blocked && !needsQuestion;

  /** Sends `override` (a suggested prompt) or the draft. */
  const submit = (override?: string) => {
    const words = (override ?? draft).trim();
    if (!words || send.isPending || blocked || needsQuestion) return;
    const mine: ChatMessage = { id: newId(), role: 'student', text: words.slice(0, MAX_MESSAGE) };
    const history = historyFor(messages);
    setMessages((m) => [...m, mine]);
    if (override === undefined) setDraft('');
    setRefusal(null);
    send.mutate(
      {
        message: mine.text,
        history,
        mode,
        questionId: context.questionId,
        topicId: context.topicId,
        practiceSessionId: mode === 'why_wrong' ? context.practiceSessionId : undefined,
      },
      {
        onSuccess: (reply) => {
          setLast(reply);
          setMessages((m) => [...m, { id: newId(), role: 'tutor', text: reply.reply }]);
        },
        onError: (e) => {
          setRefusal(tutorRefusal(e));
          // Let the student try the same words again.
          setMessages((m) => m.filter((x) => x.id !== mine.id));
          setDraft(mine.text);
        },
      },
    );
  };

  const reset = () => {
    setMessages([]);
    setDraft('');
    setRefusal(null);
    send.reset();
  };

  return {
    messages,
    draft,
    setDraft,
    last,
    refusal,
    dismissRefusal: () => setRefusal(null),
    pending: send.isPending,
    needsQuestion,
    blocked,
    canSend,
    submit,
    reset,
  };
}

export type TutorChat = ReturnType<typeof useTutorChat>;
