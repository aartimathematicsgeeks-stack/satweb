import type { AssetDto, Paginated } from '@/shared/types';
import type { PaginationQuery } from '@/shared/validation';
import { createHash } from 'node:crypto';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { Errors } from '@/server/http/errors';
import { pageArgs, paginated } from '@/server/http/pagination';
import { PrismaService } from '@/server/db/prisma';
import type { StorageProvider } from '../storage/storage.provider';
import { ALLOWED_IMAGE_TYPES, sniffImageType } from './image-sniffer';

export const MAX_ASSET_BYTES = 5 * 1024 * 1024;

export interface UploadedImage {
  buffer: Buffer;
  size: number;
  mimetype: string;
  originalname: string;
}

type AssetRow = {
  id: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  alt: string | null;
  createdAt: Date;
};

function toDto(a: AssetRow): AssetDto {
  return {
    id: a.id,
    url: a.url,
    mimeType: a.mimeType,
    sizeBytes: a.sizeBytes,
    alt: a.alt,
    createdAt: a.createdAt.toISOString(),
  };
}

/** Image uploads for questions and lessons: type-sniffed, size-limited, content-addressed. */
export class AssetsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly storage: StorageProvider,
  ) {}

  async upload(
    principal: UserPrincipal,
    file: UploadedImage | undefined,
    altRaw: unknown,
  ): Promise<AssetDto> {
    if (!file || !file.buffer?.length)
      throw Errors.validation('Attach an image in the "file" field');
    if (file.size > MAX_ASSET_BYTES || file.buffer.length > MAX_ASSET_BYTES)
      throw Errors.validation('Images must be 5 MB or smaller');
    const mimeType = sniffImageType(file.buffer);
    if (!mimeType) throw Errors.validation('Only PNG, JPEG, WebP or GIF images are allowed');
    const alt = typeof altRaw === 'string' && altRaw.trim() ? altRaw.trim().slice(0, 300) : null;

    const sha256 = createHash('sha256').update(file.buffer).digest('hex');
    const existing = await this.prisma.asset.findFirst({
      where: { sha256 },
      orderBy: { createdAt: 'asc' },
    });
    if (existing) return toDto(existing);

    const storageKey = `assets/${sha256}.${ALLOWED_IMAGE_TYPES[mimeType]}`;
    const { url } = await this.storage.put(storageKey, file.buffer, mimeType);
    const asset = await this.prisma.asset.upsert({
      where: { storageKey },
      update: {},
      create: {
        storageKey,
        url,
        mimeType,
        sizeBytes: file.buffer.length,
        sha256,
        alt,
        uploadedById: principal.userId,
      },
    });
    await this.audit.record(principal, {
      action: 'asset.upload',
      entityType: 'ASSET',
      entityId: asset.id,
      metadata: { mimeType, sizeBytes: asset.sizeBytes, storage: this.storage.name },
    });
    return toDto(asset);
  }

  async list(q: Pick<PaginationQuery, 'page' | 'pageSize'>): Promise<Paginated<AssetDto>> {
    const [rows, total] = await Promise.all([
      this.prisma.asset.findMany({
        orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
        ...pageArgs(q),
      }),
      this.prisma.asset.count(),
    ]);
    return paginated(rows.map(toDto), total, q);
  }
}
