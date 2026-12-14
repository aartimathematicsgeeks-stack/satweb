import 'server-only';
import { PrismaPg } from '@prisma/adapter-pg';
import { loadEnv } from '../config/env';
import { Prisma, PrismaClient } from './generated/client';

export { Prisma, PrismaClient };
export type Tx = Prisma.TransactionClient;

/**
 * The application's PrismaClient type. Kept as an alias so services keep the familiar
 * `private readonly prisma: PrismaService` constructor signature from the Nest code base.
 */
export type PrismaService = PrismaClient;

export function createPrismaClient(databaseUrl: string): PrismaClient {
  return new PrismaClient({
    adapter: new PrismaPg({ connectionString: databaseUrl, connectionTimeoutMillis: 10_000 }),
    // Interactive transactions are short, but allow headroom under load (default 5 s is fragile).
    transactionOptions: { maxWait: 5_000, timeout: 15_000 },
  });
}

const globalForPrisma = globalThis as typeof globalThis & { __satprepPrisma?: PrismaClient };

/**
 * Process-wide singleton. Reused across Next.js dev hot reloads (globalThis) and across
 * invocations of a warm serverless instance.
 */
export function getPrisma(): PrismaClient {
  globalForPrisma.__satprepPrisma ??= createPrismaClient(loadEnv().DATABASE_URL);
  return globalForPrisma.__satprepPrisma;
}

/** Decimal → number for DTOs. */
export function num(d: Prisma.Decimal | number | null | undefined): number {
  if (d === null || d === undefined) return 0;
  return typeof d === 'number' ? d : d.toNumber();
}

/** Narrow a Prisma JSON value to a typed object we validated at write time. */
export function json<T>(value: Prisma.JsonValue | null | undefined): T {
  return value as unknown as T;
}
