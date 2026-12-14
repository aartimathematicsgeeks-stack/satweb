import 'server-only';
import { randomUUID } from 'node:crypto';
import type { z } from 'zod';
import { API_PREFIX, ErrorCode, type Permission } from '@/shared/constants';
import type { AuthMode } from '../auth/authenticate';
import type { Principal, StudentPrincipal, UserPrincipal } from '../auth/principal';
import { createLogger } from '../lib/logger';
import { toErrorPayload } from './error-response';
import { AppError, Errors } from './errors';
import type { RateLimiter } from './ratelimit';
import { isPatchSchema, parseInput, parsePatch, type PatchSchema } from './validation';

// ------------------------------------------------------------------------------------------ types

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** `/students/:id/exams/:templateId` → `{ id: string; templateId: string }`. */
export type PathParams<P extends string> = P extends `${string}:${infer Name}/${infer Rest}`
  ? { [K in Name | keyof PathParams<`/${Rest}`>]: string }
  : P extends `${string}:${infer Name}`
    ? { [K in Name]: string }
    : Record<string, never>;

export type PrincipalFor<A extends AuthMode> = A extends 'public'
  ? Principal | undefined
  : A extends 'student'
    ? StudentPrincipal
    : A extends 'parentOrStudent'
      ? Principal
      : UserPrincipal;

type BodySpec = z.ZodType | PatchSchema;
type BodyOf<B> =
  B extends PatchSchema<infer S>
    ? Partial<z.output<S>>
    : B extends z.ZodType
      ? z.output<B>
      : undefined;
type QueryOf<Q> = Q extends z.ZodType ? z.output<Q> : Record<string, string | string[]>;

/**
 * Path-parameter checks, applied before the handler runs:
 * - `'uuid'`              — like Nest's ParseUUIDPipe: 400 "Validation failed (uuid is expected)".
 * - `{ notFound: 'X' }`   — like the analytics UuidParam: 404 "X not found"; value lower-cased.
 */
export type ParamRule = 'uuid' | { notFound: string };

export interface RouteOptions<
  P extends string = string,
  A extends AuthMode = AuthMode,
  B extends BodySpec | undefined = undefined,
  Q extends z.ZodType | undefined = undefined,
> {
  auth: A;
  /** Requires ALL listed permissions (the former @RequirePermissions). */
  permissions?: readonly Permission[];
  /** JSON body schema, or `patchOf(schema)` for partial PATCH semantics. */
  body?: B;
  /** Query-string schema (values arrive as strings; repeated keys as string[]). */
  query?: Q;
  params?: Partial<Record<keyof PathParams<P> & string, ParamRule>>;
  /** Stricter per-route limit (the former @Throttle), keyed by `${key}:${ip}`. Upstash when configured. */
  rateLimit?: { key: string; limit: number; windowSec: number };
  /** Success status. Defaults like Nest: 201 for POST, 200 otherwise; use 204 for "no content". */
  status?: number;
  /** Handler receives the untouched Request (Stripe webhooks, multipart uploads); no body parsing. */
  raw?: true;
}

export interface RouteContext<P extends string, A extends AuthMode, B, Q> {
  principal: PrincipalFor<A>;
  params: PathParams<P>;
  body: BodyOf<B>;
  query: QueryOf<Q>;
  req: Request;
  ip: string;
  userAgent: string | undefined;
  requestId: string;
}

/**
 * Return a plain value (serialised as JSON), `undefined` (empty body), or a `Response`
 * (passed through as-is — e.g. CSV/PDF downloads).
 */
export type Handler<P extends string, A extends AuthMode, B, Q> = (
  ctx: RouteContext<P, A, B, Q>,
) => Promise<unknown> | unknown;

/** Untyped view of a registered route (the typed signatures above are enforced at `add` time). */
interface AnyContext {
  principal: Principal | undefined;
  params: Record<string, string>;
  body: unknown;
  query: unknown;
  req: Request;
  ip: string;
  userAgent: string | undefined;
  requestId: string;
}
interface RouteDef {
  method: HttpMethod;
  path: string;
  segments: string[];
  opts: RouteOptions<string, AuthMode, BodySpec | undefined, z.ZodType | undefined>;
  handler: (ctx: AnyContext) => Promise<unknown> | unknown;
}

/** Runtime services the router needs; provided lazily so importing routes never touches env/DB. */
export interface RouterDeps {
  authorize(
    authorization: string | null,
    req: { auth: AuthMode; permissions?: readonly Permission[] },
  ): Promise<Principal | undefined>;
  /** Shared limiter for explicit `rateLimit` options (Upstash when configured). */
  rateLimiter: RateLimiter;
  /** Per-instance limiter for the global default limit. */
  defaultRateLimiter: RateLimiter;
  /** A student request hit a plan limit (402 ENTITLEMENT_REQUIRED): tell the parent. Never throws. */
  onStudentLimitReached?(principal: StudentPrincipal, feature: string): Promise<void>;
}

/** Global per-IP, per-route limit (the former ThrottlerModule default: 300 requests / 60 s). */
const DEFAULT_LIMIT = { limit: 300, windowSec: 60 };
/** Same message the Nest ThrottlerException produced. */
const THROTTLED_MESSAGE = 'ThrottlerException: Too Many Requests';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const logger = createLogger('HTTP');

function split(path: string): string[] {
  return path.split('/').filter(Boolean);
}

function match(segments: string[], parts: string[]): Record<string, string> | null {
  if (segments.length !== parts.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i]!;
    const part = parts[i]!;
    if (seg.startsWith(':')) {
      let value: string;
      try {
        value = decodeURIComponent(part);
      } catch {
        return null;
      }
      params[seg.slice(1)] = value;
    } else if (seg !== part) return null;
  }
  return params;
}

function clientIp(req: Request): string {
  const real = req.headers.get('x-real-ip');
  if (real) return real.trim();
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0]!.trim();
  return '127.0.0.1';
}

function parseQuery(url: URL): Record<string, string | string[]> {
  const out: Record<string, string | string[]> = {};
  for (const [k, v] of url.searchParams) {
    const prev = out[k];
    out[k] = prev === undefined ? v : Array.isArray(prev) ? [...prev, v] : [prev, v];
  }
  return out;
}

async function readJson(req: Request): Promise<unknown> {
  const text = await req.text();
  if (!text) return undefined;
  const type = req.headers.get('content-type') ?? '';
  if (type && !type.includes('json')) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw Errors.validation('Request body is not valid JSON');
  }
}

function json(status: number, body: unknown, headers: Headers): Response {
  headers.set('content-type', 'application/json; charset=utf-8');
  return new Response(JSON.stringify(body), { status, headers });
}

// ----------------------------------------------------------------------------------------- router

/**
 * Small typed router behind `src/app/api/v1/[...path]/route.ts`.
 *
 *   route.get('/students/:id', { auth: 'parent', params: { id: 'uuid' } }, ({ principal, params }) =>
 *     c().students.get(principal, params.id));
 *
 * Pipeline per request (same order as the Nest app): rate limit → authenticate/authorize →
 * path-param checks → query → body → handler → JSON. Errors become
 * `{ error: { code, message, details?, requestId } }` with an `x-request-id` header.
 */
export class Router {
  private readonly routes: RouteDef[] = [];

  constructor(private readonly deps: () => RouterDeps) {}

  get<P extends string, A extends AuthMode, Q extends z.ZodType | undefined = undefined>(
    path: P,
    opts: RouteOptions<P, A, undefined, Q>,
    handler: Handler<P, A, undefined, Q>,
  ) {
    this.add('GET', path, opts, handler);
  }
  delete<P extends string, A extends AuthMode, Q extends z.ZodType | undefined = undefined>(
    path: P,
    opts: RouteOptions<P, A, undefined, Q>,
    handler: Handler<P, A, undefined, Q>,
  ) {
    this.add('DELETE', path, opts, handler);
  }
  post<
    P extends string,
    A extends AuthMode,
    B extends BodySpec | undefined = undefined,
    Q extends z.ZodType | undefined = undefined,
  >(path: P, opts: RouteOptions<P, A, B, Q>, handler: Handler<P, A, B, Q>) {
    this.add('POST', path, opts, handler);
  }
  put<
    P extends string,
    A extends AuthMode,
    B extends BodySpec | undefined = undefined,
    Q extends z.ZodType | undefined = undefined,
  >(path: P, opts: RouteOptions<P, A, B, Q>, handler: Handler<P, A, B, Q>) {
    this.add('PUT', path, opts, handler);
  }
  patch<
    P extends string,
    A extends AuthMode,
    B extends BodySpec | undefined = undefined,
    Q extends z.ZodType | undefined = undefined,
  >(path: P, opts: RouteOptions<P, A, B, Q>, handler: Handler<P, A, B, Q>) {
    this.add('PATCH', path, opts, handler);
  }

  /** Registered routes, for tests/diagnostics. */
  list(): { method: HttpMethod; path: string }[] {
    return this.routes.map((r) => ({ method: r.method, path: r.path }));
  }

  private add<P extends string, A extends AuthMode, B, Q>(
    method: HttpMethod,
    path: P,
    opts: RouteOptions<P, A, BodySpec | undefined, z.ZodType | undefined>,
    handler: Handler<P, A, B, Q>,
  ) {
    if (this.routes.some((r) => r.method === method && r.path === path))
      throw new Error(`Duplicate route ${method} ${path}`);
    this.routes.push({
      method,
      path,
      segments: split(path),
      opts: opts as RouteDef['opts'],
      handler: handler as unknown as RouteDef['handler'],
    });
  }

  /** Entry point used by the Next.js catch-all route handler (and the integration harness). */
  async handle(req: Request): Promise<Response> {
    const started = Date.now();
    const requestId = req.headers.get('x-request-id') || randomUUID();
    const headers = new Headers({ 'x-request-id': requestId, 'cache-control': 'no-store' });
    const url = new URL(req.url);
    const method = req.method.toUpperCase();
    let status = 500;
    try {
      const res = await this.dispatch(req, url, method, requestId, headers);
      status = res.status;
      return res;
    } catch (e) {
      const payload = toErrorPayload(e, { requestId, path: url.pathname });
      status = payload.status;
      return json(payload.status, payload.body, headers);
    } finally {
      logger.log('request', {
        requestId,
        method,
        url: url.pathname + url.search,
        status,
        ms: Date.now() - started,
      });
    }
  }

  private async dispatch(
    req: Request,
    url: URL,
    method: string,
    requestId: string,
    headers: Headers,
  ): Promise<Response> {
    const fullPath = url.pathname;
    const path = fullPath.startsWith(API_PREFIX) ? fullPath.slice(API_PREFIX.length) : fullPath;
    const parts = split(path);

    if (method === 'OPTIONS') {
      headers.set('allow', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
      return new Response(null, { status: 204, headers });
    }
    const isHead = method === 'HEAD';
    const lookup = isHead ? 'GET' : method;

    let route: RouteDef | undefined;
    let rawParams: Record<string, string> = {};
    for (const r of this.routes) {
      if (r.method !== lookup) continue;
      const m = match(r.segments, parts);
      if (m) {
        route = r;
        rawParams = m;
        break;
      }
    }
    if (!route) {
      throw Errors.routeNotFound(method, fullPath);
    }

    const opts = route.opts;
    const deps = this.deps();
    const ip = clientIp(req);

    // 1. Rate limits (the Nest ThrottlerGuard ran before the AuthGuard).
    const def = await deps.defaultRateLimiter.limit(
      `default:${route.method}:${route.path}:${ip}`,
      DEFAULT_LIMIT.limit,
      DEFAULT_LIMIT.windowSec,
    );
    if (!def.success) this.throttled(def.reset, headers);
    if (opts.rateLimit) {
      const rl = await deps.rateLimiter.limit(
        `${opts.rateLimit.key}:${ip}`,
        opts.rateLimit.limit,
        opts.rateLimit.windowSec,
      );
      if (!rl.success) this.throttled(rl.reset, headers);
    }

    // 2. Authentication + audience + permissions.
    const principal = await deps.authorize(req.headers.get('authorization'), {
      auth: opts.auth,
      permissions: opts.permissions,
    });

    // 3. Path params.
    const params: Record<string, string> = { ...rawParams };
    for (const [name, rule] of Object.entries(opts.params ?? {}) as [string, ParamRule][]) {
      const value = params[name] ?? '';
      if (rule === 'uuid') {
        if (!UUID.test(value)) throw Errors.validation('Validation failed (uuid is expected)');
      } else {
        if (!UUID.test(value)) throw Errors.notFound(rule.notFound);
        params[name] = value.toLowerCase();
      }
    }

    // 4. Query and body.
    const rawQuery = parseQuery(url);
    const query = opts.query ? parseInput(opts.query, rawQuery) : rawQuery;
    let body: unknown = undefined;
    if (!opts.raw && opts.body) {
      const input = await readJson(req);
      body = isPatchSchema(opts.body)
        ? parsePatch(opts.body.schema, input)
        : parseInput(opts.body, input);
    }

    // 5. Handler.
    const run = () =>
      route.handler({
        principal,
        params,
        body,
        query,
        req,
        ip,
        userAgent: req.headers.get('user-agent') ?? undefined,
        requestId,
      });
    let result: unknown;
    try {
      result = await run();
    } catch (e) {
      if (principal?.type === 'STUDENT') await this.limitReached(deps, principal, e);
      throw e;
    }
    if (result instanceof Response) {
      result.headers.set('x-request-id', requestId);
      return result;
    }
    const status = opts.status ?? (route.method === 'POST' ? 201 : 200);
    if (status === 204 || result === undefined || isHead)
      return new Response(null, { status, headers });
    return json(status, result, headers);
  }

  /** Runs the plan-limit hook for a 402 from a student request; failures are only logged. */
  private async limitReached(deps: RouterDeps, principal: StudentPrincipal, e: unknown) {
    if (!(e instanceof AppError) || e.code !== ErrorCode.ENTITLEMENT_REQUIRED) return;
    const feature = (e.details as { feature?: unknown } | undefined)?.feature;
    if (typeof feature !== 'string' || !deps.onStudentLimitReached) return;
    try {
      await deps.onStudentLimitReached(principal, feature);
    } catch (err) {
      logger.warn('Plan-limit hook failed', { err: (err as Error).message });
    }
  }

  private throttled(reset: number, headers: Headers): never {
    headers.set('retry-after', String(Math.max(1, Math.ceil((reset - Date.now()) / 1000))));
    throw Errors.rateLimited(THROTTLED_MESSAGE);
  }
}
