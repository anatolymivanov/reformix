# Intent validation — `instalacion-electrica-antigua`

**productId:** `instalacion-electrica-antigua` (immutable)  
**slug (кандидат):** `instalacion-electrica-antigua`  
**# в смете:** `#37`  
**validatedAt:** 2026-12-22  
**Автор:** wave problemas/situaciones expand  
**Исход:** `Merge`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *instalación eléctrica antigua*, *renovar electricidad piso*, *saltan los plomos*, *cambiar cuadro eléctrico* |
| Secondary queries | *boletín CIE*, *más enchufes* — уже в leaf alcance |
| Existing URL overlap | Leaf `/electricidad` + alcance: `mas-puntos` / `renovar-parcial` / `renovar-completa` / `cuadro` / `boletin-cie`. Нет диагностического «не знаю причину», как у `#21` humedades |
| Unique commercial value | Слабая: симптом сразу = oficio electricista. Нет развилок на другие products |
| Delivery readiness | Только `electricidad` (+ иногда `albanileria` для rozas) — тот же leaf |
| SERP evidence | Запросы электрики держат leaf electricistas / reformas técnicas; отдельный problem-URL не меняет delivery |
| Competitor coverage | Редко отдельный «problemas eléctricos» у reformas generalistas; обычно /electricidad |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | weak | Тот же, что leaf |
| 2 | Границы с соседями и leaf ясны? | no | Alcance leaf уже покрывает типы работ |
| 3 | Самостоятельная ценность ≠ секция родителя? | no | Секция/notes на `/problemas` → `/electricidad` |
| 4 | Есть `relatedServices`? | yes | `electricidad` |
| 5 | Конфликт slug? | no | URL не публикуем |

## Если Merge

| Поле | Значение |
|------|----------|
| `mergedInto` | `electricidad` |
| Что переносится | Hub `/problemas` notes: instalación antigua / cuadro → `/electricidad`. Profiler hint на leaf. Без product URL |

## Решение

**Rationale:** В отличие от humedades, электрический «симптом» не требует классификатора между oficios. Leaf+alcance достаточны.

- [x] Registry `merge` + `mergedInto: electricidad`
- [x] Смета: Merge; SEO −1; alcance −1
- [ ] Spec — **нет**
