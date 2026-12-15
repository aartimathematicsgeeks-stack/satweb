'use client';

import { Eye, Send, SendHorizontal } from 'lucide-react';
import { useState } from 'react';
import type { LeadEmailTemplate } from '@/shared/constants';
import type { LeadEmailPreviewDto, PromoCodeDto } from '@/shared/types';
import {
  leadEmailContentSchema,
  type LeadEmailContent,
  type LeadFilter,
} from '@/shared/validation';
import {
  Banner,
  Button,
  Checkbox,
  ConfirmDialog,
  Dialog,
  Select,
  TextArea,
  TextField,
} from '@/components/ui';
import { errorMessage, fieldErrors } from '@/lib/api';
import {
  useLeadEmailPreview,
  useLeadEmailTest,
  usePromoCodes,
  useSendLeadEmail,
} from '../hooks/use-ops';
import { discountLabel } from '../plans/promo-codes-screen';
import { promoDurationLabel } from '@/shared/billing/promo';
import { brand } from '@/lib/config';
import { paymentsEnabled } from '@/shared/constants';

/** Who the email goes to: the ticked rows, or everyone matching the list filter. */
export type LeadAudience =
  { kind: 'selected'; leadIds: string[] } | { kind: 'filter'; filter: LeadFilter; label: string };

const ALL_TEMPLATES: { value: LeadEmailTemplate; label: string; help: string }[] = [
  {
    value: 'lead-parent-invite',
    label: 'Parent invitation (with pictures)',
    help: 'Benefits for student and parent, an example practice-test result and weekly report, the free plan and the Premium price for the lead’s country.',
  },
  {
    value: 'lead-invite',
    label: 'Invite to sign up',
    help: 'Invites them to create a free account, with what the platform offers students and parents.',
  },
  {
    value: 'lead-offer',
    label: 'Promo offer',
    help: 'Sends an active promo code with its terms and how to use it.',
  },
  {
    value: 'lead-message',
    label: 'Custom message',
    help: 'Your own subject and text, with an optional button. Plain text; blank lines start new paragraphs.',
  },
];

/** The promo offer needs payments; it is hidden while they are switched off. */
const TEMPLATES = ALL_TEMPLATES.filter((t) => paymentsEnabled() || t.value !== 'lead-offer');

function isLive(p: PromoCodeDto): boolean {
  const now = Date.now();
  return (
    p.isActive &&
    (!p.expiresAt || Date.parse(p.expiresAt) > now) &&
    (p.maxRedemptions == null || p.redeemedCount < p.maxRedemptions)
  );
}

export function LeadEmailDialog({
  open,
  audience,
  onClose,
  onSent,
}: {
  open: boolean;
  audience: LeadAudience;
  onClose: () => void;
  onSent: (queued: number) => void;
}) {
  const [template, setTemplate] = useState<LeadEmailTemplate>('lead-parent-invite');
  const [promoCodeId, setPromoCodeId] = useState('');
  const [note, setNote] = useState('');
  const [subject, setSubject] = useState('');
  const [heading, setHeading] = useState('');
  const [body, setBody] = useState('');
  const [buttonLabel, setButtonLabel] = useState('');
  const [buttonUrl, setButtonUrl] = useState('');
  const [includeRegistered, setIncludeRegistered] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preview, setPreview] = useState<LeadEmailPreviewDto | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [notice, setNotice] = useState<{ tone: 'success' | 'danger'; text: string } | null>(null);

  const promos = usePromoCodes();
  const live = (promos.data ?? []).filter(isLive);
  const previewM = useLeadEmailPreview();
  const testM = useLeadEmailTest();
  const sendM = useSendLeadEmail();

  const recipients =
    audience.kind === 'selected'
      ? { leadIds: audience.leadIds, includeRegistered }
      : { filter: audience.filter, includeRegistered };

  /** Validated content, or null with field errors shown. */
  const content = (): LeadEmailContent | null => {
    const raw =
      template === 'lead-invite' || template === 'lead-parent-invite'
        ? { template }
        : template === 'lead-offer'
          ? { template, promoCodeId, note: note.trim() || undefined }
          : {
              template,
              subject,
              heading: heading.trim() || undefined,
              body,
              buttonLabel: buttonLabel.trim() || undefined,
              buttonUrl: buttonUrl.trim() || undefined,
            };
    const parsed = leadEmailContentSchema.safeParse(raw);
    const errs: Record<string, string> = {};
    if (!parsed.success) for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
    if (template === 'lead-offer' && !promoCodeId) errs.promoCodeId = 'Choose a promo code';
    if (template === 'lead-message' && !!buttonLabel.trim() !== !!buttonUrl.trim())
      errs.buttonUrl = 'Give the button both a label and a link, or neither';
    setErrors(errs);
    return parsed.success && !Object.keys(errs).length ? parsed.data : null;
  };

  const problem = (e: unknown) => {
    const f = fieldErrors(e);
    const promoErr = f['content.promoCodeId'];
    if (promoErr) setErrors({ promoCodeId: promoErr });
    setNotice({ tone: 'danger', text: errorMessage(e) });
  };

  /** Renders the preview; with `thenConfirm`, asks to send once the recipient count is known. */
  const runPreview = (thenConfirm = false) => {
    const c = content();
    if (!c) return;
    setNotice(null);
    previewM.mutate(
      { content: c, recipients },
      {
        onSuccess: (p) => {
          setPreview(p);
          if (!thenConfirm) return;
          if (p.recipientCount) setConfirm(true);
          else
            setNotice({
              tone: 'danger',
              text: 'No one to send to: none of these leads opted in to emails, or they unsubscribed.',
            });
        },
        onError: problem,
      },
    );
  };

  const runTest = () => {
    const c = content();
    if (!c) return;
    setNotice(null);
    testM.mutate(
      { content: c, recipients },
      {
        onSuccess: (r) =>
          setNotice({
            tone: 'success',
            text: r.basedOn
              ? `Test email sent to ${r.to}, filled in with ${r.basedOn}’s details.`
              : `Test email sent to ${r.to}, with sample details (no leads selected).`,
          }),
        onError: problem,
      },
    );
  };

  const runSend = () => {
    const c = content();
    if (!c) return;
    sendM.mutate(
      { content: c, recipients },
      {
        onSuccess: (r) => {
          setConfirm(false);
          setPreview(null);
          onSent(r.queued);
        },
        onError: (e) => {
          setConfirm(false);
          problem(e);
        },
      },
    );
  };

  // Any edit makes the preview stale.
  const edit =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      setPreview(null);
    };

  const who =
    audience.kind === 'selected'
      ? `${audience.leadIds.length} selected ${audience.leadIds.length === 1 ? 'lead' : 'leads'}`
      : audience.label;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Email leads"
      size="xl"
      actions={
        <>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          <Button variant="secondary" icon={Send} onClick={runTest} loading={testM.isPending}>
            Send test to me
          </Button>
          <Button
            variant="secondary"
            icon={Eye}
            onClick={() => runPreview()}
            loading={previewM.isPending}
          >
            Preview
          </Button>
          <Button
            icon={SendHorizontal}
            loading={previewM.isPending && !confirm}
            onClick={() => (preview?.recipientCount ? setConfirm(true) : runPreview(true))}
          >
            {preview ? `Send to ${preview.recipientCount}` : 'Send'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <p className="text-sm text-ink-secondary">
          To: <span className="font-semibold text-ink">{who}</span>. Only leads who ticked “send me
          tips and offers” and haven’t unsubscribed receive it. Every email has an unsubscribe link.
        </p>
        <div className="flex flex-col gap-2">
          <Select
            label="Email type"
            options={TEMPLATES.map((t) => ({ value: t.value, label: t.label }))}
            value={template}
            onChange={(e) => edit(setTemplate)(e.target.value as LeadEmailTemplate)}
          />
          <p className="text-sm text-muted">{TEMPLATES.find((t) => t.value === template)?.help}</p>
        </div>

        {template === 'lead-offer' ? (
          <>
            <Select
              label="Promo code"
              placeholder={live.length ? 'Choose a code' : 'No active promo codes'}
              value={promoCodeId}
              onChange={(e) => edit(setPromoCodeId)(e.target.value)}
              options={live.map((p) => ({
                value: p.id,
                label: `${p.code}: ${discountLabel(p)} ${promoDurationLabel(p)}`,
              }))}
              error={errors.promoCodeId}
              hint="Create codes in Promo codes. Expired, inactive and used-up codes aren’t listed."
              required
            />
            <TextArea
              label="Short note above the code (optional)"
              rows={2}
              value={note}
              onChange={(e) => edit(setNote)(e.target.value)}
              error={errors.note}
              maxLength={300}
            />
          </>
        ) : null}

        {template === 'lead-message' ? (
          <>
            <TextField
              label="Subject"
              value={subject}
              onChange={(e) => edit(setSubject)(e.target.value)}
              error={errors.subject}
              maxLength={150}
              required
            />
            <TextField
              label="Heading (optional)"
              value={heading}
              onChange={(e) => edit(setHeading)(e.target.value)}
              error={errors.heading}
              maxLength={150}
            />
            <TextArea
              label="Message"
              rows={8}
              value={body}
              onChange={(e) => edit(setBody)(e.target.value)}
              error={errors.body}
              hint={`Plain text. Leave a blank line between paragraphs. Signed “The ${brand.productName} team”.`}
              maxLength={5000}
              required
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Button label (optional)"
                value={buttonLabel}
                onChange={(e) => edit(setButtonLabel)(e.target.value)}
                error={errors.buttonLabel}
                maxLength={40}
              />
              <TextField
                label="Button link"
                type="url"
                placeholder="https://sat.mathematicsgeek.com/…"
                value={buttonUrl}
                onChange={(e) => edit(setButtonUrl)(e.target.value)}
                error={errors.buttonUrl}
              />
            </div>
          </>
        ) : null}

        <Checkbox
          checked={includeRegistered}
          onChange={edit(setIncludeRegistered)}
          label="Also send to leads who have since created an account"
        />

        {notice ? <Banner tone={notice.tone}>{notice.text}</Banner> : null}

        {preview ? (
          <div className="flex flex-col gap-3">
            <Banner tone={preview.recipientCount ? 'info' : 'warning'}>
              <span className="font-semibold text-ink">
                {preview.recipientCount} {preview.recipientCount === 1 ? 'lead' : 'leads'} will get
                this email.
              </span>{' '}
              Left out: {preview.excluded.notOptedIn} didn’t opt in, {preview.excluded.unsubscribed}{' '}
              unsubscribed
              {includeRegistered ? '' : `, ${preview.excluded.registered} already have an account`}.
            </Banner>
            <p className="text-sm">
              <span className="font-semibold">Subject:</span> {preview.subject}
            </p>
            <iframe
              title="Email preview"
              srcDoc={preview.html}
              sandbox=""
              className="h-[520px] w-full rounded-field border border-border bg-white"
            />
          </div>
        ) : (
          <p className="text-sm text-muted">
            Preview to see the exact email (with the first recipient’s details) and how many leads
            will get it.
          </p>
        )}
      </div>

      <ConfirmDialog
        open={confirm}
        title="Send this email?"
        message={`It goes to ${preview?.recipientCount ?? 0} ${preview?.recipientCount === 1 ? 'lead' : 'leads'} over the next few minutes. This can’t be undone.`}
        confirmLabel="Send"
        loading={sendM.isPending}
        onConfirm={runSend}
        onCancel={() => setConfirm(false)}
      />
    </Dialog>
  );
}
