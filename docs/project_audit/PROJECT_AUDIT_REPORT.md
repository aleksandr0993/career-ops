# Project Audit Report

**Project:** Career-Ops  
**Audit date:** 2026-06-11  
**Auditor mode:** Evidence-based, read-only (no code changes)

---

## Executive Summary

**Career-Ops** — AI SaaS для специалистов Data / ML / Analytics: оценка fit к вакансии (A–F), ATS score, план улучшения резюме, tailored resume и interview prep pack.

**Сделано:** полный UI flow, 6-шаговый AI pipeline, mock provider, demo store, Supabase/Stripe integration code, seed corpus, README.

**MVP readiness:** ~**70–75%** (интерпретация). Core product demo-able with mock AI; production path blocked by middleware bug, schema drift, no tests/git.

**Demo:** **Demo possible with preparation** (mock AI + seed samples).

**Local run:** **Can run with minor fixes** — `npm install && npm run dev`; auth/middleware need fix for documented behavior.

**Time to MVP:** **10–15 человеко-дней** (realistic), 2–3 calendar weeks.

**Recommendation:** **Finish MVP first** — limited stabilization (middleware, schema, README), not architecture redesign.

**Next step:** Fix middleware → sync schema → git init → E2E smoke with mock AI.

---

## Business Goals

| Бизнес-цели | Как реализуется | Статус | Где видно | Комментарий |
|---|---|---|---|---|
| Оценить fit к вакансии | AI evaluate + scoring | Done | `pipeline.ts`, `/evaluations/[id]` | Mock + OpenAI |
| Снизить время на решение «apply/skip» | Grade A–F + verdict | Done | `evaluation-scoring.ts` | |
| Улучшить резюме под ATS | Tailored resume + plan | Mostly done | `/resume`, prompts | PDF export present |
| Подготовка к интервью | Interview prep pack | Done | `/interview` | |
| Монетизация (freemium) | Plan limits + Stripe | Partially done | `auth.ts`, billing | README says stub — code exists |
| Retention (history) | Dashboard | Done | `/dashboard` | Demo = in-memory |

### Executive Summary for Investor / Partner

Career-Ops — vertical AI copilot для международных Data/ML кандидатов. Проблема: массовые отклики без понимания fit. MVP близок по функциям (~70%), но нужна стабилизация auth/DB и deploy. Главные риски: schema drift, no tests, PII. Монетизация: $19/$49 tiers, 5 free evals/month.

### Executive Summary for New Developer

Next.js 15 monolith. Начать с `README.md`, `src/lib/ai/pipeline.ts`, `src/actions/billing.ts`. Demo: `AI_PROVIDER=mock`. Supabase tables in `src/lib/supabase/tables.ts`. Fix middleware first. No git yet — init recommended.

### Executive Summary for Project Owner

Целевой MVP почти собран за один день разработки (2026-06-11). Осталось: middleware, schema sync, git, tests, staging deploy, README sync. Не рефакторить архитектуру — дописать и стабилизировать.

---

## Product Scope

**MVP-critical:** evaluation flow, scoring, resume plan, tailored resume, interview prep, auth, persistence.

**Post-MVP:** team features, analytics, job URL scraping, multi-language UI, advanced billing.

**Not applicable:** dating events, auto-review-engine, offline event ops.

---

## Development Timeline

> **Git history: не найдено в репозитории** (`.git` отсутствует). Хронология восстановлена по **mtime файлов** (низкая уверенность для intent/iterations).

| Период / дата | Что было сделано | Затронутые части | Доказательства | Комментарий |
|---|---|---|---|---|
| 2026-06-11 ~18:02 | Project scaffold | Next.js, tsconfig, gitignore | `package.json`, root configs | Start |
| 2026-06-11 ~18:04–18:07 | Core lib: AI, supabase, scoring, parsers | `src/lib/` | file mtimes | Foundation |
| 2026-06-11 ~18:05–18:06 | UI pages + components | `src/app/`, `src/components/` | file mtimes | |
| 2026-06-11 ~18:21–18:24 | Auth, Stripe, middleware, settings | auth, billing, middleware | file mtimes | Auth/billing wave |
| 2026-06-11 ~18:30–18:33 | README, docs, generated content | docs, actions | `README.md` | |
| 2026-06-11 ~19:10–19:13 | Seed corpus expansion | `seed/`, `src/lib/seed/` | `seed/README.md` | Last changes |

### Development Timeline Summary

- **Старт проекта (фактически):** 2026-06-11 — **High** (all src files same day)
- **Первый рабочий этап:** core AI + UI (~18:04–18:06)
- **Основная архитектура:** same day, single burst
- **Пик разработки:** 2026-06-11, ~1.5 hours active file creation
- **Незавершённое:** middleware export, schema sync, tests, git
- **Стабильность:** **Unknown** — no git; one-shot build pattern

### Velocity metrics (filesystem-based)

| Метрика | Значение | Комментарий |
|---|---|---|
| Первый коммит | **не найдено** | No git |
| Последнее изменение | 2026-06-11 ~19:13 | `new-evaluation-form.tsx` |
| Коммитов | 0 | — |
| Активных дней | 1 (inferred) | mtime |
| Файлов в src | ~54 TS/TSX | find |
| Авторов | **Unknown** | No git |
| Build | Yes | `.next/` present |

---

## Architecture Summary

Single Next.js app. Server Actions orchestrate LLM pipeline. Supabase for auth/DB. Stripe for subscriptions. Demo fallback via in-memory Maps.

See `ARCHITECTURE_OVERVIEW.md`.

---

## Tech Stack Summary

Next.js 15, React 19, TypeScript, Tailwind 4, Supabase, OpenAI/Anthropic, Stripe, pdf-parse, mammoth, jsPDF.

---

## Current MVP Readiness

| Функция | Статус | Готовность % | Где | Что осталось | Критичность |
|---|---|---|---|---|---|
| Job+resume evaluation | Mostly done | 85% | `evaluation.ts`, `pipeline.ts` | Error UX, limits | MVP-critical |
| A–F grading + ATS | Done | 90% | scoring, UI | Tune weights | MVP-critical |
| Improvement plan | Done | 85% | pipeline step 4 | — | MVP-critical |
| Tailored resume | Mostly done | 80% | generated-content, `/resume` | PDF polish | MVP-critical |
| Interview prep | Done | 85% | `/interview` | — | MVP-critical |
| Auth | Partially done | 60% | auth actions, middleware | Middleware export | MVP-critical |
| Supabase persistence | Partially done | 65% | actions | Schema sync | MVP-critical |
| Stripe billing | Mostly done | 70% | billing, webhook | Test E2E, README | Important |
| Demo mode | Mostly done | 75% | demo-store, mock AI | Auth for demo | Important |
| Tests | Missing | 0% | — | Add tests | Important |
| Deploy | Missing | 10% | — | Vercel | Important |

### MVP Readiness Summary

- **Близок к MVP:** yes for feature completeness; no for production hardening
- **Блокирует:** middleware, schema, no git/tests
- **Не блокирует:** UI polish, Stripe (can launch free tier first)
- **Можно демонстрировать:** mock evaluation flow
- **Post-MVP:** analytics, job URL fetch, team seats

---

## Completed Work

- Full page set (8 routes)
- AI pipeline + 6 prompts + safety rules
- Mock provider (~450 lines realistic fixtures)
- Scoring engine with weighted criteria
- PDF/DOCX parsing
- Seed corpus (10 jobs, 5 personas)
- Stripe checkout + webhook code
- Supabase clients + RLS schema file
- Settings/dashboard UI

---

## Unfinished Work

See `UNFINISHED_WORK.md`.

---

## Definition of Done for MVP

| MVP-блок | Definition of Done | Как проверить | Критичность |
|---|---|---|---|
| Local run | `npm run dev` works with `.env.example` | Fresh clone test | MVP-critical |
| Auth | User signup → session → protected routes | Middleware redirect test | MVP-critical |
| Evaluation E2E | Seed sample → grade + ATS + fixes | Manual + optional test | MVP-critical |
| Persistence | Evaluation on dashboard after refresh | Supabase mode | MVP-critical |
| Tailored resume | Generate + edit + PDF download | Manual | MVP-critical |
| Interview prep | Generate pack with questions | Manual | MVP-critical |
| Limits | Free tier blocks 6th evaluation | Supabase profile | Important |
| Security | No secrets in repo; RLS on | Audit + Supabase dashboard | MVP-critical |
| Deploy | Staging URL accessible | HTTP 200 on `/` | Important |

### MVP Acceptance Scenario

1. User signs up with email on `/signup`.
2. System creates profile in Supabase and redirects to `/dashboard`.
3. User opens `/evaluations/new`, loads Data Analyst seed, submits.
4. System runs AI pipeline (mock or OpenAI), stores evaluation.
5. User sees grade, ATS, matched/missing skills on `/evaluations/[id]`.
6. User opens tailored resume, edits markdown, exports PDF.
7. User opens interview prep with 7-day plan.
8. Evaluation appears on `/dashboard` after page refresh.

---

## Demo Readiness

**Verdict: Demo possible with preparation.** See `DEMO_READINESS.md`.

---

## Local Setup Audit

**Verdict: Can run with minor fixes.** See `LOCAL_SETUP_AUDIT.md`.

---

## Security / Privacy Audit

See `SECURITY_PRIVACY_AUDIT.md`. Key: PII in resumes, fix middleware, service role server-only.

---

## Technical Debt

- Schema naming drift
- README vs code (Stripe)
- No tests/CI/git
- console.error logging
- Demo mode auth mismatch with README

---

## Risk Register Summary

Top 5: schema drift, middleware, no tests, PII, no git. See `RISK_REGISTER.md`.

---

## Refactor vs Finish Recommendation

| Область | Состояние | Recommendation | Почему | Risk | Time |
|---|---|---|---|---|---|
| AI pipeline | Working | Finish | Core value | Low | 0 |
| UI | Working | Finish | Demo-ready | Low | 0 |
| Middleware | Broken export | Stabilize | Security | High | 2h |
| DB schema | Drift | Stabilize | Data loss | Critical | 1d |
| Billing | Implemented | Finish | README only | Low | 2h |
| Architecture | Clean monolith | Finish MVP | No redesign needed | — | — |

**Verdict: Finish MVP first.**

### Do Not Refactor Yet

- AI prompt structure
- Scoring weights (until user feedback)
- UI component library choices

### Must Stabilize before MVP

- Middleware auth
- Supabase table names / migrations
- Git + basic smoke test
- README accuracy

---

## MVP Roadmap

See `MVP_ROADMAP.md`.

---

## Time Estimate

| Сценарий | Условия | Время | Risks |
|---|---|---|---|
| Optimistic | 1 dev, mock AI, skip Stripe | 5–8 чел.-дней / 1–1.5 нед | Schema surprises |
| Realistic | Supabase + middleware + staging | 10–15 чел.-дней / 2–3 нед | Auth edge cases |
| Pessimistic | Full Stripe + tests + compliance | 20–25 чел.-дней / 4–5 нед | Scope creep |

| Блок | Что входит | Оценка | Критичность |
|---|---|---|---|
| Stabilization | middleware, schema, git | 2–3d | Critical |
| Core MVP verify | E2E flows | 2–3d | Critical |
| Auth + limits | Supabase profiles | 1–2d | Critical |
| Tests | pipeline smoke | 2d | Important |
| Deploy | Vercel staging | 1d | Important |
| Stripe | test mode E2E | 1–2d | Optional for MVP |
| Docs/privacy | README, retention | 1d | Important |

### Confidence Level

**Medium** — no git history; single-day snapshot; production Supabase state not verified in this audit.

---

## Next 10 Tasks

See `NEXT_10_TASKS.md`.

---

## Recommended Next Actions

1. Fix `src/middleware.ts` default export (**P0**)
2. Align `supabase/schema.sql` with `co_*` tables (**P0**)
3. `git init` + initial commit (**P1**)
4. Run E2E smoke with `AI_PROVIDER=mock` (**P0**)
5. Update README (**P1**)
6. Deploy Vercel staging (**P1**)

---

## Appendix: Evidence

| Вывод | Доказательство | Уверенность |
|---|---|---|
| Project is Career-Ops AI job evaluator | `README.md`, `package.json` name | High |
| No git repository | `git status` → fatal | High |
| All dev on 2026-06-11 | `stat` on `src/**` | High |
| Stripe implemented not stubbed | `src/actions/billing.ts`, webhook route | High |
| README says Stripe stubbed | `README.md` L175–177 | High |
| Table prefix co_ in code | `src/lib/supabase/tables.ts` | High |
| schema.sql without co_ prefix | `supabase/schema.sql` | High |
| Middleware missing default export | `src/middleware.ts` | High |
| No tests in src | glob `*.test.ts` in src → 0 | High |
| Mock AI works offline | `src/lib/ai/provider.ts` | High |
| Build succeeded | `.next/` directory | Medium |
| MCP migrations applied | `docs/supabase-mcp.md` | Medium (doc only) |

### Key files

- `README.md`, `package.json`, `.env.example`
- `src/lib/ai/pipeline.ts`, `src/lib/ai/provider.ts`
- `src/actions/billing.ts`, `src/actions/generated-content.ts`
- `src/middleware.ts`, `src/lib/auth.ts`, `src/lib/demo-store.ts`
- `supabase/schema.sql`, `docs/supabase-mcp.md`
- `seed/README.md`

### Special blocks

- **Dating/offline events:** N/A
- **Auto-review-engine:** N/A  
- **ML/Data:** See `ML_DATA_READINESS.md` (GPT-assisted, not training pipeline)
