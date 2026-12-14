'use client';

import { Pencil, Plus, Power, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Banner, Button, ConfirmDialog } from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { AcademicPicker } from '../components/academic-picker';
import { DataTable, type Column } from '../components/data-table';
import { FilterBar, type FilterSelect } from '../components/filter-bar';
import { useResetOnHide } from '../hooks/use-editor-guards';
import {
  useAcademicList,
  useAcademicMutations,
  type AcademicResource,
  type AcademicResources,
  type AcademicQuery,
} from '../hooks/use-academics';
import { intParam } from '../lib/url-query';
import { ResourceFormDialog } from './resource-form';
import { useLookups, type ResourceDef } from './resources';

export const FILTER_KEYS = [
  'tab',
  'q',
  'page',
  'inactive',
  'countryId',
  'curriculumId',
  'providerId',
  'gradeId',
  'subjectId',
  'chapterId',
  'topicId',
] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];

const PAGE_SIZE = 20;

export interface ResourceTabProps<R extends AcademicResource> {
  def: ResourceDef<R>;
  values: Record<FilterKey, string>;
  setQuery: (patch: Partial<Record<FilterKey, string | null>>) => void;
  reset: () => void;
  canManage: boolean;
  onFlash: (tone: 'success' | 'danger', message: string) => void;
}

type Dto<R extends AcademicResource> = AcademicResources[R]['dto'];

export function ResourceTab<R extends AcademicResource>({
  def,
  values,
  setQuery,
  reset,
  canManage,
  onFlash,
}: ResourceTabProps<R>) {
  const lookups = useLookups({
    gradeId: values.gradeId,
    subjectId: values.subjectId,
    chapterId: values.chapterId,
  });
  const [editing, setEditing] = useState<{ item: Dto<R> | null; n: number } | null>(null);
  const [confirm, setConfirm] = useState<{ kind: 'delete' | 'toggle'; item: Dto<R> } | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const { update, remove } = useAcademicMutations(def.key);
  useResetOnHide(() => {
    setEditing(null);
    setConfirm(null);
  });

  const page = intParam(values.page, 1);
  const query: AcademicQuery = {
    page,
    pageSize: PAGE_SIZE,
    q: values.q || undefined,
    includeInactive: values.inactive === '1',
  };
  if (def.filters.includes('country') && values.countryId) query.countryId = values.countryId;
  if (def.filters.includes('curriculum') && values.curriculumId)
    query.curriculumId = values.curriculumId;
  if (def.filters.includes('provider') && values.providerId) query.providerId = values.providerId;
  if (
    def.filters.includes('gradeSubject') ||
    def.filters.includes('chapter') ||
    def.filters.includes('topic')
  ) {
    if (values.gradeId) query.gradeId = values.gradeId;
    if (values.subjectId) query.subjectId = values.subjectId;
  }
  if ((def.filters.includes('chapter') || def.filters.includes('topic')) && values.chapterId)
    query.chapterId = values.chapterId;
  if (def.filters.includes('topic') && values.topicId) query.topicId = values.topicId;
  const list = useAcademicList(def.key, query);

  const selects: FilterSelect[] = [];
  if (def.filters.includes('country'))
    selects.push({
      name: 'countryId',
      label: 'Country',
      allLabel: 'All countries',
      options: lookups.countries.map((c) => ({ value: c.id, label: c.name })),
    });
  if (def.filters.includes('curriculum'))
    selects.push({
      name: 'curriculumId',
      label: 'Curriculum',
      allLabel: 'All curricula',
      options: lookups.curricula.map((c) => ({ value: c.id, label: c.name })),
    });
  if (def.filters.includes('provider'))
    selects.push({
      name: 'providerId',
      label: 'Provider',
      allLabel: 'All providers',
      options: lookups.providers.map((p) => ({ value: p.id, label: p.name })),
    });
  const pickerDepth = def.filters.includes('topic')
    ? 'topic'
    : def.filters.includes('chapter')
      ? 'chapter'
      : def.filters.includes('gradeSubject')
        ? 'subject'
        : null;

  const filterValues: Record<string, string> = {
    q: values.q,
    countryId: values.countryId,
    curriculumId: values.curriculumId,
    providerId: values.providerId,
    gradeId: values.gradeId,
    subjectId: values.subjectId,
    chapterId: values.chapterId,
    topicId: values.topicId,
    inactive: values.inactive,
  };

  const runAction = async () => {
    if (!confirm) return;
    setActionError(null);
    const item = confirm.item;
    try {
      if (confirm.kind === 'delete') {
        await remove.mutateAsync(item.id);
        onFlash('success', `“${def.titleOf(item)}” deleted.`);
      } else if (def.activeToggle && def.isActive) {
        const next = !def.isActive(item);
        await update.mutateAsync({ id: item.id, body: def.activeToggle(next) });
        onFlash('success', `“${def.titleOf(item)}” ${next ? 'activated' : 'deactivated'}.`);
      }
      setConfirm(null);
    } catch (e) {
      setActionError(errorMessage(e));
    }
  };

  const columns: Column<Dto<R>>[] = [...def.columns(lookups)];
  if (canManage)
    columns.push({
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (d) => (
        <div className="flex justify-end gap-1">
          <Button
            size="sm"
            variant="ghost"
            icon={Pencil}
            onClick={() => setEditing({ item: d, n: Date.now() })}
            aria-label={`Edit ${def.titleOf(d)}`}
          >
            Edit
          </Button>
          {def.isActive && def.activeToggle ? (
            <Button
              size="sm"
              variant="ghost"
              icon={Power}
              onClick={() => setConfirm({ kind: 'toggle', item: d })}
              aria-label={`${def.isActive(d) ? 'Deactivate' : 'Activate'} ${def.titleOf(d)}`}
            >
              {def.isActive(d) ? 'Deactivate' : 'Activate'}
            </Button>
          ) : null}
          <Button
            size="sm"
            variant="ghost"
            icon={Trash2}
            className="text-danger-ink hover:bg-danger-soft"
            onClick={() => setConfirm({ kind: 'delete', item: d })}
            aria-label={`Delete ${def.titleOf(d)}`}
          >
            Delete
          </Button>
        </div>
      ),
    });

  const confirmActive = confirm && def.isActive ? def.isActive(confirm.item) : false;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="max-w-2xl text-sm text-muted">{def.description}</p>
        {canManage ? (
          <Button icon={Plus} onClick={() => setEditing({ item: null, n: Date.now() })}>
            New {def.singular}
          </Button>
        ) : null}
      </div>
      <FilterBar
        values={filterValues}
        onChange={(p) => setQuery(p)}
        onReset={() => reset()}
        search={{ placeholder: `Search ${def.label.toLowerCase()}…` }}
        selects={selects}
      >
        {pickerDepth ? (
          <AcademicPicker
            mode="filter"
            depth={pickerDepth}
            value={{
              gradeId: values.gradeId,
              subjectId: values.subjectId,
              chapterId: values.chapterId,
              topicId: values.topicId,
            }}
            onChange={(v) =>
              setQuery({
                gradeId: v.gradeId,
                subjectId: v.subjectId,
                chapterId: v.chapterId,
                topicId: v.topicId,
              })
            }
          />
        ) : null}
        {def.isActive ? (
          <label className="flex h-10 cursor-pointer items-center gap-2 text-sm font-semibold text-ink-secondary">
            <input
              type="checkbox"
              className="size-4 accent-primary"
              checked={values.inactive === '1'}
              onChange={(e) => setQuery({ inactive: e.target.checked ? '1' : null })}
            />
            Include inactive
          </label>
        ) : null}
      </FilterBar>
      <DataTable
        caption={def.label}
        columns={columns}
        rows={list.data?.items}
        rowKey={(d) => d.id}
        isLoading={list.isLoading}
        isFetching={list.isFetching && !list.isLoading}
        error={list.error}
        onRetry={() => void list.refetch()}
        pagination={{
          page,
          pageSize: PAGE_SIZE,
          total: list.data?.total ?? 0,
          onPageChange: (p) => setQuery({ page: String(p) }),
          label: def.label.toLowerCase(),
        }}
        empty={{
          title: `No ${def.label.toLowerCase()} found`,
          message: values.q
            ? 'Try a different search or clear the filters.'
            : canManage
              ? `Create the first ${def.singular}.`
              : undefined,
        }}
      />

      {editing ? (
        <ResourceFormDialog
          key={editing.n}
          def={def}
          item={editing.item}
          filters={filterValues}
          lookups={lookups}
          onClose={() => setEditing(null)}
          onSaved={(m) => onFlash('success', m)}
        />
      ) : null}

      {confirm ? (
        <ConfirmDialog
          open
          title={
            confirm.kind === 'delete'
              ? `Delete ${def.singular}?`
              : `${confirmActive ? 'Deactivate' : 'Activate'} ${def.singular}?`
          }
          message={
            confirm.kind === 'delete'
              ? `“${def.titleOf(confirm.item)}” will be permanently deleted. Items that depend on it may block deletion. Deactivate it instead if it is in use.`
              : confirmActive
                ? `“${def.titleOf(confirm.item)}” will be hidden from students, pickers and onboarding. Existing content keeps its reference.`
                : `“${def.titleOf(confirm.item)}” will be available again.`
          }
          confirmLabel={
            confirm.kind === 'delete' ? 'Delete' : confirmActive ? 'Deactivate' : 'Activate'
          }
          tone={confirm.kind === 'delete' || confirmActive ? 'danger' : 'primary'}
          loading={remove.isPending || update.isPending}
          onConfirm={() => void runAction()}
          onCancel={() => {
            setConfirm(null);
            setActionError(null);
          }}
        >
          {actionError ? <Banner tone="danger">{actionError}</Banner> : null}
        </ConfirmDialog>
      ) : null}
    </div>
  );
}
