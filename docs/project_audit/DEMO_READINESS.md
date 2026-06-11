# Demo Readiness

| Demo-сценарий | Готовность | Что работает | Что мешает показать | Что нужно исправить |
|---|---|---|---|---|
| 3-min mock AI evaluation | Demo possible with preparation | Seed load + evaluation UI + results | Auth login if Supabase configured; middleware | Fix middleware OR demo login doc |
| Landing → value prop | Ready | `/` marketing copy | — | — |
| Investor pitch (product vision) | Ready | README, UI screenshots | No deployed URL | Staging link |
| Live product demo (persistent data) | Internal demo only | With Supabase + mock AI | Schema sync, auth | Phase 0 stabilization |
| Stripe upgrade demo | Not ready for demo | Settings UI | Needs Stripe test keys + webhook | Configure test mode |

## Verdict

**Demo possible with preparation** — mock AI + seed samples allow showing core value in ~5 minutes if user can reach `/evaluations/new` (auth + env).

## Minimal Demo Script (5–7 min)

1. Open `http://localhost:3000` — explain problem (international job fit for Data/ML roles).
2. Login/signup (or use pre-created test account if Supabase configured).
3. Go to **New Evaluation** → click **Load Data Analyst sample** (seed).
4. Submit — wait ~15s (mock AI delay).
5. Show **Grade B**, ATS score, matched/missing skills, top strengths/risks.
6. Open **Tailored Resume** tab — show editable markdown; mention PDF export.
7. Open **Interview Prep** — show recruiter + technical questions and 7-day plan.
8. Close: «This is one evaluation; dashboard tracks history on paid plans.»

**Fallback:** If auth blocked, show UI via screenshots/video until middleware fix.
