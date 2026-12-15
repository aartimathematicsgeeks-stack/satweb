'use client';

import { useState } from 'react';
import { ACTIVITY_TYPES, type ActivityType } from '@/shared/constants';
import type { StaffActivityItem } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  Card,
  Select,
  Skeleton,
  TextField,
  type BadgeTone,
} from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { formatDuration } from '@/features/parent/format';
import { DataTable, type Column } from '../components/data-table';
import { ACTIVITY_LABEL, dayLabel } from './calendar';
import { useStaffActivities } from './hooks';

const PAGE_SIZE = 50;
const TONE: Record<ActivityType, BadgeTone> = {
  LESSON_SECTION_COMPLETED: 'neutral',
  LESSON_COMPLETED: 'primary',
  PRACTICE_ANSWER: 'neutral',
  PRACTICE_COMPLETED: 'primary',
  EXAM_STARTED: 'warning',
  EXAM_SUBMITTED: 'success',
  ACHIEVEMENT_EARNED: 'success',
};

/** Clock time of an activity in the child's own time zone (the zone its dates are counted in). */
function timeIn(iso: string, timeZone: string, withDate: boolean): string {
  const opts: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: '2-digit',
    ...(withDate ? { day: 'numeric', month: 'short', year: 'numeric' } : {}),
  };
  try {
    return new Intl.DateTimeFormat('en', { ...opts, timeZone }).format(new Date(iso));
  } catch {
    return new Intl.DateTimeFormat('en', opts).format(new Date(iso));
  }
}

function columns(timeZone: string, withDate: boolean): Column<StaffActivityItem>[] {
  return [
    {
      key: 'time',
      header: withDate ? 'When' : 'Time',
      cell: (a) => (
        <span className="tabular-nums whitespace-nowrap">
          {timeIn(a.occurredAt, timeZone, withDate)}
        </span>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      cell: (a) => <Badge tone={TONE[a.type]}>{ACTIVITY_LABEL[a.type]}</Badge>,
    },
    {
      key: 'title',
      header: 'Activity',
      primary: true,
      cell: (a) => (
        <span className="flex flex-col">
          <span className="font-semibold">{a.title}</span>
          {a.detail ? <span className="text-xs text-muted">{a.detail}</span> : null}
        </span>
      ),
    },
    {
      key: 'duration',
      header: 'Time spent',
      align: 'right',
      cell: (a) => (a.durationSec ? formatDuration(a.durationSec) : ''),
    },
    { key: 'xp', header: 'XP', align: 'right', cell: (a) => (a.xp ? `+${a.xp}` : '') },
  ];
}

/** Every activity of one day (used under the calendar's day panel). */
export function DayActivities({
  studentId,
  date,
  timeZone,
}: {
  studentId: string;
  date: string;
  timeZone: string;
}) {
  const [page, setPage] = useState(1);
  const list = useStaffActivities(studentId, { date, page, pageSize: PAGE_SIZE });
  return (
    <div className="flex flex-col gap-3 border-t border-border pt-4">
      <h3 className="text-sm font-bold text-muted">Everything on {dayLabel(date)}</h3>
      <DataTable
        caption={`Activities on ${date}`}
        columns={columns(timeZone, false)}
        rows={list.data?.items}
        rowKey={(a) => a.id}
        isLoading={list.isLoading}
        isFetching={list.isFetching && !list.isLoading}
        error={list.error}
        onRetry={() => void list.refetch()}
        pagination={{
          page,
          pageSize: PAGE_SIZE,
          total: list.data?.total ?? 0,
          onPageChange: setPage,
          label: 'activities',
        }}
        empty={{ title: 'No activities', message: 'Nothing was recorded on this day.' }}
      />
    </div>
  );
}

/** The raw activity log: every recorded lesson step, answer, session, test and badge. */
export function ActivityLog({ studentId, timeZone }: { studentId: string; timeZone: string }) {
  const [page, setPage] = useState(1);
  const [type, setType] = useState<ActivityType | ''>('');
  const [date, setDate] = useState('');
  const list = useStaffActivities(studentId, {
    page,
    pageSize: PAGE_SIZE,
    type: type || undefined,
    date: date || undefined,
  });
  return (
    <Card className="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-extrabold">Activity log</h2>
        <p className="text-sm text-muted">
          Every recorded activity, newest first. Times are in the student’s time zone ({timeZone}).
        </p>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-56">
          <Select
            label="Type"
            value={type}
            onChange={(e) => {
              setType(e.target.value as ActivityType | '');
              setPage(1);
            }}
            options={[
              { value: '', label: 'All types' },
              ...ACTIVITY_TYPES.map((t) => ({ value: t, label: ACTIVITY_LABEL[t] })),
            ]}
          />
        </div>
        <div className="w-48">
          <TextField
            label="Day"
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setPage(1);
            }}
          />
        </div>
        {type || date ? (
          <Button
            variant="ghost"
            onClick={() => {
              setType('');
              setDate('');
              setPage(1);
            }}
          >
            Clear filters
          </Button>
        ) : null}
      </div>
      {list.isError && !list.data ? (
        <Banner tone="danger">{errorMessage(list.error)}</Banner>
      ) : !list.data && list.isLoading ? (
        <Skeleton className="h-64 w-full rounded-card" />
      ) : (
        <DataTable
          caption="Activity log"
          columns={columns(timeZone, true)}
          rows={list.data?.items}
          rowKey={(a) => a.id}
          isLoading={list.isLoading}
          isFetching={list.isFetching && !list.isLoading}
          error={list.error}
          onRetry={() => void list.refetch()}
          pagination={{
            page,
            pageSize: PAGE_SIZE,
            total: list.data?.total ?? 0,
            onPageChange: setPage,
            label: 'activities',
          }}
          empty={{
            title: 'No activities',
            message: type || date ? 'Nothing matches these filters.' : 'No learning recorded yet.',
          }}
        />
      )}
    </Card>
  );
}
