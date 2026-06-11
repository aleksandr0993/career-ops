# Supabase MCP для Career-Ops

MCP-сервер `user-supabase` уже подключён в Cursor.

## Проект Supabase

Career-Ops использует проект **trustmrr** (`lidbtpvkpuvmljicnjhk`, регион `eu-central-1`).

Таблицы Career-Ops имеют префикс `co_` чтобы не конфликтовать с другими приложениями в том же проекте:

| Таблица | Назначение |
|---------|------------|
| `profiles` | Профиль пользователя (расширен колонками Career-Ops) |
| `co_resumes` | Резюме |
| `co_jobs` | Вакансии |
| `co_evaluations` | Оценки |
| `co_generated_resumes` | Tailored resume |
| `co_interview_prep_packs` | Interview prep |

## Применённые миграции

1. `career_ops_extend_profiles` — колонки plan, stripe, evaluations
2. `career_ops_core_tables` — основные таблицы
3. `career_ops_rls_and_storage` — RLS + bucket `co-resumes`

## Полезные MCP-команды

```
list_projects          — список проектов
get_project_url        — URL API
get_publishable_keys   — anon/publishable ключи
apply_migration        — DDL миграции
execute_sql            — SQL запросы
list_tables            — структура БД
get_logs               — логи для отладки
```

## Что нужно добавить вручную

1. **SUPABASE_SERVICE_ROLE_KEY** — Dashboard → Settings → API → `service_role`
2. **OPENAI_API_KEY** — platform.openai.com
3. **Stripe keys** — dashboard.stripe.com (Products → Pro $19/mo, Team $49/mo)
4. **Google OAuth** (опционально) — Supabase Dashboard → Authentication → Providers → Google
