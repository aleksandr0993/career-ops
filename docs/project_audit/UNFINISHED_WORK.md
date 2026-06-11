# Unfinished Work

## Сводная таблица

| Задача | Тип проблемы | Где найдено | Почему важно | Приоритет | Оценка времени |
|---|---|---|---|---|---|
| Middleware default export | Broken / incomplete | `src/middleware.ts` | README claims route protection; auth redirect не активен | P0 | 0.5 дня |
| Schema `resumes` vs `co_resumes` | Doc/code drift | `supabase/schema.sql` vs `src/lib/supabase/tables.ts` | Production DB mismatch при ручном SQL | P0 | 1 день |
| README Stripe «stubbed» | Doc outdated | `README.md` L175–177 vs `src/actions/billing.ts` | Misleading for onboarding | P1 | 0.5 ч |
| Git repository | Missing | repo root | No history, collaboration, rollback | P1 | 0.5 ч |
| Automated tests | Missing | `package.json` | Regression risk on AI/scoring changes | P1 | 2–3 дня |
| Demo without Supabase auth | UX gap | `getEffectiveUserId()` in `src/actions/evaluation.ts` | README «zero config demo» неполный | P1 | 1 день |
| Plan limit in demo mode | Logic gap | `checkEvaluationLimit` skipped in demo | Unlimited evaluations in demo | P2 | 0.5 дня |
| Rate limiting AI endpoints | Security/cost | server actions | Abuse / cost spike | P1 | 1 день |
| Structured logging | Tech debt | `console.error` in actions | Prod debugging | P2 | 1 день |
| CI pipeline | Missing | `.github/` | Quality gate | P2 | 1 день |
| Deployment guide | Missing | docs | Launch readiness | P2 | 0.5 дня |
| Evaluation error UX | Partial | UI components | Failed AI parse handling | P2 | 1 день |
| Anthropic JSON reliability | Risk | `src/lib/ai/provider.ts` | Parse failures | P2 | 1 день |
| `.env.local` on disk | Security hygiene | repo root | gitignore covers; verify not committed | P1 | 0.5 ч |

## P0 — MVP blockers

- Middleware default export
- Schema naming sync (`schema.sql` ↔ `tables.ts` ↔ MCP migrations)
- E2E smoke: signup → evaluation → results (with mock AI)

## P1 — Important before MVP

- Git init + first commit
- README sync (Stripe, middleware, demo mode)
- Basic integration test for `runEvaluationPipeline` (mock provider)
- Demo path documentation

## P2 — Post-MVP / Improvements

- CI, Docker, monitoring
- Rate limits, analytics
- Expanded seed corpus UI

## P3 — Cleanup

- Remove duplicate billing concerns in docs
- Consolidate schema files into single source of truth
