# Security & Privacy Audit

| Риск безопасности/приватности | Где найдено | Влияние | Приоритет | Как снизить |
|---|---|---|---|---|
| Resumes = PII (name, email, phone) | `co_resumes`, storage bucket | High | P1 | RLS policies (present in schema.sql); privacy policy |
| Service role key server-only | `src/lib/supabase/admin.ts` | Critical if leaked | P0 | Env only; never `NEXT_PUBLIC_*` |
| Stripe webhook without signature | `webhook/route.ts` | High | P0 | Already checks signature — OK |
| No rate limit on evaluation creation | `src/actions/evaluation.ts` | Medium | P1 | Add per-user rate limit |
| Middleware auth bypass | `src/middleware.ts` | High | P0 | Fix default export |
| OAuth redirect | `src/app/auth/callback/route.ts` | Medium | P1 | Validate redirect URLs in Supabase |
| `.env.local` local file | repo root | Medium | P1 | Ensure not in git (gitignore OK) |
| AI prompts send full resume/job text to LLM | `src/lib/ai/pipeline.ts` | Medium | P1 | DPA with OpenAI/Anthropic; user consent |
| Demo store global in memory | `src/lib/demo-store.ts` | Low | P2 | Session-only; no cross-user leak if auth fixed |
| console.error may log stack traces | actions | Low | P2 | Structured logging without PII |

## Security MVP Minimum

- [ ] Middleware enforces auth on `/dashboard`, `/evaluations/*`, `/settings`
- [ ] RLS enabled on all user tables (Supabase)
- [ ] `SUPABASE_SERVICE_ROLE_KEY` only on server
- [ ] Stripe webhook signature verification enabled
- [ ] HTTPS in production (`NEXT_PUBLIC_APP_URL`)
- [ ] Plan limits enforced in Supabase mode
- [ ] No secrets in repository (gitignore + scan)
- [ ] User can delete account/data (post-MVP or documented process)
