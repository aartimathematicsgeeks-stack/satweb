# SATGenius

> _Know your score. Close the gaps. Walk in ready._
> The product and company names are configurable (`BRAND_*` / `NEXT_PUBLIC_BRAND_*`).

A web platform that prepares high-school students for the Digital SAT. It offers skill lessons for every SAT domain, targeted practice with explanations, full-length timed mock tests in the Digital SAT format (plus section tests and module drills), an estimated score range after every mock, an optional AI tutor, and a parent dashboard with weekly email summaries.

There are two account types:

- **Parent:** creates student profiles and opens them. Students never have their own credentials.
- **Staff:** super admin, teacher (read-only view of every student's profile, progress and activity; super admins are teachers too), content manager, content reviewer.

SATGenius is independent. SAT® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, this product.

|              |                                                                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **Web app**  | Next.js 16 (App Router, Cache Components) · React 19 · Tailwind CSS v4 · TanStack Query · Zustand · React Hook Form + Zod · KaTeX          |
| **API**      | Same Next.js app: `/api/v1/*` route handler → typed server router (`src/server`) · Prisma 7 · PostgreSQL · Zod · Vercel Cron               |
| **Platform** | Supabase (Auth, Postgres, Storage) · Stripe (billing) · Resend (email) · LLM provider abstraction (mock / Anthropic / OpenAI / OpenRouter) |
| **Quality**  | TypeScript strict · Vitest (unit, components, integration on real Postgres) · Testing Library · Playwright E2E                             |

## Repository layout

```
src/app/            pages ((public), (auth), parent, student, admin) + route handlers:
  api/v1/[...path]/   the whole REST API (delegates to src/server/routes.ts)
  api/cron/*/         Vercel Cron jobs
src/server/         backend: http/, auth/, db/ (Prisma), config/, container.ts (DI), modules/<name>/
src/shared/         constants · validation (Zod) · types (DTOs) · api-client · sat.ts (SAT facts, score estimate)
src/components, src/features, src/lib, src/store   frontend
prisma/             schema, migrations, seed (prisma/seed/sat/*: the SAT lessons and questions)
tests/unit, tests/integration   Vitest (integration = real Postgres, router called in-process)
e2e/                Playwright end-to-end tests
supabase/           Supabase CLI config (local Auth/Postgres/Storage on ports 55421–55424)
scripts/            deploy, content sync and local environment helpers
```

## Quick start (local)

Prerequisites: Node 22 and Docker (for the Supabase CLI stack).

```bash
npm run setup     # install, start Supabase, write .env.local/.env, migrate, seed
npm run dev       # web + API on :8095 (API under /api/v1)
```

The local Supabase stack uses its own project id (`satprep`) and ports, so it runs alongside other local Supabase projects.

| URL                          |                                                       |
| ---------------------------- | ----------------------------------------------------- |
| http://localhost:8095        | Web app                                               |
| http://localhost:8095/api/v1 | API (e.g. `/api/v1/health`)                           |
| http://localhost:55423       | Supabase Studio                                       |
| http://localhost:55424       | Local email inbox (Mailpit): sign-up and reset emails |

### Demo accounts (local seed only)

| Role                                 | Email                | Password          |
| ------------------------------------ | -------------------- | ----------------- |
| Parent (student "Maya", target 1450) | `parent@demo.test`   | `DemoParent123`   |
| Super admin                          | `admin@demo.test`    | `DemoAdmin123`    |
| Content manager                      | `editor@demo.test`   | `DemoEditor123`   |
| Content reviewer                     | `reviewer@demo.test` | `DemoReviewer123` |

## Everyday commands

```bash
npm run typecheck
npm run lint
npm test                     # Vitest: web + unit + integration (integration needs local Postgres)
npm run test:unit            # web components + server unit tests (no database)
npm run test:integration     # API integration tests against the satprep_test database
npm run test:e2e             # Playwright
npm run build
npm run content:validate     # every domain + question bank + figure
```

## SAT content

The program is stored as one study level (Grade level 1, shown as "Digital SAT"). It has two subjects: Reading and Writing (`RW`) and Math (`MATH`). Chapters are the eight SAT domains and topics are the 30 skills. The content lives in `prisma/seed/sat/*.ts`:

- one lesson per skill;
- multiple-choice and student-produced-response questions, with a Mistake Detective diagnosis for every wrong answer;
- all original.

Extra questions for each domain live in the question banks (`prisma/seed/sat/bank/<domain>-a|b|c|d.ts`) and are merged into their domain at load time. Diagrams are hand-written SVG files in `public/figures/sat/<domain>/`, attached to a question with `figure: { file, alt }`; see `prisma/seed/sat/FIGURES.md` for the style rules.

Reading and Writing questions keep their short text at the top of the stem, above a `---` line. The question screen shows the text and the question side by side.

The seed builds the mock tests (`prisma/seed/exams.ts`) and checks that every one of them can be drawn from the question bank:

- a diagnostic;
- three full-length practice tests;
- section tests;
- module drills.

To load or extend content on a hosted database, run the insert-only content sync:

```bash
DIRECT_DATABASE_URL=postgresql://… npm run content:sync -- --yes
```

Questions and lessons are keyed by stable ids. A corrected seed question is published as a new version (past attempts keep the version they saw); questions edited in the admin, and existing lessons, are never overwritten.

## Integrations and development-safe fallbacks

| Integration                 | Configured by                                | Without credentials                                     |
| --------------------------- | -------------------------------------------- | ------------------------------------------------------- |
| Supabase Auth/Storage       | `SUPABASE_*`                                 | Local Supabase CLI stack (always real)                  |
| Stripe                      | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | **Mock billing provider**, clearly labelled "Test mode" |
| Email                       | `RESEND_API_KEY`                             | Emails are written to `tmp/emails/*.html`               |
| LLM (AI tutor)              | `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`      | **Deterministic mock provider**                         |
| Upstash Redis (rate limits) | `UPSTASH_REDIS_REST_URL`, `_TOKEN`           | In-memory rate limiting per instance                    |

Nothing is reported as live while it is mocked.

### AI tutor

The tutor gets the question (with its passage, official explanation and the author's note on the
chosen wrong answer), notes from the skill's lesson, one style example reply, and a learner profile
of practice aggregates. It never gets names, emails or ids. Students reach it from **Ask tutor** or
in place on a practice question they got wrong. It works only when a parent has allowed AI features
and turned the tutor on for that student, and never during a mock test.

| Setting                | Purpose                                                                             |
| ---------------------- | ----------------------------------------------------------------------------------- |
| `AI_PROVIDER`          | `mock` (default), `anthropic`, `openai` or `openrouter`                             |
| `AI_API_KEY`           | Provider key (Vercel only; never committed)                                         |
| `AI_MODEL`             | Main model, e.g. `z-ai/glm-5.3:free` or `anthropic/claude-sonnet-5.5` on OpenRouter |
| `AI_FALLBACK_MODELS`   | OpenRouter only: up to 2 comma-separated backups, used when the main model is busy  |
| `AI_ZERO_RETENTION`    | OpenRouter only: `true` also requires zero data retention (default `false`)         |
| `AI_TUTOR_DAILY_LIMIT` | Messages per student per day (default 40)                                           |
| `AI_MAX_OUTPUT_TOKENS` | Longest reply (default 800)                                                         |

OpenRouter requests always refuse providers that train on prompts, as the Privacy Policy promises,
so free models whose providers train on prompts are rejected. A failed request shows students "The
tutor is busy"; the reason is in the `ai_request_logs` table. Example replies to edit:
`src/server/modules/ai/domain/tutor-examples.ts`.

## Deployment

Live at https://sat.mathematicsgeek.com. See [docs/deployment.md](docs/deployment.md) for the production checklist.

Supabase does not read the auth email templates from this repo: after changing a file in `supabase/templates/`, paste it into the Supabase dashboard (Authentication → Email Templates).
