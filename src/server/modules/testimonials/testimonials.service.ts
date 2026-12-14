import { randomBytes } from 'node:crypto';
import { UserStatus } from '@/shared/constants';
import { gradeName } from '@/shared/copy/grade';
import type {
  PublicTestimonialDto,
  TestimonialCandidateDto,
  TestimonialDto,
  TestimonialFormDto,
  TestimonialRequestResultDto,
} from '@/shared/types';
import type {
  TestimonialCreateInput,
  TestimonialRequestInput,
  TestimonialSubmitInput,
  TestimonialUpdateInput,
} from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { PrismaService, type Prisma, type Tx } from '@/server/db/prisma';
import type { Testimonial } from '@/server/db/generated/client';
import { EmailService } from '@/server/email/email.service';
import { Errors } from '@/server/http/errors';
import { revalidatePublicTestimonials } from '@/server/lib/public-cache';

/** How many testimonials the public site shows at most. */
export const PUBLIC_TESTIMONIAL_LIMIT = 6;

/** Bulk sends above this size are left to the paced send-emails cron. */
const DELIVER_NOW_MAX = 10;
/** A request email can be sent again once this much time has passed. */
const RESEND_AFTER_MS = 24 * 3_600_000;

const WITH_USER = { user: { select: { email: true } } } as const;
type Row = Prisma.TestimonialGetPayload<{ include: typeof WITH_USER }>;

const ORDER = [
  { featured: 'desc' as const },
  { sortOrder: 'asc' as const },
  { publishedAt: 'desc' as const },
];

/**
 * Customer testimonials: the homepage list, and admin management (Admin → Testimonials). Admins
 * add testimonials they collected by hand, or email parents a request: that creates a REQUESTED
 * row whose `requestToken` opens /testimonial/<token>, where the parent writes it (→ SUBMITTED).
 * Only PUBLISHED testimonials reach the site, and only after an admin publishes them.
 */
export class TestimonialsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly email: EmailService,
  ) {}

  /** Published testimonials with text: featured first, then by sort order, newest first. */
  async published(limit = PUBLIC_TESTIMONIAL_LIMIT): Promise<PublicTestimonialDto[]> {
    const rows = await this.prisma.testimonial.findMany({
      where: { status: 'PUBLISHED', body: { not: null } },
      orderBy: ORDER,
      take: limit,
    });
    return rows.filter((r) => r.body?.trim()).map(toPublic);
  }

  // ------------------------------------------------------------------ admin
  async list(): Promise<TestimonialDto[]> {
    const rows = await this.prisma.testimonial.findMany({
      orderBy: [{ status: 'asc' }, ...ORDER, { createdAt: 'desc' }],
      include: WITH_USER,
    });
    return rows.map(toDto);
  }

  async create(principal: UserPrincipal, input: TestimonialCreateInput): Promise<TestimonialDto> {
    const now = new Date();
    const row = await this.prisma.$transaction(async (tx) => {
      const t = await tx.testimonial.create({
        data: {
          ...fields(input),
          authorName: input.authorName,
          status: input.status,
          submittedAt: input.submittedAt ? new Date(input.submittedAt) : now,
          publishedAt: input.status === 'PUBLISHED' ? now : null,
        },
        include: WITH_USER,
      });
      await this.audit.record(
        principal,
        {
          action: 'testimonial.create',
          entityType: 'Testimonial',
          entityId: t.id,
          metadata: { authorName: t.authorName, status: t.status },
        },
        tx,
      );
      return t;
    });
    revalidatePublicTestimonials();
    return toDto(row);
  }

  async update(
    principal: UserPrincipal,
    id: string,
    input: TestimonialUpdateInput,
  ): Promise<TestimonialDto> {
    const existing = await this.prisma.testimonial.findUnique({ where: { id } });
    if (!existing) throw Errors.notFound('Testimonial');
    if (existing.status === 'REQUESTED' && input.status && !(input.body ?? existing.body))
      throw Errors.validation('Some fields are invalid', [
        { path: 'body', message: 'The parent hasn’t written it yet. Add the text first.' },
      ]);
    const publishing = input.status === 'PUBLISHED' && existing.status !== 'PUBLISHED';
    const row = await this.prisma.$transaction(async (tx) => {
      const t = await tx.testimonial.update({
        where: { id },
        data: {
          ...fields(input),
          ...(input.status ? { status: input.status } : {}),
          ...(input.submittedAt !== undefined
            ? { submittedAt: input.submittedAt ? new Date(input.submittedAt) : null }
            : {}),
          ...(publishing ? { publishedAt: new Date() } : {}),
        },
        include: WITH_USER,
      });
      await this.audit.record(
        principal,
        {
          action: 'testimonial.update',
          entityType: 'Testimonial',
          entityId: id,
          metadata: { changed: Object.keys(input), status: t.status },
        },
        tx,
      );
      return t;
    });
    revalidatePublicTestimonials();
    return toDto(row);
  }

  async remove(principal: UserPrincipal, id: string): Promise<void> {
    const existing = await this.prisma.testimonial.findUnique({ where: { id } });
    if (!existing) throw Errors.notFound('Testimonial');
    await this.prisma.$transaction(async (tx) => {
      await tx.testimonial.delete({ where: { id } });
      await this.audit.record(
        principal,
        {
          action: 'testimonial.delete',
          entityType: 'Testimonial',
          entityId: id,
          metadata: { authorName: existing.authorName },
        },
        tx,
      );
    });
    revalidatePublicTestimonials();
  }

  // ------------------------------------------------------------------ requests
  /** Active parent accounts to ask, most recently active first, with any testimonial they have. */
  async candidates(q?: string): Promise<TestimonialCandidateDto[]> {
    const term = q?.trim();
    const users = await this.prisma.user.findMany({
      where: {
        status: UserStatus.ACTIVE,
        deletedAt: null,
        parentProfile: { isNot: null },
        ...(term
          ? {
              OR: [
                { email: { contains: term, mode: 'insensitive' } },
                { name: { contains: term, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: [{ lastSeenAt: { sort: 'desc', nulls: 'last' } }, { createdAt: 'desc' }],
      take: 100,
      select: {
        id: true,
        name: true,
        email: true,
        lastSeenAt: true,
        createdAt: true,
        parentProfile: { select: { _count: { select: { students: true } } } },
        testimonials: { select: { status: true }, orderBy: { createdAt: 'desc' }, take: 1 },
      },
    });
    return users.map((u) => ({
      userId: u.id,
      name: u.name,
      email: u.email,
      childCount: u.parentProfile?._count.students ?? 0,
      lastSeenAt: u.lastSeenAt?.toISOString() ?? null,
      createdAt: u.createdAt.toISOString(),
      testimonialStatus: u.testimonials[0]?.status ?? null,
    }));
  }

  /**
   * Emails each chosen parent a testimonial request. Accounts that already have a testimonial
   * (requested, written or published) are skipped, so nobody is asked twice.
   */
  async request(
    principal: UserPrincipal,
    input: TestimonialRequestInput,
  ): Promise<TestimonialRequestResultDto> {
    const ids = [...new Set(input.userIds)];
    const users = await this.prisma.user.findMany({
      where: {
        id: { in: ids },
        status: UserStatus.ACTIVE,
        deletedAt: null,
        parentProfile: { isNot: null },
        testimonials: { none: {} },
      },
      select: { id: true, name: true, email: true },
    });
    const deliverNow = users.length <= DELIVER_NOW_MAX;
    const now = new Date();
    await this.prisma.$transaction(async (tx) => {
      for (const u of users) {
        const t = await tx.testimonial.create({
          data: {
            status: 'REQUESTED',
            userId: u.id,
            authorName: displayName(u.name, u.email),
            requestToken: randomBytes(24).toString('base64url'),
            requestedById: principal.userId,
            requestedAt: now,
          },
        });
        await this.sendRequest(tx, t, u, deliverNow);
      }
      await this.audit.record(
        principal,
        {
          action: 'testimonial.request',
          entityType: 'Testimonial',
          metadata: { requested: users.length, skipped: ids.length - users.length },
        },
        tx,
      );
    });
    return { requested: users.length, skipped: ids.length - users.length };
  }

  /** Sends a REQUESTED testimonial's email again (at most once a day). */
  async resend(principal: UserPrincipal, id: string): Promise<TestimonialDto> {
    const t = await this.prisma.testimonial.findUnique({
      where: { id },
      include: { user: { select: { id: true, name: true, email: true, status: true } } },
    });
    if (!t) throw Errors.notFound('Testimonial');
    if (t.status !== 'REQUESTED' || !t.requestToken || !t.user)
      throw Errors.validation('Only a request that hasn’t been answered can be sent again', []);
    if (t.user.status !== UserStatus.ACTIVE)
      throw Errors.validation('That parent’s account isn’t active', []);
    if (t.requestedAt && Date.now() - t.requestedAt.getTime() < RESEND_AFTER_MS)
      throw Errors.validation('The request was sent less than a day ago. Try again tomorrow.', []);
    const user = t.user;
    const row = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.testimonial.update({
        where: { id },
        data: { requestedAt: new Date(), requestedById: principal.userId },
        include: WITH_USER,
      });
      await this.sendRequest(tx, updated, user, true);
      await this.audit.record(
        principal,
        { action: 'testimonial.resend', entityType: 'Testimonial', entityId: id },
        tx,
      );
      return updated;
    });
    return toDto(row);
  }

  private async sendRequest(
    tx: Tx,
    t: Testimonial,
    user: { id: string; name: string | null; email: string },
    deliverNow: boolean,
  ) {
    await this.email.enqueue(tx, {
      userId: user.id,
      to: user.email,
      template: 'testimonial-request',
      data: { parentName: user.name, url: `${this.email.webUrl}/testimonial/${t.requestToken}` },
      dedupeKey: `testimonial-request:${t.id}:${t.requestedAt?.getTime() ?? 0}`,
      deliverNow,
    });
  }

  // ------------------------------------------------------------------ public (/testimonial/<token>)
  /** The form for a request link, prefilled from the account (or what the parent wrote). */
  async form(token: string): Promise<TestimonialFormDto> {
    const t = await this.byToken(token);
    const firstName = t.user?.name?.trim().split(/\s+/)[0] ?? null;
    if (t.status === 'REQUESTED') {
      return {
        state: 'OPEN',
        firstName,
        authorName: t.authorName,
        authorRole: childrenRole(t.user?.parentProfile?.students.map((s) => s.student.grade.level)),
        city: null,
        countryCode: t.user?.country?.code ?? null,
        rating: null,
        body: '',
      };
    }
    return {
      state: t.status === 'SUBMITTED' ? 'SUBMITTED' : 'CLOSED',
      firstName,
      authorName: t.authorName,
      authorRole: t.authorRole,
      city: t.city,
      countryCode: t.countryCode,
      rating: t.rating,
      body: t.body ?? '',
    };
  }

  /** The parent writes (or, until an admin reviews it, edits) their testimonial. */
  async submit(token: string, input: TestimonialSubmitInput): Promise<TestimonialFormDto> {
    const t = await this.byToken(token);
    if (t.status !== 'REQUESTED' && t.status !== 'SUBMITTED')
      throw Errors.validation('This testimonial has already been reviewed. Thank you!', []);
    const now = new Date();
    const day = now.toISOString().slice(0, 10);
    await this.prisma.testimonial.update({
      where: { id: t.id },
      data: {
        status: 'SUBMITTED',
        authorName: input.authorName,
        authorRole: input.authorRole ?? null,
        city: input.city ?? null,
        countryCode: input.countryCode ?? null,
        rating: input.rating,
        body: input.body,
        submittedAt: now,
        sourceNote: `Written by ${t.user?.email ?? 'the parent'} on the request form, ${day}. Agreed to publication on the website as “${input.authorName}”.`,
      },
    });
    return this.form(token);
  }

  private async byToken(token: string) {
    const t =
      token.length >= 20 && token.length <= 64
        ? await this.prisma.testimonial.findUnique({
            where: { requestToken: token },
            include: {
              user: {
                select: {
                  name: true,
                  email: true,
                  status: true,
                  country: { select: { code: true } },
                  parentProfile: {
                    select: {
                      students: {
                        where: { student: { deletedAt: null } },
                        select: { student: { select: { grade: { select: { level: true } } } } },
                      },
                    },
                  },
                },
              },
            },
          })
        : null;
    if (!t || !t.user || t.user.status !== UserStatus.ACTIVE)
      throw Errors.notFound('Testimonial request');
    return t;
  }
}

/** "Priya Sharma" → "Priya S."; no name → the part of the email before "@". */
export function displayName(name: string | null, email: string): string {
  const parts = (name ?? '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return email.split('@')[0]!.slice(0, 80);
  if (parts.length === 1) return parts[0]!.slice(0, 80);
  return `${parts[0]} ${parts[parts.length - 1]!.charAt(0).toUpperCase()}.`.slice(0, 80);
}

/** "Parent of a Digital SAT student" / "Parent of Digital SAT students" / null. */
export function childrenRole(levels: number[] | undefined): string | null {
  const unique = [...new Set(levels ?? [])].sort((a, b) => a - b);
  if (unique.length === 0) return null;
  if (unique.length === 1 && (levels?.length ?? 0) === 1)
    return `Parent of a ${gradeName(unique[0]!)} student`;
  if (unique.length === 1) return `Parent of ${gradeName(unique[0]!)} students`;
  const names = unique.map((l) => gradeName(l));
  return `Parent of ${names.slice(0, -1).join(', ')} and ${names[names.length - 1]} students`;
}

/** The editable columns present in `input` (undefined = leave unchanged). */
function fields(input: TestimonialUpdateInput) {
  return {
    authorName: input.authorName,
    authorRole: input.authorRole,
    city: input.city,
    countryCode: input.countryCode,
    rating: input.rating,
    body: input.body,
    featured: input.featured,
    sortOrder: input.sortOrder,
    sourceNote: input.sourceNote,
  };
}

function toPublic(r: Testimonial): PublicTestimonialDto {
  return {
    id: r.id,
    authorName: r.authorName,
    authorRole: r.authorRole,
    city: r.city,
    countryCode: r.countryCode,
    rating: r.rating,
    body: r.body?.trim() ?? '',
  };
}

function toDto(r: Row): TestimonialDto {
  return {
    ...toPublic(r),
    status: r.status,
    featured: r.featured,
    sortOrder: r.sortOrder,
    sourceNote: r.sourceNote,
    userEmail: r.user?.email ?? null,
    requestedAt: r.requestedAt?.toISOString() ?? null,
    submittedAt: r.submittedAt?.toISOString() ?? null,
    publishedAt: r.publishedAt?.toISOString() ?? null,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  };
}
