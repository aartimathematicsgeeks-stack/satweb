'use client';

import { ArrowLeft, Eye, Save, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import type { AdminLessonDetail } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  ConfirmDialog,
  Dialog,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
} from '@/components/ui';
import { LessonBlocks } from '@/features/content/lesson-blocks';
import { errorMessage, fieldErrors } from '@/lib/api';
import { FlashBanner, FormSection, Meta, ProblemList, StickyBar } from '../components/admin-ui';
import { ReviewTrail } from '../components/review-trail';
import { StatusBadge } from '../components/status-badge';
import { WorkflowActions } from '../components/workflow-actions';
import { useCan } from '../hooks/use-can';
import {
  useLesson,
  useLessonMutations,
  useLessonPreview,
  useLessonReviews,
} from '../hooks/use-content';
import {
  useFlash,
  useResetOnHide,
  useUnsavedChanges,
  useSaveShortcut,
} from '../hooks/use-editor-guards';
import { STATUS_META, formatDateTime } from '../lib/format';
import {
  createSection,
  sectionsFromDto,
  sectionsToPayload,
  validateSections,
  type EditorSection,
} from '../lib/lesson-editor';
import {
  LessonMetaFields,
  emptyLessonMeta,
  lessonMetaFromDetail,
  lessonMetaPayload,
  validateLessonMeta,
  type LessonMetaErrors,
  type LessonMetaForm,
} from './lesson-meta';
import { SectionsEditor } from './sections-editor';

// ---------------------------------------------------------------------------- new
export function NewLessonScreen() {
  const router = useRouter();
  const { create } = useLessonMutations();
  const [meta, setMeta] = useState<LessonMetaForm>(emptyLessonMeta);
  const [errors, setErrors] = useState<LessonMetaErrors>({});
  const flash = useFlash();
  const dirty =
    JSON.stringify(lessonMetaPayload(meta)) !==
    JSON.stringify(lessonMetaPayload(emptyLessonMeta()));
  useUnsavedChanges(dirty && !create.isPending);

  const submit = async () => {
    const v = validateLessonMeta(meta);
    setErrors(v.errors);
    if (!v.data) return;
    try {
      const d = await create.mutateAsync(v.data);
      // The route stays mounted (Activity) — start fresh next time.
      setMeta(emptyLessonMeta());
      setErrors({});
      router.replace(`/admin/lessons/${d.id}`);
    } catch (e) {
      setErrors(fieldErrors(e) as LessonMetaErrors);
      flash.error(errorMessage(e));
    }
  };
  useSaveShortcut(() => void submit(), true);

  return (
    <Page width="content">
      <PageHeader
        eyebrow="Lessons"
        title="New lesson"
        subtitle="Start with the basics. You’ll add sections and blocks right after creating it."
      />
      <FlashBanner flash={flash.flash} onDismiss={flash.clear} />
      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <FormSection title="Lesson details">
          <LessonMetaFields value={meta} onChange={setMeta} errors={errors} />
        </FormSection>
        <div className="flex gap-2">
          <Button type="submit" icon={Save} loading={create.isPending}>
            Create lesson
          </Button>
          <Link
            href="/admin/lessons"
            className="inline-flex h-11 items-center px-4 font-bold text-ink-secondary hover:text-ink"
          >
            Cancel
          </Link>
        </div>
      </form>
    </Page>
  );
}

// ---------------------------------------------------------------------------- edit
export function LessonEditorScreen() {
  const { id } = useParams<{ id: string }>();
  const lesson = useLesson(id);
  if (lesson.isLoading) return <LoadingState label="Loading lesson…" />;
  if (lesson.error || !lesson.data)
    return (
      <Page>
        <ErrorState
          error={lesson.error ?? new Error('Lesson not found')}
          onRetry={() => void lesson.refetch()}
        />
      </Page>
    );
  return <LessonEditor key={lesson.data.id} detail={lesson.data} />;
}

function initialSections(d: AdminLessonDetail): EditorSection[] {
  return d.sections.length
    ? sectionsFromDto(d.sections)
    : [createSection('INTRODUCTION', 'Introduction')];
}
const sectionsKey = (s: EditorSection[]) => JSON.stringify(sectionsToPayload(s));
const metaKey = (m: LessonMetaForm) => JSON.stringify(lessonMetaPayload(m));

function LessonEditor({ detail }: { detail: AdminLessonDetail }) {
  const router = useRouter();
  const can = useCan();
  const m = useLessonMutations();
  const reviews = useLessonReviews(detail.id);
  const flash = useFlash();

  const [meta, setMeta] = useState(() => lessonMetaFromDetail(detail));
  const [sections, setSections] = useState(() => initialSections(detail));
  const [baseline, setBaseline] = useState(() => ({
    meta: metaKey(lessonMetaFromDetail(detail)),
    sections: sectionsKey(initialSections(detail)),
    hadSections: detail.sections.length > 0,
  }));
  const [metaErrors, setMetaErrors] = useState<LessonMetaErrors>({});
  const [sectionProblems, setSectionProblems] = useState<{
    byUid: Record<string, string[]>;
    problems: string[];
  }>({ byUid: {}, problems: [] });
  const [saving, setSaving] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  useResetOnHide(() => {
    setPreviewOpen(false);
    setConfirmDelete(false);
  });

  const metaDirty = metaKey(meta) !== baseline.meta;
  const sectionsDirty = sectionsKey(sections) !== baseline.sections;
  const dirty = metaDirty || sectionsDirty;
  useUnsavedChanges(dirty);
  const canWrite = can('content.write');

  const resetFrom = (d: AdminLessonDetail) => {
    const nm = lessonMetaFromDetail(d);
    const ns = initialSections(d);
    setMeta(nm);
    setSections(ns);
    setBaseline({
      meta: metaKey(nm),
      sections: sectionsKey(ns),
      hadSections: d.sections.length > 0,
    });
  };

  const save = async () => {
    if (saving) return;
    const mv = validateLessonMeta(meta);
    const sv = validateSections(sections);
    setMetaErrors(mv.errors);
    setSectionProblems({ byUid: sv.byUid, problems: sv.problems });
    if (!mv.data || !sv.data) {
      flash.error('Some fields need attention. See the highlighted items.');
      return;
    }
    if (!dirty && baseline.hadSections) return;
    setSaving(true);
    flash.clear();
    try {
      let latest = detail;
      if (metaDirty) latest = await m.update.mutateAsync({ id: detail.id, body: mv.data });
      if (sectionsDirty || !baseline.hadSections)
        latest = await m.replaceSections.mutateAsync({ id: detail.id, body: sv.data });
      resetFrom(latest);
      setSectionProblems({ byUid: {}, problems: [] });
      flash.success(
        detail.isLive
          ? 'Saved. Students keep seeing the published version until this lesson is re-published.'
          : 'Lesson saved.',
      );
    } catch (e) {
      setMetaErrors(fieldErrors(e) as LessonMetaErrors);
      flash.error(errorMessage(e));
    } finally {
      setSaving(false);
    }
  };
  useSaveShortcut(() => void save(), canWrite);

  const problems = [
    ...Object.entries(metaErrors).map(([k, v]) => `${k === 'chapterId' ? 'Chapter' : k}: ${v}`),
    ...sectionProblems.problems,
  ];

  return (
    <Page width="wide" className="gap-6">
      <StickyBar>
        <Link
          href="/admin/lessons"
          className="inline-flex items-center gap-1 text-sm font-bold text-muted hover:text-ink"
        >
          <ArrowLeft className="size-4" aria-hidden /> Lessons
        </Link>
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <h1 className="truncate text-lg font-extrabold">{detail.title}</h1>
          <StatusBadge status={detail.status} />
          {detail.isLive ? <Badge tone="success">Live</Badge> : null}
          {dirty ? <Badge tone="warning">Unsaved changes</Badge> : null}
        </div>
        <Button variant="secondary" size="sm" icon={Eye} onClick={() => setPreviewOpen(true)}>
          Preview
        </Button>
        {canWrite ? (
          <Button
            size="sm"
            icon={Save}
            loading={saving}
            disabled={!dirty && baseline.hadSections}
            onClick={() => void save()}
            title="Save (Ctrl/⌘ S)"
          >
            Save
          </Button>
        ) : null}
      </StickyBar>

      <FlashBanner flash={flash.flash} onDismiss={flash.clear} />
      {detail.isLive ? (
        <Banner tone="info" title="This lesson is live">
          Edits are saved to a working copy. Students keep seeing the published version until the
          changes are reviewed and re-published.
        </Banner>
      ) : null}
      {!baseline.hadSections ? (
        <Banner tone="warning">This lesson has no sections yet. Add content below and save.</Banner>
      ) : null}
      <ProblemList problems={problems} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-6">
          <FormSection title="Lesson details">
            <LessonMetaFields value={meta} onChange={setMeta} errors={metaErrors} />
          </FormSection>
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-bold">Sections</h2>
            <SectionsEditor
              sections={sections}
              onChange={setSections}
              problems={sectionProblems.byUid}
            />
          </div>
        </div>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-20 lg:self-start">
          <FormSection
            title="Workflow"
            description={`Currently ${STATUS_META[detail.status].label.toLowerCase()}.`}
          >
            {detail.allowedTransitions.length ? (
              <WorkflowActions
                status={detail.status}
                allowedTransitions={detail.allowedTransitions}
                entityLabel="lesson"
                size="sm"
                disabled={dirty}
                disabledMessage="Save your changes first"
                onTransition={async (to, comment) => {
                  await m.transition.mutateAsync({ id: detail.id, body: { to, comment } });
                  flash.success(`Lesson moved to ${STATUS_META[to].label.toLowerCase()}.`);
                }}
              />
            ) : (
              <p className="text-sm text-muted">No workflow actions available to you right now.</p>
            )}
          </FormSection>
          <FormSection title="Details">
            <dl className="grid grid-cols-2 gap-3">
              <Meta label="Version">v{detail.version}</Meta>
              <Meta label="Sections">{detail.sectionCount}</Meta>
              <Meta label="Subject">
                {detail.subject.name} · G{detail.grade.level}
              </Meta>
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
          {canWrite && !detail.isLive ? (
            <Button
              variant="ghost"
              size="sm"
              icon={Trash2}
              className="self-start text-danger"
              onClick={() => setConfirmDelete(true)}
            >
              Delete lesson
            </Button>
          ) : null}
        </aside>
      </div>

      <LessonPreviewDialog
        id={detail.id}
        open={previewOpen}
        dirty={dirty}
        onClose={() => setPreviewOpen(false)}
      />
      <ConfirmDialog
        open={confirmDelete}
        title="Delete this lesson?"
        message="The lesson and its sections are permanently deleted. This can’t be undone."
        confirmLabel="Delete lesson"
        tone="danger"
        loading={m.remove.isPending}
        onCancel={() => setConfirmDelete(false)}
        onConfirm={async () => {
          try {
            await m.remove.mutateAsync(detail.id);
            setConfirmDelete(false);
            router.push('/admin/lessons');
          } catch (e) {
            setConfirmDelete(false);
            flash.error(errorMessage(e));
          }
        }}
      />
    </Page>
  );
}

function LessonPreviewDialog({
  id,
  open,
  dirty,
  onClose,
}: {
  id: string;
  open: boolean;
  dirty: boolean;
  onClose: () => void;
}) {
  const preview = useLessonPreview(id, open);
  return (
    <Dialog open={open} onClose={onClose} title="Student preview" size="xl">
      {dirty ? (
        <Banner tone="warning">
          You have unsaved changes. The preview shows the last saved working copy.
        </Banner>
      ) : null}
      {preview.isLoading ? (
        <LoadingState label="Rendering preview…" />
      ) : preview.error || !preview.data ? (
        <ErrorState
          error={preview.error ?? new Error('No preview')}
          onRetry={() => void preview.refetch()}
        />
      ) : (
        <div className="mx-auto w-full max-w-[390px] overflow-hidden rounded-[2rem] border-8 border-ink/80 bg-background shadow-raised">
          <div className="flex max-h-[70vh] flex-col gap-6 overflow-y-auto p-4">
            <header className="flex flex-col gap-1">
              <p
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: preview.data.subject.color }}
              >
                {preview.data.subject.name} · {preview.data.chapter.title}
              </p>
              <h2 className="text-2xl font-extrabold">{preview.data.title}</h2>
              {preview.data.summary ? (
                <p className="text-sm text-muted">{preview.data.summary}</p>
              ) : null}
              <p className="text-xs text-muted">{preview.data.estimatedMinutes} min</p>
            </header>
            {preview.data.objectives.length ? (
              <ul className="list-disc pl-5 text-sm">
                {preview.data.objectives.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            ) : null}
            {preview.data.sections.map((s) => (
              <section key={s.id} className="flex flex-col gap-3">
                <h3 className="text-lg font-bold">{s.title}</h3>
                <LessonBlocks blocks={s.blocks} />
              </section>
            ))}
          </div>
        </div>
      )}
    </Dialog>
  );
}
