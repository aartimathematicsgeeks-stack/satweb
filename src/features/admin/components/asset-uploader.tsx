'use client';

import { ImagePlus, Upload, X } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { AssetDto } from '@/shared/types';
import { Banner, Button, TextField } from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { cn } from '@/lib/cn';
import { useUploadAsset } from '../hooks/use-ops';
import { formatBytes } from '../lib/format';

const MAX_BYTES = 5 * 1024 * 1024;

/** Client-side pre-checks (the API re-validates and sniffs the content). */
export function checkUploadFile(file: File, accept = 'image/'): string | null {
  if (!file.type.startsWith(accept)) return 'Choose an image file (PNG, JPEG, GIF, WebP or SVG).';
  if (file.size > MAX_BYTES)
    return `The file is ${formatBytes(file.size)}; the limit is ${formatBytes(MAX_BYTES)}.`;
  return null;
}

/** Builds the multipart body expected by POST /admin/assets (fields `file` and `alt`). */
export function buildAssetFormData(file: File, alt: string): FormData {
  const fd = new FormData();
  fd.append('file', file);
  fd.append('alt', alt.trim());
  return fd;
}

export interface AssetUploaderProps {
  onUploaded: (asset: AssetDto) => void;
  /** Alt text is required for content images (accessibility). */
  requireAlt?: boolean;
  defaultAlt?: string;
  compact?: boolean;
  label?: string;
}

/** Drag-and-drop or browse → preview → alt text → upload to the media library. */
export function AssetUploader({
  onUploaded,
  requireAlt = true,
  defaultAlt = '',
  compact,
  label = 'Upload image',
}: AssetUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [alt, setAlt] = useState(defaultAlt);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const upload = useUploadAsset();
  const id = useId();

  const preview = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );

  const choose = (f: File | undefined | null) => {
    if (!f) return;
    const problem = checkUploadFile(f);
    setError(problem);
    if (!problem) {
      setFile(f);
      if (!alt) setAlt(f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '));
    }
  };
  const clear = () => {
    setFile(null);
    setAlt(defaultAlt);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };
  const submit = async () => {
    if (!file) return;
    if (requireAlt && !alt.trim()) {
      setError('Describe the image (alt text) for students using screen readers.');
      return;
    }
    setError(null);
    try {
      const asset = await upload.mutateAsync(buildAssetFormData(file, alt));
      onUploaded(asset);
      clear();
    } catch (e) {
      setError(errorMessage(e));
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {!file ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            choose(e.dataTransfer.files[0]);
          }}
          className={cn(
            'flex flex-col items-center justify-center gap-2 rounded-card border-2 border-dashed text-center transition-colors',
            compact ? 'p-4' : 'p-8',
            drag ? 'border-primary bg-primary-soft' : 'border-border-strong bg-surface-muted/50',
          )}
        >
          <ImagePlus className={cn('text-primary', compact ? 'size-6' : 'size-8')} aria-hidden />
          <p className="text-sm text-ink-secondary">
            Drag an image here, or{' '}
            <label
              htmlFor={`${id}-file`}
              className="cursor-pointer font-bold text-primary underline-offset-2 hover:underline"
            >
              browse
            </label>
          </p>
          <p className="text-xs text-muted">
            PNG, JPEG, GIF, WebP or SVG · up to {formatBytes(MAX_BYTES)}
          </p>
          <input
            ref={inputRef}
            id={`${id}-file`}
            type="file"
            accept="image/*"
            className="sr-only"
            aria-label={label}
            onChange={(e) => choose(e.target.files?.[0])}
          />
        </div>
      ) : (
        <div className="flex flex-col gap-3 rounded-card border border-border bg-surface p-3 sm:flex-row sm:items-start">
          {}
          {preview ? (
            <img
              src={preview}
              alt=""
              className="h-28 w-40 shrink-0 rounded-lg bg-surface-muted object-contain"
            />
          ) : null}
          <div className="flex flex-1 flex-col gap-2">
            <p className="text-sm font-bold break-all">
              {file.name} <span className="font-normal text-muted">· {formatBytes(file.size)}</span>
            </p>
            <TextField
              label="Alt text"
              required={requireAlt}
              value={alt}
              maxLength={300}
              onChange={(e) => setAlt(e.target.value)}
              hint="What the image shows, for screen readers"
            />
            <div className="flex gap-2">
              <Button
                size="sm"
                icon={Upload}
                loading={upload.isPending}
                onClick={() => void submit()}
              >
                {label}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                icon={X}
                onClick={clear}
                disabled={upload.isPending}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
      {error ? (
        <Banner tone="danger" onDismiss={() => setError(null)}>
          {error}
        </Banner>
      ) : null}
    </div>
  );
}
