# Intent validation — `reformas-pisos-para-alquilar`

**productId:** `reformas-pisos-para-alquilar` (immutable)  
**slug (кандидат):** `reformas-pisos-para-alquilar` → после Refine: без смены  
**# в смете:** `#32`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / high-risk  
**Исход:** `Refine`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.  
Роль артефакта: **почему нужна страница** — не полный копирайт (§5.11).

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *reforma piso para alquilar Barcelona*, *reformar para alquiler*, *reforma inversión alquiler* |
| Secondary queries | *puesta a punto entre inquilinos* → `#28` / `#35`, не этот URL. *Cédula / certificado energético* — ограничения, не отдельный продукт |
| Existing URL overlap | Integrales продают «revalorización» без критерия аренды. `#28` = лёгкий ремонт для владельца. `#35` = desperfectos перед сдачей арендодателю. Сейчас отдельного URL нет |
| Unique commercial value | Инвестор выбирает **износостойкость, простой, что окупится в аренде**, а не «как мне здесь жить». Материалы и объём другие, чем у `#33` (витрина продажи) |
| Delivery readiness | Multi: `reformas-integrales-pisos` как верхняя граница; часто parcial — cocinas, baños, suelos, pintura, electricidad, fontaneria. Не gestión de alquiler, не captación de inquilinos |
| SERP evidence | Barcelona: смесь гайдов (*obrero.barcelona*, *reformando365.es*) и коммерции inversión (`truehomebuild.com` *reforma para inversión / alquiler*). Integral-страницы добавляют «para alquilar» строкой в список типов. Лёгкий хвост держат puesta a punto (Movipiso) |
| Competitor coverage | Коммерческий URL «para alquilar / inversión» существует, но легко схлопывается в integral или в between-tenant refresh. Отдельная страница оправдана только с жёстким scope инвестора |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | yes | Критерий аренды ≠ integral «для себя» и ≠ puesta a punto |
| 2 | Границы с соседями и leaf ясны? | yes | После Refine: не `#28`, не `#35`, не `#33` |
| 3 | Самостоятельная ценность ≠ секция родителя? | yes | На integrales нет экономики downtime / desgaste / cédula |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes | Multi по фактическому объёму |
| 5 | Конфликт **slug** с leaf / другим product / хабом? | no | Свободен |

## Если Refine

| Поле | Было | Стало |
|------|------|-------|
| slug | `reformas-pisos-para-alquilar` | без смены |
| H1 | (не фиксирован) | *Reforma de piso para alquilar: resistente, alquilable, sin parar de más* |
| scope (кратко) | инвестор: износ, простой, экономика | Объём **parcial или integral под аренду**: suelos lavables, baño/cocina reparables, instalaciones mínimas habitables, plazos hasta el alta. **Исключить:** puesta a punto cosmética (`#28`), entrega fin de alquiler (`#35`), home staging, administración de fincas, обещание доходности. Habitabilidad / cédula — eligibility, без юридических гарантий |

`productId` **не меняется**.

## Решение

**Rationale:** Интент и критерии решения отличаются от `#28` и от integral «для жизни». Без Refine страница станет вторым Movipiso или вторым `/reformas-integrales-pisos`. Refine фиксирует инвестора и выталкивает лёгкий refresh на соседей.

- [ ] `validationOutcome` + `validatedAt` в registry — Foundation
- [x] Смета slug: без смены
- [ ] Можно писать спеку — после подтверждения волны
