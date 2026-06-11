# Architecture Overview

## Слои и компоненты

| Слой / компонент | Технология | Где находится | Назначение | Статус | Комментарий |
|---|---|---|---|---|---|
| Frontend framework | Next.js 15 App Router | `src/app/` | SSR/RSC pages | Done | Build artifacts in `.next/` |
| UI library | Tailwind CSS 4 + Radix/shadcn | `src/components/ui/` | Design system | Done | |
| Backend | Server Actions | `src/actions/` | Mutations, AI orchestration | Mostly done | No REST layer for evaluations |
| Database | Supabase Postgres | `supabase/schema.sql`, MCP `co_*` | Persistent storage | Partially done | Naming drift — see risks |
| ORM | None (Supabase JS client) | `src/lib/supabase/` | Direct SQL via client | Done | |
| Auth | Supabase Auth | `src/actions/auth.ts`, middleware | Session, OAuth | Partially done | Middleware export bug |
| AI / inference | OpenAI, Anthropic, Mock | `src/lib/ai/` | LLM JSON completion | Done | Mock for demo |
| Validation | Zod (dependency) | — | Input validation | Missing | Zod in package.json, limited use in actions |
| State management | React server state + URL | Pages | Minimal client state | Done | |
| File storage | Supabase Storage | `schema.sql`, `STORAGE_BUCKETS` | Resume uploads | Planned | Bucket `co-resumes` in MCP docs |
| Payments | Stripe | `src/actions/billing.ts`, webhook | Subscriptions | Mostly done | README outdated |
| PDF generation | jsPDF | `src/lib/pdf/export.ts` | Resume PDF export | Done | |
| Parsing | pdf-parse, mammoth | `src/lib/parsers/` | Resume extraction | Done | |
| Background jobs | None | — | — | Missing | Sync AI pipeline only |
| Cache | None | — | — | Missing | |
| Tests | None in src | — | — | Missing | |
| CI/CD | None | — | — | Missing | |
| Docker | None | — | — | Missing | |
| Logging | console.error | actions | Debug | Partial | |
| Monitoring | None | — | — | Missing | |
| Feature flags | None | — | — | Missing | |
| Admin panel | None | — | — | Missing | |
| Seed / demo data | Markdown corpus | `seed/`, `src/lib/seed/` | Sample jobs/resumes | Done | |

## Библиотеки и сервисы

| Библиотека / сервис | Где используется | Для чего нужна | Критичность для MVP | Можно ли заменить |
|---|---|---|---|---|
| next | Whole app | Framework | Critical | No (core) |
| @supabase/supabase-js, @supabase/ssr | Auth, DB | Backend persistence | Critical (prod) | Another BaaS |
| openai | `src/lib/ai/provider.ts` | GPT completions | Important | Anthropic-only |
| stripe | billing, webhook | Monetization | Important | Paddle, LemonSqueezy |
| pdf-parse, mammoth | parsers | Resume upload | Important | Other parsers |
| jspdf | pdf export | Download resume | Nice-to-have | react-pdf |
| zod | (minimal) | Validation | Important | valibot |
| react-markdown | resume/interview views | Render AI markdown | Important | — |
