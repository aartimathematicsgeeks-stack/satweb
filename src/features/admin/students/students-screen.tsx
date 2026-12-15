'use client';

import type { StaffStudentListItem } from '@/shared/types';
import { Badge, Page, PageHeader, StudentAvatar } from '@/components/ui';
import { formatE164 } from '@/shared/phone';
import { gradeLabel } from '@/features/parent/format';
import { DataTable, type Column } from '../components/data-table';
import { FilterBar } from '../components/filter-bar';
import { useUrlQuery } from '../hooks/use-url-query';
import { formatDate } from '../lib/format';
import { intParam } from '../lib/url-query';
import { useStaffStudents } from './hooks';

const KEYS = ['q', 'status', 'page'] as const;
const PAGE_SIZE = 25;
const STATUS_OPTIONS = [
  { value: 'deleted', label: 'Deleted (awaiting erasure)' },
  { value: 'all', label: 'All, including deleted' },
];

/** /admin/students: every child of every parent, for teachers and Super Admins (read-only). */
export function StudentsScreen() {
  const { values, set, reset } = useUrlQuery(KEYS);
  const page = intParam(values.page, 1);
  const status = values.status === 'deleted' || values.status === 'all' ? values.status : 'active';
  const students = useStaffStudents({
    page,
    pageSize: PAGE_SIZE,
    q: values.q || undefined,
    status,
  });

  const columns: Column<StaffStudentListItem>[] = [
    {
      key: 'student',
      header: 'Student',
      primary: true,
      cell: (s) => (
        <span className="flex items-center gap-3">
          <StudentAvatar avatar={s.avatar} size={36} />
          <span className="flex flex-col">
            <span className="font-bold">{s.displayName}</span>
            <span className="text-xs text-muted">{gradeLabel(s)}</span>
            {s.deletedAt ? (
              <span className="mt-0.5">
                <Badge tone="danger">
                  Deleted{s.erasesAt ? `, erased ${formatDate(s.erasesAt)}` : ''}
                </Badge>
              </span>
            ) : null}
          </span>
        </span>
      ),
    },
    {
      key: 'parents',
      header: 'Parent',
      cell: (s) =>
        s.parents.length ? (
          <span className="flex flex-col gap-1">
            {s.parents.map((p) => (
              <span key={p.userId} className="flex flex-col">
                <span className="font-semibold">{p.name ?? p.email}</span>
                {p.name ? <span className="text-xs text-muted">{p.email}</span> : null}
                {p.phone ? (
                  <span className="text-xs text-muted tabular-nums">{formatE164(p.phone)}</span>
                ) : null}
              </span>
            ))}
          </span>
        ) : (
          <span className="text-muted">No parent linked</span>
        ),
    },
    {
      key: 'active',
      header: 'Last active',
      cell: (s) => (s.lastActiveDate ? formatDate(`${s.lastActiveDate}T12:00:00Z`) : 'Not yet'),
    },
    {
      key: 'questions',
      header: 'Questions',
      align: 'right',
      cell: (s) => s.questionsAttempted.toLocaleString(),
    },
    { key: 'xp', header: 'XP', align: 'right', cell: (s) => s.totalXp.toLocaleString() },
    { key: 'created', header: 'Added', cell: (s) => formatDate(s.createdAt) },
  ];

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Teaching"
        title="Students"
        subtitle="Every child added by a parent. Open a student to see their profile, progress, activity calendar and full activity log. Deleted children stay visible until their data is erased."
      />
      <FilterBar
        values={values}
        onChange={(p) => set({ ...p, page: '' })}
        onReset={reset}
        search={{ placeholder: 'Search student, parent name or email…' }}
        selects={[
          {
            name: 'status',
            label: 'Status',
            allLabel: 'Active students',
            options: STATUS_OPTIONS,
          },
        ]}
      />
      <DataTable
        caption="Students"
        columns={columns}
        rows={students.data?.items}
        rowKey={(s) => s.id}
        rowHref={(s) => `/admin/students/${s.id}`}
        isLoading={students.isLoading}
        isFetching={students.isFetching && !students.isLoading}
        error={students.error}
        onRetry={() => void students.refetch()}
        pagination={{
          page,
          pageSize: PAGE_SIZE,
          total: students.data?.total ?? 0,
          onPageChange: (p) => set({ page: String(p) }),
          label: 'students',
        }}
        empty={{ title: 'No students found', message: 'Try a different search or status.' }}
      />
    </Page>
  );
}
