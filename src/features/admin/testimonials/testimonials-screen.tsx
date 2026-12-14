'use client';

import { Eye, EyeOff, Mail, Pencil, Plus, Send, Star, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { TestimonialCandidateDto, TestimonialDto, TestimonialStatus } from '@/shared/types';
import { testimonialCreateSchema } from '@/shared/validation';
import {
  Badge,
  Banner,
  Button,
  Checkbox,
  ConfirmDialog,
  Dialog,
  Page,
  PageHeader,
  Select,
  TextArea,
  TextField,
} from '@/components/ui';
import { errorMessage, fieldErrors } from '@/lib/api';
import { FlashBanner } from '../components/admin-ui';
import { DataTable, type Column } from '../components/data-table';
import { useCatalog } from '../hooks/use-academics';
import { useFlash, useResetOnHide } from '../hooks/use-editor-guards';
import {
  useCreateTestimonial,
  useDeleteTestimonial,
  useRequestTestimonials,
  useResendTestimonialRequest,
  useTestimonialCandidates,
  useTestimonials,
  useUpdateTestimonial,
} from '../hooks/use-ops';

type EditableStatus = Exclude<TestimonialStatus, 'REQUESTED'>;

const STATUS: Record<
  TestimonialStatus,
  { label: string; tone: 'success' | 'neutral' | 'warning' }
> = {
  PUBLISHED: { label: 'On website', tone: 'success' },
  SUBMITTED: { label: 'Draft', tone: 'warning' },
  HIDDEN: { label: 'Hidden', tone: 'neutral' },
  REQUESTED: { label: 'Requested', tone: 'neutral' },
};

const STATUS_OPTIONS: { value: EditableStatus; label: string }[] = [
  { value: 'SUBMITTED', label: 'Draft (not on the website)' },
  { value: 'PUBLISHED', label: 'Published on the website' },
  { value: 'HIDDEN', label: 'Hidden' },
];

/** ISO → yyyy-mm-dd for <input type="date"> (local), and back (noon local, so the day is stable). */
function toDateInput(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function fromDateInput(v: string): string | null {
  return v ? new Date(`${v}T12:00:00`).toISOString() : null;
}

/** /admin/testimonials */
export function TestimonialsScreen() {
  const list = useTestimonials();
  const update = useUpdateTestimonial();
  const remove = useDeleteTestimonial();
  const resend = useResendTestimonialRequest();
  const [creating, setCreating] = useState(false);
  const [requesting, setRequesting] = useState(false);
  const [editing, setEditing] = useState<TestimonialDto | null>(null);
  const [deleting, setDeleting] = useState<TestimonialDto | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const { flash, success, error: flashError, clear } = useFlash();
  useResetOnHide(() => {
    setCreating(false);
    setRequesting(false);
    setEditing(null);
    setDeleting(null);
  });

  const togglePublished = async (t: TestimonialDto) => {
    clear();
    const status: EditableStatus = t.status === 'PUBLISHED' ? 'HIDDEN' : 'PUBLISHED';
    try {
      await update.mutateAsync({ id: t.id, body: { status } });
      success(
        status === 'PUBLISHED'
          ? `${t.authorName}’s testimonial is now on the website.`
          : `${t.authorName}’s testimonial is hidden from the website.`,
      );
    } catch (e) {
      flashError(errorMessage(e));
    }
  };

  const runResend = async (t: TestimonialDto) => {
    clear();
    try {
      await resend.mutateAsync(t.id);
      success(`Request sent again to ${t.userEmail ?? t.authorName}.`);
    } catch (e) {
      flashError(errorMessage(e));
    }
  };

  const runDelete = async () => {
    if (!deleting) return;
    setDeleteError(null);
    try {
      await remove.mutateAsync(deleting.id);
      success(`${deleting.authorName}’s testimonial deleted.`);
      setDeleting(null);
    } catch (e) {
      setDeleteError(errorMessage(e));
    }
  };

  const columns: Column<TestimonialDto>[] = [
    {
      key: 'author',
      header: 'Author',
      primary: true,
      cell: (t) => (
        <span className="flex flex-col">
          <span className="font-bold">{t.authorName}</span>
          <span className="text-xs text-muted">
            {[t.authorRole, t.city, t.countryCode].filter(Boolean).join(' · ') || '–'}
          </span>
          {t.userEmail ? <span className="text-xs text-muted">{t.userEmail}</span> : null}
        </span>
      ),
    },
    {
      key: 'body',
      header: 'Testimonial',
      cell: (t) => (
        <span className="line-clamp-3 max-w-md text-sm text-ink-secondary" title={t.body}>
          {t.body ||
            (t.status === 'REQUESTED' && t.requestedAt
              ? `Not written yet. Asked ${new Date(t.requestedAt).toLocaleDateString()}.`
              : '–')}
        </span>
      ),
    },
    {
      key: 'rating',
      header: 'Rating',
      cell: (t) =>
        t.rating ? (
          <span className="flex items-center gap-1 font-semibold">
            {t.rating}
            <Star className="size-4 fill-warning text-warning" aria-label="stars" />
          </span>
        ) : (
          '–'
        ),
    },
    {
      key: 'status',
      header: 'Status',
      cell: (t) => (
        <span className="flex flex-wrap gap-1">
          <Badge tone={STATUS[t.status].tone}>{STATUS[t.status].label}</Badge>
          {t.featured ? <Badge tone="warning">Featured</Badge> : null}
        </span>
      ),
    },
    {
      key: 'order',
      header: 'Order',
      align: 'right',
      cell: (t) => t.sortOrder,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (t) => (
        <span className="flex justify-end gap-1">
          {t.status === 'REQUESTED' ? (
            <Button
              size="sm"
              variant="secondary"
              icon={Mail}
              loading={resend.isPending && resend.variables === t.id}
              onClick={() => void runResend(t)}
              title="Email the request again (at most once a day)"
            >
              Resend
            </Button>
          ) : (
            <Button size="sm" variant="secondary" icon={Pencil} onClick={() => setEditing(t)}>
              Edit
            </Button>
          )}
          {t.status !== 'REQUESTED' ? (
            <Button
              size="sm"
              variant="ghost"
              icon={t.status === 'PUBLISHED' ? EyeOff : Eye}
              loading={update.isPending && update.variables?.id === t.id}
              onClick={() => void togglePublished(t)}
            >
              {t.status === 'PUBLISHED' ? 'Hide' : 'Publish'}
            </Button>
          ) : null}
          <Button
            size="sm"
            variant="ghost"
            icon={Trash2}
            className="text-danger-ink hover:bg-danger-soft"
            onClick={() => setDeleting(t)}
          >
            Delete
          </Button>
        </span>
      ),
    },
  ];

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Website"
        title="Testimonials"
        subtitle="Ask parents for a testimonial by email, or add one they sent you. Parents’ answers arrive as drafts; published ones appear on the homepage (up to 6: featured first, then by order)."
        actions={
          <>
            <Button icon={Send} onClick={() => setRequesting(true)}>
              Request testimonials
            </Button>
            <Button variant="secondary" icon={Plus} onClick={() => setCreating(true)}>
              Add by hand
            </Button>
          </>
        }
      />
      <FlashBanner flash={flash} onDismiss={clear} />
      <DataTable
        caption="Testimonials"
        columns={columns}
        rows={list.data}
        rowKey={(t) => t.id}
        isLoading={list.isLoading}
        error={list.error}
        onRetry={() => void list.refetch()}
        empty={{
          title: 'No testimonials yet',
          message:
            'Request one from parents, or add one a parent sent you. The homepage section stays hidden until one is published.',
        }}
      />
      <p className="text-sm text-muted">
        Only add testimonials a real parent wrote and agreed to have published, under the name they
        agreed to. Keep a note of where each came from.
      </p>

      {creating ? <TestimonialDialog onClose={() => setCreating(false)} onSaved={success} /> : null}
      {requesting ? <RequestDialog onClose={() => setRequesting(false)} onSent={success} /> : null}
      {editing ? (
        <TestimonialDialog
          key={editing.id}
          testimonial={editing}
          onClose={() => setEditing(null)}
          onSaved={success}
        />
      ) : null}
      {deleting ? (
        <ConfirmDialog
          open
          title={
            deleting.status === 'REQUESTED'
              ? `Cancel the request to ${deleting.userEmail ?? deleting.authorName}?`
              : `Delete ${deleting.authorName}’s testimonial?`
          }
          message={
            deleting.status === 'REQUESTED'
              ? 'The link in the email stops working. You can ask this parent again afterwards.'
              : 'It is removed from the website and can’t be restored. To take it off the site but keep it, hide it instead.'
          }
          confirmLabel="Delete"
          tone="danger"
          loading={remove.isPending}
          onConfirm={() => void runDelete()}
          onCancel={() => {
            setDeleting(null);
            setDeleteError(null);
          }}
        >
          {deleteError ? <Banner tone="danger">{deleteError}</Banner> : null}
        </ConfirmDialog>
      ) : null}
    </Page>
  );
}

/** Add (no `testimonial`) or edit a testimonial. */
function TestimonialDialog({
  testimonial: t,
  onClose,
  onSaved,
}: {
  testimonial?: TestimonialDto;
  onClose: () => void;
  onSaved: (m: string) => void;
}) {
  const catalog = useCatalog();
  const create = useCreateTestimonial();
  const update = useUpdateTestimonial();
  const [authorName, setAuthorName] = useState(t?.authorName ?? '');
  const [authorRole, setAuthorRole] = useState(t?.authorRole ?? '');
  const [city, setCity] = useState(t?.city ?? '');
  const [countryCode, setCountryCode] = useState(t?.countryCode ?? '');
  const [rating, setRating] = useState(t?.rating ? String(t.rating) : '5');
  const [body, setBody] = useState(t?.body ?? '');
  const [status, setStatus] = useState<EditableStatus>(
    t && t.status !== 'REQUESTED' ? t.status : 'SUBMITTED',
  );
  const [featured, setFeatured] = useState(t?.featured ?? false);
  const [sortOrder, setSortOrder] = useState(String(t?.sortOrder ?? 0));
  const [sourceNote, setSourceNote] = useState(t?.sourceNote ?? '');
  const [submittedAt, setSubmittedAt] = useState(
    toDateInput(t?.submittedAt ?? new Date().toISOString()),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  const countries = [...(catalog.data?.countries ?? [])].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  // Keep a code that isn't in the catalog selectable when editing.
  const countryOptions = [
    { value: '', label: 'Not shown' },
    ...countries.map((c) => ({ value: c.code, label: c.name })),
    ...(countryCode && !countries.some((c) => c.code === countryCode)
      ? [{ value: countryCode, label: countryCode }]
      : []),
  ];

  const save = async () => {
    setError(null);
    const parsed = testimonialCreateSchema.safeParse({
      authorName,
      authorRole,
      city,
      countryCode: countryCode || null,
      rating: rating ? Number(rating) : null,
      body,
      status,
      featured,
      sortOrder: sortOrder.trim() === '' ? 0 : Number(sortOrder),
      sourceNote,
      submittedAt: fromDateInput(submittedAt),
    });
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const i of parsed.error.issues) e[String(i.path[0])] ??= i.message;
      setErrors(e);
      return;
    }
    setErrors({});
    try {
      if (t) {
        await update.mutateAsync({ id: t.id, body: parsed.data });
        onSaved(`${parsed.data.authorName}’s testimonial saved.`);
      } else {
        await create.mutateAsync(parsed.data);
        onSaved(`${parsed.data.authorName}’s testimonial added.`);
      }
      onClose();
    } catch (e) {
      setErrors(fieldErrors(e));
      setError(errorMessage(e));
    }
  };

  return (
    <Dialog
      open
      onClose={onClose}
      title={t ? 'Edit testimonial' : 'Add testimonial'}
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button loading={create.isPending || update.isPending} onClick={() => void save()}>
            {t ? 'Save changes' : 'Add testimonial'}
          </Button>
        </>
      }
    >
      <TextArea
        label="Testimonial"
        required
        rows={6}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        error={errors.body}
        hint="In the parent’s own words. Fix nothing but obvious typos, and only with their OK."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          label="Name shown"
          required
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          error={errors.authorName}
          hint="As the parent agreed, e.g. “Priya S.”"
        />
        <TextField
          label="Role (optional)"
          value={authorRole}
          onChange={(e) => setAuthorRole(e.target.value)}
          error={errors.authorRole}
          hint="e.g. Parent of a high-school junior"
        />
        <TextField
          label="City (optional)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          error={errors.city}
        />
        <Select
          label="Country"
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          options={countryOptions}
          error={errors.countryCode}
        />
        <Select
          label="Rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          options={[
            { value: '', label: 'No rating' },
            ...[5, 4, 3, 2, 1].map((n) => ({
              value: String(n),
              label: `${n} star${n > 1 ? 's' : ''}`,
            })),
          ]}
          error={errors.rating}
          hint="Only the rating the parent gave."
        />
        <TextField
          label="Received on"
          type="date"
          value={submittedAt}
          onChange={(e) => setSubmittedAt(e.target.value)}
          error={errors.submittedAt}
        />
      </div>
      <TextArea
        label="Source and consent (private)"
        rows={2}
        value={sourceNote}
        onChange={(e) => setSourceNote(e.target.value)}
        error={errors.sourceNote}
        hint="Never shown on the site. e.g. “Email from parent 2 Dec 2026, agreed to first name + city.”"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value as EditableStatus)}
          options={STATUS_OPTIONS}
          error={errors.status}
        />
        <TextField
          label="Order"
          inputMode="numeric"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          error={errors.sortOrder}
          hint="Lower numbers show first."
        />
      </div>
      <Checkbox
        label="Featured (shown before the others)"
        checked={featured}
        onChange={setFeatured}
      />
      {error ? <Banner tone="danger">{error}</Banner> : null}
    </Dialog>
  );
}

const CANDIDATE_NOTE: Partial<Record<TestimonialStatus, string>> = {
  REQUESTED: 'Already asked',
  SUBMITTED: 'Wrote one',
  PUBLISHED: 'Published',
  HIDDEN: 'Wrote one',
};

/** Choose parent accounts and email each a testimonial request. */
function RequestDialog({ onClose, onSent }: { onClose: () => void; onSent: (m: string) => void }) {
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);
  const candidates = useTestimonialCandidates(q.trim(), true);
  const send = useRequestTestimonials();
  const rows = candidates.data ?? [];
  const askable = (c: TestimonialCandidateDto) => !c.testimonialStatus;
  const toggle = (id: string, on: boolean) =>
    setSelected((s) => {
      const next = new Set(s);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  const visibleAskable = rows.filter(askable);
  const allVisible =
    visibleAskable.length > 0 && visibleAskable.every((c) => selected.has(c.userId));

  const run = async () => {
    setError(null);
    try {
      const r = await send.mutateAsync({ userIds: [...selected] });
      onSent(
        `Request sent to ${r.requested} parent${r.requested === 1 ? '' : 's'}.` +
          (r.skipped ? ` ${r.skipped} skipped (already asked, or the account isn’t active).` : ''),
      );
      onClose();
    } catch (e) {
      setError(errorMessage(e));
    }
  };

  return (
    <Dialog
      open
      onClose={onClose}
      title="Request testimonials"
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            icon={Send}
            disabled={selected.size === 0}
            loading={send.isPending}
            onClick={() => void run()}
          >
            {selected.size ? `Send to ${selected.size}` : 'Send'}
          </Button>
        </>
      }
    >
      <p className="text-sm text-ink-secondary">
        Each parent gets an email with a private link to a short form: rating, a few lines and the
        name to show. Their answer arrives here as a draft for you to publish. Parents who were
        already asked can’t be chosen again.
      </p>
      <TextField
        label="Search parents"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Name or email"
        hint="Most recently active first (up to 100)."
      />
      {candidates.isLoading ? (
        <p className="text-sm text-muted">Loading parents…</p>
      ) : candidates.error ? (
        <Banner tone="danger">{errorMessage(candidates.error)}</Banner>
      ) : rows.length === 0 ? (
        <p className="text-sm text-muted">No parent accounts match.</p>
      ) : (
        <div className="flex flex-col gap-2">
          <Checkbox
            label={`Select all ${visibleAskable.length} shown`}
            checked={allVisible}
            disabled={visibleAskable.length === 0}
            onChange={(on) =>
              setSelected((s) => {
                const next = new Set(s);
                for (const c of visibleAskable) {
                  if (on) next.add(c.userId);
                  else next.delete(c.userId);
                }
                return next;
              })
            }
          />
          <ul className="flex max-h-80 flex-col divide-y divide-border overflow-y-auto rounded-xl border border-border">
            {rows.map((c) => (
              <li key={c.userId} className="flex items-center justify-between gap-3 px-3 py-2">
                <Checkbox
                  label={
                    <span className="flex flex-col">
                      <span className="font-semibold">{c.name || c.email}</span>
                      <span className="text-xs text-muted">
                        {[
                          c.name ? c.email : null,
                          `${c.childCount} ${c.childCount === 1 ? 'child' : 'children'}`,
                          c.lastSeenAt
                            ? `active ${new Date(c.lastSeenAt).toLocaleDateString()}`
                            : 'never active',
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                    </span>
                  }
                  checked={selected.has(c.userId)}
                  disabled={!askable(c)}
                  onChange={(on) => toggle(c.userId, on)}
                />
                {c.testimonialStatus ? (
                  <Badge tone="neutral">{CANDIDATE_NOTE[c.testimonialStatus]}</Badge>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      )}
      {error ? <Banner tone="danger">{error}</Banner> : null}
    </Dialog>
  );
}
