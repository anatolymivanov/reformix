# Intent validation — `reformas-viviendas-para-vender`

**productId:** `reformas-viviendas-para-vender` (immutable)  
**slug (кандидат):** `reformas-viviendas-para-vender` → после Refine: без смены  
**# в смете:** `#33`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / high-risk  
**Исход:** `Refine`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.  
Роль артефакта: **почему нужна страница** — не полный копирайт (§5.11).

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *reforma para vender piso Barcelona*, *reformar antes de vender*, *qué arreglar para vender* |
| Secondary queries | *home staging Barcelona* — **чужой** продукт (decoración / fotos). *Puesta a punto para vender* → `#28`, если объём лёгкий |
| Existing URL overlap | Integrales: «aumentar el valor» без вопроса «что не окупится при продаже». `#28` закрывает мелкие дефекты. `#32` = аренда, другие материалы |
| Unique commercial value | Продавец выбирает **видимые objeciones comprador vs бюджет и срок объявления**. Не максимальная reforma «для себя» и не арендная износостойкость |
| Delivery readiness | `pintura-interior`, suelos, `reformas-banos` / cocinas puntuales, carpinteria, reparaciones. Не staging, не tasación, не agencia |
| SERP evidence | Barcelona: гайды obra (*obrero.barcelona*, *bonaobra.com*) рядом с home staging (Canela, The House, Sparkling). Staging продаёт puesta en escena от ~350–990 €; obra — отдельно. Коммерческие reformas редко держат узкий URL «para vender»; чаще строка внутри integral |
| Competitor coverage | Спрос формулируется, но выдача смешивает tres рынки. Страница Reformix имеет смысл только как **obra para quitar objeciones**, без обещания цены продажи |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | yes | *Para vender* ≠ vivir / alquilar / staging |
| 2 | Границы с соседями и leaf ясны? | yes | После Refine: `#28` лёгкий; `#32` аренда; staging вне scope |
| 3 | Самостоятельная ценность ≠ секция родителя? | yes | Критерий «не переинвестировать перед продажей» на integrales нет |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes | Multi по объёму |
| 5 | Конфликт **slug** с leaf / другим product / хабом? | no | Свободен |

## Если Refine

| Поле | Было | Стало |
|------|------|-------|
| slug | `reformas-viviendas-para-vender` | без смены |
| H1 | (не фиксирован) | *Reforma para vender: quitar objeciones sin disparar el presupuesto* |
| scope (кратко) | визуальный эффект vs бюджет | Приоритет: humedades visibles, baño/cocina que frenan la visita, pintura neutra, suelos rotos, carpinterías. **Исключить:** home staging, fotografía, tasación, promesa de revalorización, reforma de gusto personal, paquete `#28` если хватает лёгкого объёма (тогда ссылка на `#28`) |

`productId` **не меняется**.

## Решение

**Rationale:** Интент продавца коммерческий, но SERP тянет в staging. Без Refine страница либо соврёт чужой услугой, либо станет клоном `#28`/`integrales`. Refine оставляет только obra и критерий «что увидит покупатель».

- [ ] `validationOutcome` + `validatedAt` в registry — Foundation
- [x] Смета slug: без смены
- [ ] Можно писать спеку — после подтверждения волны
