'use client';

import { ArrowLeft, Eye, Save } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  DIFFICULTIES,
  Permission,
  QUESTION_FORMATS,
  QUESTION_SOURCES,
  QUESTION_TYPE_LABELS,
  QUESTION_TYPES,
  type QuestionType,
} from '@/shared/constants';
import type { AdminQuestionDetail } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  ErrorState,
  LoadingState,
  Page,
  Select,
  TextArea,
  TextField,
} from '@/components/ui';
import { RichText } from '@/features/content/rich-text';
import { errorMessage, fieldErrors } from '@/lib/api';
import { cn } from '@/lib/cn';
import { AcademicPicker } from '../components/academic-picker';
import {
  CheckList,
  FlashBanner,
  FormSection,
  Meta,
  ProblemList,
  StickyBar,
  TagInput,
  numOrNull,
} from '../components/admin-ui';
import { ReviewTrail } from '../components/review-trail';
import { StatusBadge } from '../components/status-badge';
import { WorkflowActions } from '../components/workflow-actions';
import { useCatalog } from '../hooks/use-academics';
import { useCan } from '../hooks/use-can';
import { useQuestion, useQuestionMutations, useQuestionReviews } from '../hooks/use-content';
import {
  useFlash,
  useResetOnHide,
  useSaveShortcut,
  useUnsavedChanges,
  type Flash,
} from '../hooks/use-editor-guards';
import {
  DIFFICULTY_LABELS,
  FORMAT_LABELS,
  SOURCE_LABELS,
  STATUS_META,
  enumOptions,
  formatDateTime,
} from '../lib/format';
import {
  defaultQuestionForm,
  fieldForPath,
  normalizeOptionsForType,
  questionFormFromDetail,
  usesOptions,
  validateQuestionForm,
  type QuestionFieldKey,
  type QuestionFormValues,
} from '../lib/question-form';
import { AnswerEditor } from './answer-editor';
import { PassageField } from './passage-field';
import { QuestionImages } from './question-images';
import { QuestionPreviewDialog } from './question-preview-dialog';
import { VersionHistory } from './version-history';

type Errors = Partial<Record<QuestionFieldKey, string>>;
const formKey = (v: QuestionFormValues) => JSON.stringify(v);

// ---------------------------------------------------------------------------- routes
export function NewQuestionScreen() {
  return <QuestionEditor detail={null} />;
}

export function QuestionEditorScreen() {
  const { id } = useParams<{ id: string }>();
  const created = useSearchParams().get('created') === '1';
  const router = useRouter();
  const q = useQuestion(id);
  // Drop the one-shot ?created=1 flag so a reload doesn't repeat the message.
  useEffect(() => {
    if (created && q.data) router.replace(`/admin/questions/${id}`, { scroll: false });
  }, [created, q.data, id, router]);
  if (q.isLoading) return <LoadingState label="Loading question…" />;
  if (q.error || !q.data)
    return (
      <Page>
        <ErrorState
          error={q.error ?? new Error('Question not found')}
          onRetry={() => void q.refetch()}
        />
      </Page>
    );
  return (
    <QuestionEditor
      key={q.data.id}
      detail={q.data}
      initialFlash={
        created
          ? {
              tone: 'success',
              message: 'Question created as a draft. Submit it for review when it’s ready.',
            }
          : null
      }
    />
  );
}

// ---------------------------------------------------------------------------- editor
function QuestionEditor({
  detail,
  initialFlash = null,
}: {
  detail: AdminQuestionDetail | null;
  initialFlash?: Flash;
}) {
  const router = useRouter();
  const can = useCan();
  const catalog = useCatalog();
  const m = useQuestionMutations();
  const reviews = useQuestionReviews(detail?.id);
  const flash = useFlash();
  const [shownInitial, setShownInitial] = useState(false);
  if (initialFlash && !shownInitial) {
    setShownInitial(true);
    flash.setFlash(initialFlash);
  }

  const initial = () => (detail ? questionFormFromDetail(detail) : defaultQuestionForm());
  const [form, setForm] = useState<QuestionFormValues>(initial);
  const [baseline, setBaseline] = useState(() => formKey(form));
  const [errors, setErrors] = useState<Errors>({});
  const [problems, setProblems] = useState<string[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  useResetOnHide(() => setPreviewOpen(false));

  const dirty = formKey(form) !== baseline;
  const saving = m.create.isPending || m.update.isPending;
  useUnsavedChanges(dirty && !saving);
  const canWrite = can(Permission.CONTENT_WRITE);

  const patch = (p: Partial<QuestionFormValues>) => setForm((f) => ({ ...f, ...p }));
  const setType = (type: QuestionType) =>
    setForm((f) => ({ ...f, type, options: normalizeOptionsForType(f.options, type) }));

  const save = async () => {
    if (!canWrite || saving) return;
    const v = validateQuestionForm(form);
    setErrors(v.errors);
    setProblems(v.problems);
    if (!v.data) {
      flash.clear();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    try {
      if (!detail) {
        const { changeNote: _note, ...body } = v.data;
        void _note;
        const d = await m.create.mutateAsync(body);
        // This route stays mounted (Activity): start fresh for the next "New question".
        const fresh = defaultQuestionForm();
        setForm(fresh);
        setBaseline(formKey(fresh));
        router.replace(`/admin/questions/${d.id}?created=1`);
        return;
      }
      const wasPublished = detail.publishedVersion !== null;
      const d = await m.update.mutateAsync({ id: detail.id, body: v.data });
      const next = questionFormFromDetail(d);
      setForm(next);
      setBaseline(formKey(next));
      flash.success(
        d.currentVersion > detail.currentVersion && wasPublished
          ? `Saved as draft version v${d.currentVersion}. Students keep seeing v${d.publishedVersion ?? detail.publishedVersion} until this version is reviewed and published.`
          : `Saved (v${d.currentVersion}).`,
      );
    } catch (e) {
      const fe = fieldErrors(e);
      const mapped: Errors = {};
      for (const [path, msg] of Object.entries(fe)) mapped[fieldForPath(path)] ??= msg;
      setErrors(mapped);
      setProblems(Object.entries(fe).map(([path, msg]) => `${path}: ${msg}`));
      flash.error(errorMessage(e));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  useSaveShortcut(() => void save(), canWrite);

  const examOptions = (catalog.data?.examinations ?? [])
    .filter(
      (e) =>
        !form.gradeId ||
        !e.gradeIds.length ||
        e.gradeIds.includes(form.gradeId) ||
        form.examinationIds.includes(e.id),
    )
    .map((e) => ({ value: e.id, label: `${e.code}: ${e.name}` }));

  const live = detail?.publishedVersion ?? null;
  const optionTypes = usesOptions(form.type);

  return (
    <Page width="wide" className="gap-6">
      <StickyBar>
        <Link
          href="/admin/questions"
          className="inline-flex items-center gap-1 text-sm font-bold text-muted hover:text-ink"
        >
          <ArrowLeft className="size-4" aria-hidden /> Questions
        </Link>
        <h1 className="text-lg font-extrabold">
          {detail ? `Question · v${detail.currentVersion}` : 'New question'}
        </h1>
        {detail ? <StatusBadge status={detail.status} /> : null}
        {live ? <Badge tone="success">Live: v{live}</Badge> : null}
        <span
          className={cn('text-sm', dirty ? 'font-bold text-warning-ink' : 'text-muted')}
          aria-live="polite"
        >
          {dirty ? 'Unsaved changes' : detail ? 'All changes saved' : ''}
        </span>
        <div className="ml-auto flex gap-2">
          {detail ? (
            <Button variant="secondary" size="sm" icon={Eye} onClick={() => setPreviewOpen(true)}>
              Student preview
            </Button>
          ) : null}
          {canWrite ? (
            <Button
              size="sm"
              icon={Save}
              loading={saving}
              disabled={!!detail && !dirty}
              onClick={() => void save()}
              title="Save (Ctrl/⌘+S)"
            >
              {detail ? 'Save' : 'Create question'}
            </Button>
          ) : null}
        </div>
      </StickyBar>

      {live !== null && detail ? (
        <Banner
          tone="info"
          title={
            detail.status === 'PUBLISHED' && detail.currentVersion === live
              ? 'This question is live'
              : `Students currently see v${live}`
          }
        >
          Editing a published question creates a new draft version. The published version stays live
          for students until the new version is reviewed and published.
        </Banner>
      ) : null}
      {!canWrite ? (
        <Banner tone="info">
          You can view this question but not edit it (missing the content.write permission).
        </Banner>
      ) : null}
      <FlashBanner flash={flash.flash} onDismiss={flash.clear} />
      <ProblemList problems={problems} />

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <form
          className="flex min-w-0 flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
        >
          <fieldset disabled={!canWrite} className="flex min-w-0 flex-col gap-5">
            <FormSection title="Placement" description="Where this question lives in the syllabus.">
              <AcademicPicker
                depth="concept"
                required={['gradeId', 'subjectId', 'chapterId', 'topicId']}
                value={{
                  gradeId: form.gradeId ?? '',
                  subjectId: form.subjectId ?? '',
                  chapterId: form.chapterId ?? '',
                  topicId: form.topicId ?? '',
                  conceptId: form.conceptId ?? '',
                }}
                errors={{ topicId: errors.topicId }}
                onChange={(v) =>
                  patch({
                    gradeId: v.gradeId || null,
                    subjectId: v.subjectId || null,
                    chapterId: v.chapterId || null,
                    topicId: v.topicId || null,
                    conceptId: v.conceptId || null,
                  })
                }
                className="lg:grid-cols-3"
              />
            </FormSection>

            <FormSection title="Question">
              <div className="grid gap-4 sm:grid-cols-3">
                <Select
                  label="Type"
                  required
                  value={form.type}
                  onChange={(e) => setType(e.target.value as QuestionType)}
                  options={QUESTION_TYPES.map((t) => ({
                    value: t,
                    label: QUESTION_TYPE_LABELS[t],
                  }))}
                  error={errors.type}
                />
                <Select
                  label="Format"
                  value={form.format}
                  onChange={(e) =>
                    patch({ format: e.target.value as QuestionFormValues['format'] })
                  }
                  options={enumOptions(QUESTION_FORMATS, FORMAT_LABELS)}
                  error={errors.format}
                  hint="Image/diagram questions carry media in the stem"
                />
                <Select
                  label="Difficulty"
                  required
                  value={form.difficulty}
                  onChange={(e) =>
                    patch({ difficulty: e.target.value as QuestionFormValues['difficulty'] })
                  }
                  options={enumOptions(DIFFICULTIES, DIFFICULTY_LABELS)}
                  error={errors.difficulty}
                />
              </div>
              <TextWithPreview
                label="Question text"
                required
                rows={5}
                value={form.stem}
                onChange={(stem) => patch({ stem })}
                error={errors.stem}
                maxLength={5000}
                variant="question"
              />
              <QuestionImages
                role="STEM"
                assets={form.assets}
                onChange={(assets) => patch({ assets })}
                error={errors.assets}
              />
              {(form.format === 'IMAGE' || form.format === 'DIAGRAM') &&
              !form.assets.some((a) => a.role === 'STEM') ? (
                <Banner tone="warning">
                  {FORMAT_LABELS[form.format]} questions should include at least one question image.
                </Banner>
              ) : null}
            </FormSection>

            <FormSection
              title="Reading passage"
              description="Optional. Questions that share a passage form a passage set (e.g. IEO Reading)."
            >
              <PassageField
                passageId={form.passageId}
                passageOrder={form.passageOrder}
                onChange={(v) => patch(v)}
                error={errors.passage}
              />
            </FormSection>

            <FormSection
              title={optionTypes ? 'Options & correct answer' : 'Answer key'}
              description={QUESTION_TYPE_LABELS[form.type]}
            >
              <AnswerEditor
                values={form}
                onChange={patch}
                optionsError={errors.options}
                answerError={errors.answer}
              />
            </FormSection>

            <FormSection
              title="Explanation & hint"
              description="Shown after answering. Explain the reasoning, not just the answer."
            >
              <TextWithPreview
                label="Explanation"
                required
                rows={5}
                value={form.explanation}
                onChange={(explanation) => patch({ explanation })}
                error={errors.explanation}
                maxLength={5000}
              />
              <QuestionImages
                role="EXPLANATION"
                assets={form.assets}
                onChange={(assets) => patch({ assets })}
              />
              <TextArea
                label="Hint"
                rows={2}
                maxLength={1000}
                value={form.hint}
                onChange={(e) => patch({ hint: e.target.value })}
                error={errors.hint}
                hint="Optional nudge students can reveal during practice"
              />
            </FormSection>

            <FormSection title="Details">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <TextField
                  label="Marks"
                  type="number"
                  min={0}
                  max={100}
                  step={0.5}
                  required
                  value={form.marks ?? ''}
                  onChange={(e) => patch({ marks: numOrNull(e.target.value) })}
                  error={errors.marks}
                />
                <TextField
                  label="Expected time (seconds)"
                  type="number"
                  min={5}
                  max={3600}
                  step={5}
                  required
                  value={form.expectedTimeSec ?? ''}
                  onChange={(e) => patch({ expectedTimeSec: numOrNull(e.target.value) })}
                  error={errors.expectedTimeSec}
                />
                <Select
                  label="Source"
                  value={form.source}
                  onChange={(e) =>
                    patch({ source: e.target.value as QuestionFormValues['source'] })
                  }
                  options={enumOptions(QUESTION_SOURCES, SOURCE_LABELS)}
                />
                <TextField
                  label="Source / reference"
                  maxLength={300}
                  value={form.sourceReference}
                  onChange={(e) => patch({ sourceReference: e.target.value })}
                  error={errors.sourceReference}
                  placeholder="e.g. Original item, Algebra set 3"
                />
              </div>
              <TextField
                label="Learning objective"
                maxLength={300}
                value={form.learningObjective}
                onChange={(e) => patch({ learningObjective: e.target.value })}
                error={errors.learningObjective}
                placeholder="e.g. Identify the central idea of a passage"
              />
              <div className="grid gap-4 lg:grid-cols-2">
                <TagInput
                  label="Tags"
                  value={form.tags}
                  onChange={(tags) => patch({ tags })}
                  error={errors.tags}
                  hint="Press Enter or comma after each tag"
                />
                <CheckList
                  label="Examinations"
                  options={examOptions}
                  value={form.examinationIds}
                  onChange={(examinationIds) => patch({ examinationIds })}
                  error={errors.examinationIds}
                  emptyText={
                    catalog.isLoading
                      ? 'Loading examinations…'
                      : 'No examinations configured for this program.'
                  }
                  hint="Which tests this question prepares for (e.g. the Digital SAT)"
                />
              </div>
            </FormSection>

            {detail ? (
              <FormSection
                title="Change note"
                description="Recorded in the version history so reviewers know what changed."
              >
                <TextField
                  label="What changed?"
                  maxLength={300}
                  value={form.changeNote}
                  onChange={(e) => patch({ changeNote: e.target.value })}
                  error={errors.changeNote}
                  placeholder="e.g. Fixed a typo in option C"
                />
              </FormSection>
            ) : null}
          </fieldset>
          {canWrite ? (
            <div className="flex gap-2">
              <Button type="submit" icon={Save} loading={saving} disabled={!!detail && !dirty}>
                {detail ? 'Save changes' : 'Create question'}
              </Button>
              <Link
                href="/admin/questions"
                className="inline-flex h-11 items-center px-4 font-bold text-ink-secondary hover:text-ink"
              >
                {detail ? 'Back to questions' : 'Cancel'}
              </Link>
            </div>
          ) : null}
        </form>

        {detail ? (
          <aside
            className="flex flex-col gap-5 xl:sticky xl:top-20"
            aria-label="Workflow and history"
          >
            <FormSection
              title="Workflow"
              description={`Status: ${STATUS_META[detail.status].label}`}
            >
              <WorkflowActions
                status={detail.status}
                allowedTransitions={detail.allowedTransitions}
                entityLabel="question"
                disabled={dirty}
                disabledMessage="Save your changes before changing the status."
                onTransition={async (to, comment) => {
                  const d = await m.transition.mutateAsync({
                    id: detail.id,
                    body: { to, ...(comment ? { comment } : {}) },
                  });
                  flash.success(`Status changed to ${STATUS_META[d.status].label}.`);
                }}
              />
              {!detail.allowedTransitions.length ? (
                <p className="text-sm text-muted">
                  No workflow actions are available to you for this status.
                </p>
              ) : null}
              <dl className="grid grid-cols-2 gap-3 border-t border-border pt-3">
                <Meta label="Working version">v{detail.currentVersion}</Meta>
                <Meta label="Live version">{live ? `v${live}` : 'Not published'}</Meta>
                <Meta label="Source">{SOURCE_LABELS[detail.source]}</Meta>
                <Meta label="Updated">{formatDateTime(detail.updatedAt)}</Meta>
              </dl>
            </FormSection>
            <FormSection title="Review history">
              <ReviewTrail
                reviews={reviews.data}
                isLoading={reviews.isLoading}
                error={reviews.error}
                onRetry={() => void reviews.refetch()}
              />
            </FormSection>
            <FormSection title="Version history">
              <VersionHistory id={detail.id} publishedVersion={live} />
            </FormSection>
          </aside>
        ) : null}
      </div>

      {detail ? (
        <QuestionPreviewDialog
          id={detail.id}
          open={previewOpen}
          onClose={() => setPreviewOpen(false)}
          dirty={dirty}
        />
      ) : null}
    </Page>
  );
}

/** Text area with a live RichText (markup + KaTeX) preview beside it. */
function TextWithPreview({
  label,
  value,
  onChange,
  error,
  required,
  rows,
  maxLength,
  variant = 'body',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  rows?: number;
  maxLength?: number;
  variant?: 'body' | 'question';
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <TextArea
        label={label}
        required={required}
        rows={rows}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        error={error}
        hint="**bold**, *italic*, $inline math$, $$display math$$"
        className="font-mono text-sm"
      />
      <div className="flex flex-col gap-1.5">
        <span className="text-[13px] font-bold tracking-wide text-ink-secondary">Preview</span>
        <div
          className="min-h-24 flex-1 rounded-field border-[1.5px] border-dashed border-border bg-background p-3.5"
          aria-live="polite"
        >
          {value.trim() ? (
            <RichText text={value} variant={variant} />
          ) : (
            <p className="text-sm text-muted">The rendered text appears here.</p>
          )}
        </div>
      </div>
    </div>
  );
}
