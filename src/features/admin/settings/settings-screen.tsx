'use client';

import { RotateCcw, Save } from 'lucide-react';
import { useState } from 'react';
import type { AppSettingDto, FeatureFlagDto } from '@/shared/types';
import {
  Banner,
  Button,
  EmptyState,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
  Switch,
  TextField,
} from '@/components/ui';
import { KNOWLEDGE_CHECK_LIMITS, KNOWLEDGE_CHECK_QUESTIONS, SettingKey } from '@/shared/constants';
import { errorMessage } from '@/lib/api';
import { FlashBanner, FormSection } from '../components/admin-ui';
import { JsonView } from '../components/json-view';
import { useFlash } from '../hooks/use-editor-guards';
import {
  useAppSettings,
  useFeatureFlags,
  useUpdateAppSetting,
  useUpdateFeatureFlag,
} from '../hooks/use-ops';
import { formatDateTime, relativeTime } from '../lib/format';

/** Parses JSON text and returns a friendly error with line/column when possible. */
export function parseJsonText(
  text: string,
): { ok: true; value: unknown } | { ok: false; error: string } {
  if (!text.trim())
    return { ok: false, error: 'Enter a JSON value (e.g. true, 42, "text", {…} or […]).' };
  try {
    return { ok: true, value: JSON.parse(text) as unknown };
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Invalid JSON';
    const pos = /position (\d+)/.exec(msg);
    if (pos) {
      const at = Number(pos[1]);
      const before = text.slice(0, at).split('\n');
      return {
        ok: false,
        error: `${msg.replace(/ in JSON at position \d+.*$/, '')} (line ${before.length}, column ${(before[before.length - 1]?.length ?? 0) + 1})`,
      };
    }
    return { ok: false, error: msg };
  }
}

const pretty = (v: unknown) => JSON.stringify(v, null, 2) ?? 'null';

const TYPED = new Set<string>(Object.values(SettingKey));

/** How many questions a lesson's "Check your understanding" part shows. */
function KnowledgeCheckSetting({
  value,
  onSuccess,
}: {
  value: number | null;
  onSuccess: (m: string) => void;
}) {
  const current = value ?? KNOWLEDGE_CHECK_QUESTIONS;
  const [text, setText] = useState(String(current));
  const update = useUpdateAppSetting();
  const n = Number(text);
  const { min, max } = KNOWLEDGE_CHECK_LIMITS;
  const valid = Number.isInteger(n) && n >= min && n <= max;
  const dirty = valid && n !== current;
  const save = async () => {
    await update.mutateAsync({ key: SettingKey.KNOWLEDGE_CHECK_QUESTIONS, value: n });
    onSuccess(`Lessons now show up to ${n} questions in their quick check.`);
  };
  return (
    <form
      className="flex flex-wrap items-end gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (dirty) void save();
      }}
    >
      <div className="w-full max-w-xs">
        <TextField
          label="Questions in a lesson’s quick check"
          type="number"
          min={min}
          max={max}
          value={text}
          onChange={(e) => setText(e.target.value)}
          error={valid ? undefined : `Enter a whole number from ${min} to ${max}.`}
          hint={`The lesson’s own question plus more from its skill (fewer when the skill has fewer).${value === null ? ` Default ${KNOWLEDGE_CHECK_QUESTIONS}.` : ''}`}
        />
      </div>
      <Button type="submit" size="sm" icon={Save} disabled={!dirty} loading={update.isPending}>
        Save
      </Button>
      {update.error ? <Banner tone="danger">{errorMessage(update.error)}</Banner> : null}
    </form>
  );
}

export function SettingsScreen() {
  const flags = useFeatureFlags();
  const settings = useAppSettings();
  const { flash, success, error, clear } = useFlash();
  const knowledgeCheck = settings.data?.find((s) => s.key === SettingKey.KNOWLEDGE_CHECK_QUESTIONS);
  // Settings with their own fields above aren't repeated as raw JSON.
  const other = settings.data?.filter((s) => !TYPED.has(s.key)) ?? [];
  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Configuration"
        title="Settings"
        subtitle="Feature flags and application settings. Changes apply immediately and are recorded in the audit log."
      />
      <FlashBanner flash={flash} onDismiss={clear} />
      <FormSection
        title="Learning"
        description="How lessons behave for every student. Changes show within a minute."
      >
        {settings.error && !settings.data ? (
          <ErrorState error={settings.error} onRetry={() => void settings.refetch()} />
        ) : settings.isLoading ? (
          <LoadingState />
        ) : (
          <KnowledgeCheckSetting
            key={knowledgeCheck?.updatedAt ?? 'default'}
            value={typeof knowledgeCheck?.value === 'number' ? knowledgeCheck.value : null}
            onSuccess={success}
          />
        )}
      </FormSection>
      <FormSection title="Feature flags" description="Turn features on or off for everyone.">
        {flags.error && !flags.data ? (
          <ErrorState error={flags.error} onRetry={() => void flags.refetch()} />
        ) : flags.isLoading ? (
          <LoadingState />
        ) : !flags.data?.length ? (
          <EmptyState title="No feature flags" />
        ) : (
          <ul className="flex flex-col divide-y divide-border">
            {flags.data.map((f) => (
              <FlagRow key={f.key} flag={f} onSuccess={success} onError={error} />
            ))}
          </ul>
        )}
      </FormSection>
      <FormSection
        title="App settings"
        description="Structured values (JSON). Invalid JSON can’t be saved."
      >
        {settings.error && !settings.data ? (
          <ErrorState error={settings.error} onRetry={() => void settings.refetch()} />
        ) : settings.isLoading ? (
          <LoadingState />
        ) : !other.length ? (
          <EmptyState title="No other app settings" />
        ) : (
          <ul className="flex flex-col gap-4">
            {other.map((s) => (
              <SettingEditor key={`${s.key}-${s.updatedAt}`} setting={s} onSuccess={success} />
            ))}
          </ul>
        )}
      </FormSection>
    </Page>
  );
}

function FlagRow({
  flag,
  onSuccess,
  onError,
}: {
  flag: FeatureFlagDto;
  onSuccess: (m: string) => void;
  onError: (m: string) => void;
}) {
  const update = useUpdateFeatureFlag();
  const [editing, setEditing] = useState(false);
  const [description, setDescription] = useState(flag.description ?? '');
  const save = async (enabled: boolean, desc?: string) => {
    try {
      await update.mutateAsync({
        key: flag.key,
        body: { enabled, ...(desc !== undefined ? { description: desc } : {}) },
      });
      onSuccess(
        desc !== undefined
          ? `Description of ${flag.key} saved.`
          : `${flag.key} ${enabled ? 'enabled' : 'disabled'}.`,
      );
      setEditing(false);
    } catch (e) {
      onError(`Couldn’t update ${flag.key}: ${errorMessage(e)}`);
    }
  };
  return (
    <li className="flex flex-col gap-2 py-3">
      <Switch
        label={flag.key}
        checked={flag.enabled}
        disabled={update.isPending}
        onChange={(v) => void save(v)}
        description={
          <>
            {flag.description ?? 'No description'} · updated{' '}
            <time dateTime={flag.updatedAt} title={formatDateTime(flag.updatedAt)}>
              {relativeTime(flag.updatedAt)}
            </time>
          </>
        }
      />
      {editing ? (
        <div className="flex flex-wrap items-end gap-2">
          <label className="flex flex-1 flex-col gap-1 text-xs font-bold text-muted">
            Description
            <input
              value={description}
              maxLength={500}
              onChange={(e) => setDescription(e.target.value)}
              className="h-10 rounded-field border-[1.5px] border-border bg-surface px-3 text-sm font-normal text-ink focus:border-primary focus:outline-none"
            />
          </label>
          <Button
            size="sm"
            loading={update.isPending}
            onClick={() => void save(flag.enabled, description.trim())}
          >
            Save
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setEditing(false)}>
            Cancel
          </Button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="cursor-pointer self-start text-xs font-bold text-primary hover:underline"
        >
          Edit description
        </button>
      )}
    </li>
  );
}

function SettingEditor({
  setting,
  onSuccess,
}: {
  setting: AppSettingDto;
  onSuccess: (m: string) => void;
}) {
  const initial = pretty(setting.value);
  const [text, setText] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const update = useUpdateAppSetting();
  const parsed = parseJsonText(text);
  const dirty = text !== initial;
  const save = async () => {
    if (!parsed.ok) return;
    setError(null);
    try {
      await update.mutateAsync({ key: setting.key, value: parsed.value });
      onSuccess(`${setting.key} saved.`);
    } catch (e) {
      setError(errorMessage(e));
    }
  };
  const id = `setting-${setting.key}`;
  return (
    <li className="flex flex-col gap-2 rounded-xl border border-border p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={id} className="font-mono text-sm font-bold">
          {setting.key}
        </label>
        <span className="text-xs text-muted">updated {formatDateTime(setting.updatedAt)}</span>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="flex flex-col gap-1">
          <textarea
            id={id}
            value={text}
            spellCheck={false}
            rows={Math.min(16, Math.max(3, text.split('\n').length))}
            onChange={(e) => setText(e.target.value)}
            aria-invalid={!parsed.ok || undefined}
            aria-describedby={`${id}-status`}
            className={`w-full rounded-field border-[1.5px] bg-surface p-3 font-mono text-xs leading-5 focus:outline-none ${parsed.ok ? 'border-border focus:border-primary' : 'border-danger'}`}
          />
          <p
            id={`${id}-status`}
            className={
              parsed.ok ? 'text-xs text-success-ink' : 'text-xs font-semibold text-danger-ink'
            }
            role={parsed.ok ? undefined : 'alert'}
          >
            {parsed.ok ? (dirty ? 'Valid JSON (unsaved changes)' : 'Valid JSON') : parsed.error}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-xs font-bold text-muted uppercase">Current value</p>
          <JsonView value={setting.value} label={`Current value of ${setting.key}`} />
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          size="sm"
          icon={Save}
          disabled={!dirty || !parsed.ok}
          loading={update.isPending}
          onClick={() => void save()}
        >
          Save
        </Button>
        <Button
          size="sm"
          variant="secondary"
          icon={RotateCcw}
          disabled={!dirty}
          onClick={() => {
            setText(initial);
            setError(null);
          }}
        >
          Reset
        </Button>
      </div>
      {error ? <Banner tone="danger">{error}</Banner> : null}
    </li>
  );
}
