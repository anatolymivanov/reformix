# Intent validation — `{productId}`

**productId:** `{productId}` (immutable)  
**slug (кандидат):** `{slug}`  
**# в смете:** `#N`  
**validatedAt:** YYYY-MM-DD  
**Автор:** …  
**Исход:** `Separate` | `Refine` | `Merge` | _(в работе)_

Канон: [`../PLAN.md`](../PLAN.md) §5.0.  
Роль артефакта: **почему нужна страница** — не полный копирайт (§5.11).

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | … |
| Secondary queries | … / `n/a` |
| Existing URL overlap | leaf / products / хабы: … |
| Unique commercial value | … |
| Delivery readiness | relatedServices (leaf): … |
| SERP evidence | … / `n/a` (обязательно для high-risk очереди) |
| Competitor coverage | … / `n/a` (обязательно для high-risk) |

Порог частотности **не** требуется.

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | yes / no / weak | … |
| 2 | Границы с соседями и leaf ясны? | yes / no | … |
| 3 | Самостоятельная ценность ≠ секция родителя? | yes / no | … |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes / no | … |
| 5 | Конфликт **slug** с leaf / другим product / хабом? | no / **conflict** | §5.4a |

## Если Refine

| Поле | Было | Стало |
|------|------|-------|
| slug | | |
| H1 | | |
| scope (кратко) | | |

`productId` **не меняется**. Namespace check на новый slug — обязателен.

## Если Merge

| Поле | Значение |
|------|----------|
| `mergedInto` | productId / leaf-slug / `hub:{actuaciones\|problemas\|situaciones}#section` |
| Что переносится | краткий список контента / ссылок |

`status` в registry → `merge`.

## Решение

**Rationale:** …

- [ ] `validationOutcome` + `validatedAt` (+ `mergedInto`) в registry
- [ ] Смета slug обновлена при Refine; при Merge — пометка
- [ ] Можно писать [`../_spec-template.md`](../_spec-template.md) → `specs/{productId}.md` (только Separate / Refine)
