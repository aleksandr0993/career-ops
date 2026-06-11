# ML / Data Readiness

Career-Ops — **GPT-assisted analytics product**, не классический ML training pipeline.

| ML/Data компонент | Статус | Где находится | Risk | Что нужно до MVP |
|---|---|---|---|---|
| Data sources (user input) | Done | Job description + resume text | PII | Consent / privacy |
| Structured parsing (LLM) | Done | `parse-job-description`, `parse-resume` prompts | Hallucination | Prompt safety rules (present) |
| Scoring / feature weights | Done | `src/lib/scoring/` | Weight tuning | Validate with real samples |
| Inference pipeline | Done | `src/lib/ai/pipeline.ts` | API cost | Rate limits |
| Training | N/A | — | — | Not applicable |
| Evaluation metrics | Partial | Grade A–F, ATS score | Subjective | User feedback loop (post-MVP) |
| Notebooks | Missing | — | — | Not required for MVP |
| Reproducibility | Partial | Mock provider deterministic | LLM variance | Log model + prompt version |
| Data leakage | Low | No train/test split | N/A | User data isolated by RLS |
| Batch scoring | Missing | — | — | Post-MVP |
| Monitoring / drift | Missing | — | — | Post-MVP |

## Оценки

| Вопрос | Ответ |
|---|---|
| Можно ли воспроизвести результаты? | **Partial** — mock mode yes; LLM mode no (stochastic) |
| Можно ли запустить обучение? | **N/A** |
| Можно ли запустить inference? | **Yes** — via server actions + `AI_PROVIDER` |
| Есть ли данные? | **Yes** — `seed/` corpus (10 jobs, 5 resumes) |
| Понятные метрики качества? | **Partial** — internal scoring rubric; no offline benchmark |
