'use client';

import { Plus } from 'lucide-react';
import { CONTENT_STATUSES } from '@/shared/constants';
import type { AdminExamTemplateListItem } from '@/shared/types';
import { ButtonLink, Page, PageHeader } from '@/components/ui';
import { DataTable, parseSort, type Column } from '../components/data-table';
import { FilterBar } from '../components/filter-bar';
import { StatusBadge } from '../components/status-badge';
import { useCatalog } from '../hooks/use-academics';
import { useCan } from '../hooks/use-can';
import { useExamTemplateList } from '../hooks/use-content';
import { useUrlQuery } from '../hooks/use-url-query';
import { STATUS_META, enumOptions, relativeTime } from '../lib/format';
import { enumParam, intParam, opt } from '../lib/url-query';

const KEYS = ['q', 'status', 'gradeId', 'page', 'sort'] as const;
const PAGE_SIZE = 20;

const columns: Column<AdminExamTemplateListItem>[] = [
  { key: 'title', header: 'Title', primary: true, sortKey: 'title', cell: (t) => t.title },
  { key: 'status', header: 'Status', cell: (t) => <StatusBadge status={t.status} /> },
  { key: 'grade', header: 'Grade', cell: (t) => `Grade ${t.grade.level}` },
  {
    key: 'exam',
    header: 'Examination',
    cell: (t) => t.examination?.code ?? <span className="text-muted">None</span>,
  },
  { key: 'duration', header: 'Duration', align: 'right', cell: (t) => `${t.durationMinutes} min` },
  { key: 'questions', header: 'Questions', align: 'right', cell: (t) => t.totalQuestions },
  { key: 'marks', header: 'Marks', align: 'right', cell: (t) => t.totalMarks },
  { key: 'version', header: 'Version', align: 'right', cell: (t) => `v${t.version}` },
  {
    key: 'updated',
    header: 'Updated',
    sortKey: 'updatedAt',
    cell: (t) => <span className="text-muted">{relativeTime(t.updatedAt)}</span>,
  },
];

export function ExamListScreen() {
  const { values, set, reset } = useUrlQuery(KEYS);
  const can = useCan();
  const catalog = useCatalog();
  const page = intParam(values.page, 1);
  const list = useExamTemplateList({
    q: opt(values.q),
    status: enumParam(values.status, CONTENT_STATUSES),
    gradeId: opt(values.gradeId),
    sort: opt(values.sort),
    page,
    pageSize: PAGE_SIZE,
  });
  const grades = (catalog.data?.grades ?? [])
    .slice()
    .sort((a, b) => a.level - b.level)
    .map((g) => ({ value: g.id, label: g.name }));
  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Content"
        title="Mock tests"
        subtitle="Timed exam templates assembled from rules over the question bank."
        actions={
          can('exams.manage') ? (
            <ButtonLink href="/admin/exam-templates/new" icon={Plus}>
              New mock test
            </ButtonLink>
          ) : null
        }
      />
      <FilterBar
        values={values}
        onChange={set}
        onReset={reset}
        search={{ placeholder: 'Search mock tests…' }}
        selects={[
          {
            name: 'status',
            label: 'Status',
            allLabel: 'All statuses',
            options: enumOptions(
              CONTENT_STATUSES,
              Object.fromEntries(CONTENT_STATUSES.map((s) => [s, STATUS_META[s].label])),
            ),
          },
          { name: 'gradeId', label: 'Grade', allLabel: 'All grades', options: grades },
        ]}
      />
      <DataTable
        caption="Mock tests"
        columns={columns}
        rows={list.data?.items}
        rowKey={(t) => t.id}
        rowHref={(t) => `/admin/exam-templates/${t.id}`}
        isLoading={list.isLoading}
        isFetching={list.isFetching}
        error={list.error}
        onRetry={() => void list.refetch()}
        sort={parseSort(values.sort)}
        onSortChange={(s) => set({ sort: s })}
        pagination={{
          page,
          pageSize: PAGE_SIZE,
          total: list.data?.total ?? 0,
          onPageChange: (p) => set({ page: p }),
          label: 'mock tests',
        }}
        empty={{
          title: 'No mock tests found',
          message:
            values.q || values.status || values.gradeId
              ? 'Try clearing some filters.'
              : 'Create a mock test and define its sections and rules.',
        }}
      />
    </Page>
  );
}
