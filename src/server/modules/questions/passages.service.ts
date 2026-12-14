import type { AdminPassageListItem, Paginated } from '@/shared/types';
import type { PassageInput, PassageListQuery } from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { Errors } from '@/server/http/errors';
import { pageArgs, paginated } from '@/server/http/pagination';
import { Prisma, PrismaService } from '@/server/db/prisma';
import { createPassage, toPassageDto } from './domain/passage';

const LIST_SELECT = {
  id: true,
  title: true,
  body: true,
  source: true,
  externalId: true,
  createdAt: true,
  _count: { select: { versions: true } },
} as const satisfies Prisma.PassageSelect;

/**
 * Reading passages for passage sets (admin). Passages are immutable: there is no update. To fix a
 * passage, create a new one and point the questions' new versions at it (editing a question with a
 * different passageId), so attempts that already used the old passage keep showing it.
 */
export class PassagesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async list(query: PassageListQuery): Promise<Paginated<AdminPassageListItem>> {
    const where: Prisma.PassageWhereInput = query.q
      ? {
          OR: [
            { title: { contains: query.q, mode: 'insensitive' } },
            { externalId: { equals: query.q } },
          ],
        }
      : {};
    const [rows, total] = await Promise.all([
      this.prisma.passage.findMany({
        where,
        select: LIST_SELECT,
        orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
        ...pageArgs(query),
      }),
      this.prisma.passage.count({ where }),
    ]);
    return paginated(rows.map(toListItem), total, query);
  }

  async get(id: string): Promise<AdminPassageListItem> {
    const row = await this.prisma.passage.findUnique({ where: { id }, select: LIST_SELECT });
    if (!row) throw Errors.notFound('Passage');
    return toListItem(row);
  }

  async create(principal: UserPrincipal, input: PassageInput): Promise<AdminPassageListItem> {
    const id = await this.prisma.$transaction(async (tx) => {
      const passageId = await createPassage(tx, input, { createdById: principal.userId });
      await this.audit.record(
        principal,
        { action: 'passage.create', entityType: 'PASSAGE', entityId: passageId },
        tx,
      );
      return passageId;
    });
    return this.get(id);
  }
}

function toListItem(
  r: Prisma.PassageGetPayload<{ select: typeof LIST_SELECT }>,
): AdminPassageListItem {
  return {
    ...toPassageDto(r),
    externalId: r.externalId,
    questionCount: r._count.versions,
    createdAt: r.createdAt.toISOString(),
  };
}
