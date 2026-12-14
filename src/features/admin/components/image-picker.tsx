'use client';

import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Button, Dialog, Segmented, Spinner, TextField } from '@/components/ui';
import { cn } from '@/lib/cn';
import { useAssets } from '../hooks/use-ops';
import { AssetUploader } from './asset-uploader';

export interface PickedImage {
  url: string;
  alt: string;
  assetId?: string;
}

type Tab = 'upload' | 'library' | 'url';

/** Choose an image: upload a new one, pick from the media library, or paste a URL. */
export function ImagePickerDialog({
  open,
  onClose,
  onPick,
  title = 'Add image',
}: {
  open: boolean;
  onClose: () => void;
  onPick: (img: PickedImage) => void;
  title?: string;
}) {
  const [tab, setTab] = useState<Tab>('upload');
  const [page, setPage] = useState(1);
  const [url, setUrl] = useState('');
  const [alt, setAlt] = useState('');
  const [urlError, setUrlError] = useState<string | null>(null);
  const assets = useAssets({ page, pageSize: 12 }, open && tab === 'library');
  const pick = (img: PickedImage) => {
    onPick(img);
    setUrl('');
    setAlt('');
    onClose();
  };
  const pageCount = Math.max(1, Math.ceil((assets.data?.total ?? 0) / 12));
  return (
    <Dialog open={open} onClose={onClose} title={title} size="lg">
      <Segmented<Tab>
        label="Image source"
        value={tab}
        onChange={setTab}
        options={[
          { value: 'upload', label: 'Upload' },
          { value: 'library', label: 'Media library' },
          { value: 'url', label: 'Paste URL' },
        ]}
      />
      {tab === 'upload' ? (
        <AssetUploader
          onUploaded={(a) => pick({ url: a.url, alt: a.alt ?? '', assetId: a.id })}
          label="Upload and use"
        />
      ) : null}
      {tab === 'library' ? (
        assets.isLoading ? (
          <div className="flex justify-center p-6">
            <Spinner />
          </div>
        ) : assets.error ? (
          <p role="alert" className="text-sm text-danger-ink">
            Couldn’t load the media library.
          </p>
        ) : !assets.data?.items.length ? (
          <p className="p-4 text-center text-sm text-muted">No images uploaded yet.</p>
        ) : (
          <>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Media library">
              {assets.data.items
                .filter((a) => a.mimeType.startsWith('image/'))
                .map((a) => (
                  <li key={a.id}>
                    <button
                      type="button"
                      onClick={() => pick({ url: a.url, alt: a.alt ?? '', assetId: a.id })}
                      className={cn(
                        'group flex w-full cursor-pointer flex-col gap-1 rounded-xl border border-border p-2 text-left hover:border-primary',
                      )}
                    >
                      {}
                      <img
                        src={a.url}
                        alt={a.alt ?? ''}
                        className="h-24 w-full rounded-lg bg-surface-muted object-contain"
                      />
                      <span className="flex items-center gap-1 truncate text-xs text-muted">
                        <Check className="size-3 opacity-0 group-hover:opacity-100" aria-hidden />
                        {a.alt || 'No alt text'}
                      </span>
                    </button>
                  </li>
                ))}
            </ul>
            {pageCount > 1 ? (
              <div className="flex items-center justify-end gap-2 text-sm text-muted">
                <Button
                  size="sm"
                  variant="ghost"
                  icon={ChevronLeft}
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </Button>
                {page} / {pageCount}
                <Button
                  size="sm"
                  variant="ghost"
                  iconRight={ChevronRight}
                  disabled={page >= pageCount}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            ) : null}
          </>
        )
      ) : null}
      {tab === 'url' ? (
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            try {
              const u = new URL(url.trim());
              if (!/^https?:$/.test(u.protocol)) throw new Error('bad protocol');
            } catch {
              setUrlError('Enter a full http(s) URL.');
              return;
            }
            setUrlError(null);
            pick({ url: url.trim(), alt: alt.trim() });
          }}
        >
          <TextField
            label="Image URL"
            type="url"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            error={urlError ?? undefined}
            placeholder="https://…"
          />
          <TextField
            label="Alt text"
            value={alt}
            maxLength={300}
            onChange={(e) => setAlt(e.target.value)}
            hint="What the image shows, for screen readers"
          />
          <Button type="submit" className="self-start">
            Use this image
          </Button>
        </form>
      ) : null}
    </Dialog>
  );
}
