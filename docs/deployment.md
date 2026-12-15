# Deploying SATGenius

SATGenius runs as one Next.js app on Vercel (web pages and the `/api/v1` API), with Supabase for
Postgres, auth and file storage. It shares no infrastructure with any other product: every
service below must be a new project or account made for SATGenius.

## 1. Services to create

| Service                  | Required             | What to create                                                                                                        |
| ------------------------ | -------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Supabase                 | Yes                  | Project in `ap-northeast-2` (Seoul). Keep the Vercel functions region (`vercel.json` → `regions`) next to it: `icn1`. |
| Vercel                   | Yes                  | A new project linked to this repository. Framework: Next.js. The build command comes from `vercel.json`.              |
| Domain                   | Yes                  | For example `sat.mathematicsgeek.com`, pointed at Vercel.                                                             |
| Resend                   | Yes, for real emails | An account with the sending domain verified (SPF and DKIM records).                                                   |
| Stripe                   | Yes, for paid plans  | An account. No products or prices are needed: checkout sends the price from the database.                             |
| AI provider              | Optional             | An Anthropic, OpenAI or OpenRouter key for the AI tutor. Without one the tutor runs in mock mode.                     |
| Upstash Redis            | Optional             | A Redis database for rate limits shared across instances. Without one, limits are per instance.                       |
| Google OAuth             | Optional             | A Web client ID and secret, for "Continue with Google".                                                               |
| Google Tag Manager / GA4 | Optional             | A new container and property for SATGenius.                                                                           |

Every Vercel Cron job runs once a day, so the project works on the Vercel Hobby plan (which allows
daily crons only). Emails are normally sent right after the request that queues them; the daily
`send-emails` run (18:00 UTC) delivers the rest, up to 50 per run. On a Pro plan you can set
`exam-sweep` and `send-emails` back to every minute (`* * * * *`) and `process-deletions` to hourly
(`0 * * * *`) in `vercel.json`.

## 2. Supabase settings

1. **Project Settings → API**: copy the project URL, the publishable (anon) key and the secret
   (service role) key.
2. **Project Settings → Database → Connection string**:
   - `DATABASE_URL`: the **transaction pooler** URL (port 6543).
   - `DIRECT_DATABASE_URL`: the **session pooler** or direct URL (port 5432), used for migrations.
3. **Authentication → URL Configuration**:
   - Site URL: `https://<your domain>`
   - Redirect URLs: `https://<your domain>/**` and `https://*-<your vercel team>.vercel.app/**`
     for preview deploys.
4. **Authentication → Emails**: paste the templates from `supabase/templates/` (confirmation,
   invite, magic link, recovery, email change). Set custom SMTP so these come from your domain:
   with Resend the host is `smtp.resend.com`, port 465, user `resend`, and the password is the
   Resend API key.
5. **Authentication → Providers → Google** (optional): turn it on with the Google client ID and
   secret. Add `https://<project-ref>.supabase.co/auth/v1/callback` as an authorized redirect URI
   in Google Cloud.
6. JWT: new projects sign with asymmetric keys (JWKS), which the app reads on its own. Leave
   `SUPABASE_JWT_SECRET` empty unless the project still uses the legacy HS256 secret.

The storage bucket (`content-assets`) is created by the app the first time it is needed.

## 3. Stripe settings

1. **Developers → API keys**: copy the secret key (`sk_live_…`, or `sk_test_…` to start).
2. **Developers → Webhooks → Add endpoint**:
   - URL: `https://<your domain>/api/v1/billing/webhooks/stripe`
   - Events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
     `customer.subscription.created`, `customer.subscription.updated`,
     `customer.subscription.deleted`, `invoice.paid`, `invoice.payment_failed`,
     `invoice.voided`, `charge.refunded`.
   - Copy the signing secret (`whsec_…`).
3. Plan prices live in the database (`prisma/seed/commerce.ts`) and can be changed in
   Admin → Plans.

## 4. Vercel environment variables (Production)

Generate the secrets with `openssl rand -base64 48`.

| Variable                                                          | Value                                                                         |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `APP_ENV`                                                         | `production`                                                                  |
| `PUBLIC_WEB_URL`, `NEXT_PUBLIC_SITE_URL`                          | `https://<your domain>`                                                       |
| `DATABASE_URL`                                                    | Supabase transaction pooler URL (port 6543)                                   |
| `DIRECT_DATABASE_URL`                                             | Supabase session pooler or direct URL (5432)                                  |
| `SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`                        | `https://<project-ref>.supabase.co`                                           |
| `SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`       | Supabase publishable key                                                      |
| `SUPABASE_SERVICE_ROLE_KEY`                                       | Supabase secret key (server only)                                             |
| `SUPABASE_JWT_SECRET`                                             | Empty (JWKS), or the legacy secret                                            |
| `STUDENT_TOKEN_SECRET`                                            | Generated, 48+ characters                                                     |
| `CRON_SECRET`                                                     | Generated, 32+ characters                                                     |
| `EMAIL_SIGNING_SECRET`                                            | Generated, 32+ characters (optional)                                          |
| `RESEND_API_KEY`                                                  | Resend API key                                                                |
| `EMAIL_FROM`                                                      | `SATGenius <hello@<your domain>>`                                             |
| `EMAIL_REPLY_TO`                                                  | Support address                                                               |
| `BRAND_PRODUCT_NAME`, `NEXT_PUBLIC_BRAND_PRODUCT_NAME`            | `SATGenius`                                                                   |
| `BRAND_COMPANY_NAME`, `NEXT_PUBLIC_BRAND_COMPANY_NAME`            | Legal company name                                                            |
| `BRAND_SUPPORT_EMAIL`, `NEXT_PUBLIC_BRAND_SUPPORT_EMAIL`          | Support address                                                               |
| `NEXT_PUBLIC_DEFAULT_COUNTRY`                                     | `US`                                                                          |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`                      | From step 3                                                                   |
| `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`                           | Optional. `mock` needs no key.                                                |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`              | Optional                                                                      |
| `NEXT_PUBLIC_AUTH_GOOGLE_ENABLED`, `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Optional (`true` and the Web client ID)                                       |
| `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA_ID`                         | Optional. Leave empty for no analytics.                                       |
| `CANONICAL_HOST`                                                  | Optional, for example `sat.mathematicsgeek.com`. Other hosts redirect here.   |
| `VERCEL_ALIAS_HOST`                                               | Optional, for example `satprep.vercel.app`, redirected to the canonical host. |
| `ERROR_MONITORING_DSN`                                            | Optional                                                                      |

Preview deployments should use a separate Supabase project, or at least never the production
`DIRECT_DATABASE_URL`. The deploy script only touches the database when `VERCEL_ENV=production`.

## 5. First deploy

1. Deploy to production. `npm run vercel-build` runs `scripts/deploy-db.ts`, which applies the
   migrations, checks that every table has Row Level Security, and loads reference data (plans,
   prices, achievements). The build fails, and the previous version stays live, if any step fails.
2. Load the SAT curriculum, questions, lessons and mock tests (safe to re-run, never overwrites
   admin edits):

   ```bash
   DIRECT_DATABASE_URL='<production direct url>' npm run content:sync -- --yes
   ```

3. Create the first admin. That person gets an invitation email if they have no account yet:

   ```bash
   TARGET_DATABASE_URL='<production direct url>' \
   SUPABASE_URL='https://<project-ref>.supabase.co' \
   SUPABASE_SERVICE_ROLE_KEY='<secret key>' \
   PUBLIC_WEB_URL='https://<your domain>' \
     npx tsx scripts/bootstrap-admin.ts --email you@example.com --name "Your Name" --yes
   ```

4. Smoke test: sign up as a parent, add a student, take the Quick Assessment, start a mock test,
   buy a plan with a Stripe test card, and confirm the welcome email arrives.

## 6. Later deploys

Pushing to the production branch is enough: migrations and reference data run in the build.
Run `npm run content:sync -- --yes` again only when the SAT content in `prisma/seed/sat/` changes.
