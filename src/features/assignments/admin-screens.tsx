'use client';

import { Ban, ClipboardList, FileDown, Plus } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState, type FormEvent } from 'react';
import {
  ASSIGNMENT_LIMITS,
  DIFFICULTIES,
  type AssignmentKind,
  type AssignmentSelection,
  type Difficulty,
} from '@/shared/constants';
import type { AssignmentOptions, AssignmentStaffItem } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  ButtonLink,
  Card,
  ConfirmDialog,
  EmptyState,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
  Segmented,
  Select,
  TextField,
} from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { PrintScreen } from '@/features/printables/print-screen';
import { KIND_LABEL, minutes, SELECTION_LABEL, STATUS_TONE, statusLabel } from './format';
import {
  useAssignmentOptions,
  useAssignmentPaper,
  useCancelAssignment,
  useCreateAssignment,
  useStaffStudentAssignments,
  useTeacherAssignment,
  useTeacherAssignments,
} from './hooks';
import { Leaderboard } from './leaderboard';
import { StudentPicker } from './student-picker';
import { AssignmentFacts, ChildAssignmentsView } from './views';

type Filter = 'current' | 'past' | 'all';
const FILTERS: { value: Filter; label: string }[] = [
  { value: 'current', label: 'Open & upcoming' },
  { value: 'past', label: 'Past' },
  { value: 'all', label: 'All' },
];

// ---------------------------------------------------------------- list
/** /admin/assignments: everything teachers have set, newest first. */
export function AssignmentsAdminScreen() {
  const [filter, setFilter] = useState<Filter>('current');
  const list = useTeacherAssignments({ status: filter });
  return (
    <Page>
      <PageHeader
        eyebrow="Teaching"
        title="Assignments"
        subtitle="Set a timed practice or mock test for the students you choose. Each gets one attempt between the start and the end, their parents get an email, and results are ranked on a leaderboard."
        actions={
          <ButtonLink href="/admin/assignments/new" icon={Plus}>
            New assignment
          </ButtonLink>
        }
      />
      <Segmented<Filter> label="Show" value={filter} onChange={setFilter} options={FILTERS} />
      {list.isError ? (
        <ErrorState
          error={new Error(errorMessage(list.error))}
          onRetry={() => void list.refetch()}
        />
      ) : !list.data ? (
        <LoadingState label="Loading assignments…" />
      ) : list.data.length ? (
        <ul className="flex flex-col gap-3">
          {list.data.map((a) => (
            <AdminItem key={a.id} a={a} />
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={ClipboardList}
          title={filter === 'past' ? 'No past assignments' : 'Nothing open right now'}
          message="Set a timed practice from a subject, chapter or skill, or a full mock test."
          action={
            <ButtonLink href="/admin/assignments/new" icon={Plus}>
              New assignment
            </ButtonLink>
          }
        />
      )}
    </Page>
  );
}

function AdminItem({ a }: { a: AssignmentStaffItem }) {
  return (
    <Card as="li" className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="primary">{KIND_LABEL[a.kind]}</Badge>
          <Badge tone={STATUS_TONE[a.status]}>{statusLabel(a)}</Badge>
          {a.selection === 'FIXED' ? <Badge>Same questions</Badge> : <Badge>Random</Badge>}
        </div>
        <Link
          href={`/admin/assignments/${a.id}`}
          className="text-lg font-extrabold hover:underline"
        >
          {a.title}
        </Link>
        <p className="text-sm text-muted">
          {a.scope} · {a.totalQuestions} questions · {minutes(a.durationMinutes)}
          {a.createdBy ? ` · set by ${a.createdBy}` : ''}
        </p>
      </div>
      <div className="text-right text-sm">
        <p className="font-extrabold tabular-nums">
          {a.counts.submitted} / {a.counts.eligible} submitted
        </p>
        {a.status === 'CLOSED' ? (
          <p className="text-danger-ink tabular-nums">{a.counts.absent} absent</p>
        ) : null}
      </div>
    </Card>
  );
}

// ---------------------------------------------------------------- create
const pad = (n: number) => String(n).padStart(2, '0');
/** A Date as a datetime-local value, in the browser's time zone. */
function localInput(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const DIFFICULTY_OPTIONS = [
  { value: '', label: 'Mixed (any difficulty)' },
  ...DIFFICULTIES.map((d) => ({ value: d, label: d.charAt(0) + d.slice(1).toLowerCase() })),
];

/** /admin/assignments/new */
export function NewAssignmentScreen() {
  const options = useAssignmentOptions();
  return (
    <Page width="reading">
      <Link href="/admin/assignments" className="font-bold text-primary hover:underline">
        ← Assignments
      </Link>
      <PageHeader
        title="New assignment"
        subtitle="Each student you choose can take it once. Their parents get an email when you set it."
      />
      {options.isError ? (
        <ErrorState
          error={new Error(errorMessage(options.error))}
          onRetry={() => void options.refetch()}
        />
      ) : options.data ? (
        <AssignmentForm options={options.data} />
      ) : (
        <LoadingState label="Loading subjects and mock tests…" />
      )}
    </Page>
  );
}

function AssignmentForm({ options }: { options: AssignmentOptions }) {
  const router = useRouter();
  const create = useCreateAssignment();
  const [kind, setKind] = useState<AssignmentKind>('PRACTICE');
  const [selection, setSelection] = useState<AssignmentSelection>('FIXED');
  const [gradeId, setGradeId] = useState(options.grades[0]?.id ?? '');
  const grade = options.grades.find((g) => g.id === gradeId);
  const classStudents = options.students.filter((s) => s.gradeId === gradeId);
  const [picked, setPicked] = useState<Set<string>>(() => new Set(classStudents.map((s) => s.id)));
  const studentIds = classStudents.filter((s) => picked.has(s.id)).map((s) => s.id);
  const [subjectId, setSubjectId] = useState(grade?.subjects[0]?.id ?? '');
  const subject = grade?.subjects.find((s) => s.id === subjectId);
  const [chapterId, setChapterId] = useState('');
  const chapter = subject?.chapters.find((c) => c.id === chapterId);
  const [topicId, setTopicId] = useState('');
  const topic = chapter?.topics.find((t) => t.id === topicId);
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('');
  const [count, setCount] = useState('20');
  const [duration, setDuration] = useState('30');
  const mocks = options.mocks.filter((m) => !gradeId || m.gradeId === gradeId);
  const [templateId, setTemplateId] = useState(mocks[0]?.id ?? '');
  const mock = mocks.find((m) => m.id === templateId);
  const [title, setTitle] = useState('');
  const now = useMemo(() => {
    const d = new Date();
    d.setSeconds(0, 0); // open from now
    return d;
  }, []);
  const [startsAt, setStartsAt] = useState(localInput(now));
  const [endsAt, setEndsAt] = useState(localInput(new Date(now.getTime() + 7 * 86_400_000)));

  const available = topic?.questionCount ?? chapter?.questionCount ?? subject?.questionCount ?? 0;
  const scopeName = topic?.title ?? chapter?.title ?? subject?.name ?? '';
  const suggested =
    kind === 'MOCK' ? (mock?.title ?? 'Mock test') : scopeName ? `${scopeName} timed practice` : '';

  const submit = (e: FormEvent) => {
    e.preventDefault();
    create.mutate(
      {
        title: (title || suggested).trim(),
        kind,
        selection,
        startsAt: new Date(startsAt),
        endsAt: new Date(endsAt),
        studentIds,
        ...(kind === 'MOCK'
          ? { templateId }
          : {
              gradeId,
              subjectId,
              chapterId: chapterId || undefined,
              topicId: topicId || undefined,
              difficulty: difficulty || undefined,
              questionCount: Number(count),
              durationMinutes: Number(duration),
            }),
      },
      { onSuccess: (a) => router.push(`/admin/assignments/${a.id}`) },
    );
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <Card className="flex flex-col gap-4">
        <Segmented<AssignmentKind>
          label="Type"
          value={kind}
          onChange={setKind}
          options={[
            { value: 'PRACTICE', label: 'Practice' },
            { value: 'MOCK', label: 'Mock test' },
          ]}
        />
        {options.grades.length > 1 ? (
          <Select
            label="Class"
            value={gradeId}
            onChange={(e) => {
              setGradeId(e.target.value);
              setPicked(
                new Set(
                  options.students.filter((s) => s.gradeId === e.target.value).map((s) => s.id),
                ),
              );
              setSubjectId('');
              setChapterId('');
              setTopicId('');
            }}
            options={options.grades.map((g) => ({ value: g.id, label: g.name }))}
          />
        ) : null}

        {kind === 'PRACTICE' ? (
          <>
            <Select
              label="Subject"
              value={subjectId}
              onChange={(e) => {
                setSubjectId(e.target.value);
                setChapterId('');
                setTopicId('');
              }}
              options={(grade?.subjects ?? []).map((s) => ({
                value: s.id,
                label: `${s.name} (${s.questionCount} questions)`,
              }))}
            />
            <Select
              label="Chapter"
              value={chapterId}
              onChange={(e) => {
                setChapterId(e.target.value);
                setTopicId('');
              }}
              options={[
                { value: '', label: 'Whole subject' },
                ...(subject?.chapters ?? []).map((c) => ({
                  value: c.id,
                  label: `${c.title} (${c.questionCount})`,
                })),
              ]}
            />
            {chapter ? (
              <Select
                label="Skill"
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                options={[
                  { value: '', label: 'Whole chapter' },
                  ...chapter.topics.map((t) => ({
                    value: t.id,
                    label: `${t.title} (${t.questionCount})`,
                  })),
                ]}
              />
            ) : null}
            <Select
              label="Difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty | '')}
              options={DIFFICULTY_OPTIONS}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Number of questions"
                type="number"
                min={ASSIGNMENT_LIMITS.minQuestions}
                max={Math.min(
                  ASSIGNMENT_LIMITS.maxQuestions,
                  available || ASSIGNMENT_LIMITS.maxQuestions,
                )}
                value={count}
                onChange={(e) => setCount(e.target.value)}
                hint={`${available} available in this scope${difficulty ? ' (fewer at one difficulty)' : ''}`}
                required
              />
              <TextField
                label="Time allowed (minutes)"
                type="number"
                min={ASSIGNMENT_LIMITS.minMinutes}
                max={ASSIGNMENT_LIMITS.maxMinutes}
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                required
              />
            </div>
          </>
        ) : mocks.length ? (
          <Select
            label="Mock test"
            value={templateId}
            onChange={(e) => setTemplateId(e.target.value)}
            options={mocks.map((m) => ({
              value: m.id,
              label: `${m.title} (${m.totalQuestions} questions, ${minutes(m.durationMinutes)})`,
            }))}
            hint="The time allowed is the mock test's own."
          />
        ) : (
          <Banner tone="warning">There are no published mock tests yet.</Banner>
        )}
      </Card>

      <Card className="flex flex-col gap-4">
        <Segmented<AssignmentSelection>
          label="Questions"
          value={selection}
          onChange={setSelection}
          options={[
            { value: 'FIXED', label: 'Fixed' },
            { value: 'RANDOM', label: 'Random' },
          ]}
        />
        <p className="text-sm text-muted">
          {selection === 'FIXED'
            ? `${SELECTION_LABEL.FIXED}, in the same order. You can download them as a PDF without names.`
            : `${SELECTION_LABEL.RANDOM}, drawn by the same rules.`}
        </p>
      </Card>

      <Card className="flex flex-col gap-4">
        <TextField
          label="Title"
          value={title}
          placeholder={suggested}
          onChange={(e) => setTitle(e.target.value)}
          hint="Students and parents see this. Leave blank to use the suggestion."
          maxLength={120}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Opens"
            type="datetime-local"
            value={startsAt}
            onChange={(e) => setStartsAt(e.target.value)}
            required
          />
          <TextField
            label="Closes"
            type="datetime-local"
            value={endsAt}
            onChange={(e) => setEndsAt(e.target.value)}
            hint="Students who haven't taken it by then are marked absent."
            required
          />
        </div>
      </Card>

      <Card>
        <StudentPicker
          students={classStudents}
          selected={picked}
          onChange={setPicked}
          error={studentIds.length ? undefined : 'Choose at least one student.'}
        />
      </Card>

      {create.error ? (
        <Banner tone="danger" title="We couldn’t set this assignment">
          {errorMessage(create.error)}
        </Banner>
      ) : null}
      <div className="flex justify-end">
        <Button
          type="submit"
          size="lg"
          loading={create.isPending}
          disabled={!studentIds.length || (kind === 'MOCK' ? !templateId : !subjectId)}
        >
          Set for {studentIds.length} {studentIds.length === 1 ? 'student' : 'students'}
        </Button>
      </div>
    </form>
  );
}

// ---------------------------------------------------------------- detail
/** /admin/assignments/[id]: the facts, the class's progress and the leaderboard. */
export function AssignmentAdminScreen({ id }: { id: string }) {
  const query = useTeacherAssignment(id);
  const cancel = useCancelAssignment();
  const [confirm, setConfirm] = useState(false);
  if (query.isError)
    return (
      <Page>
        <ErrorState
          error={new Error(errorMessage(query.error))}
          onRetry={() => void query.refetch()}
        />
      </Page>
    );
  if (!query.data) return <LoadingState label="Loading assignment…" />;
  const a = query.data;
  const live = a.status === 'OPEN' || a.status === 'UPCOMING';
  return (
    <Page width="wide">
      <Link href="/admin/assignments" className="font-bold text-primary hover:underline">
        ← Assignments
      </Link>
      <AssignmentFacts
        a={a}
        showCounts
        actions={
          <>
            {a.selection === 'FIXED' ? (
              <ButtonLink
                href={`/admin/assignments/${a.id}/print`}
                variant="secondary"
                icon={FileDown}
              >
                Download PDF
              </ButtonLink>
            ) : null}
            {live ? (
              <Button variant="ghost" icon={Ban} onClick={() => setConfirm(true)}>
                Cancel assignment
              </Button>
            ) : null}
          </>
        }
      />
      {a.createdBy ? <p className="-mt-4 text-sm text-muted">Set by {a.createdBy}</p> : null}
      {a.status === 'CANCELLED' ? (
        <Banner tone="warning">
          Cancelled. Students and parents no longer see it; results so far are kept here.
        </Banner>
      ) : null}
      <Leaderboard
        rows={a.leaderboard}
        provisional={a.provisional}
        nameHref={(r) => (r.studentId ? `/admin/students/${r.studentId}` : null)}
        resultHref={(r) =>
          r.studentId && r.attemptId && r.score !== null
            ? `/admin/students/${r.studentId}/exams/${r.attemptId}`
            : null
        }
      />
      <ConfirmDialog
        open={confirm}
        title="Cancel this assignment?"
        message="Students won't be able to start it, and it disappears for students and parents. Attempts already made stay on record here."
        confirmLabel="Cancel assignment"
        tone="danger"
        loading={cancel.isPending}
        onCancel={() => setConfirm(false)}
        onConfirm={() => cancel.mutate(a.id, { onSuccess: () => setConfirm(false) })}
      />
    </Page>
  );
}

/** /admin/assignments/[id]/print: the class paper of a FIXED assignment (no names). */
export function AssignmentPrintScreen({ id }: { id: string }) {
  const query = useAssignmentPaper(id);
  return (
    <PrintScreen
      query={query}
      audience="teacher"
      backHref={`/admin/assignments/${id}`}
      backLabel="Back to the assignment"
    />
  );
}

// ---------------------------------------------------------------- staff student tab
/** Admin → Students → a child → Assignments & rank. */
export function StaffStudentAssignments({ studentId }: { studentId: string }) {
  const query = useStaffStudentAssignments(studentId);
  if (query.isError)
    return (
      <ErrorState
        error={new Error(errorMessage(query.error))}
        onRetry={() => void query.refetch()}
      />
    );
  if (!query.data) return <LoadingState label="Loading assignments…" />;
  return (
    <ChildAssignmentsView
      data={query.data}
      hrefFor={(i) => `/admin/assignments/${i.id}`}
      emptyMessage="No assignments have been set for this student's class yet."
    />
  );
}
