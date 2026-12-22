# Alcance proyecto — опросники после заявки

Рабочая папка для обсуждений, спеки и ops-нот по опросникам уточнения объёма (alcance) перед presupuesto.

**Трекер:** [`PLAN.md`](./PLAN.md) · **Канон:** [`notes.md`](./notes.md) · **Качество вопросов:** [`question-quality.md`](./question-quality.md) · **Ops Irina:** [`ops-irina.md`](./ops-irina.md) · **Шаблон:** [`_spec-template.md`](./_spec-template.md)

Публичные URL: `/alcance-proyecto/{service-slug}/` · индекс `/alcance-proyecto/` · `noindex`, вне sitemap.  
Публичное имя: hub/футер **Cuestionarios de obra**; leaf H1 `Cuestionario · {servicio}`. Внутри кода/docs «alcance» остаётся техническим термином.

## Документы

| Документ | Содержание |
|----------|------------|
| [`PLAN.md`](./PLAN.md) | Решения, матрица статусов, фазы, DoD, журнал |
| [`notes.md`](./notes.md) | Утверждённые решения A + контракт shared/registry |
| [`question-quality.md`](./question-quality.md) | Контракт разработки и приёмки body-вопросов |
| [`ops-irina.md`](./ops-irina.md) | Когда слать ссылку vs WhatsApp |
| [`_spec-template.md`](./_spec-template.md) | Шаблон `{slug}.md` |

### Live (28 / 28)

Все leaf в registry `live`: страницы + API body + CTA «siguiente paso» из заявки (`?service=`).  
Матрица: [`PLAN.md`](./PLAN.md) §1. Feedback Irina — на сайте, не gate.

Индекс: [`/alcance-proyecto/`](https://www.reformix.barcelona/alcance-proyecto/).

### Product (30 / 30 live)

Спека `#5`: [`cambio-banera-por-ducha.md`](./cambio-banera-por-ducha.md) · status `live` · Questions `approved` (2026-12-21).  
Actuaciones `#6–#19` (sin merge): опросники `live`, Questions `approved` (2026-12-21).  
Problemas / Situaciones `#21–#35` excepto merge + wave2 `#36` `#39` `#40` `#41`: опросники `live`, Questions `approved`. Матрица: [`PLAN.md`](./PLAN.md) §1b.  
CTA из заявки: лид с `productId` → product alcance, без подмены leaf.

## Код

| Слой | Где |
|------|-----|
| Registry (28, groups, hub) | `lib/alcance-registry.ts` |
| Body dispatch (validate + summary) | `lib/alcance-body-dispatch.ts` |
| Shared shell / notify / draft | `lib/alcance-shared.ts`, `alcance-notify.ts`, `alcance-draft.ts` |
| Form shell | `use-alcance-form-shell`, `alcance-obra-core-fields`, docs/contact steps |
| Pages | `app/alcance-proyecto/{slug}/` + hub |
| SEO / OG | `lib/alcance-metadata.ts` · copy `alcance-seo-copy.ts` · OG = montaje jpg |
| API | `POST /api/alcance` (`payload.service`) |
| CTA из заявки | 28 leaf + 30 product (`live`) через `hasLiveAlcanceQuestionnaire` / `getLiveLeadAlcance` |

## Как вести

1. Правки вопросов / ops — в `{slug}.md` + форма; статус уже `live`.
2. Ops — [`ops-irina.md`](./ops-irina.md).
