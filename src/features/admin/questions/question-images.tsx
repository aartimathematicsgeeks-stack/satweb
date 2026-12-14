'use client';

import { ImagePlus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui';
import { ImagePickerDialog } from '../components/image-picker';
import { useResetOnHide } from '../hooks/use-editor-guards';
import { uid } from '../lib/format';
import type { AssetForm } from '../lib/question-form';

const MAX_ASSETS = 6;

/** Stem or explanation images (question assets with alt text). */
export function QuestionImages({
  role,
  assets,
  onChange,
  error,
}: {
  role: 'STEM' | 'EXPLANATION';
  assets: AssetForm[];
  onChange: (assets: AssetForm[]) => void;
  error?: string;
}) {
  const [picking, setPicking] = useState(false);
  useResetOnHide(() => setPicking(false));
  const mine = assets.filter((a) => a.role === role);
  const label = role === 'STEM' ? 'Question images' : 'Explanation images';
  const update = (u: string, patch: Partial<AssetForm>) =>
    onChange(assets.map((a) => (a.uid === u ? { ...a, ...patch } : a)));
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-bold tracking-wide text-ink-secondary">{label}</span>
        <Button
          size="sm"
          variant="ghost"
          icon={ImagePlus}
          disabled={assets.length >= MAX_ASSETS}
          onClick={() => setPicking(true)}
        >
          Add image
        </Button>
      </div>
      {mine.length ? (
        <ul className="grid gap-3 sm:grid-cols-2">
          {mine.map((a) => (
            <li key={a.uid} className="flex gap-3 rounded-xl border border-border p-2">
              {}
              <img
                src={a.url}
                alt={a.alt}
                className="h-20 w-28 shrink-0 rounded-lg bg-surface-muted object-contain"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <label htmlFor={`alt-${a.uid}`} className="text-xs font-bold text-muted">
                  Alt text <span className="text-danger">*</span>
                </label>
                <input
                  id={`alt-${a.uid}`}
                  value={a.alt}
                  maxLength={300}
                  onChange={(e) => update(a.uid, { alt: e.target.value })}
                  aria-invalid={!a.alt.trim() || undefined}
                  className="h-9 rounded-lg border-[1.5px] border-border px-2 text-sm focus:border-primary focus:outline-none aria-invalid:border-danger"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  icon={Trash2}
                  className="self-start px-1"
                  onClick={() => onChange(assets.filter((x) => x.uid !== a.uid))}
                >
                  Remove
                </Button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted">
          {role === 'STEM'
            ? 'Add a picture or diagram when the question needs one (IMAGE / DIAGRAM formats).'
            : 'Optional pictures shown with the explanation.'}
        </p>
      )}
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger-ink">
          {error}
        </p>
      ) : null}
      <ImagePickerDialog
        open={picking}
        onClose={() => setPicking(false)}
        title={`Add ${role === 'STEM' ? 'question' : 'explanation'} image`}
        onPick={(img) =>
          onChange([
            ...assets,
            {
              uid: uid('a'),
              url: img.url,
              alt: img.alt,
              role,
              ...(img.assetId ? { assetId: img.assetId } : {}),
            },
          ])
        }
      />
    </div>
  );
}
