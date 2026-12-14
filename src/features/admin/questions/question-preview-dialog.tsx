'use client';

import { Eye, Lightbulb, RefreshCw, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { QuestionResponse } from '@/shared/validation';
import { Banner, Button, Dialog, ErrorState, LoadingState } from '@/components/ui';
import { RichText } from '@/features/content/rich-text';
import { QuestionView } from '@/features/questions/question-view';
import { useQuestionPreview } from '../hooks/use-content';

/** Student preview of the saved working copy: answer interactively, then reveal the key and explanation. */
export function QuestionPreviewDialog({
  id,
  open,
  onClose,
  dirty,
}: {
  id: string;
  open: boolean;
  onClose: () => void;
  dirty: boolean;
}) {
  const preview = useQuestionPreview(id, open);
  const [response, setResponse] = useState<QuestionResponse | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [hint, setHint] = useState(false);
  const restart = () => {
    setResponse(null);
    setRevealed(false);
    setHint(false);
  };
  const close = () => {
    restart();
    onClose();
  };
  const data = preview.data;
  return (
    <Dialog open={open} onClose={close} title="Student preview" size="lg">
      {dirty ? (
        <Banner tone="warning">
          You have unsaved changes. The preview shows the last saved version.
        </Banner>
      ) : null}
      {preview.isLoading ? (
        <LoadingState label="Rendering preview…" />
      ) : preview.error || !data ? (
        <ErrorState
          error={preview.error ?? new Error('No preview available')}
          onRetry={() => void preview.refetch()}
        />
      ) : (
        <div className="mx-auto flex w-full max-w-xl flex-col gap-4 rounded-3xl border border-border bg-background p-5">
          <QuestionView
            question={data.question}
            response={response}
            onChange={revealed ? undefined : setResponse}
            reveal={revealed ? data.reveal : null}
          />
          {hint && data.hint && !revealed ? (
            <div className="flex gap-2 rounded-xl bg-warning-soft p-3 text-sm">
              <Lightbulb className="size-4 shrink-0 text-warning-ink" aria-hidden />
              <RichText text={data.hint} variant="small" />
            </div>
          ) : null}
          {revealed ? (
            <div className="flex flex-col gap-2 rounded-xl bg-info-soft p-4">
              <p className="text-xs font-bold tracking-widest text-info-ink uppercase">
                Explanation
              </p>
              <RichText text={data.reveal.explanation} />
              {data.reveal.explanationAssets.map((a) => (
                <img
                  key={a.url}
                  src={a.url}
                  alt={a.alt}
                  className="max-h-60 rounded-xl bg-surface object-contain"
                />
              ))}
            </div>
          ) : null}
        </div>
      )}
      {data ? (
        <div className="flex flex-wrap justify-end gap-2">
          {data.hint && !revealed ? (
            <Button variant="ghost" icon={Lightbulb} disabled={hint} onClick={() => setHint(true)}>
              Show hint
            </Button>
          ) : null}
          <Button
            variant="secondary"
            icon={RefreshCw}
            onClick={() => void preview.refetch()}
            loading={preview.isFetching}
          >
            Reload
          </Button>
          {revealed ? (
            <Button variant="secondary" icon={RotateCcw} onClick={restart}>
              Try again
            </Button>
          ) : (
            <Button icon={Eye} onClick={() => setRevealed(true)}>
              Reveal answer
            </Button>
          )}
        </div>
      ) : null}
    </Dialog>
  );
}
