# Career-Ops

AI job evaluator for Data / ML / Analytics professionals applying to international roles.

Career-Ops answers the key question: **"Should I apply to this job, and how do I maximize my chance of getting an interview?"**

It is not a generic resume builder — it is a job evaluation and interview preparation workflow.

## Features

- **A–F Fit Grade** with weighted scoring across 7 criteria
- **ATS Match Score** with matched and missing skills
- **Seniority Fit** analysis
- **Resume Improvement Plan** grounded in your actual experience
- **Tailored ATS Resume** (editable markdown + PDF export)
- **Interview Prep Pack** (screening, technical, behavioral, gap strategies, 7-day plan)
- **Mock mode** when API keys are not configured

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Supabase (Auth, Postgres, Storage)
- OpenAI / Anthropic API abstraction
- PDF/DOCX text extraction
- jsPDF for PDF export
- Stripe-ready payment architecture (checkout, webhook, plan limits)

## Supabase MCP

Career-Ops подключён к Supabase через MCP (`user-supabase`). Схема применена в проект `trustmrr` (`lidbtpvkpuvmljicnjhk`). Подробности: `docs/supabase-mcp.md`.

Таблицы с префиксом `co_`: `co_resumes`, `co_jobs`, `co_evaluations`, `co_generated_resumes`, `co_interview_prep_packs`.

## Auth & Billing

- `/login`, `/signup` — email/password + Google OAuth
- Middleware защищает все маршруты кроме `/`, `/login`, `/signup`, `/auth/callback`
- Free: 5 оценок/мес · Pro ($19): 50 · Team ($49): 200
- Stripe Checkout + webhook `/api/stripe/webhook`

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

For **demo mode** (no external services required), leave defaults:

```env
AI_PROVIDER=mock
```

For **production setup**, configure:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...
```

### 3. Set up Supabase (optional for demo)

Run the schema in Supabase SQL Editor:

```bash
# File: supabase/schema.sql
```

This creates tables: `profiles`, `resumes`, `jobs`, `evaluations`, `generated_resumes`, `interview_prep_packs` with RLS policies and storage bucket.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Demo Mode

When Supabase is not configured, the app runs in **demo mode**:
- Evaluations stored in server memory (session-scoped)
- AI uses mock responses with realistic sample data
- All UI flows work end-to-end

Click **"Load Data Analyst sample"** or **"Load ML Engineer sample"** on the New Evaluation page to try instantly.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/dashboard` | Evaluation history and stats |
| `/evaluations/new` | New evaluation form |
| `/evaluations/[id]` | Evaluation results |
| `/evaluations/[id]/resume` | Tailored resume editor |
| `/evaluations/[id]/interview` | Interview prep pack |
| `/settings` | Environment and plan info |

## AI Pipeline

1. `parse_job_description` — Extract structured job data
2. `parse_resume` — Extract structured resume data
3. `evaluate_fit` — Score and grade candidate fit
4. `generate_resume_improvement_plan` — Targeted fixes
5. `generate_tailored_resume` — ATS-optimized markdown resume
6. `generate_interview_prep` — Full interview preparation pack

Prompts live in `src/lib/ai/prompts/`.

## Scoring

| Criterion | Weight |
|-----------|--------|
| Must-have skill match | 25% |
| Seniority match | 15% |
| Relevant projects | 20% |
| Business impact evidence | 15% |
| ATS keyword coverage | 10% |
| Interview readiness | 10% |
| Red flags / mismatch | 5% |

**Grades:**
- **A** (85+): Strong fit, apply now
- **B** (72–84): Good fit, apply after minor edits
- **C** (58–71): Possible fit, needs resume rewrite
- **D** (40–57): Weak fit, high risk
- **F** (<40): Skip or build missing experience first

## AI Safety Rules

- Never invent experience, companies, dates, metrics, tools, or responsibilities
- Only rewrite, reorder, clarify, and emphasize user-provided content
- Missing skills are flagged, not assumed
- Inferred matches labeled with confidence level
- Weak evidence called out explicitly

## Seed Examples

Sample data in `seed/`:
- `seed/data-analyst-job.md` — Senior Data Analyst role
- `seed/ml-engineer-job.md` — Senior ML Engineer role
- `seed/sample-resume.md` — Sample candidate resume

## Project Structure

```
src/
├── actions/          # Server actions
├── app/              # Next.js pages
├── components/       # UI components
├── lib/
│   ├── ai/           # AI provider, pipeline, prompts
│   ├── parsers/      # PDF/DOCX extraction
│   ├── pdf/          # PDF export
│   ├── scoring/      # Evaluation scoring logic
│   └── supabase/     # Supabase clients
├── types/            # TypeScript types
supabase/
└── schema.sql        # Database schema
seed/                 # Example job descriptions and resume
```

## Payments (Stubbed)

The database schema includes `plan`, `stripe_customer_id`, and evaluation limits on `profiles`. Stripe integration is architected but not implemented in MVP.

## License

Private — MVP build.
