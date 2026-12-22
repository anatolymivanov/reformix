# Intent validation — `insonorizacion-viviendas`

**productId:** `insonorizacion-viviendas` (immutable)  
**slug (кандидат):** `insonorizacion-viviendas` → после Refine: `insonorizacion-viviendas` (без смены)  
**# в смете:** `#25`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / high-risk  
**Исход:** `Refine`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.  
Роль артефакта: **почему нужна страница** — не полный копирайт (§5.11).

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *insonorización viviendas / piso Barcelona*, *ruido de vecinos*, *insonorizar pared / techo* |
| Secondary queries | *aislamiento acústico Barcelona* (ближе к leaf), *insonorizar dormitorio* → секция, не `#27` |
| Existing URL overlap | Leaf `/aislamiento-termico-acustico`: H1 про frío/calor + ahorro; в copy уже есть ruido de vecinos, trasdosados, techos, FAQ «¿el aislamiento térmico sirve para el ruido?». `/pladur` и `/ventanas` закрывают часть delivery. `/reformas-habitaciones` продаёт «sueño reparador». GSC: кластер casi todo *aislamiento térmico / SATE*; хвост *insonorizar pared barcelona* (6 imp, pos. ~54) |
| Unique commercial value | Клиент с шумом ищет **проблему** (vecinos, pisadas, calle), путь звука и реалистичный предел, не certificado energético. Leaf остаётся страницей системы: térmico + acústico + SATE |
| Delivery readiness | `aislamiento-termico-acustico` (primary), `pladur`, `ventanas`; при remates `carpinteria`. Не обещать medición normativa / laboratorio |
| SERP evidence | Barcelona: problem-intent коммерция (`casasinruido.com` H1 *Insonorización de Viviendas*; `armexsmarthouse.es`; `dissenyhogar.com`; `acusticayreforma.com`). Выдача смешанная: reformas + especialistas acústicos. Карточки «insonorizar habitación / paredes / techo» живут **внутри** vivienda-оффера, не как другой бизнес |
| Competitor coverage | Especialistas держат отдельные URL на estancia и tipo de ruido. Для Reformix это плодит cannibal. Достаточно одного problem-URL + секции + ссылки на leaf |

Порог частотности **не** требуется.

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | yes | *Insonorización* ≠ *aislamiento térmico / SATE* |
| 2 | Границы с соседями и leaf ясны? | yes | После Refine: product = ruido; leaf = sistema térmico/acústico/SATE |
| 3 | Самостоятельная ценность ≠ секция родителя? | yes | На leaf шум сейчас смешан с энергосбережением; отдельный вход оправдан |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes | См. delivery |
| 5 | Конфликт **slug** с leaf / другим product / хабом? | no | `insonorizacion-viviendas` свободен |

## Если Refine

| Поле | Было | Стало |
|------|------|-------|
| slug | `insonorizacion-viviendas` | без смены |
| H1 | (не фиксирован) | *Insonorización de viviendas: ruido de vecinos, pisadas y calle* |
| scope (кратко) | «шум по жилью» | Диагностика пути шума → trasdosado / techo / ventanas. **Исключить:** SATE, facturas, certificado energético, locales, promesa de silencio total, medición de laboratorio. `#27` → секция «si el problema es el descanso / dormitorio». На leaf: блок «¿Buscas insonorizar?» → этот URL; на product: «вверх» к leaf как sistema |

`productId` **не меняется**. Namespace check на slug: свободен vs leaf + хабы + products сметы.

## Решение

**Rationale:** Интент коммерческий и в SERP живёт отдельно от SATE/térmico. Текущий leaf смешивает оба обещания, поэтому product нужен как problem-вход. Чтобы не каннибализировать leaf, с страницы снимаем энергооффер и не копируем H1 *aislamiento acústico*. Дормitorio не выносим на свой URL (`#27` Merge).

- [ ] `validationOutcome` + `validatedAt` в registry — Foundation
- [x] Смета slug: без смены
- [ ] Можно писать [`../_spec-template.md`](../_spec-template.md) → `specs/insonorizacion-viviendas.md` — после подтверждения волны
