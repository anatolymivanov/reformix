# Intent validation — `renovacion-terrazas-y-balcones`

**productId:** `renovacion-terrazas-y-balcones` (immutable)  
**slug (кандидат):** `renovacion-terrazas-y-balcones`  
**# в смете:** `#16`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / средний риск  
**Исход:** `Merge`

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *reforma terraza / balcón Barcelona* |
| Secondary queries | *impermeabilizar terraza* → leaf impermeabilizaciones |
| Existing URL overlap | Leaf `/reformas-terrazas-balcones` уже продаёт impermeabilización, suelos, cerramientos. GSC: крупный кластер *reforma terraza* (десятки–сотни imp). `/impermeabilizaciones` закрывает систему воды |
| Unique commercial value | Нет: тот же заказ, что leaf estancia |
| Delivery readiness | `reformas-terrazas-balcones`, `impermeabilizaciones`, `alicatado` — уже на leaf |
| SERP evidence | Barcelona: *reforma de terrazas* = тот же коммерческий тип, что текущий leaf (GRIG, Armex). Отдельный product URL дублирует |
| Competitor coverage | Рынок держит одну страницу «reforma terraza», не вторую «renovación» |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | no | Совпадает с leaf |
| 2 | Границы с соседями и leaf ясны? | no | Каннибал leaf + geo×leaf |
| 3 | Самостоятельная ценность ≠ секция родителя? | no | |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes | Delivery уже есть |
| 5 | Конфликт **slug** | no | Другой slug не создаёт другой интент |

## Если Merge

| Поле | Значение |
|------|----------|
| `mergedInto` | `reformas-terrazas-balcones` |
| Что переносится | На leaf: eligibility comunidad/imagen de fachada уже есть; при необходимости усилить impermeabilización vs cosmética. Хаб actuaciones эту гипотезу не показывает |

## Решение

**Rationale:** Product Layer не дублирует leaf estancia. GSC уже кормит существующий URL.  
- [ ] registry — Foundation  
- [x] смета: Merge  
- [ ] спека — нет
