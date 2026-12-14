#!/usr/bin/env bash
# Generates .env.local (all app settings) and .env (database URLs for the Prisma CLI) from the
# running local Supabase stack (`npx supabase start`). Safe to re-run; never use for production.
# .env.test is committed (dummy secrets) and only needs TEST_DATABASE_URL if your DB differs.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
SUPA="npx --yes supabase@2"
command -v supabase >/dev/null 2>&1 && SUPA="supabase"
eval "$($SUPA status -o env 2>/dev/null)"
: "${API_URL:?Supabase is not running — run: npx supabase start}"

student_secret="$(openssl rand -base64 48 | tr -d '\n/+=')"
cron_secret="$(openssl rand -base64 36 | tr -d '\n/+=')"
sed -e "s|<anon/publishable key>|${ANON_KEY}|g" \
    -e "s|<service role / secret key — server only>|${SERVICE_ROLE_KEY}|" \
    -e "s|<jwt secret>|${JWT_SECRET}|" \
    -e "s|<random 48+ char string>|${student_secret}|" \
    -e "s|<random 32+ char string>|${cron_secret}|" \
    -e "s|^SUPABASE_URL=.*|SUPABASE_URL=${API_URL}|" \
    -e "s|^NEXT_PUBLIC_SUPABASE_URL=.*|NEXT_PUBLIC_SUPABASE_URL=${API_URL}|" \
    -e "s|^DATABASE_URL=.*|DATABASE_URL=${DB_URL}|" \
    -e "s|^DIRECT_DATABASE_URL=.*|DIRECT_DATABASE_URL=${DB_URL}|" \
    "$ROOT/.env.example" > "$ROOT/.env.local"

cat > "$ROOT/.env" <<ENV
# Read by the Prisma CLI (prisma.config.ts) and the seed. Local only, git-ignored.
DATABASE_URL=${DB_URL}
DIRECT_DATABASE_URL=${DB_URL}
ENV

echo "Wrote .env.local and .env from local Supabase (${API_URL})."
