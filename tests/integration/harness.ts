/**
 * Integration test harness shared by all tests/integration/*.test.ts files.
 * Requests go through the real router in-process (no HTTP server):
 *
 *   const t = await createTestApp();
 *   beforeEach(() => t.reset());
 *   afterAll(() => t.close());
 *   const parent = await t.factory.parent();
 *   const res = await t.call('GET', '/api/v1/students', { token: parent.token });
 *   expect(res.status).toBe(200);
 */
import { randomUUID } from 'node:crypto';
import { SignJWT } from 'jose';
import {
  CURRENT_CONSENT_VERSION,
  DEFAULT_ROLE_PERMISSIONS,
  PERMISSIONS,
  RoleCode,
} from '@/shared/constants';
import type { AnswerKey, QuestionOptionInput } from '@/shared/validation';
import type { TokenService } from '@/server/auth/token.service';
import { c } from '@/server/container';
import type { PrismaService } from '@/server/db/prisma';
import type { Difficulty, QuestionType } from '@/server/db/generated/client';
import { InMemoryRateLimiter } from '@/server/http/ratelimit';
import { apiRouter } from '@/server/routes';

/** Mints a Supabase-compatible HS256 access token (the test env sets SUPABASE_JWT_SECRET). */
export async function supabaseToken(userId: string, email: string): Promise<string> {
  const secret = new TextEncoder().encode(process.env.SUPABASE_JWT_SECRET!);
  return new SignJWT({ email, role: 'authenticated' })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuer(`${process.env.SUPABASE_URL!.replace(/\/$/, '')}/auth/v1`)
    .setAudience('authenticated')
    .setIssuedAt()
    .setExpirationTime('1h')
    .sign(secret);
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS';

export interface CallOptions {
  /** Bearer token (Supabase JWT or student session token). */
  token?: string;
  /** JSON body (serialised for you). */
  body?: unknown;
  /** Raw body (e.g. FormData or a Stripe payload string); takes precedence over `body`. */
  rawBody?: BodyInit;
  query?: Record<string, string | number | boolean | undefined>;
  headers?: Record<string, string>;
}

export interface CallResult {
  status: number;
  /** Parsed JSON (undefined for empty bodies); text for non-JSON responses. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- assertions read arbitrary JSON
  body: any;
  headers: Headers;
}

/** A pending call; `.expect(status)` asserts the status (failing with the error body) and resolves. */
export type CallPromise = Promise<CallResult> & { expect(status: number): Promise<CallResult> };

async function dispatch(method: HttpMethod, path: string, opts: CallOptions): Promise<CallResult> {
  const url = new URL(path, 'http://localhost');
  for (const [k, v] of Object.entries(opts.query ?? {}))
    if (v !== undefined) url.searchParams.set(k, String(v));
  const headers = new Headers(opts.headers);
  if (opts.token) headers.set('authorization', `Bearer ${opts.token}`);
  let body: BodyInit | undefined = opts.rawBody;
  if (body === undefined && opts.body !== undefined) {
    headers.set('content-type', 'application/json');
    body = JSON.stringify(opts.body);
  }
  const res = await apiRouter().handle(new Request(url, { method, headers, body }));
  const text = await res.text();
  const isJson = (res.headers.get('content-type') ?? '').includes('json');
  return {
    status: res.status,
    body: text ? (isJson ? JSON.parse(text) : text) : undefined,
    headers: res.headers,
  };
}

/**
 * Invokes the API router in-process (no HTTP server):
 *   const res = await call('GET', '/api/v1/students', { token });
 *   const { body } = await call('POST', '/api/v1/students', { token, body: input }).expect(201);
 */
export function call(method: HttpMethod, path: string, opts: CallOptions = {}): CallPromise {
  const pending = dispatch(method, path, opts);
  return Object.assign(pending, {
    expect: (status: number) =>
      pending.then((r) => {
        if (r.status !== status)
          throw new Error(
            `${method} ${path}: expected ${status}, got ${r.status} ${JSON.stringify(r.body)}`,
          );
        return r;
      }),
  });
}

export type TestApp = Awaited<ReturnType<typeof createTestApp>>;

export async function createTestApp() {
  const ctr = c();
  const prisma = ctr.prisma;
  const tokens = ctr.tokens;

  async function reset() {
    const dbName = new URL(process.env.DATABASE_URL!).pathname.slice(1);
    if (!dbName.includes('_test'))
      throw new Error(`reset() refused: ${dbName} is not a test database`);
    const tables = await prisma.$queryRaw<{ tablename: string }[]>`
      SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename <> '_prisma_migrations'`;
    if (tables.length) {
      await prisma.$executeRawUnsafe(
        `TRUNCATE ${tables.map((t) => `"public"."${t.tablename}"`).join(', ')} CASCADE`,
      );
    }
    // Roles & permissions are reference data every test needs.
    for (const code of PERMISSIONS) await prisma.permission.create({ data: { code } });
    const perms = await prisma.permission.findMany();
    for (const [code, granted] of Object.entries(DEFAULT_ROLE_PERMISSIONS)) {
      await prisma.role.create({
        data: {
          code,
          name: code,
          permissions: {
            create: perms
              .filter((p) => (granted as string[]).includes(p.code))
              .map((p) => ({ permissionId: p.id })),
          },
        },
      });
    }
    // In-process caches that would otherwise leak between tests.
    ctr.permissions.invalidate();
    ctr.flags.invalidate();
    ctr.catalog.invalidate();
    ctr.defaultRateLimiter.reset();
    if (ctr.rateLimiter instanceof InMemoryRateLimiter) ctr.rateLimiter.reset();
  }

  const factory = createFactory(prisma, tokens);
  return {
    /** The service container (e.g. `t.c.deletion.processDue()`). */
    c: ctr,
    prisma,
    call,
    reset,
    factory,
    close: () => prisma.$disconnect(),
  };
}

function createFactory(prisma: PrismaService, tokens: TokenService) {
  let seq = 0;
  const n = () => `${Date.now().toString(36)}${(seq++).toString(36)}`;

  async function user(
    roles: RoleCode[],
    opts: { name?: string; withParentProfile?: boolean } = {},
  ) {
    const id = randomUUID();
    const email = `user-${n()}@example.test`;
    const roleRows = await prisma.role.findMany({ where: { code: { in: roles } } });
    const created = await prisma.user.create({
      data: {
        id,
        email,
        name: opts.name ?? 'Test User',
        roles: { create: roleRows.map((r) => ({ roleId: r.id })) },
        ...(opts.withParentProfile ? { parentProfile: { create: {} } } : {}),
        consents: opts.withParentProfile
          ? {
              create: (['TERMS', 'PRIVACY', 'CHILD_DATA_PROCESSING'] as const).map((type) => ({
                type,
                version: CURRENT_CONSENT_VERSION,
                granted: true,
              })),
            }
          : undefined,
      },
      include: { parentProfile: true },
    });
    return { user: created, token: await supabaseToken(id, email) };
  }

  /** Reference academic data: country → curriculum → grade → subject → chapter → topic. */
  async function academics(opts: { gradeLevel?: number } = {}) {
    const k = n();
    const country = await prisma.country.create({
      data: {
        code: k.slice(-2).toUpperCase().padEnd(2, 'X'),
        name: `Country ${k}`,
        currency: 'INR',
        defaultLocale: 'en-IN',
        gradeLabel: 'Class',
      },
    });
    const curriculum = await prisma.curriculum.create({
      data: { countryId: country.id, code: `CUR-${k}`, name: `Curriculum ${k}` },
    });
    const level = opts.gradeLevel ?? 5;
    const grade =
      (await prisma.grade.findUnique({ where: { level } })) ??
      (await prisma.grade.create({ data: { level, name: `Class ${level}` } }));
    const subject = await prisma.subject.create({
      data: { code: `MATH-${k}`, name: 'Mathematics', color: '#4F6BED' },
    });
    const chapter = await prisma.chapter.create({
      data: {
        subjectId: subject.id,
        gradeId: grade.id,
        title: 'Fractions',
        slug: `fractions-${k}`,
      },
    });
    const topic = await prisma.topic.create({
      data: { chapterId: chapter.id, title: 'Equivalent Fractions', slug: `equivalent-${k}` },
    });
    const topic2 = await prisma.topic.create({
      data: {
        chapterId: chapter.id,
        title: 'Comparing Fractions',
        slug: `comparing-${k}`,
        order: 1,
      },
    });
    const syllabus = await prisma.syllabusVersion.create({
      data: {
        curriculumId: curriculum.id,
        gradeId: grade.id,
        subjectId: subject.id,
        version: '2026',
        effectiveFrom: new Date('2026-01-01'),
        chapters: { create: [{ chapterId: chapter.id }] },
      },
    });
    return { country, curriculum, grade, subject, chapter, topic, topic2, syllabus };
  }

  /** Creates a PUBLISHED question with a single published version. */
  async function publishedQuestion(
    topicId: string,
    opts: {
      type?: QuestionType;
      difficulty?: Difficulty;
      answerKey?: AnswerKey;
      options?: QuestionOptionInput[];
      marks?: number;
      stem?: string;
      hint?: string | null;
    } = {},
  ) {
    const type = opts.type ?? 'SINGLE_CHOICE';
    const options =
      opts.options ??
      (type === 'SINGLE_CHOICE' || type === 'MULTIPLE_SELECT'
        ? [
            { key: 'A', label: '1/2' },
            { key: 'B', label: '2/4' },
            { key: 'C', label: '3/4' },
            { key: 'D', label: '1/3' },
          ]
        : []);
    const answerKey: AnswerKey = opts.answerKey ?? { type: 'SINGLE_CHOICE', correct: 'B' };
    const q = await prisma.question.create({
      data: {
        topicId,
        type,
        difficulty: opts.difficulty ?? 'EASY',
        status: 'PUBLISHED',
        contentHash: `hash-${n()}`,
      },
    });
    const v = await prisma.questionVersion.create({
      data: {
        questionId: q.id,
        version: 1,
        status: 'PUBLISHED',
        type,
        difficulty: opts.difficulty ?? 'EASY',
        stem: opts.stem ?? 'Which fraction is equal to $\\frac{1}{2}$ but has denominator 4?',
        answerKey: answerKey as object,
        explanation: 'Multiply numerator and denominator by 2.',
        hint: opts.hint === undefined ? 'Try doubling both numbers.' : opts.hint,
        marks: opts.marks ?? 1,
        options: {
          create: options.map((o, i) => ({
            key: o.key,
            label: o.label,
            side: o.side ?? null,
            order: i,
          })),
        },
      },
    });
    await prisma.question.update({ where: { id: q.id }, data: { publishedVersionId: v.id } });
    return { question: q, version: v };
  }

  return {
    user,
    parent: (opts: { name?: string } = {}) =>
      user([RoleCode.PARENT], { ...opts, withParentProfile: true }),
    staff: (roles: RoleCode[]) => user(roles),
    academics,
    publishedQuestion,
    /** Creates a child under the parent and returns a student session token. */
    async student(
      parentProfileId: string,
      parentUserId: string,
      a: Awaited<ReturnType<typeof academics>>,
    ) {
      const student = await prisma.studentProfile.create({
        data: {
          displayName: `Kid ${n()}`,
          gradeId: a.grade.id,
          countryId: a.country.id,
          curriculumId: a.curriculum.id,
          parents: { create: { parentProfileId } },
        },
      });
      const { token } = await tokens.signStudent(student.id, parentUserId);
      return { student, token };
    },
  };
}
