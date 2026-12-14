import { ConsentType, CURRENT_CONSENT_VERSION } from '@/shared/constants';
import type { ConsentRecordDto } from '@/shared/types';
import type { ConsentUpdateInput } from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { Errors } from '@/server/http/errors';
import { PrismaService, type Tx } from '@/server/db/prisma';

export interface RequestMeta {
  ip?: string;
  userAgent?: string;
}

/** Consents that are a precondition for using the service; withdrawn only via account deletion. */
const REQUIRED_CONSENTS: ConsentType[] = [
  ConsentType.TERMS,
  ConsentType.PRIVACY,
  ConsentType.CHILD_DATA_PROCESSING,
];

/**
 * Parental consent ledger. ConsentRecord is append-only: the latest row per (user, type) is
 * the current state; older rows are kept as legal evidence.
 */
export class ConsentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  /** Latest record per consent type. */
  async current(userId: string, db: Tx = this.prisma): Promise<Map<ConsentType, ConsentRecordDto>> {
    const rows = await db.consentRecord.findMany({
      where: { userId },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    });
    const out = new Map<ConsentType, ConsentRecordDto>();
    for (const r of rows) {
      const type = r.type as ConsentType;
      if (!out.has(type))
        out.set(type, {
          type,
          granted: r.granted,
          version: r.version,
          updatedAt: r.createdAt.toISOString(),
        });
    }
    return out;
  }

  async list(userId: string): Promise<ConsentRecordDto[]> {
    const current = await this.current(userId);
    return Object.values(ConsentType)
      .map((t) => current.get(t))
      .filter((c): c is ConsentRecordDto => Boolean(c));
  }

  async isGranted(userId: string, type: ConsentType, db: Tx = this.prisma): Promise<boolean> {
    return (await this.current(userId, db)).get(type)?.granted === true;
  }

  /** True when the parent's current TERMS/PRIVACY acceptance is missing or for an older version. */
  async renewalRequired(userId: string): Promise<boolean> {
    const current = await this.current(userId);
    return [ConsentType.TERMS, ConsentType.PRIVACY].some((t) => {
      const c = current.get(t);
      return !c || !c.granted || c.version !== CURRENT_CONSENT_VERSION;
    });
  }

  /** Appends a row only when the state or version actually changes. Returns true if written. */
  async record(
    db: Tx,
    userId: string,
    type: ConsentType,
    granted: boolean,
    meta: RequestMeta,
    version = CURRENT_CONSENT_VERSION,
  ): Promise<boolean> {
    const latest = (await this.current(userId, db)).get(type);
    if (latest && latest.granted === granted && latest.version === version) return false;
    await db.consentRecord.create({
      data: {
        userId,
        type,
        granted,
        version,
        ipAddress: meta.ip ?? null,
        userAgent: meta.userAgent?.slice(0, 500) ?? null,
      },
    });
    return true;
  }

  async update(
    principal: UserPrincipal,
    input: ConsentUpdateInput,
    meta: RequestMeta,
  ): Promise<ConsentRecordDto[]> {
    if (!input.granted && REQUIRED_CONSENTS.includes(input.type))
      throw Errors.validation(
        'This consent is required to use the service. To withdraw it, request deletion of your account.',
      );
    await this.prisma.$transaction(async (tx) => {
      const changed = await this.record(tx, principal.userId, input.type, input.granted, meta);
      if (!changed) return;
      if (input.type === ConsentType.AI_FEATURES && !input.granted && principal.parentProfileId) {
        // Revoking AI consent switches the AI tutor off for every child immediately.
        await tx.studentProfile.updateMany({
          where: { parents: { some: { parentProfileId: principal.parentProfileId } } },
          data: { aiTutorEnabled: false },
        });
      }
      await this.audit.record(
        principal,
        {
          action: input.granted ? 'consent.grant' : 'consent.revoke',
          entityType: 'CONSENT',
          entityId: principal.userId,
          metadata: { type: input.type, version: CURRENT_CONSENT_VERSION },
          ipAddress: meta.ip,
        },
        tx,
      );
    });
    return this.list(principal.userId);
  }

  /** Re-accepts the current version of the required legal documents. */
  async renew(principal: UserPrincipal, meta: RequestMeta): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      for (const type of REQUIRED_CONSENTS)
        await this.record(tx, principal.userId, type, true, meta);
      await this.audit.record(
        principal,
        {
          action: 'consent.renew',
          entityType: 'CONSENT',
          entityId: principal.userId,
          metadata: { version: CURRENT_CONSENT_VERSION },
          ipAddress: meta.ip,
        },
        tx,
      );
    });
  }
}
