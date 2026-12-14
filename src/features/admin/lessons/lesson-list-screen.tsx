'use client';

import { Plus } from 'lucide-react';
import { CONTENT_STATUSES } from '@/shared/constants';
import type { AdminLessonListItem } from '@/shared/types';
import { Badge, ButtonLink, Page, PageHeader } from '@/components/ui';
import { AcademicPicker } from '../components/academic-picker';
import { DataTable, parseSort, type Column } from '../components/data-table';
import { FilterBar } from '../components/filter-bar';
import { StatusBadge } from '../components/status-badge';
import { useCan } from '../hooks/use-can';
import { useLessonList } from '../hooks/use-content';
import { useUrlQuery } from '../hooks/use-url-query';
import { STATUS_META, enumOptions, relativeTime } from '../lib/format';
import { enumParam, intParam, opt } from '../lib/url-query';

const KEYS = ['q', 'status', 'gradeId', 'subjectId', 'chapterId', 'page', 'sort'] as const;
const PAGE_SIZE = 20;

const columns: Column<AdminLessonListItem>[] = [
  { key: 'title', header: 'Title', primary: true, sortKey: 'title', cell: (l) => l.title },
  {
    key: 'status',
    header: 'Status',
    cell: (l) => (
      <span className="flex flex-wrap gap-1">
        <StatusBadge status={l.status} />
        {l.isLive ? <Badge tone="success">Live</Badge> : null}
      </span>
    ),
  },
  {
    key: 'chapter',
    header: 'Chapter / topic',
    cell: (l) => (
      <span className="text-ink-secondary">
        {l.chapter.title}
        {l.topic ? ` › ${l.topic.title}` : ''}
      </span>
    ),
  },
  { key: 'subject', header: 'Subject', cell: (l) => `${l.subject.name} · G${l.grade.level}` },
  { key: 'sections', header: 'Sections', align: 'right', cell: (l) => l.sectionCount },
  { key: 'version', header: 'Version', align: 'right', cell: (l) => `v${l.version}` },
  {
    key: 'updated',
    header: 'Updated',
    sortKey: 'updatedAt',
    cell: (l) => <span className="text-muted">{relativeTime(l.updatedAt)}</span>,
  },
];

export function LessonListScreen() {
  const { values, set, reset } = useUrlQuery(KEYS);
  const can = useCan();
  const page = intParam(values.page, 1);
  const query = {
    q: opt(values.q),
    status: enumParam(values.status, CONTENT_STATUSES),
    gradeId: opt(values.gradeId),
    subjectId: opt(values.subjectId),
    chapterId: opt(values.chapterId),
    sort: opt(values.sort),
    page,
    pageSize: PAGE_SIZE,
  };
  const list = useLessonList(query);
  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Content"
        title="Lessons"
        subtitle="Structured lessons with sections, worked examples and knowledge checks."
        actions={
          can('content.write') ? (
            <ButtonLink href="/admin/lessons/new" icon={Plus}>
              New lesson
            </ButtonLink>
          ) : null
        }
      />
      <FilterBar
        values={values}
        onChange={set}
        onReset={reset}
        search={{ placeholder: 'Search lessons by title…' }}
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
        ]}
      >
        <AcademicPicker
          mode="filter"
          depth="chapter"
          value={{
            gradeId: values.gradeId,
            subjectId: values.subjectId,
            chapterId: values.chapterId,
          }}
          onChange={(v) =>
            set({ gradeId: v.gradeId, subjectId: v.subjectId, chapterId: v.chapterId })
          }
        />
      </FilterBar>
      <DataTable
        caption="Lessons"
        columns={columns}
        rows={list.data?.items}
        rowKey={(l) => l.id}
        rowHref={(l) => `/admin/lessons/${l.id}`}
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
          label: 'lessons',
        }}
        empty={{
          title: 'No lessons found',
          message:
            values.q || values.status || values.gradeId
              ? 'Try clearing some filters.'
              : 'Create the first lesson for a chapter.',
        }}
      />
    </Page>
  );
}
