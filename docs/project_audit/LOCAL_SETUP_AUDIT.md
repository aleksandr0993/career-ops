# Local Setup Audit

| Проверка локального запуска | Статус | Где видно | Проблема | Как исправить |
|---|---|---|---|---|
| README с инструкцией | OK | `README.md` Quick Start | Stripe описан как stub | Обновить README |
| `npm install` | OK | `package.json` | — | — |
| `.env.example` | OK | `.env.example` | Не все vars documented (service role optional) | Add comments for demo vs prod |
| Команда `npm run dev` | OK | `package.json` | — | — |
| Команда `npm run build` | Partial | `.next/` exists | Build ran locally | Verify on clean machine |
| Команда test | Missing | `package.json` | No test script | Add `test` when tests exist |
| Node version | Unknown | — | No `.nvmrc` | Add engines in package.json |
| Supabase optional demo | Partial | `src/lib/auth.ts` `isDemoMode()` | Still needs auth user for evaluations | Document + optional anonymous demo |
| Docker / compose | Missing | — | — | Post-MVP |
| Миграции БД | Partial | `supabase/schema.sql`, MCP docs | Two naming conventions | Pick one path |
| Seed data | OK | `seed/`, buttons in form | — | — |
| First-run onboarding | Partial | Landing `/` | No step-by-step wizard | Post-MVP polish |

## Local Setup Verdict

**Can run with minor fixes** — для demo с `AI_PROVIDER=mock` и без Supabase возможны проблемы с auth/middleware; с настроенным Supabase — **Can run with minor fixes** после исправления middleware и schema.

**Unknown** для полностью offline zero-login demo — требует уточнения product intent.
