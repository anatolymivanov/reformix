# Intent validation — `reparacion-grietas-paredes`

**productId:** `reparacion-grietas-paredes` (immutable)  
**slug (кандидат):** `reparacion-grietas-paredes`  
**# в смете:** `#38`  
**validatedAt:** 2026-12-22  
**Автор:** wave problemas/situaciones expand  
**Исход:** `Merge`

Канон: [`../PLAN.md`](../PLAN.md) §5.0. PLAN §F уже: *Grietas / ventilación / puentes como URL → FAQ / leaf*.

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *reparar grietas paredes*, *fisuras en techo*, *grietas yeso Barcelona* |
| Secondary queries | *grietas estructurales* / aluminosis → rehab / técnico externo |
| Existing URL overlap | `/albanileria`, `/pintura-interior`, `/rehabilitacion-casas`. FAQ albanilería уже говорит de grietas/nivelación |
| Unique commercial value | Нет: fisura cosmética = pintura/albañilería; estructural = fuera del product estándar Reformix sin técnico |
| Delivery readiness | `albanileria`, `pintura-interior` — без стандарта «grieta» как producto |
| SERP evidence | Mix pintores, albañiles, patólogos de la edificación. Специалисты estructurales ≠ Reformix core |
| Competitor coverage | Отдельные URL grietas чаще у pathólogos / seguros. Para reformas → leaf |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой интент? | weak | Слишком широкий (estética vs estructura) |
| 2 | Границы ясны? | no | Нельзя честно обещать без visita estructural |
| 3 | Ценность ≠ секция? | no | FAQ leaf + §F |
| 4 | Delivery? | yes | Но без стандарта product |
| 5 | Slug conflict? | no | URL не публикуем |

## Если Merge

| Поле | Значение |
|------|----------|
| `mergedInto` | `albanileria` |
| Что переносится | FAQ/notes: fisuras de acabado → albañilería/pintura; sospecha estructural → visita / técnico. §F остаётся |

## Решение

**Rationale:** Подтверждаем §F. Product URL не стандартизируется; риск overclaim.

- [x] Registry merge → `albanileria`
- [x] §F без изменений
- [ ] Spec — **нет**
