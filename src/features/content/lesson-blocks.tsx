'use client';

import {
  ArrowRight,
  Bookmark,
  CircleHelp,
  Eye,
  Lightbulb,
  PenLine,
  Sparkles,
  TriangleAlert,
} from 'lucide-react';
import { useState } from 'react';
import type { AnswerRevealDto, ServedLessonBlock, StudentQuestionDto } from '@/shared/types';
import type { QuestionResponse } from '@/shared/validation';
import { Button } from '@/components/ui';
import { QuestionView } from '@/features/questions/question-view';
import { cn } from '@/lib/cn';
import { RichText } from './rich-text';

const CALLOUT = {
  tip: { cls: 'bg-info-soft', Icon: Lightbulb, ink: 'text-info-ink', title: 'Tip' },
  remember: { cls: 'bg-primary-soft', Icon: Bookmark, ink: 'text-primary', title: 'Remember' },
  warning: {
    cls: 'bg-warning-soft',
    Icon: TriangleAlert,
    ink: 'text-warning-ink',
    title: 'Watch out',
  },
  'fun-fact': {
    cls: 'bg-success-soft',
    Icon: Sparkles,
    ink: 'text-success-ink',
    title: 'Fun fact',
  },
} as const;

export interface KnowledgeCheckHandler {
  /** Server-side check returning the reveal. Omit for read-only rendering (CMS preview). */
  check?: (questionId: string, response: QuestionResponse) => Promise<AnswerRevealDto>;
}

/** Renders authored lesson blocks. Shared by the student lesson player and the CMS preview. */
export function LessonBlocks({
  blocks,
  check,
}: { blocks: ServedLessonBlock[] } & KnowledgeCheckHandler) {
  return (
    <div className="flex flex-col gap-5">
      {blocks.map((b, i) => (
        <Block key={i} block={b} check={check} />
      ))}
    </div>
  );
}

function Block({ block, check }: { block: ServedLessonBlock } & KnowledgeCheckHandler) {
  switch (block.type) {
    case 'heading':
      return <h3 className="text-xl font-bold">{block.text}</h3>;
    case 'paragraph':
      return <RichText text={block.text} />;
    case 'math':
      return <RichText text={`$$${block.latex}$$`} className="text-center" />;
    case 'image':
      return (
        <figure className="flex flex-col gap-2">
          {}
          <img
            src={block.url}
            alt={block.alt}
            className="max-h-80 w-full rounded-2xl bg-surface object-contain"
          />
          {block.caption ? (
            <figcaption className="text-center text-sm text-muted">{block.caption}</figcaption>
          ) : null}
        </figure>
      );
    case 'callout': {
      const c = CALLOUT[block.variant];
      return (
        <aside className={cn('flex flex-col gap-2 rounded-2xl p-5', c.cls)}>
          <p
            className={cn(
              'flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase',
              c.ink,
            )}
          >
            <c.Icon className="size-4" aria-hidden />
            {c.title}
          </p>
          <RichText text={block.text} />
        </aside>
      );
    }
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul';
      return (
        <List
          className={cn(
            'flex flex-col gap-2 pl-6',
            block.ordered ? 'list-decimal' : 'list-disc',
            'marker:font-bold marker:text-primary',
          )}
        >
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case 'table':
      return (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-80 border-collapse text-left">
            <thead className="bg-primary-soft">
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i} scope="col" className="border-b border-border p-3 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((r, ri) => (
                <tr key={ri} className="odd:bg-surface even:bg-background">
                  {r.map((cell, ci) => (
                    <td key={ci} className="border-b border-border p-3 align-top">
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'example':
      return <WorkedExample block={block} />;
    case 'reveal':
      return <Reveal prompt={block.prompt} reveal={block.reveal} />;
    case 'question':
      return block.question ? <KnowledgeCheck question={block.question} check={check} /> : null;
    case 'divider':
      return <hr className="border-border" />;
  }
}

function WorkedExample({ block }: { block: Extract<ServedLessonBlock, { type: 'example' }> }) {
  const [shown, setShown] = useState(1);
  const done = shown > block.steps.length;
  return (
    <section className="flex flex-col gap-4 rounded-2xl border-[1.5px] border-primary-border bg-surface p-5">
      <p className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-primary uppercase">
        <PenLine className="size-4" aria-hidden />
        Worked example · {block.title}
      </p>
      <RichText text={block.problem} className="font-bold" />
      <ol className="flex flex-col gap-3" aria-live="polite">
        {block.steps.slice(0, shown).map((s, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
              {i + 1}
            </span>
            <RichText text={s} className="flex-1" />
          </li>
        ))}
      </ol>
      {done ? (
        <div className="flex flex-col gap-1 rounded-xl bg-success-soft p-4">
          <p className="text-xs font-bold tracking-widest text-success-ink uppercase">Answer</p>
          <RichText text={block.answer} className="font-bold" />
        </div>
      ) : (
        <Button
          variant="secondary"
          size="sm"
          iconRight={ArrowRight}
          onClick={() => setShown((n) => n + 1)}
          className="self-start"
        >
          {shown < block.steps.length ? 'Next step' : 'Show answer'}
        </Button>
      )}
    </section>
  );
}

function Reveal({ prompt, reveal }: { prompt: string; reveal: string }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="flex flex-col gap-3 rounded-2xl bg-surface-muted p-5">
      <RichText text={prompt} className="font-bold" />
      {open ? (
        <RichText text={reveal} />
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex cursor-pointer items-center gap-2 self-start text-sm font-bold text-primary"
        >
          <Eye className="size-4" aria-hidden />
          Think first, then tap to reveal
        </button>
      )}
    </section>
  );
}

function KnowledgeCheck({
  question,
  check,
}: { question: StudentQuestionDto } & KnowledgeCheckHandler) {
  const [response, setResponse] = useState<QuestionResponse | null>(null);
  const [reveal, setReveal] = useState<AnswerRevealDto | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <section className="flex flex-col gap-4 rounded-2xl border-[1.5px] border-warning bg-surface p-5">
      <p className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-warning-ink uppercase">
        <CircleHelp className="size-4" aria-hidden />
        Quick check
      </p>
      <QuestionView
        question={question}
        response={response}
        onChange={reveal || !check ? undefined : setResponse}
        reveal={reveal}
        showMeta={false}
      />
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger-ink">
          {error}
        </p>
      ) : null}
      {check && !reveal ? (
        <Button
          className="self-start"
          disabled={!response}
          loading={busy}
          onClick={async () => {
            if (!response) return;
            setBusy(true);
            setError(null);
            try {
              setReveal(await check(question.questionId, response));
            } catch (e) {
              setError(e instanceof Error ? e.message : 'Could not check your answer');
            } finally {
              setBusy(false);
            }
          }}
        >
          Check answer
        </Button>
      ) : null}
    </section>
  );
}
