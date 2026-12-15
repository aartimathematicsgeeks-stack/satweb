/**
 * Makes someone a SUPER_ADMIN when there is no admin yet to do it from the admin screen.
 *
 *   TARGET_DATABASE_URL=… SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… PUBLIC_WEB_URL=… \
 *     npx tsx scripts/bootstrap-admin.ts --email someone@example.com [--name "Name"] [--yes]
 *
 * - The person already has an app account: the SUPER_ADMIN role is added (other roles kept).
 * - They have a Supabase sign-in but no app account: an app account is created with the role.
 * - Neither: Supabase sends them an invitation email (like Admin → Users → Invite staff) and an
 *   app account is created with the role. They follow the email link and set a password.
 * Dry run unless --yes. Idempotent. Writes an audit log entry.
 */
import { createClient } from '@supabase/supabase-js';
import { Client } from 'pg';
import { DEFAULT_BRAND } from '@/shared/constants';

const ROLE = 'SUPER_ADMIN';

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  const email = arg('email')?.trim().toLowerCase();
  const name = arg('name')?.trim() || `${DEFAULT_BRAND.productName} Admin`;
  const apply = process.argv.includes('--yes');
  const dbUrl = process.env.TARGET_DATABASE_URL;
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const webUrl = (process.env.PUBLIC_WEB_URL || 'https://sat.mathematicsgeek.com').replace(
    /\/$/,
    '',
  );
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
    throw new Error('Pass --email someone@example.com');
  if (!dbUrl || !supabaseUrl || !serviceKey)
    throw new Error('Set TARGET_DATABASE_URL, SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  const local = (u: string) => /localhost|127\.0\.0\.1/.test(u);
  if (local(dbUrl) !== local(supabaseUrl))
    throw new Error('Database and Supabase URLs point at different environments');

  const db = new Client({
    connectionString: dbUrl,
    ssl: local(dbUrl) ? false : { rejectUnauthorized: false },
  });
  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  await db.connect();
  try {
    const role = (await db.query<{ id: string }>('SELECT id FROM roles WHERE code = $1', [ROLE]))
      .rows[0];
    if (!role) throw new Error(`Role ${ROLE} is missing in the target database`);

    const appUser = (
      await db.query<{ id: string; roles: string[] }>(
        `SELECT u.id, COALESCE(array_agg(r.code) FILTER (WHERE r.code IS NOT NULL), '{}') AS roles
           FROM users u LEFT JOIN user_roles ur ON ur.user_id = u.id
           LEFT JOIN roles r ON r.id = ur.role_id
          WHERE lower(u.email) = $1 GROUP BY u.id`,
        [email],
      )
    ).rows[0];

    let authUserId: string | null = null;
    if (!appUser) {
      for (let page = 1; page < 50 && !authUserId; page++) {
        const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 1000 });
        if (error) throw new Error(`Supabase: ${error.message}`);
        authUserId = data.users.find((u) => u.email?.toLowerCase() === email)?.id ?? null;
        if (data.users.length < 1000) break;
      }
    }

    const host = new URL(dbUrl).host;
    const plan = appUser
      ? appUser.roles.includes(ROLE)
        ? `${email} is already a ${ROLE}. Nothing to do.`
        : `Add ${ROLE} to existing account ${email} (current roles: ${appUser.roles.join(', ') || 'none'}).`
      : authUserId
        ? `Create an app account for existing Supabase sign-in ${email} with ${ROLE}.`
        : `Invite ${email} by email (Supabase) and create an app account with ${ROLE}.`;
    console.log(`${apply ? 'Applying' : 'Dry run'} on ${host}: ${plan}`);
    if (!apply || appUser?.roles.includes(ROLE)) {
      if (!apply) console.log('Nothing was written. Re-run with --yes to apply.');
      return;
    }

    let userId = appUser?.id ?? authUserId;
    if (!userId) {
      const { data, error } = await supabase.auth.admin.inviteUserByEmail(email, {
        data: { name },
        redirectTo: `${webUrl}/reset-password`,
      });
      if (error || !data.user) throw new Error(`Invite failed: ${error?.message ?? 'no user'}`);
      userId = data.user.id;
      console.log(`Invitation email sent to ${email}.`);
    }

    await db.query('BEGIN');
    if (!appUser)
      await db.query(
        `INSERT INTO users (id, email, name, status, created_at, updated_at)
         VALUES ($1, $2, $3, 'ACTIVE', now(), now()) ON CONFLICT (id) DO NOTHING`,
        [userId, email, name],
      );
    await db.query(
      'INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [userId, role.id],
    );
    await db.query(
      `INSERT INTO audit_logs (id, actor_type, action, entity_type, entity_id, metadata, created_at)
       VALUES (gen_random_uuid(), 'SYSTEM', 'admin.bootstrap_super_admin', 'USER', $1, $2, now())`,
      [userId, JSON.stringify({ email, role: ROLE, via: 'scripts/bootstrap-admin.ts' })],
    );
    await db.query('COMMIT');
    console.log(`Done: ${email} is now a ${ROLE}.`);
  } catch (e) {
    await db.query('ROLLBACK').catch(() => undefined);
    throw e;
  } finally {
    await db.end();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
