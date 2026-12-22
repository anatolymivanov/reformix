# Intent validation — `reparacion-humedades`

**productId:** `reparacion-humedades` (immutable)  
**slug (кандидат):** `reparacion-humedades` → после Refine: без смены  
**# в смете:** `#21`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / high-risk  
**Исход:** `Refine`

Канон: [`../PLAN.md`](../PLAN.md) §5.0, решение §2 #19.  
Роль артефакта: **почему нужна страница** — не полный копирайт (§5.11).

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *humedades Barcelona*, *reparación / tratamiento de humedades*, *humedad en pared / techo* — клиент видит пятно и **не знает причину** |
| Secondary queries | *capilaridad*, *condensación*, *filtración* — после классификации уходят на развилки / leaf |
| Existing URL overlap | `/impermeabilizaciones` уже обещает diagnóstico de humedades, filtraciones, capilaridad (есть testimonial про barrera antihumedad), baños, terrazas. `/fontaneria` — fugas ocultas. `/reformas-banos` — juntas y moho. `/reformas-terrazas-balcones` — filtración al vecino. GSC 2026-11-29: запросов *humedad / filtración / moho* нет — кластер сайтом не закрыт |
| Unique commercial value | Роль «выборщика» group `agua`: сначала origen, потом obra. Не дублировать leaf, когда причина уже известна («impermeabilizar terraza») |
| Delivery readiness | `impermeabilizaciones`, `fontaneria`, `albanileria`, `pintura-interior`; baño → `reformas-banos`. Электроósmosis / franquicia de inyección **не** заявлять, пока нет отдельного go. Capilaridad — только в объёме реальной obra Reformix (saneado + barrera, если делается) |
| SERP evidence | Barcelona: выдачу держат especialistas *empresa de humedades* — Humicontrol, Murprotec, Novanor, Stopwater, rformat. Паттерн: diagnóstico → capilaridad / condensación / filtración. Параллельный кластер *goteras / cubiertas* (tejados, Imperavila) — это `#22` / leaf impermeabilizaciones, не этот URL |
| Competitor coverage | Специалисты продают tratamiento, часто *sin obras*. Reformas вроде rformat ближе к модели Reformix: origen → causa → reparar acabado. Клонировать Murprotec нельзя: другой продукт и другая выдача по proof |

Развилки после validation 2026-12-21: filtración exterior → leaf `impermeabilizaciones` (`#22` Merge); daños por agua → `#23`; condensación → `#24`; неизвестный origen остаётся на `#21`.

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | yes | «Есть humedad, не знаю причину» ≠ «нужна impermeabilización» |
| 2 | Границы с соседями и leaf ясны? | yes | После Refine: `#21` = origen desconocido; leaf = система, когда причина ясна |
| 3 | Самостоятельная ценность ≠ секция родителя? | yes | Секция на `/impermeabilizaciones` не собирает клиента, который ещё не выбрал причину |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes | См. delivery; без фейковых «tratamientos homologados» |
| 5 | Конфликт **slug** с leaf / другим product / хабом? | no | `reparacion-humedades` свободен |

## Если Refine

| Поле | Было | Стало |
|------|------|-------|
| slug | `reparacion-humedades` | без смены |
| H1 | *Reparación de humedades* | *Humedades en casa: primero el origen, luego la obra* |
| scope (кратко) | диагностический product + развилки `#22`–`#24` | Visita, clasificación (filtración / fuga / condensación / capilaridad), obra oficios Reformix, reparación del acabado. **Исключить:** marca «empresa de humedades», electroósmosis, urgencias 24h, seguros, comunidades/RASIC. Известная terraza/cubierta → `/impermeabilizaciones`. `#26` = потолок **после** причины, не этот URL |

`productId` **не меняется**.

## Решение

**Rationale:** Канон уже задал диагностическую роль. SERP подтверждает спрос, но его держат franquicias de tratamiento. Чтобы страница была честной и не каннибализировала `/impermeabilizaciones`, Refine меняет H1/обещание: origen + obra, не «erradicación definitiva sin obras». Slug оставляем: так ищут проблему.

- [ ] `validationOutcome` + `validatedAt` в registry — Foundation
- [x] Смета slug: без смены
- [ ] Можно писать спеку — после Foundation; сетка `/problemas/` без `#22`
