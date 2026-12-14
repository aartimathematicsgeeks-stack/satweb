'use client';

import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import type { AdminExamTemplateDetail } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  ConfirmDialog,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
} from '@/components/ui';
import { errorMessage, fieldErrors } from '@/lib/api';
import { FlashBanner, FormSection, Meta, ProblemList, StickyBar } from '../components/admin-ui';
import { StatusBadge } from '../components/status-badge';
import { WorkflowActions } from '../components/workflow-actions';
import { useCan } from '../hooks/use-can';
import {
  useExamTemplate,
  useExamTemplateMutations,
  useExamTemplatePreview,
} from '../hooks/use-content';
import {
  useFlash,
  useResetOnHide,
  useUnsavedChanges,
  useSaveShortcut,
} from '../hooks/use-editor-guards';
import {
  newSection,
  structureFromDetail,
  structureToPayload,
  validateStructure,
  type SectionForm,
} from '../lib/exam-structure';
import { STATUS_META, formatDateTime } from '../lib/format';
import { ExamPreviewPanel } from './exam-preview-panel';
import {
  ExamSettingsFields,
  emptyExamSettings,
  examSettingsFromDetail,
  examSettingsPayload,
  validateExamSettings,
  type ExamSettingsErrors,
  type ExamSettingsForm,
} from './exam-settings';
import { StructureEditor } from './structure-editor';

const settingsKey = (f: ExamSettingsForm) => JSON.stringify(examSettingsPayload(f));
const structureKey = (s: SectionForm[]) => JSON.stringify(structureToPayload(s));
const initialStructure = (d: AdminExamTemplateDetail) =>
  d.sections.length ? structureFromDetail(d) : [newSection('Section 1')];

// ---------------------------------------------------------------------------- new
export function NewExamTemplateScreen() {
  const router = useRouter();
  const { create } = useExamTemplateMutations();
  const [form, setForm] = useState<ExamSettingsForm>(emptyExamSettings);
  const [errors, setErrors] = useState<ExamSettingsErrors>({});
  const flash = useFlash();
  useUnsavedChanges(settingsKey(form) !== settingsKey(emptyExamSettings()) && !create.isPending);
  const submit = async () => {
    const v = validateExamSettings(form);
    setErrors(v.errors);
    if (!v.data) return;
    try {
      const d = await create.mutateAsync(v.data);
      setForm(emptyExamSettings());
      setErrors({});
      router.replace(`/admin/exam-templates/${d.id}`);
    } catch (e) {
      setErrors(fieldErrors(e) as ExamSettingsErrors);
      flash.error(errorMessage(e));
    }
  };
  useSaveShortcut(() => void submit(), true);
  return (
    <Page width="content">
      <PageHeader
        eyebrow="Mock tests"
        title="New mock test"
        subtitle="Set the basics first; you’ll define sections and question rules next."
      />
      <FlashBanner flash={flash.flash} onDismiss={flash.clear} />
      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <FormSection title="Settings">
          <ExamSettingsFields value={form} onChange={setForm} errors={errors} />
        </FormSection>
        <div className="flex gap-2">
          <Button type="submit" icon={Save} loading={create.isPending}>
            Create mock test
          </Button>
          <Link
            href="/admin/exam-templates"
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
export function ExamEditorScreen() {
  const { id } = useParams<{ id: string }>();
  const q = useExamTemplate(id);
  if (q.isLoading) return <LoadingState label="Loading mock test…" />;
  if (q.error || !q.data)
    return (
      <Page>
        <ErrorState
          error={q.error ?? new Error('Mock test not found')}
          onRetry={() => void q.refetch()}
        />
      </Page>
    );
  return <ExamEditor key={q.data.id} detail={q.data} />;
}

function ExamEditor({ detail }: { detail: AdminExamTemplateDetail }) {
  const router = useRouter();
  const can = useCan();
  const m = useExamTemplateMutations();
  const preview = useExamTemplatePreview(detail.id);
  const flash = useFlash();
  const [settings, setSettings] = useState(() => examSettingsFromDetail(detail));
  const [structure, setStructure] = useState(() => initialStructure(detail));
  const [baseline, setBaseline] = useState(() => ({
    settings: settingsKey(examSettingsFromDetail(detail)),
    structure: structureKey(initialStructure(detail)),
    hadSections: detail.sections.length > 0,
  }));
  const [errors, setErrors] = useState<ExamSettingsErrors>({});
  const [structureProblems, setStructureProblems] = useState<{
    byUid: Record<string, string[]>;
    problems: string[];
  }>({ byUid: {}, problems: [] });
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  useResetOnHide(() => setConfirmDelete(false));

  const settingsDirty = settingsKey(settings) !== baseline.settings;
  const structureDirty = structureKey(structure) !== baseline.structure;
  const dirty = settingsDirty || structureDirty;
  useUnsavedChanges(dirty);
  const canWrite = can('exams.manage');

  const save = async () => {
    if (saving) return;
    const sv = validateExamSettings(settings);
    const st = validateStructure(structure);
    setErrors(sv.errors);
    setStructureProblems({ byUid: st.byUid, problems: st.problems });
    if (!sv.data || !st.data) {
      flash.error('Some fields need attention. See the highlighted items.');
      return;
    }
    if (!dirty && baseline.hadSections) return;
    setSaving(true);
    flash.clear();
    try {
      let latest = detail;
      if (settingsDirty) latest = await m.update.mutateAsync({ id: detail.id, body: sv.data });
      if (structureDirty || !baseline.hadSections)
        latest = await m.replaceStructure.mutateAsync({ id: detail.id, body: st.data });
      const ns = examSettingsFromDetail(latest);
      const nst = initialStructure(latest);
      setSettings(ns);
      setStructure(nst);
      setBaseline({
        settings: settingsKey(ns),
        structure: structureKey(nst),
        hadSections: latest.sections.length > 0,
      });
      setStructureProblems({ byUid: {}, problems: [] });
      flash.success(
        detail.status === 'PUBLISHED'
          ? 'Saved. Students keep seeing the published version until it is re-published.'
          : 'Mock test saved.',
      );
    } catch (e) {
      setErrors(fieldErrors(e) as ExamSettingsErrors);
      flash.error(errorMessage(e));
    } finally {
      setSaving(false);
    }
  };
  useSaveShortcut(() => void save(), canWrite);

  const invalid = preview.data ? !preview.data.isValid : false;
  const invalidReason = 'Fix the structure: the preview shows rules without enough questions';
  const problems = [
    ...Object.entries(errors).map(([k, v]) => `${k}: ${v}`),
    ...structureProblems.problems,
  ];

  return (
    <Page width="wide" className="gap-6">
      <StickyBar>
        <Link
          href="/admin/exam-templates"
          className="inline-flex items-center gap-1 text-sm font-bold text-muted hover:text-ink"
        >
          <ArrowLeft className="size-4" aria-hidden /> Mock tests
        </Link>
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <h1 className="truncate text-lg font-extrabold">{detail.title}</h1>
          <StatusBadge status={detail.status} />
          <Badge>v{detail.version}</Badge>
          {dirty ? <Badge tone="warning">Unsaved changes</Badge> : null}
        </div>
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
      {detail.status === 'PUBLISHED' ? (
        <Banner tone="info" title="This mock test is published">
          Saved changes create a new working version; students keep the published one until it is
          re-published.
        </Banner>
      ) : null}
      {!baseline.hadSections ? (
        <Banner tone="warning">
          No sections yet. Define at least one section with rules and save.
        </Banner>
      ) : null}
      <ProblemList problems={problems} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-6">
          <FormSection title="Settings">
            <ExamSettingsFields value={settings} onChange={setSettings} errors={errors} />
          </FormSection>
          <FormSection
            title="Structure"
            description="Sections and the rules that pick questions from the bank."
          >
            <StructureEditor
              sections={structure}
              onChange={setStructure}
              gradeId={settings.gradeId}
              problems={structureProblems.byUid}
            />
          </FormSection>
        </div>
        <aside className="flex flex-col gap-4 lg:sticky lg:top-20 lg:self-start">
          <FormSection title="Preview">
            <ExamPreviewPanel id={detail.id} dirty={dirty} />
          </FormSection>
          <FormSection
            title="Workflow"
            description={`Currently ${STATUS_META[detail.status].label.toLowerCase()}.`}
          >
            {detail.allowedTransitions.length ? (
              <WorkflowActions
                status={detail.status}
                allowedTransitions={detail.allowedTransitions}
                entityLabel="mock test"
                size="sm"
                disabled={dirty}
                disabledMessage="Save your changes first"
                disabledReasons={
                  invalid ? { PUBLISHED: invalidReason, APPROVED: invalidReason } : undefined
                }
                onTransition={async (to, comment) => {
                  await m.transition.mutateAsync({ id: detail.id, body: { to, comment } });
                  flash.success(`Mock test moved to ${STATUS_META[to].label.toLowerCase()}.`);
                }}
              />
            ) : (
              <p className="text-sm text-muted">No workflow actions available to you right now.</p>
            )}
          </FormSection>
          <FormSection title="Details">
            <dl className="grid grid-cols-2 gap-3">
              <Meta label="Version">v{detail.version}</Meta>
              <Meta label="Grade">Grade {detail.grade.level}</Meta>
              <Meta label="Questions">{detail.totalQuestions}</Meta>
              <Meta label="Marks">{detail.totalMarks}</Meta>
              <Meta label="Updated">{formatDateTime(detail.updatedAt)}</Meta>
            </dl>
          </FormSection>
          {canWrite && detail.status !== 'PUBLISHED' ? (
            <Button
              variant="ghost"
              size="sm"
              icon={Trash2}
              className="self-start text-danger"
              onClick={() => setConfirmDelete(true)}
            >
              Delete mock test
            </Button>
          ) : null}
        </aside>
      </div>
      <ConfirmDialog
        open={confirmDelete}
        title="Delete this mock test?"
        message="The template and its structure are permanently deleted. Past attempts are not affected where the API keeps them. This can’t be undone."
        confirmLabel="Delete mock test"
        tone="danger"
        loading={m.remove.isPending}
        onCancel={() => setConfirmDelete(false)}
        onConfirm={async () => {
          try {
            await m.remove.mutateAsync(detail.id);
            setConfirmDelete(false);
            router.push('/admin/exam-templates');
          } catch (e) {
            setConfirmDelete(false);
            flash.error(errorMessage(e));
          }
        }}
      />
    </Page>
  );
}
