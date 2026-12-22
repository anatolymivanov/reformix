# Intent validation — `aislamiento-acustico-dormitorios`

**productId:** `aislamiento-acustico-dormitorios` (immutable)  
**slug (кандидат):** `aislamiento-acustico-dormitorios`  
**# в смете:** `#27`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / high-risk  
**Исход:** `Merge`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.  
Роль артефакта: **почему нужна страница** — не полный копирайт (§5.11).

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *insonorizar dormitorio / habitación*, *ruido para dormir* |
| Secondary queries | *aislamiento acústico dormitorio*; часто тот же хвост, что *insonorizar pared* |
| Existing URL overlap | `#25` (после Refine) закрывает vivienda + шум. Leaf `/aislamiento-termico-acustico`. `/reformas-habitaciones` уже обещает aislamiento acústico и *sueño reparador* |
| Unique commercial value | Спальня — приоритетная **estancia** того же заказа: та же medianera, тот же techo, те же ventanas. Других критериев решения нет |
| Delivery readiness | Те же leaf, что у `#25`: `aislamiento-termico-acustico`, `pladur`, `ventanas` |
| SERP evidence | Запрос *insonorizar dormitorio Barcelona* садится на те же URL, что *insonorización viviendas*: `casasinruido.com`, `armexsmarthouse.es`, pladur acústico. У Casas sin Ruido «Insonorizar Habitación» — карточка на том же оффере; FAQ прямо говорит, что можно начать с одной estancia |
| Competitor coverage | Especialistas плодят URL по комнатам. Для Reformix отдельная страница спальни = тонкий клон `#25` + пересечение с leaf habitaciones |

Порог частотности **не** требуется.

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | weak | Уточнение estancia внутри шума жилья |
| 2 | Границы с соседями и leaf ясны? | no | Нельзя честно отделить от `#25` и `/reformas-habitaciones` |
| 3 | Самостоятельная ценность ≠ секция родителя? | no | Секция «descanso / dormitorio» на `#25` закрывает сценарий |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes | Совпадает с `#25` |
| 5 | Конфликт **slug** с leaf / другим product / хабом? | no | Slug свободен; URL не публикуем |

## Если Merge

| Поле | Значение |
|------|----------|
| `mergedInto` | `insonorizacion-viviendas` |
| Что переносится | Секция: dormitorio / descanso; FAQ «¿se puede insonorizar solo el dormitorio?»; ссылка с `/reformas-habitaciones` («si el objetivo es el ruido, no la reforma de la estancia» → `#25`). Не вести habitaciones на отдельный acoustic URL |

`status` в registry → `merge`. Парный alcance `#27` не создаём.

## Решение

**Rationale:** PLAN требовал ответить, чем `#27` отличается от `#25` и leaf. Отличия по delivery и критериям решения нет: меняется комната, не работа. SERP подтверждает один коммерческий кластер. Сон и спальня остаются секцией `#25` и FAQ leaf habitaciones.

- [ ] `validationOutcome` + `validatedAt` (+ `mergedInto`) в registry — Foundation
- [x] Смета: `#27` = Merge; SEO products −1; alcance −1
- [ ] Можно писать спеку — **нет** (Merge)
