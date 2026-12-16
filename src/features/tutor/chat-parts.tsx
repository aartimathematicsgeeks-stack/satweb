'use client';

import { Bot, Send } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { Badge, Banner, Button, StudentAvatar, TextArea } from '@/components/ui';
import { RichText } from '@/features/content/rich-text';
import { useStudent } from '@/features/student/use-student';
import { cn } from '@/lib/cn';
import { MAX_MESSAGE, REFUSAL_COPY, isBlocking } from './chat';
import type { TutorChat } from './use-tutor-chat';

function TutorAvatar({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-primary-soft',
        size === 'sm' ? 'size-8' : 'size-9',
      )}
    >
      <Bot className={size === 'sm' ? 'size-4 text-primary' : 'size-5 text-primary'} aria-hidden />
    </span>
  );
}

/**
 * The scrolling conversation. New messages scroll this window, not the page.
 * `greeting` is the tutor's opening bubble; `footer` sits under it until the first message
 * (e.g. suggested questions).
 */
export function TutorConversation({
  chat,
  greeting,
  starters,
  className,
  compact = false,
}: {
  chat: TutorChat;
  greeting: ReactNode;
  starters?: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  const { student } = useStudent();
  const logRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = logRef.current;
    el?.scrollTo?.({ top: el.scrollHeight, behavior: 'smooth' });
  }, [chat.messages.length, chat.pending]);
  const bubble = compact ? 'px-3 py-2 text-[15px]' : 'px-4 py-3';

  return (
    <section
      ref={logRef}
      aria-label="Conversation"
      tabIndex={0}
      className={cn('flex flex-col overflow-y-auto overscroll-contain', className)}
    >
      <div
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        className={cn('flex flex-col', compact ? 'gap-3' : 'gap-4')}
      >
        {chat.messages.length === 0 ? (
          <>
            <div className="flex items-start gap-3">
              <TutorAvatar size={compact ? 'sm' : 'md'} />
              <div
                className={cn(
                  'rounded-2xl rounded-tl-sm bg-surface-muted text-ink-secondary',
                  bubble,
                )}
              >
                {greeting}
              </div>
            </div>
            {starters}
          </>
        ) : null}
        {chat.messages.map((m) =>
          m.role === 'student' ? (
            <div key={m.id} className="flex items-start justify-end gap-3">
              <p
                className={cn(
                  'max-w-[85%] rounded-2xl rounded-tr-sm bg-primary whitespace-pre-wrap text-white',
                  bubble,
                )}
              >
                <span className="sr-only">You said: </span>
                {m.text}
              </p>
              {student && !compact ? <StudentAvatar avatar={student.avatar} size={36} /> : null}
            </div>
          ) : (
            <div key={m.id} className="flex items-start gap-3">
              <TutorAvatar size={compact ? 'sm' : 'md'} />
              <div className={cn('max-w-[85%] rounded-2xl rounded-tl-sm bg-surface-muted', bubble)}>
                <span className="sr-only">Tutor said: </span>
                <RichText text={m.text} />
              </div>
            </div>
          ),
        )}
        {chat.pending ? (
          <p className="flex items-center gap-2 text-sm text-muted" role="status">
            <Bot className="size-4 animate-pulse" aria-hidden /> The tutor is thinking…
          </p>
        ) : null}
      </div>
    </section>
  );
}

/** Refusal banner, message box, quota line and privacy note. */
export function TutorComposer({
  chat,
  placeholder,
  compact = false,
}: {
  chat: TutorChat;
  placeholder: string;
  compact?: boolean;
}) {
  const { refusal, last } = chat;
  return (
    <div className="flex flex-col gap-2">
      {refusal ? (
        <Banner
          tone={isBlocking(refusal) ? 'warning' : 'danger'}
          title={REFUSAL_COPY[refusal].title}
          onDismiss={isBlocking(refusal) ? undefined : chat.dismissRefusal}
        >
          {REFUSAL_COPY[refusal].body}
        </Banner>
      ) : null}
      <form
        className="flex flex-col gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          chat.submit();
        }}
      >
        <TextArea
          label={compact ? 'Message the tutor' : 'Your question'}
          rows={compact ? 2 : 3}
          maxLength={MAX_MESSAGE}
          value={chat.draft}
          disabled={chat.blocked}
          placeholder={placeholder}
          onChange={(e) => chat.setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              chat.submit();
            }
          }}
          hint={
            compact
              ? `${chat.draft.length}/${MAX_MESSAGE} · Enter to send`
              : `${chat.draft.length}/${MAX_MESSAGE} · Press Enter to send, Shift+Enter for a new line`
          }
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
            size={compact ? 'sm' : 'md'}
            loading={chat.pending}
            disabled={!chat.draft.trim() || chat.blocked || chat.needsQuestion}
          >
            Send
          </Button>
        </div>
        <p className="text-xs text-muted">
          Never share your full name, address or passwords. The tutor doesn’t remember chats after
          you leave.
        </p>
      </form>
    </div>
  );
}

function plural(n: number): string {
  return `${n} ${n === 1 ? 'message' : 'messages'}`;
}
