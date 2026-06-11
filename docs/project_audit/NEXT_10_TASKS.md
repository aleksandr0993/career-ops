# Next 10 Tasks

| № | Задача | Где работать | Зачем | Зависимости | Acceptance Criteria | Оценка |
|---|---|---|---|---|---|---|
| 1 | Add default Next.js middleware export | `src/middleware.ts` | Route protection per README | — | Unauthenticated `/dashboard` → `/login` | 2h |
| 2 | Reconcile DB table names | `supabase/schema.sql`, `src/lib/supabase/tables.ts`, MCP | P0 data persistence | Supabase project access | Insert evaluation succeeds in configured project | 1d |
| 3 | Init git repository | repo root | Version control | — | `git init`; initial commit; no secrets | 1h |
| 4 | Update README (Stripe, middleware, demo) | `README.md` | Accurate onboarding | Tasks 1–2 | README matches code | 2h |
| 5 | E2E manual smoke checklist | `docs/` or issue template | Repeatable QA | Task 1 | 10-step checklist passes on localhost | 3h |
| 6 | Add pipeline unit test (mock provider) | `src/lib/ai/` + vitest/jest | Prevent scoring regressions | npm test script | `evaluateFit` returns grade for fixture input | 1d |
| 7 | Enforce evaluation limits in Supabase mode | `src/actions/evaluation.ts`, `src/lib/auth.ts` | Monetization | Supabase profiles | 6th eval on free plan returns error | 4h |
| 8 | Stripe webhook end-to-end test (test mode) | Stripe CLI + `/api/stripe/webhook` | Paid plans | Stripe keys | `checkout.session.completed` updates `profiles.plan` | 1d |
| 9 | Deploy staging to Vercel | Vercel project | External demo URL | Tasks 1–4 | HTTPS URL loads landing | 4h |
| 10 | Privacy: data retention note | `README` or `/settings` | GDPR baseline | — | User informed where resume data stored | 2h |

## Suggested GitHub Issues

### Issue: Fix Next.js middleware default export

**Description:** `src/middleware.ts` exports `updateSession` but not `middleware`. Protected routes are not enforced.

**Acceptance Criteria:**
- `export async function middleware(request: NextRequest) { return updateSession(request); }`
- Unauthenticated access to `/dashboard` redirects to `/login`

**Priority:** P0  
**Estimate:** 2h

### Issue: Align Supabase schema with co_ table names

**Description:** Code uses `co_resumes`, `co_jobs`, etc. Local `supabase/schema.sql` uses unprefixed names.

**Acceptance Criteria:**
- Single documented migration path for trustmrr project
- `createEvaluation` persists rows in correct tables

**Priority:** P0  
**Estimate:** 1d
