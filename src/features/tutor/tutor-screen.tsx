'use client';

import { Lightbulb, MessageCircleQuestion, RotateCcw, Sparkles, X } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Badge, Banner, Button, Chip, Page, PageHeader } from '@/components/ui';
import { useStudent } from '@/features/student/use-student';
import { parseMode, uuidOrUndefined, type TutorMode } from './chat';
import { TutorComposer, TutorConversation } from './chat-parts';
import { useTutorChat, type TutorContext } from './use-tutor-chat';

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

function contextFrom(params: URLSearchParams): TutorContext {
  return {
    questionId: uuidOrUndefined(params.get('questionId')),
    topicId: uuidOrUndefined(params.get('topicId')),
    practiceSessionId: uuidOrUndefined(params.get('sessionId')),
  };
}

export function TutorScreen() {
  const params = useSearchParams();
  const { student } = useStudent();
  const [mode, setMode] = useState<TutorMode>(() => parseMode(params.get('mode')));
  const [context, setContext] = useState<TutorContext>(() => contextFrom(params));
  const chat = useTutorChat({ mode, context });

  // Opening the tutor from another question (new query params) starts a fresh context.
  const paramKey = params.toString();
  const lastParamKey = useRef(paramKey);
  const { reset } = chat;
  useEffect(() => {
    if (lastParamKey.current === paramKey) return;
    lastParamKey.current = paramKey;
    setMode(parseMode(params.get('mode')));
    setContext(contextFrom(params));
    reset();
  }, [paramKey, params, reset]);

  const hasContext = !!(context.questionId || context.topicId);

  return (
    <Page width="reading">
      <PageHeader
        eyebrow="Study helper"
        title="Ask the tutor"
        subtitle="Your SAT study partner. I’ll help you reason it through, not hand over answers."
        actions={
          chat.messages.length ? (
            <Button variant="secondary" size="sm" icon={RotateCcw} onClick={chat.reset}>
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
        {chat.needsQuestion ? (
          <Banner tone="info" title="Pick a question first">
            To ask why an answer was wrong, open a practice question you got wrong and tap “Ask the
            tutor why”.
          </Banner>
        ) : null}
      </div>

      {/* A window sized to the screen: what's left of the viewport, between 18rem and 42rem.
          The conversation scrolls inside it, so the message box below stays in view. */}
      <TutorConversation
        chat={chat}
        className="h-[max(18rem,calc(100dvh-26rem))] max-h-[42rem] rounded-card border border-border bg-surface p-4 sm:p-6"
        greeting={
          <p>
            Hi{student ? ` ${student.displayName.split(' ')[0]}` : ''}! Ask me about an SAT skill
            you’re working on. I’ll explain it step by step and give you hints so you can solve it
            yourself.
          </p>
        }
      />

      <TutorComposer chat={chat} placeholder={PLACEHOLDER[mode]} />
    </Page>
  );
}
