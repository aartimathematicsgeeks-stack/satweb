/* Creates (if needed) and syncs the test database schema once per test run (non-destructive). */
import { execSync } from 'node:child_process';
import path from 'node:path';
import { config } from 'dotenv';
import { Client } from 'pg';

export default async function globalSetup() {
  const root = path.join(__dirname, '..', '..');
  config({ path: path.join(root, '.env.test'), override: true, quiet: true });
  const url = process.env.TEST_DATABASE_URL ?? process.env.DATABASE_URL!;
  const dbName = new URL(url).pathname.slice(1);
  if (!dbName.includes('_test'))
    throw new Error(`Refusing to run integration tests against non-test database "${dbName}"`);
  const admin = new Client({ connectionString: url.replace(/\/[^/?]+(\?|$)/, '/postgres$1') });
  await admin.connect();
  const exists = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [dbName]);
  if (exists.rowCount === 0) await admin.query(`CREATE DATABASE "${dbName}"`);
  await admin.end();
  execSync('npx prisma db push', {
    cwd: root,
    env: { ...process.env, DIRECT_DATABASE_URL: url, DATABASE_URL: url },
    stdio: 'pipe',
  });
}
