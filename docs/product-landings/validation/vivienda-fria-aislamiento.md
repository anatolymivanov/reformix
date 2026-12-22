# Intent validation — `vivienda-fria-aislamiento`

**productId:** `vivienda-fria-aislamiento` (immutable)  
**slug (кандидат):** `vivienda-fria-aislamiento`  
**# в смете:** `#36`  
**validatedAt:** 2026-12-22  
**Автор:** wave problemas/situaciones expand  
**Исход:** `Refine`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.  
Роль артефакта: **почему нужна страница** — не полный копирайт (§5.11).

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *casa fría Barcelona*, *aislamiento térmico interior*, *puentes térmicos pared*, *pared fría invierno* |
| Secondary queries | *SATE fachada* → leaf; *moho condensación* → `#24`; *insonorizar* → `#25` |
| Existing URL overlap | Leaf `/aislamiento-termico-acustico` H1 frío/calor + SATE + ruido. `#25` = ruido. `#24` = moho de pared fría. Клиент «pasa frío» без moho и без SATE как цель не имеет problem-URL |
| Unique commercial value | Симптом **frío / puentes** → obra interior (trasdosado, mochetas, ventanas si entran). Leaf остаётся sistema (térmico + acústico + SATE). Не клон `#25` |
| Delivery readiness | `aislamiento-termico-acustico` (primary), `pladur`, `pintura-interior`, `ventanas` |
| SERP evidence | Barcelona: mix reformas aislamiento + empresas SATE/fachada. Problem-intent «casa fría / puentes» часто садится на leaf genéricos o especialistas energía; отдельный problem-вход рядом с `#25` заполняет секцию Confort |
| Competitor coverage | Especialistas SATE держат URL por sistema. Reformas чаще смешивают frío y ruido. Reformix: два problem-URL (`#25` ruido, `#36` frío) + один leaf sistema |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | yes | Frío ≠ ruido ≠ SATE как oferta principal |
| 2 | Границы с соседями и leaf ясны? | yes | `#24` moho; `#25` ruido; leaf = sistema / SATE |
| 3 | Самостоятельная ценность ≠ секция родителя? | yes | На leaf frío смешано с SATE и ruido |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes | См. delivery |
| 5 | Конфликт **slug** с leaf / другим product / хабом? | no | Libre |

## Если Refine

| Поле | Было | Стало |
|------|------|-------|
| slug | `vivienda-fria-aislamiento` | без смены |
| H1 | (не фиксирован) | *Vivienda fría: puentes térmicos y aislamiento interior* |
| scope (кратко) | casa fría | Visita; puentes y pared fría; trasdosado / remate; ventanas si entran. **Excluir:** SATE como oferta principal, certificado energético, insonorización, VMC, urgencias |

`productId` **не меняется**.

## Решение

**Rationale:** Пара к `#25` для секции Confort. Клиент con frío busca el síntoma, no el sistema. Leaf conserva SATE y el pack térmico/acústico.

- [x] `validationOutcome` + `validatedAt` в registry
- [x] Смета `#36` Refine
- [x] Можно писать spec
