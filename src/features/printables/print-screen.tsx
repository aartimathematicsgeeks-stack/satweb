'use client';

import type { UseQueryResult } from '@tanstack/react-query';
import { ArrowLeft, Printer, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import type { PrintablePaperDto } from '@/shared/types';
import { Banner, Button, ButtonLink, Checkbox, ErrorState, LoadingState } from '@/components/ui';
import { AskParent } from '@/features/student/components';
import { classifyError } from '@/features/student/errors';
import { ApiError, errorMessage } from '@/lib/api';
import { FREE_TIER, WORKSHEET_DAILY_LIMIT } from '@/shared/constants';
import { brand } from '@/lib/config';
import { PrintablePaper } from './printable-paper';

export const SAVE_AS_PDF_HINT = 'Choose ‘Save as PDF’ as the destination';

/** Teachers print one paper for the whole class (no child's name on it). */
type Audience = 'student' | 'parent' | 'teacher';

export interface PrintScreenProps {
  query: UseQueryResult<PrintablePaperDto>;
  audience: Audience;
  backHref: string;
  backLabel: string;
  /** Generates a different paper (new seed). */
  onNewPaper?: () => void;
  /** Extra screen-only controls (e.g. worksheet length and difficulty). */
  controls?: ReactNode;
}

/**
 * Chrome-free print page: a screen-only toolbar (hidden when printing) above an A4 sheet.
 * "Download PDF" opens the browser print dialog, where "Save as PDF" produces the file.
 */
export function PrintScreen({
  query,
  audience,
  backHref,
  backLabel,
  onNewPaper,
  controls,
}: PrintScreenProps) {
  // Parents usually want the answer key; students and a teacher's class copy start clean.
  const [answers, setAnswers] = useState(audience === 'parent');
  const [explanations, setExplanations] = useState(false);
  const paper = query.data;

  // The document title becomes the suggested PDF file name.
  useEffect(() => {
    if (!paper) return;
    const previous = document.title;
    const who = paper.studentName ? `${paper.studentName} · ` : '';
    document.title = `${who}${paper.title} (${paper.seed}) · ${brand.productName}`;
    return () => {
      document.title = previous;
    };
  }, [paper]);

  return (
    <div className="min-h-dvh bg-surface-muted pb-10 print:bg-white print:pb-0">
      <div className="mx-auto flex w-full max-w-[210mm] flex-col gap-4 px-4 py-5 print:hidden">
        <Link
          href={backHref}
          className="inline-flex min-h-11 w-fit items-center gap-1.5 font-bold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden /> {backLabel}
        </Link>
        {paper ? (
          <div className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col">
                <p className="font-extrabold">Download as PDF</p>
                <p className="text-sm text-muted">{SAVE_AS_PDF_HINT} in the print window.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {onNewPaper ? (
                  <Button variant="secondary" icon={RefreshCw} onClick={onNewPaper}>
                    New paper
                  </Button>
                ) : null}
                <Button icon={Printer} onClick={() => window.print()}>
                  Download PDF
                </Button>
              </div>
            </div>
            {controls}
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <Checkbox checked={answers} onChange={setAnswers} label="Include answer key" />
              <Checkbox
                checked={explanations}
                onChange={setExplanations}
                disabled={!answers}
                label="Include explanations"
              />
            </div>
            {audience === 'teacher' ? (
              <p className="text-xs text-muted">
                Every student gets exactly these questions online. The paper has no name on it.
              </p>
            ) : (
              <p className="text-xs text-muted">
                Paper code <span className="font-bold">{paper.seed}</span>. Open this page again
                with the same code to reprint exactly this paper.
              </p>
            )}
          </div>
        ) : null}
      </div>

      {query.isPending ? (
        <LoadingState label="Preparing your paper…" />
      ) : query.isError ? (
        <div className="mx-auto max-w-[210mm] px-4">
          <PrintError
            error={query.error}
            audience={audience}
            onRetry={() => void query.refetch()}
          />
        </div>
      ) : paper ? (
        <div className="px-2 sm:px-4 print:p-0">
          <div className="printable-sheet">
            <PrintablePaper
              paper={paper}
              includeAnswers={answers}
              includeExplanations={answers && explanations}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** The free plan's daily worksheet allowance is used up (not a paid-only paper). */
function isWorksheetLimit(error: unknown): boolean {
  return (
    error instanceof ApiError &&
    (error.details as { feature?: string } | undefined)?.feature === WORKSHEET_DAILY_LIMIT
  );
}

function PrintError({
  error,
  audience,
  onRetry,
}: {
  error: unknown;
  audience: Audience;
  onRetry: () => void;
}) {
  const kind = classifyError(error);
  if (kind === 'entitlement' && isWorksheetLimit(error))
    return audience === 'student' ? (
      <AskParent what="more downloads today" />
    ) : (
      <Banner
        tone="info"
        title={`You’ve used today’s ${FREE_TIER.worksheetsPerDay} free downloads`}
        action={
          <ButtonLink href="/parent/billing" size="sm">
            Get Premium
          </ButtonLink>
        }
      >
        The free plan includes {FREE_TIER.worksheetsPerDay} downloads a day: worksheets or mock test
        papers. Premium gives you unlimited worksheets and the full mock-paper library. You can
        still open today’s downloads again, or come back tomorrow.
      </Banner>
    );
  if (kind === 'entitlement')
    return audience === 'student' ? (
      <AskParent what="this paper" />
    ) : (
      <Banner
        tone="info"
        title="This paper is part of the paid plan"
        action={
          <ButtonLink href="/parent/billing" size="sm">
            See plans
          </ButtonLink>
        }
      >
        Free mock tests can always be downloaded.
      </Banner>
    );
  if (kind === 'conflict')
    return (
      <Banner tone="warning" title="We can’t make this paper yet">
        {errorMessage(error)}
      </Banner>
    );
  return (
    <ErrorState
      error={new Error(errorMessage(error))}
      title="We couldn’t prepare this paper"
      onRetry={kind === 'not-found' ? undefined : onRetry}
    />
  );
}
