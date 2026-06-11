# Project Summary

## 1. Краткое описание проекта

**Career-Ops** (`career-ops`, v0.1.0) — fullstack SaaS-приложение на Next.js 15 для оценки соответствия кандидата (Data / ML / Analytics) конкретной вакансии и подготовки к интервью.

**Доказательства:** `README.md`, `package.json`, `src/app/`

## 2. Бизнес-смысл

Продукт отвечает на вопрос: *«Стоит ли откликаться на эту вакансию и как повысить шанс на интервью?»*

Целевая аудитория: специалисты Data / ML / Analytics, ищущие международные роли.

**Единица ценности:** одна **evaluation** — структурированная оценка fit (A–F), ATS score, план улучшения резюме, tailored resume, interview prep pack.

## 3. Основные пользовательские сценарии

| Сценарий | Маршрут | Статус |
|---|---|---|
| Лендинг / onboarding | `/` | Done |
| Авторизация | `/login`, `/signup`, `/auth/callback` | Mostly done |
| Создание оценки | `/evaluations/new` | Mostly done |
| Просмотр результатов | `/evaluations/[id]` | Done |
| Tailored resume + PDF | `/evaluations/[id]/resume` | Mostly done |
| Interview prep | `/evaluations/[id]/interview` | Done |
| История оценок | `/dashboard` | Done |
| Тарифы / billing | `/settings` | Partially done |

## 4. Архитектура

**Тип:** fullstack monolith (Next.js App Router).

```
Browser → Next.js (pages + server actions + API route)
              ├── Supabase Auth + Postgres + Storage
              ├── OpenAI / Anthropic / Mock AI
              └── Stripe (checkout + webhook)
```

**Demo fallback:** in-memory store (`src/lib/demo-store.ts`) при отсутствии настроенного Supabase.

## 5. Технологический стек

| Слой | Технология |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind 4, Radix/shadcn |
| Backend | Server Actions, Route Handlers |
| DB | Supabase Postgres |
| Auth | Supabase Auth (email + Google OAuth) |
| AI | OpenAI gpt-4o-mini, Anthropic claude-sonnet, mock |
| Payments | Stripe subscriptions |
| Parsing | pdf-parse, mammoth |
| Export | jsPDF, react-markdown |

## 6. Структура репозитория

```
src/
├── actions/          # Server actions (auth, billing, evaluation, generated-content)
├── app/              # Pages + API routes
├── components/       # UI
├── lib/
│   ├── ai/           # Provider, pipeline, prompts
│   ├── parsers/      # PDF/DOCX
│   ├── pdf/          # Export
│   ├── scoring/      # Weighted scoring
│   ├── seed/         # Sample jobs/resumes loader
│   ├── stripe/       # Billing
│   └── supabase/     # Clients, table names
├── types/
supabase/schema.sql   # Standalone schema (см. расхождение с co_ tables)
seed/                 # 10 jobs + 5 resumes (markdown)
docs/supabase-mcp.md
```

**Монорепозиторий:** нет. Один npm-пакет.

## 7. Основные сервисы и модули

| Модуль | Файлы | Назначение |
|---|---|---|
| AI Pipeline | `src/lib/ai/pipeline.ts` | 6-шаговый LLM workflow |
| Evaluation CRUD | `src/actions/billing.ts` | Create/list/get evaluations |
| Generated content | `src/actions/generated-content.ts` | Tailored resume, interview prep |
| Auth | `src/actions/auth.ts`, `src/lib/auth.ts` | Login, limits, demo detection |
| Billing | `src/actions/billing.ts`, webhook | Stripe checkout/portal |
| Demo store | `src/lib/demo-store.ts` | In-memory persistence |

## 8. База данных и модели данных

**Production (MCP):** таблицы с префиксом `co_` в shared Supabase project `trustmrr` — см. `docs/supabase-mcp.md`, `src/lib/supabase/tables.ts`.

**Локальный SQL:** `supabase/schema.sql` — таблицы **без** `co_` prefix (`resumes`, `jobs`, …).

**Сущности:** profiles, resumes, jobs, evaluations, generated_resumes, interview_prep_packs.

RLS включён в `schema.sql`. Storage bucket для резюме.

## 9. API / backend

Нет отд REST API для evaluations — только **Server Actions**:
- `createEvaluation`, `getEvaluation`, `listEvaluations` — `src/actions/billing.ts`
- `generateTailoredResume`, `generateInterviewPrepPack` — `src/actions/generated-content.ts`

**API routes:**
- `POST /api/stripe/webhook` — Stripe events
- `GET /auth/callback` — OAuth callback

## 10. Frontend / UI

8 страниц + UI components (shadcn-style). Landing, dashboard, evaluation flow, settings.

Seed samples: кнопки «Load Data Analyst sample» / «Load ML Engineer sample» на `/evaluations/new`.

## 11. Авторизация и безопасность

- Supabase Auth + middleware intent (`src/middleware.ts`)
- RLS policies в schema
- Plan limits: free 5 / pro 50 / team 200 evaluations per month
- **Проблема:** middleware не экспортирует default `middleware()` — см. UNFINISHED_WORK.md

## 12. Интеграции

| Сервис | Статус |
|---|---|
| Supabase | Configured (MCP docs + tables.ts) |
| OpenAI | Implemented |
| Anthropic | Implemented |
| Stripe | Implemented (README устарел — см. ниже) |
| Google OAuth | Mentioned in README, requires Supabase dashboard setup |

## 13. Тестирование

**Не найдено в репозитории:** unit/integration/E2E тесты в `src/`.  
`package.json` scripts: `dev`, `build`, `start`, `lint` — без `test`.

## 14. Локальный запуск

```bash
npm install
cp .env.example .env.local
# AI_PROVIDER=mock для demo без внешних API
npm run dev
```

**Demo mode:** `isDemoMode()` = Supabase URL не настроен (`src/lib/auth.ts`).

**Build artifact:** `.next/` присутствует — `npm run build` выполнялся 2026-06-11.

## 15. Деплой

- **CI/CD:** не найдено (`.github/workflows` отсутствует)
- **Docker:** не найдено
- **Vercel-ready:** Next.js standard (`.vercel` в gitignore)

## 16. Что уже сделано

- Полный AI pipeline (6 prompts + scoring)
- UI flow: new evaluation → results → resume → interview
- Mock AI provider с реалистичными данными
- Demo in-memory store
- Supabase clients + RLS schema
- Auth pages + server actions
- Stripe checkout, portal, webhook handlers
- PDF/DOCX parsing, PDF export
- Seed corpus (10 jobs, 5 personas)
- README + supabase MCP docs

## 17. Что не завершено

- Git repository (не инициализирован)
- Middleware default export
- Синхронизация `schema.sql` ↔ `co_*` tables
- README: Stripe описан как stub, код — implemented
- Тесты, CI, Docker, deployment docs
- Enforcement plan limits в demo mode
- Production deploy + smoke tests
- Demo script / onboarding doc

## 18. Технический долг

- Schema naming drift (`resumes` vs `co_resumes`)
- `console.error` в server actions без structured logging
- Demo mode требует auth user, но README подразумевает zero-config demo
- Нет rate limiting на AI-heavy server actions
- Anthropic path без native JSON mode (parse errors risk)

## 19. Risks

См. `RISK_REGISTER.md`. Top: no git history, middleware bug, schema drift, no tests, PII in resumes.

## 20. План до MVP

См. `MVP_ROADMAP.md`.

## 21. Оценка сроков

| Сценарий | Срок |
|---|---|
| Оптимистичный | 5–8 человеко-дней (~1–1.5 нед) |
| Realistic | 10–15 человеко-дней (~2–3 нед) |
| Pessimistic | 20–25 человеко-дней (~4–5 нед) |

## 22. Recommendations

**Finish MVP first** — архитектура достаточна; приоритет: middleware fix, schema sync, git init, smoke test E2E, deploy staging, обновить README.
