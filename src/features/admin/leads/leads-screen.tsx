'use client';

import {
  CalendarDays,
  CheckCircle2,
  Download,
  RefreshCw,
  Mail,
  MailCheck,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import type { AdminLeadDto, LeadCampaignDto } from '@/shared/types';
import type { LeadFilter } from '@/shared/validation';
import {
  Badge,
  Banner,
  Button,
  Card,
  ConfirmDialog,
  Dialog,
  LoadingState,
  Page,
  PageHeader,
  Stat,
} from '@/components/ui';
import { api, errorMessage } from '@/lib/api';
import { gradeName } from '@/shared/copy/grade';
import { FlashBanner, Meta } from '../components/admin-ui';
import { DataTable, parseSort, type Column } from '../components/data-table';
import { FilterBar } from '../components/filter-bar';
import { useCatalog } from '../hooks/use-academics';
import { useFlash, useResetOnHide } from '../hooks/use-editor-guards';
import { useDeleteLead, useLead, useLeadCampaigns, useLeads, useLeadStats } from '../hooks/use-ops';
import { useUrlQuery } from '../hooks/use-url-query';
import { formatDateTime, humanize, relativeTime } from '../lib/format';
import { intParam } from '../lib/url-query';
import { LeadEmailDialog, type LeadAudience } from './lead-email-dialog';
import { formatE164 } from '@/shared/phone';

const KEYS = ['q', 'grade', 'subject', 'status', 'optIn', 'registered', 'page', 'sort'] as const;
const PAGE_SIZE = 25;
const TEMPLATE_LABEL: Record<string, string> = {
  'lead-results': 'Assessment results',
  'lead-invite': 'Invite to sign up',
  'lead-parent-invite': 'Parent invitation (with pictures)',
  'lead-offer': 'Promo offer',
  'lead-message': 'Custom message',
  'lead-follow-up': 'Follow-up (automatic)',
};

function filterOf(values: Record<string, string>): LeadFilter {
  return {
    q: values.q || undefined,
    grade: values.grade ? Number(values.grade) : undefined,
    subject: values.subject || undefined,
    status: (values.status || undefined) as LeadFilter['status'],
    optIn: (values.optIn || undefined) as LeadFilter['optIn'],
    registered: (values.registered || undefined) as LeadFilter['registered'],
  };
}

function scoreCell(l: AdminLeadDto) {
  const a = l.assessment;
  if (!a) return <span className="text-muted">Not started</span>;
  if (a.status === 'IN_PROGRESS') return <Badge tone="warning">In progress</Badge>;
  return (
    <span className="font-semibold">
      {a.correctCount}/{a.questionCount}
      <span className="text-muted"> · {a.scorePercent}%</span>
    </span>
  );
}

function emailsCell(l: AdminLeadDto) {
  if (l.unsubscribedAt) return <Badge tone="neutral">Unsubscribed</Badge>;
  return l.marketingOptIn ? (
    <Badge tone="success">Opted in</Badge>
  ) : (
    <Badge tone="neutral">Results only</Badge>
  );
}

/** /admin/leads */
export function LeadsScreen() {
  const { values, set, reset } = useUrlQuery(KEYS);
  const page = intParam(values.page, 1);
  const filter = filterOf(values);
  const leads = useLeads({ ...filter, page, pageSize: PAGE_SIZE, sort: values.sort || undefined });
  const stats = useLeadStats();
  const campaigns = useLeadCampaigns();
  const catalog = useCatalog();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [audience, setAudience] = useState<LeadAudience | null>(null);
  const [viewing, setViewing] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const { flash, success, clear, error: showError } = useFlash();
  useResetOnHide(() => {
    setAudience(null);
    setViewing(null);
  });

  const rows = leads.data?.items;
  const allOnPage = !!rows?.length && rows.every((r) => selected.has(r.id));
  const toggle = (id: string) =>
    setSelected((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const togglePage = () =>
    setSelected((s) => {
      const n = new Set(s);
      for (const r of rows ?? []) {
        if (allOnPage) n.delete(r.id);
        else n.add(r.id);
      }
      return n;
    });

  const filtered = Object.values(filter).some((v) => v !== undefined);
  const total = leads.data?.total ?? 0;

  const exportCsv = async () => {
    setExporting(true);
    try {
      const csv = await api.admin.leads.exportCsv(filter);
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      showError(errorMessage(e));
    } finally {
      setExporting(false);
    }
  };

  const columns: Column<AdminLeadDto>[] = [
    {
      key: 'select',
      header: 'Select',
      headerCell: (
        <input
          type="checkbox"
          aria-label={
            allOnPage ? 'Unselect all leads on this page' : 'Select all leads on this page'
          }
          checked={allOnPage}
          onChange={togglePage}
          className="size-4 cursor-pointer accent-[var(--color-primary)]"
        />
      ),
      cell: (l) => (
        <input
          type="checkbox"
          aria-label={`Select ${l.email}`}
          checked={selected.has(l.id)}
          onChange={() => toggle(l.id)}
          onClick={(e) => e.stopPropagation()}
          className="size-4 cursor-pointer accent-[var(--color-primary)]"
        />
      ),
    },
    {
      key: 'email',
      header: 'Email',
      primary: true,
      sortKey: 'email',
      cell: (l) => (
        <button
          type="button"
          onClick={() => setViewing(l.id)}
          className="flex cursor-pointer flex-col text-left"
        >
          <span className="font-bold text-primary hover:underline">{l.email}</span>
          {l.phone ? (
            <span className="text-xs text-ink-secondary tabular-nums">{formatE164(l.phone)}</span>
          ) : null}
          {l.hasAccount ? <span className="text-xs text-success-ink">Has an account</span> : null}
        </button>
      ),
    },
    {
      key: 'grade',
      header: 'Program',
      sortKey: 'gradeLevel',
      cell: (l) => (
        <span className="flex flex-col">
          <span>{gradeName(l.gradeLevel)}</span>
          <span className="text-xs text-muted">{l.subjectName ?? 'Mixed'}</span>
        </span>
      ),
    },
    { key: 'score', header: 'Assessment', cell: scoreCell },
    { key: 'emails', header: 'Emails', cell: emailsCell },
    {
      key: 'country',
      header: 'Country',
      hideOnCard: true,
      cell: (l) => l.countryCode ?? 'Unknown',
    },
    {
      key: 'created',
      header: 'Joined',
      sortKey: 'createdAt',
      cell: (l) => <span title={formatDateTime(l.createdAt)}>{relativeTime(l.createdAt)}</span>,
    },
  ];

  const subjects = catalog.data?.subjects ?? [];

  return (
    <Page>
      <PageHeader
        title="Leads"
        subtitle="Parents who gave their email for the free assessment."
        actions={
          <>
            <Button
              variant="secondary"
              icon={RefreshCw}
              loading={leads.isFetching || stats.isFetching || campaigns.isFetching}
              onClick={() => {
                void leads.refetch();
                void stats.refetch();
                void campaigns.refetch();
              }}
            >
              Refresh
            </Button>
            <Button variant="secondary" icon={Download} onClick={exportCsv} loading={exporting}>
              Export CSV
            </Button>
            <Button
              icon={Mail}
              disabled={!total}
              onClick={() =>
                setAudience({
                  kind: 'filter',
                  filter,
                  label: filtered ? `all ${total} leads matching the filter` : `all ${total} leads`,
                })
              }
            >
              {filtered ? 'Email filtered leads' : 'Email all leads'}
            </Button>
          </>
        }
      />
      <FlashBanner flash={flash} onDismiss={clear} />

      <Card className="grid grid-cols-2 gap-5 p-5 sm:grid-cols-3 lg:grid-cols-5">
        <Stat icon={Users} label="Leads" value={stats.data?.total ?? '…'} />
        <Stat
          icon={CalendarDays}
          tone="info"
          label="Last 7 days"
          value={stats.data?.last7Days ?? '…'}
        />
        <Stat
          icon={CheckCircle2}
          tone="success"
          label="Finished the assessment"
          value={stats.data?.completed ?? '…'}
        />
        <Stat
          icon={MailCheck}
          tone="warning"
          label="Can be emailed"
          value={stats.data?.reachable ?? '…'}
        />
        <Stat
          icon={UserCheck}
          tone="success"
          label="Created an account"
          value={stats.data?.registered ?? '…'}
        />
      </Card>

      <FilterBar
        values={values}
        onChange={(p) => set(p)}
        onReset={reset}
        search={{ placeholder: 'Search email or mobile…' }}
        selects={[
          {
            name: 'subject',
            label: 'Subject',
            allLabel: 'All subjects',
            options: [
              { value: 'MIXED', label: 'Mixed' },
              ...subjects.map((s) => ({ value: s.code, label: s.name })),
            ],
          },
          {
            name: 'status',
            label: 'Assessment',
            allLabel: 'Any assessment',
            options: [
              { value: 'completed', label: 'Finished' },
              { value: 'started', label: 'In progress' },
            ],
          },
          {
            name: 'optIn',
            label: 'Emails',
            allLabel: 'Any email choice',
            options: [
              { value: 'yes', label: 'Opted in' },
              { value: 'no', label: 'Not opted in / unsubscribed' },
            ],
          },
          {
            name: 'registered',
            label: 'Account',
            allLabel: 'With or without account',
            options: [
              { value: 'yes', label: 'Has an account' },
              { value: 'no', label: 'No account yet' },
            ],
          },
        ]}
      />

      {rows?.length ? (
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <button
            type="button"
            onClick={togglePage}
            className="cursor-pointer font-semibold text-primary underline"
          >
            {allOnPage ? 'Unselect this page' : 'Select this page'}
          </button>
          {selected.size ? (
            <>
              <span className="text-ink-secondary">{selected.size} selected</span>
              <Button
                size="sm"
                icon={Mail}
                onClick={() => setAudience({ kind: 'selected', leadIds: [...selected] })}
              >
                Email selected
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setSelected(new Set())}>
                Clear
              </Button>
            </>
          ) : null}
        </div>
      ) : null}

      <DataTable
        caption="Leads"
        columns={columns}
        rows={rows}
        rowKey={(l) => l.id}
        isLoading={leads.isLoading}
        isFetching={leads.isFetching && !leads.isLoading}
        error={leads.error}
        onRetry={() => void leads.refetch()}
        sort={parseSort(values.sort)}
        onSortChange={(s) => set({ sort: s ?? '' })}
        pagination={{
          page,
          pageSize: PAGE_SIZE,
          total,
          onPageChange: (p) => set({ page: p }),
          label: 'leads',
        }}
        empty={{
          title: filtered ? 'No leads match' : 'No leads yet',
          message: filtered
            ? 'Try a different filter.'
            : 'Leads appear here when parents start the free assessment at /free-assessment.',
        }}
      />

      <Campaigns campaigns={campaigns} />

      {audience ? (
        <LeadEmailDialog
          open
          audience={audience}
          onClose={() => setAudience(null)}
          onSent={(n) => {
            setAudience(null);
            setSelected(new Set());
            success(
              `Queued ${n} ${n === 1 ? 'email' : 'emails'}. They go out over the next few minutes.`,
            );
          }}
        />
      ) : null}
      {viewing ? (
        <LeadDetailDialog
          id={viewing}
          onClose={() => setViewing(null)}
          onDeleted={(email) => {
            setViewing(null);
            setSelected((s) => {
              const n = new Set(s);
              n.delete(viewing);
              return n;
            });
            success(`Deleted ${email}.`);
          }}
        />
      ) : null}
    </Page>
  );
}

// ----------------------------------------------------------------------------- one lead

function LeadDetailDialog({
  id,
  onClose,
  onDeleted,
}: {
  id: string;
  onClose: () => void;
  onDeleted: (email: string) => void;
}) {
  const lead = useLead(id);
  const remove = useDeleteLead();
  const [confirm, setConfirm] = useState(false);
  const l = lead.data;
  return (
    <Dialog
      open
      onClose={onClose}
      title={l?.email ?? 'Lead'}
      size="lg"
      actions={
        <>
          <Button variant="ghost" icon={Trash2} onClick={() => setConfirm(true)} disabled={!l}>
            Delete lead
          </Button>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </>
      }
    >
      {!l ? (
        lead.isError ? (
          <Banner tone="danger">{errorMessage(lead.error)}</Banner>
        ) : (
          <LoadingState />
        )
      ) : (
        <div className="flex flex-col gap-5">
          <dl className="grid gap-3 sm:grid-cols-2">
            <Meta label="Program">{gradeName(l.gradeLevel)}</Meta>
            <Meta label="Subject">{l.subjectName ?? 'Mixed'}</Meta>
            <Meta label="Joined">{formatDateTime(l.createdAt)}</Meta>
            <Meta label="Mobile">
              {l.phone ? (
                <a href={`tel:${l.phone}`} className="font-semibold text-primary hover:underline">
                  {formatE164(l.phone)}
                </a>
              ) : (
                'Not given'
              )}
            </Meta>
            <Meta label="Country">{l.countryCode ?? 'Unknown'}</Meta>
            <Meta label="Marketing emails">
              {l.unsubscribedAt
                ? `Unsubscribed ${formatDateTime(l.unsubscribedAt)}`
                : l.marketingOptIn
                  ? 'Opted in'
                  : 'Not opted in (results email only)'}
            </Meta>
            <Meta label="Account">{l.hasAccount ? 'Has a parent account' : 'No account yet'}</Meta>
            <Meta label="Assessment">
              {!l.assessment
                ? 'Not started'
                : l.assessment.status === 'COMPLETED'
                  ? `${l.assessment.correctCount} of ${l.assessment.questionCount} (${l.assessment.scorePercent}%), ${formatDateTime(l.assessment.completedAt)}`
                  : `In progress since ${formatDateTime(l.assessment.startedAt)}`}
            </Meta>
            <Meta label="Source">
              {humanize(l.source)} · notice {l.noticeVersion}
            </Meta>
          </dl>
          {l.strengths.length || l.focus.length ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <TopicBlock title="Went well" items={l.strengths} />
              <TopicBlock title="Worth practicing" items={l.focus} />
            </div>
          ) : null}
          <div className="flex flex-col gap-2">
            <h3 className="font-bold">Emails</h3>
            {l.emails.length ? (
              <ul className="flex flex-col divide-y divide-border rounded-field border border-border">
                {l.emails.map((e) => (
                  <li
                    key={e.id}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 text-sm"
                  >
                    <span className="flex flex-col">
                      <span className="font-semibold">{e.subject}</span>
                      <span className="text-xs text-muted">
                        {TEMPLATE_LABEL[e.template] ?? e.template} ·{' '}
                        {formatDateTime(e.sentAt ?? e.createdAt)}
                      </span>
                    </span>
                    <Badge
                      tone={
                        e.status === 'SENT'
                          ? 'success'
                          : e.status === 'FAILED'
                            ? 'danger'
                            : 'neutral'
                      }
                    >
                      {humanize(e.status)}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted">No emails yet.</p>
            )}
          </div>
        </div>
      )}
      <ConfirmDialog
        open={confirm}
        title="Delete this lead?"
        tone="danger"
        message="Deletes the email address, the assessment and the email history for good. Use this for deletion requests."
        confirmLabel="Delete"
        loading={remove.isPending}
        onCancel={() => setConfirm(false)}
        onConfirm={() =>
          l &&
          remove.mutate(l.id, {
            onSuccess: () => onDeleted(l.email),
            onSettled: () => setConfirm(false),
          })
        }
      >
        {remove.isError ? <Banner tone="danger">{errorMessage(remove.error)}</Banner> : null}
      </ConfirmDialog>
    </Dialog>
  );
}

function TopicBlock({
  title,
  items,
}: {
  title: string;
  items: { title: string; subjectName: string; correct: number; total: number }[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3 className="font-bold">{title}</h3>
      {items.length ? (
        <ul className="flex flex-col gap-1 text-sm">
          {items.map((t) => (
            <li key={`${t.subjectName}-${t.title}`} className="flex justify-between gap-2">
              <span>
                {t.title} <span className="text-muted">· {t.subjectName}</span>
              </span>
              <span className="text-ink-secondary">
                {t.correct}/{t.total}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted">None</p>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------- history

function Campaigns({ campaigns }: { campaigns: ReturnType<typeof useLeadCampaigns> }) {
  const columns: Column<LeadCampaignDto>[] = [
    {
      key: 'subject',
      header: 'Email',
      primary: true,
      cell: (c) => (
        <span className="flex flex-col">
          <span className="font-bold">{c.subject}</span>
          <span className="text-xs text-muted">{TEMPLATE_LABEL[c.template] ?? c.template}</span>
        </span>
      ),
    },
    {
      key: 'progress',
      header: 'Delivered',
      cell: (c) => (
        <span className="flex flex-col text-sm">
          <span className="font-semibold">
            {c.sent} of {c.recipientCount} sent
          </span>
          <span className="text-xs text-muted">
            {[
              c.pending ? `${c.pending} queued` : null,
              c.skipped ? `${c.skipped} skipped (unsubscribed)` : null,
              c.failed ? `${c.failed} failed` : null,
            ]
              .filter(Boolean)
              .join(' · ') || 'Done'}
          </span>
        </span>
      ),
    },
    { key: 'by', header: 'Sent by', hideOnCard: true, cell: (c) => c.createdByEmail ?? 'Unknown' },
    {
      key: 'when',
      header: 'When',
      cell: (c) => <span title={formatDateTime(c.createdAt)}>{relativeTime(c.createdAt)}</span>,
    },
  ];
  return (
    <section className="flex flex-col gap-3" aria-labelledby="campaigns-heading">
      <h2 id="campaigns-heading" className="text-lg font-extrabold">
        Emails sent to leads
      </h2>
      <DataTable
        caption="Emails sent to leads"
        columns={columns}
        rows={campaigns.data}
        rowKey={(c) => c.id}
        isLoading={campaigns.isLoading}
        error={campaigns.error}
        onRetry={() => void campaigns.refetch()}
        empty={{
          title: 'Nothing sent yet',
          message: 'Bulk emails you send from this page are listed here.',
        }}
      />
    </section>
  );
}
