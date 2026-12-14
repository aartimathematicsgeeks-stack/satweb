'use client';

import { Plus, Sparkles, Upload } from 'lucide-react';
import {
  CONTENT_STATUSES,
  DIFFICULTIES,
  Permission,
  QUESTION_SOURCES,
  QUESTION_TYPE_LABELS,
  QUESTION_TYPES,
} from '@/shared/constants';
import type { AdminQuestionListItem } from '@/shared/types';
import { Badge, ButtonLink, Page, PageHeader } from '@/components/ui';
import { plainText } from '@/features/content/rich-text';
import { AcademicPicker } from '../components/academic-picker';
import { DataTable, parseSort, type Column } from '../components/data-table';
import { FilterBar } from '../components/filter-bar';
import { StatusBadge } from '../components/status-badge';
import { useCan } from '../hooks/use-can';
import { useQuestionList } from '../hooks/use-content';
import { useUrlQuery } from '../hooks/use-url-query';
import {
  DIFFICULTY_LABELS,
  DIFFICULTY_TONE,
  SOURCE_LABELS,
  STATUS_META,
  enumOptions,
  relativeTime,
  formatDateTime,
} from '../lib/format';
import { enumParam, intParam, opt } from '../lib/url-query';

const KEYS = [
  'q',
  'status',
  'type',
  'difficulty',
  'source',
  'gradeId',
  'subjectId',
  'chapterId',
  'topicId',
  'page',
  'sort',
] as const;
const PAGE_SIZE = 25;

const columns: Column<AdminQuestionListItem>[] = [
  {
    key: 'stem',
    header: 'Question',
    primary: true,
    className: 'min-w-72 max-w-xl',
    cell: (q) => (
      <span className="line-clamp-2">{plainText(q.stemPreview) || 'Untitled question'}</span>
    ),
  },
  { key: 'status', header: 'Status', cell: (q) => <StatusBadge status={q.status} /> },
  {
    key: 'type',
    header: 'Type',
    cell: (q) => <span className="whitespace-nowrap">{QUESTION_TYPE_LABELS[q.type]}</span>,
  },
  {
    key: 'difficulty',
    header: 'Difficulty',
    sortKey: 'difficulty',
    cell: (q) => (
      <Badge tone={DIFFICULTY_TONE[q.difficulty]}>{DIFFICULTY_LABELS[q.difficulty]}</Badge>
    ),
  },
  {
    key: 'topic',
    header: 'Topic',
    cell: (q) => (
      <span className="text-ink-secondary">
        <span className="font-semibold">{q.topic.title}</span>
        <span className="block text-xs text-muted">
          Grade {q.grade.level} · {q.subject.name} · {q.chapter.title}
        </span>
      </span>
    ),
  },
  {
    key: 'source',
    header: 'Source',
    hideOnCard: true,
    cell: (q) => <span className="text-ink-secondary">{SOURCE_LABELS[q.source]}</span>,
  },
  {
    key: 'version',
    header: 'Version',
    align: 'center',
    cell: (q) => (
      <span
        className="whitespace-nowrap text-ink-secondary"
        title={q.publishedVersion ? `Students see v${q.publishedVersion}` : 'Never published'}
      >
        v{q.currentVersion}
        {q.publishedVersion && q.publishedVersion !== q.currentVersion ? (
          <span className="text-xs text-muted"> (live v{q.publishedVersion})</span>
        ) : null}
      </span>
    ),
  },
  {
    key: 'updatedAt',
    header: 'Updated',
    sortKey: 'updatedAt',
    cell: (q) => (
      <time
        dateTime={q.updatedAt}
        title={formatDateTime(q.updatedAt)}
        className="whitespace-nowrap text-ink-secondary"
      >
        {relativeTime(q.updatedAt)}
      </time>
    ),
  },
];

export function QuestionListScreen() {
  const can = useCan();
  const { values, set, reset } = useUrlQuery(KEYS);
  const page = intParam(values.page, 1);
  const query = {
    q: opt(values.q),
    status: enumParam(values.status, CONTENT_STATUSES),
    type: enumParam(values.type, QUESTION_TYPES),
    difficulty: enumParam(values.difficulty, DIFFICULTIES),
    source: enumParam(values.source, QUESTION_SOURCES),
    gradeId: opt(values.gradeId),
    subjectId: opt(values.subjectId),
    chapterId: opt(values.chapterId),
    topicId: opt(values.topicId),
    sort: opt(values.sort),
    page,
    pageSize: PAGE_SIZE,
  };
  const list = useQuestionList(query);
  const filtered = Object.entries(values).some(([k, v]) => k !== 'page' && k !== 'sort' && v);

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Content"
        title="Question bank"
        subtitle={
          list.data
            ? `${list.data.total.toLocaleString('en')} question${list.data.total === 1 ? '' : 's'}${filtered ? ' match your filters' : ''}`
            : 'Every practice and exam question, with versions and review status.'
        }
        actions={
          can(Permission.CONTENT_WRITE) ? (
            <>
              <ButtonLink href="/admin/imports" variant="secondary" size="sm" icon={Upload}>
                Import
              </ButtonLink>
              {can(Permission.AI_GENERATE) ? (
                <ButtonLink href="/admin/ai" variant="secondary" size="sm" icon={Sparkles}>
                  Generate with AI
                </ButtonLink>
              ) : null}
              <ButtonLink href="/admin/questions/new" size="sm" icon={Plus}>
                New question
              </ButtonLink>
            </>
          ) : null
        }
      />
      <FilterBar
        values={values}
        onChange={set}
        onReset={reset}
        search={{ placeholder: 'Search question text, tags…' }}
        selects={[
          {
            name: 'status',
            label: 'Status',
            allLabel: 'All statuses',
            options: CONTENT_STATUSES.map((s) => ({ value: s, label: STATUS_META[s].label })),
          },
          {
            name: 'type',
            label: 'Type',
            allLabel: 'All types',
            options: QUESTION_TYPES.map((t) => ({ value: t, label: QUESTION_TYPE_LABELS[t] })),
          },
          {
            name: 'difficulty',
            label: 'Difficulty',
            allLabel: 'Any difficulty',
            options: enumOptions(DIFFICULTIES, DIFFICULTY_LABELS),
          },
          {
            name: 'source',
            label: 'Source',
            allLabel: 'Any source',
            options: enumOptions(QUESTION_SOURCES, SOURCE_LABELS),
          },
        ]}
      >
        <AcademicPicker
          mode="filter"
          depth="topic"
          value={values}
          onChange={(v) =>
            set({
              gradeId: v.gradeId,
              subjectId: v.subjectId,
              chapterId: v.chapterId,
              topicId: v.topicId,
            })
          }
        />
      </FilterBar>
      <DataTable
        caption="Questions"
        columns={columns}
        rows={list.data?.items}
        rowKey={(q) => q.id}
        rowHref={(q) => `/admin/questions/${q.id}`}
        isLoading={list.isLoading}
        isFetching={list.isFetching && !list.isLoading}
        error={list.error}
        onRetry={() => void list.refetch()}
        sort={parseSort(values.sort)}
        onSortChange={(sort) => set({ sort })}
        pagination={{
          page,
          pageSize: PAGE_SIZE,
          total: list.data?.total ?? 0,
          onPageChange: (p) => set({ page: p }),
          label: 'questions',
        }}
        empty={
          filtered
            ? {
                title: 'No questions match',
                message: 'Try removing a filter or searching for different words.',
              }
            : {
                title: 'The question bank is empty',
                message: 'Write a question, import a CSV/JSON file, or generate drafts with AI.',
                action: can(Permission.CONTENT_WRITE) ? (
                  <ButtonLink href="/admin/questions/new" icon={Plus}>
                    New question
                  </ButtonLink>
                ) : undefined,
              }
        }
      />
    </Page>
  );
}
