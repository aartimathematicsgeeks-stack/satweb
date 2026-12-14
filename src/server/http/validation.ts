import { z } from 'zod';
import { Errors } from './errors';

/** Shape of `details` on VALIDATION_FAILED errors (the web app maps these to form fields). */
export type FieldIssue = { path: string; message: string };

function issues(error: z.ZodError): FieldIssue[] {
  return error.issues.map((i) => ({ path: i.path.join('.'), message: i.message }));
}

/**
 * Validates and transforms input with a shared Zod schema (from `@/shared/validation`).
 * Same semantics as the former Nest ZodValidationPipe: `undefined`/`null` input is treated as `{}`.
 */
export function parseInput<S extends z.ZodType>(schema: S, value: unknown): z.output<S> {
  const result = schema.safeParse(value ?? {});
  if (!result.success) throw Errors.validation('Some fields are invalid', issues(result.error));
  return result.data;
}

/** Marker produced by {@link patchOf}; the router validates such bodies with {@link parsePatch}. */
export interface PatchSchema<S extends z.ZodObject = z.ZodObject> {
  readonly kind: 'patch';
  readonly schema: S;
}

/**
 * PATCH bodies: `body: patchOf(createStudentSchema)` validates with `schema.partial()` but keeps
 * ONLY the keys the client sent. (Zod's `.partial()` still applies `.default()` values, which would
 * silently reset fields such as `isActive` or `aiTutorEnabled` on a partial update.)
 */
export function patchOf<S extends z.ZodObject>(schema: S): PatchSchema<S> {
  return { kind: 'patch', schema };
}

export function parsePatch<S extends z.ZodObject>(schema: S, value: unknown): Partial<z.output<S>> {
  const raw =
    value && typeof value === 'object' && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : {};
  const result = schema.partial().safeParse(raw);
  if (!result.success) throw Errors.validation('Some fields are invalid', issues(result.error));
  const parsed = result.data as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(raw)) if (key in parsed) out[key] = parsed[key];
  return out as Partial<z.output<S>>;
}

export function isPatchSchema(value: unknown): value is PatchSchema {
  return typeof value === 'object' && value !== null && (value as PatchSchema).kind === 'patch';
}
