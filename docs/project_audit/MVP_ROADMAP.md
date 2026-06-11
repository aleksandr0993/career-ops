# MVP Roadmap

## Phase 0 — Stabilization

| Задача | Приоритет | Зависимости | Оценка | Acceptance Criteria |
|---|---|---|---|---|
| Fix middleware: `export async function middleware(req) { return updateSession(req); }` | P0 | — | 2h | Unauthenticated user visiting `/dashboard` redirects to `/login` |
| Align DB schema docs (`schema.sql` OR deprecate in favor of MCP `co_*`) | P0 | Supabase access | 1d | `createEvaluation` succeeds against configured Supabase with correct table names |
| `npm run build` green on clean clone | P0 | env | 2h | Build completes without errors |
| Init git + `.env.example` verified | P1 | — | 1h | `git log` exists; secrets not tracked |

## Phase 1 — Core MVP

| Задача | Приоритет | Зависимости | Оценка | Acceptance Criteria |
|---|---|---|---|---|
| E2E evaluation with `AI_PROVIDER=mock` | P0 | Phase 0 | 1d | User creates evaluation from seed sample; sees grade A–F, ATS, resume fixes |
| Supabase persistence path | P0 | Schema sync | 2d | Evaluation survives server restart; listed on `/dashboard` |
| Auth flow (email signup/login) | P0 | Middleware fix | 1d | New user completes signup and reaches `/evaluations/new` |
| Plan limits (free tier) | P1 | Supabase profiles | 1d | 6th evaluation in month returns limit error with upgrade CTA |

## Phase 2 — MVP Polish

| Задача | Приоритет | Зависимости | Оценка | Acceptance Criteria |
|---|---|---|---|---|
| Error boundaries / failed AI messages | P1 | Phase 1 | 1d | User sees actionable error, not blank screen |
| PDF export on tailored resume | P1 | Phase 1 | 0.5d | Download produces readable PDF |
| Settings: accurate env/plan display | P2 | Stripe optional | 0.5d | Demo vs Supabase badge matches runtime |
| README update | P1 | All above | 0.5d | Quick Start matches actual Stripe/middleware behavior |

## Phase 3 — Demo / Launch Readiness

| Задача | Приоритет | Зависимости | Оценка | Acceptance Criteria |
|---|---|---|---|---|
| Staging deploy (Vercel) | P1 | Phase 1–2 | 1d | Public URL loads landing + demo flow |
| Stripe test mode checkout | P2 | Stripe keys | 1d | Pro upgrade updates `profiles.plan` via webhook |
| Smoke test checklist | P1 | Deploy | 0.5d | Documented 5-minute demo script |
| Minimal monitoring (Vercel logs / Supabase logs) | P2 | Deploy | 0.5d | Error rate visible within 24h of launch |
