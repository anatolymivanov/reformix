# Intent validation — `renovacion-cocina-sin-obra`

**productId:** `renovacion-cocina-sin-obra` (immutable)  
**slug (кандидат):** `renovacion-cocina-sin-obra`  
**# в смете:** `#7`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / средний риск  
**Исход:** `Refine`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *renovar / cambiar cocina sin obra*, *cambiar frentes y encimera* |
| Secondary queries | *cocina nueva sin picar*; монтаж IKEA → leaf `montaje-muebles-cocinas` |
| Existing URL overlap | `/reformas-cocinas` = демонтаж, instalaciones, alicatado. `/montaje-muebles-cocinas` = kit IKEA/Leroy. `#14` encimeras — кусок этого оффера. `#19` = apertura, уже obra |
| Unique commercial value | Распределение и коммуникации остаются; меняются frentes / muebles / encimera / remates. Другой срок и другой порог входа, чем integral de cocina |
| Delivery readiness | `reformas-cocinas`, `montaje-muebles-cocinas`; encimera → `#14`. Не обещать «новую кухню» при гнилых bajos без замены модулей |
| SERP evidence | Barcelona: отдельные коммерческие URL — `designio-interiores.com`, `reformasmrq.com/cambiar-cocina-sin-obra`, carpinterías de frentes. Паттерн рынка: sin obra = без пики стен и без переноса точек |
| Competitor coverage | Оффер живой. Риск — скатиться в montaje kit или в полную reforma |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | yes | *Sin obra* ≠ reforma de cocina |
| 2 | Границы с соседями и leaf ясны? | yes | После Refine |
| 3 | Самостоятельная ценность ≠ секция родителя? | yes | На leaf cocinas этого входа нет |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes | cocinas + montaje |
| 5 | Конфликт **slug** с leaf / другим product / хабом? | no | Свободен |

## Если Refine

| Поле | Было | Стало |
|------|------|-------|
| slug | `renovacion-cocina-sin-obra` | без смены |
| H1 | (не фиксирован) | *Renovar la cocina sin obra: frentes, muebles y encimera* |
| scope (кратко) | *sin obra* | Без переноса agua/luz/gas, без смены alicatado «стен целиком», без apertura. Если bajos сгнили — замена модулей, всё ещё sin albañilería. Полная cocina → `/reformas-cocinas`. Только сборка купленного kit → montaje. Только столешница → `#14` |

## Решение

**Rationale:** Интент коммерческий и в SERP отдельный. Без Refine страница пересечётся с montaje и с leaf cocina.  
- [ ] registry — Foundation  
- [x] slug без смены  
- [ ] спека после подтверждения волны
