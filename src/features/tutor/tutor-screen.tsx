'use client';

import { Bot, Lightbulb, MessageCircleQuestion, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { AiTutorReply } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  Chip,
  Page,
  PageHeader,
  StudentAvatar,
  TextArea,
} from '@/components/ui';
import { RichText } from '@/features/content/rich-text';
import { useStudent } from '@/features/student/use-student';
import { cn } from '@/lib/cn';
import { newId } from '@/lib/ids';
import {
  MAX_MESSAGE,
  REFUSAL_COPY,
  historyFor,
  isBlocking,
  parseMode,
  tutorRefusal,
  uuidOrUndefined,
  type ChatMessage,
  type TutorMode,
  type TutorRefusal,
} from './chat';
import { useTutorMessage } from './hooks';

const MODE_LABEL: Record<TutorMode, string> = {
  explain: 'Explain',
  hint: 'Give me a hint',
  why_wrong: 'Why was I wrong?',
};
const MODE_ICON = { explain: MessageCircleQuestion, hint: Lightbulb, why_wrong: Sparkles } as const;
const PLACEHOLDER: Record<TutorMode, string> = {
  explain: 'e.g. How do I spot a dangling modifier?',
  hint: 'Tell me which question you’re stuck on…',
  why_wrong: 'e.g. I thought the answer was B because…',
};

interface Context {
  questionId?: string;
  topicId?: string;
  practiceSessionId?: string;
}

export function TutorScreen() {
  const params = useSearchParams();
  const { student } = useStudent();
  const send = useTutorMessage();
  const [mode, setMode] = useState<TutorMode>(() => parseMode(params.get('mode')));
  const [context, setContext] = useState<Context>(() => ({
    questionId: uuidOrUndefined(params.get('questionId')),
    topicId: uuidOrUndefined(params.get('topicId')),
    practiceSessionId: uuidOrUndefined(params.get('sessionId')),
  }));
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [last, setLast] = useState<AiTutorReply | null>(null);
  const [refusal, setRefusal] = useState<TutorRefusal | null>(null);
  /** The scrolling conversation window (new messages scroll it, not the page). */
  const logRef = useRef<HTMLElement>(null);

  // Opening the tutor from another question (new query params) starts a fresh context.
  const paramKey = params.toString();
  const lastParamKey = useRef(paramKey);
  useEffect(() => {
    if (lastParamKey.current === paramKey) return;
    lastParamKey.current = paramKey;
    setMode(parseMode(params.get('mode')));
    setContext({
      questionId: uuidOrUndefined(params.get('questionId')),
      topicId: uuidOrUndefined(params.get('topicId')),
      practiceSessionId: uuidOrUndefined(params.get('sessionId')),
    });
    setMessages([]);
    setRefusal(null);
  }, [paramKey, params]);

  useEffect(() => {
    const el = logRef.current;
    el?.scrollTo?.({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages.length, send.isPending]);

  const hasContext = !!(context.questionId || context.topicId);
  const needsQuestion = mode === 'why_wrong' && !(context.questionId && context.practiceSessionId);
  const blocked = (refusal !== null && isBlocking(refusal)) || last?.remainingToday === 0;
  const text = draft.trim();

  const submit = () => {
    if (!text || send.isPending || blocked || needsQuestion) return;
    const mine: ChatMessage = { id: newId(), role: 'student', text: text.slice(0, MAX_MESSAGE) };
    const history = historyFor(messages);
    setMessages((m) => [...m, mine]);
    setDraft('');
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

  return (
    <Page width="reading">
      <PageHeader
        eyebrow="Study helper"
        title="Ask the tutor"
        subtitle="Your SAT study partner. I’ll help you reason it through, not hand over answers."
        actions={
          messages.length ? (
            <Button variant="secondary" size="sm" icon={RotateCcw} onClick={reset}>
              New chat
            </Button>
          ) : null
        }
      />

      <div className="flex flex-col gap-3">
        <div role="group" aria-label="What kind of help?" className="flex flex-wrap gap-2">
          {(Object.keys(MODE_LABEL) as TutorMode[]).map((m) => {
            const Icon = MODE_ICON[m];
            return (
              <Chip
                key={m}
                label={MODE_LABEL[m]}
                selected={mode === m}
                onClick={() => setMode(m)}
                icon={<Icon className="size-4" aria-hidden />}
              />
            );
          })}
        </div>
        {hasContext ? (
          <div className="flex items-center gap-2">
            <Badge tone="info">
              {context.questionId ? 'About a practice question' : 'About a topic'}
            </Badge>
            <button
              type="button"
              onClick={() => setContext({})}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-full px-2 text-sm font-bold text-muted hover:text-ink"
            >
              <X className="size-4" aria-hidden /> Clear
            </button>
          </div>
        ) : null}
        {needsQuestion ? (
          <Banner tone="info" title="Pick a question first">
            To ask why an answer was wrong, open a practice question you got wrong and tap “Ask the
            tutor why”.
          </Banner>
        ) : null}
      </div>

      {/* A window sized to the screen: what's left of the viewport, between 18rem and 42rem.
          The conversation scrolls inside it, so the message box below stays in view. */}
      <section
        ref={logRef}
        aria-label="Conversation"
        tabIndex={0}
        className="flex h-[max(18rem,calc(100dvh-26rem))] max-h-[42rem] flex-col gap-4 overflow-y-auto overscroll-contain rounded-card border border-border bg-surface p-4 sm:p-6"
      >
        <div
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          className="flex flex-col gap-4"
        >
          {messages.length === 0 ? (
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft">
                <Bot className="size-5 text-primary" aria-hidden />
              </span>
              <p className="rounded-2xl rounded-tl-sm bg-surface-muted px-4 py-3 text-ink-secondary">
                Hi{student ? ` ${student.displayName.split(' ')[0]}` : ''}! Ask me about an SAT
                skill you’re working on. I’ll explain it step by step and give you hints so you can
                solve it yourself.
              </p>
            </div>
          ) : null}
          {messages.map((m) =>
            m.role === 'student' ? (
              <div key={m.id} className="flex items-start justify-end gap-3">
                <p className="max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 whitespace-pre-wrap text-white">
                  <span className="sr-only">You said: </span>
                  {m.text}
                </p>
                {student ? <StudentAvatar avatar={student.avatar} size={36} /> : null}
              </div>
            ) : (
              <div key={m.id} className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft">
                  <Bot className="size-5 text-primary" aria-hidden />
                </span>
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-surface-muted px-4 py-3">
                  <span className="sr-only">Tutor said: </span>
                  <RichText text={m.text} />
                </div>
              </div>
            ),
          )}
          {send.isPending ? (
            <p className="flex items-center gap-2 text-sm text-muted" role="status">
              <Bot className="size-4 animate-pulse" aria-hidden /> The tutor is thinking…
            </p>
          ) : null}
        </div>
      </section>

      {refusal ? (
        <Banner
          tone={isBlocking(refusal) ? 'warning' : 'danger'}
          title={REFUSAL_COPY[refusal].title}
          onDismiss={isBlocking(refusal) ? undefined : () => setRefusal(null)}
        >
          {REFUSAL_COPY[refusal].body}
        </Banner>
      ) : null}

      <form
        className="flex flex-col gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <TextArea
          label="Your question"
          rows={3}
          maxLength={MAX_MESSAGE}
          value={draft}
          disabled={blocked}
          placeholder={PLACEHOLDER[mode]}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              submit();
            }
          }}
          hint={`${draft.length}/${MAX_MESSAGE} · Press Enter to send, Shift+Enter for a new line`}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
            {last ? (
              <span>
                {last.remainingToday === 0
                  ? 'No messages left today'
                  : `${plural(last.remainingToday)} left today`}
              </span>
            ) : null}
            {last?.providerMode === 'mock' ? (
              <Badge>Practice mode: answers are sample replies</Badge>
            ) : null}
          </div>
          <Button
            type="submit"
            icon={Send}
            loading={send.isPending}
            disabled={!text || blocked || needsQuestion}
          >
            Send
          </Button>
        </div>
        <p className={cn('text-xs text-muted')}>
          Never share your full name, address or passwords. The tutor doesn’t remember chats after
          you leave.
        </p>
      </form>
    </Page>
  );
}

function plural(n: number): string {
  return `${n} ${n === 1 ? 'message' : 'messages'}`;
}
