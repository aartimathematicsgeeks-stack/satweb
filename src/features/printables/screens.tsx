'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import type { Difficulty } from '@/shared/constants';
import { EmptyState, Segmented, type SelectOption } from '@/components/ui';
import { useRouteParam } from '@/features/student/route-params';
import { readCount, readDifficulty, readSeed, readWorksheetQuery, newSeed } from './params';
import {
  useChildExamPaper,
  useChildWorksheet,
  useStudentExamPaper,
  useStudentWorksheet,
} from './hooks';
import { PrintScreen } from './print-screen';

/** Replaces some search params (null removes) without adding a history entry. */
function useSearchUpdater() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  return (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) next.delete(k);
      else next.set(k, v);
    }
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };
}

const COUNT_OPTIONS: SelectOption<string>[] = ['10', '15', '20', '30', '40'].map((v) => ({
  value: v,
  label: v,
}));
type DifficultyChoice = Difficulty | 'MIX';
const DIFFICULTY_OPTIONS: SelectOption<DifficultyChoice>[] = [
  { value: 'MIX', label: 'Mixed' },
  { value: 'EASY', label: 'Easy' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'HARD', label: 'Hard' },
  { value: 'CHALLENGE', label: 'Challenge' },
];

function WorksheetControls() {
  const params = useSearchParams();
  const update = useSearchUpdater();
  const count = String(readCount(params));
  const options = COUNT_OPTIONS.some((o) => o.value === count)
    ? COUNT_OPTIONS
    : [...COUNT_OPTIONS, { value: count, label: count }].sort(
        (a, b) => Number(a.value) - Number(b.value),
      );
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-bold">Questions</span>
        <div className="overflow-x-auto">
          <Segmented
            label="Number of questions"
            options={options}
            value={count}
            onChange={(v) => update({ count: v })}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-bold">Difficulty</span>
        <div className="overflow-x-auto">
          <Segmented
            label="Difficulty"
            options={DIFFICULTY_OPTIONS}
            value={readDifficulty(params) ?? 'MIX'}
            onChange={(v) => update({ difficulty: v === 'MIX' ? null : v })}
          />
        </div>
      </div>
    </div>
  );
}

function MissingWorksheetTarget({ backHref }: { backHref: string }) {
  return (
    <EmptyState
      title="Pick a chapter or topic first"
      message={
        <a href={backHref} className="font-bold text-primary underline">
          Go back
        </a>
      }
    />
  );
}

// ------------------------------------------------------------------ student

/** /student/print/exam/[templateId] */
export function StudentExamPrintScreen() {
  const templateId = useRouteParam('templateId');
  const params = useSearchParams();
  const update = useSearchUpdater();
  const query = useStudentExamPaper(templateId, { seed: readSeed(params) });
  return (
    <PrintScreen
      query={query}
      audience="student"
      backHref={`/student/exams/${templateId}`}
      backLabel="Back to the test"
      onNewPaper={() => update({ seed: newSeed() })}
    />
  );
}

/** /student/print/worksheet?chapterId=…|topicId=…&count=…&difficulty=…&seed=…&from=<chapterId> */
export function StudentWorksheetPrintScreen() {
  const params = useSearchParams();
  const update = useSearchUpdater();
  const search = params.toString();
  const q = useMemo(() => readWorksheetQuery(new URLSearchParams(search)), [search]);
  const query = useStudentWorksheet(q);
  const chapterId = params.get('from') ?? params.get('chapterId');
  const backHref = chapterId ? `/student/chapter/${chapterId}` : '/student/learn';
  if (!q) return <MissingWorksheetTarget backHref={backHref} />;
  return (
    <PrintScreen
      query={query}
      audience="student"
      backHref={backHref}
      backLabel="Back to the chapter"
      onNewPaper={() => update({ seed: newSeed() })}
      controls={<WorksheetControls />}
    />
  );
}

// ------------------------------------------------------------------ parent

/** /parent/print/[id]/exam/[templateId] */
export function ChildExamPrintScreen({
  childId,
  templateId,
}: {
  childId: string;
  templateId: string;
}) {
  const params = useSearchParams();
  const update = useSearchUpdater();
  const query = useChildExamPaper(childId, templateId, { seed: readSeed(params) });
  return (
    <PrintScreen
      query={query}
      audience="parent"
      backHref={`/parent/children/${childId}/printables`}
      backLabel="Worksheets & papers"
      onNewPaper={() => update({ seed: newSeed() })}
    />
  );
}

/** /parent/print/[id]/worksheet?chapterId=…|topicId=…&count=…&difficulty=…&seed=… */
export function ChildWorksheetPrintScreen({ childId }: { childId: string }) {
  const params = useSearchParams();
  const update = useSearchUpdater();
  const search = params.toString();
  const q = useMemo(() => readWorksheetQuery(new URLSearchParams(search)), [search]);
  const query = useChildWorksheet(childId, q);
  const backHref = `/parent/children/${childId}/printables`;
  if (!q) return <MissingWorksheetTarget backHref={backHref} />;
  return (
    <PrintScreen
      query={query}
      audience="parent"
      backHref={backHref}
      backLabel="Worksheets & papers"
      onNewPaper={() => update({ seed: newSeed() })}
      controls={<WorksheetControls />}
    />
  );
}

// ------------------------------------------------------------------ a whole class (staff)
