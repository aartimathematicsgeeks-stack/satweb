// Fails (exit 1) if any table in the `public` schema has Row Level Security disabled.
// Usage: DATABASE_URL=postgresql://… node scripts/check-rls.mjs
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is required');
const client = new pg.Client({
  connectionString: url,
  ssl: /localhost|127\.0\.0\.1/.test(url) ? false : { rejectUnauthorized: false },
});
await client.connect();
const { rows } = await client.query(
  `SELECT c.relname AS table FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
   WHERE n.nspname = 'public' AND c.relkind = 'r' AND NOT c.relrowsecurity ORDER BY 1`,
);
await client.end();
if (rows.length) {
  console.error(`RLS is disabled on: ${rows.map((r) => r.table).join(', ')}`);
  console.error(
    'Add `ALTER TABLE … ENABLE ROW LEVEL SECURITY;` to the migration that creates them.',
  );
  process.exit(1);
}
console.log('RLS enabled on every public table ✓');
