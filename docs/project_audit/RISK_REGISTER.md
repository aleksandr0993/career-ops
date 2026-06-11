# Risk Register

| Риск | Категория | Вероятность | Влияние | Где видно | Как снизить |
|---|---|---|---|---|---|
| Schema/table name mismatch breaks prod writes | database | High | Critical | `supabase/schema.sql` vs `src/lib/supabase/tables.ts` | Single migration source; run integration test against Supabase |
| Middleware not enforcing auth | auth/security | High | High | `src/middleware.ts` (no default export) | Add default middleware export; test protected routes |
| No automated tests → regressions in AI pipeline | testing | Medium | High | No `*.test.ts` in src | Add pipeline unit tests with mock provider |
| LLM cost / abuse (unlimited evaluations) | scalability | Medium | Medium | `createEvaluation` server action | Rate limit + plan limits always enforced |
| PII in resumes (GDPR) | legal/privacy | Medium | High | User-uploaded content in DB/storage | Privacy policy, retention, encryption at rest (Supabase default) |
| Stripe webhook misconfiguration | infrastructure | Medium | Medium | `src/app/api/stripe/webhook/route.ts` | Stripe CLI test; idempotent handlers |
| AI hallucination / false experience claims | product | Medium | High | Prompts in `src/lib/ai/prompts/` | Keep safety rules; user review of tailored resume |
| Single-day burst development, no git | maintainability | High | Medium | No `.git` | Init repo; branch strategy |
| Demo mode confusion (auth required) | UX | Medium | Medium | README vs `getEffectiveUserId()` | Document two modes: full demo vs Supabase |
| Shared Supabase project collision | architecture | Low | High | `docs/supabase-mcp.md` | Keep `co_` prefix; document in onboarding |
| Anthropic JSON parse failures | backend | Medium | Medium | `provider.ts` | Retry + schema validation |
| Missing CI/deploy | deployment | High | Medium | No `.github/` | Vercel + GitHub Actions lint/build |
| Secrets in `.env.local` on disk | auth/security | Low | Critical | `.gitignore` has `.env*.local` | Never commit; rotate if exposed |

## Top 5 Risks

1. **Database schema drift** — Critical impact on any Supabase-backed user.
2. **Broken auth middleware** — Protected routes may be publicly accessible.
3. **No test coverage** — AI/scoring changes can break MVP silently.
4. **PII handling** — Resumes contain personal data; needs clear policy.
5. **No version control** — Cannot audit changes or collaborate safely.
