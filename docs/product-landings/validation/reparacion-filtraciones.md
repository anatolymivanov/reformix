# Intent validation — `reparacion-filtraciones`

**productId:** `reparacion-filtraciones` (immutable)  
**slug (кандидат):** `reparacion-filtraciones`  
**# в смете:** `#22`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / зависимость `#21`  
**Исход:** `Merge`

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *filtración / gotera terraza, cubierta, fachada* |
| Secondary queries | *impermeabilizar terraza* — уже leaf |
| Existing URL overlap | `/impermeabilizaciones` = diagnóstico + terraza/cubierta/baño. `/reformas-terrazas-balcones` = reforma. `#21` = origen неизвестен |
| Unique commercial value | Когда причина уже «вода снаружи», заказ = impermeabilización / estanqueidad. Второй URL не нужен |
| Delivery readiness | `impermeabilizaciones`, terrazas, fontaneria — на leaf |
| SERP evidence | *Filtraciones techo Barcelona* → tejados / impermeabilizadores, не отдельный «reparación filtraciones» у reformas generalistas |
| Competitor coverage | Especialistas держат impermeabilización; `#21` собирает неизвестный origen |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой интент? | weak | Совпадает с leaf impermeabilizaciones |
| 2 | Границы? | no | Три URL на одну воду |
| 3 | Ценность ≠ секция? | no | |
| 4 | relatedServices? | yes | |
| 5 | slug? | no | |

## Если Merge

| Поле | Значение |
|------|----------|
| `mergedInto` | `impermeabilizaciones` |
| Что переносится | С `#21`: если origen = filtración exterior → leaf. Неизвестный origen остаётся на `#21`. `#26` по-прежнему только потолок после причины |

## Решение

**Rationale:** Развилка `#21` может вести на leaf, не обязательно на новый product. Иначе каннибал `/impermeabilizaciones`.  
- [ ] registry — Foundation  
- [x] смета: Merge  
- [ ] спека — нет
