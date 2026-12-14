'use client';

import { Check, Copy, Images } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { AssetDto } from '@/shared/types';
import { Button, EmptyState, ErrorState, Page, PageHeader, Skeleton } from '@/components/ui';
import { FlashBanner, FormSection } from '../components/admin-ui';
import { AssetUploader } from '../components/asset-uploader';
import { Pagination } from '../components/data-table';
import { useFlash } from '../hooks/use-editor-guards';
import { useAssets } from '../hooks/use-ops';
import { useUrlQuery } from '../hooks/use-url-query';
import { formatBytes, formatDate } from '../lib/format';
import { intParam } from '../lib/url-query';

const PAGE_SIZE = 24;

export function AssetsScreen() {
  const { values, set } = useUrlQuery(['page'] as const);
  const page = intParam(values.page, 1);
  const assets = useAssets({ page, pageSize: PAGE_SIZE });
  const { flash, success, error, clear } = useFlash();

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Content"
        title="Media library"
        subtitle="Images used in questions and lessons. Upload once, then copy the URL or pick it in an editor."
      />
      <FlashBanner flash={flash} onDismiss={clear} />
      <FormSection title="Upload">
        <AssetUploader
          onUploaded={(a) => success(`Uploaded “${a.alt ?? 'image'}”. It is first in the library.`)}
        />
      </FormSection>
      <section aria-label="Library" className="flex flex-col gap-3">
        {assets.error && !assets.data ? (
          <ErrorState error={assets.error} onRetry={() => void assets.refetch()} />
        ) : assets.isLoading ? (
          <div
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
            role="status"
            aria-label="Loading"
          >
            {Array.from({ length: 12 }, (_, i) => (
              <Skeleton key={i} className="aspect-square" />
            ))}
          </div>
        ) : !assets.data?.items.length ? (
          <EmptyState icon={Images} title="No media yet" message="Uploaded images appear here." />
        ) : (
          <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
            <ul className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {assets.data.items.map((a) => (
                <AssetCard key={a.id} asset={a} onError={error} />
              ))}
            </ul>
            <Pagination
              page={page}
              pageSize={PAGE_SIZE}
              total={assets.data.total}
              onPageChange={(p) => set({ page: p })}
              label="files"
            />
          </div>
        )}
      </section>
    </Page>
  );
}

function AssetCard({ asset, onError }: { asset: AssetDto; onError: (m: string) => void }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asset.url);
      setCopied(true);
    } catch {
      onError(`Couldn’t copy automatically. Select and copy this URL: ${asset.url}`);
    }
  };
  return (
    <li className="flex flex-col gap-2 rounded-xl border border-border p-2">
      <a
        href={asset.url}
        target="_blank"
        rel="noreferrer"
        className="block aspect-square overflow-hidden rounded-lg bg-surface-muted"
      >
        {asset.mimeType.startsWith('image/') ? (
          <img
            src={asset.url}
            alt={asset.alt ?? ''}
            loading="lazy"
            className="size-full object-contain"
          />
        ) : (
          <span className="flex size-full items-center justify-center text-xs text-muted">
            {asset.mimeType}
          </span>
        )}
      </a>
      <p className="line-clamp-2 text-xs font-semibold" title={asset.alt ?? undefined}>
        {asset.alt ?? <span className="text-muted">No alt text</span>}
      </p>
      <p className="text-[11px] text-muted">
        {asset.mimeType.replace('image/', '').toUpperCase()} · {formatBytes(asset.sizeBytes)} ·{' '}
        {formatDate(asset.createdAt)}
      </p>
      <Button
        size="sm"
        variant="secondary"
        icon={copied ? Check : Copy}
        onClick={() => void copy()}
        aria-label={`Copy URL of ${asset.alt ?? 'image'}`}
      >
        {copied ? 'Copied' : 'Copy URL'}
      </Button>
    </li>
  );
}
