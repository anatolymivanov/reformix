# Intent validation — `reformas-antes-de-entrar`

**productId:** `reformas-antes-de-entrar` (immutable)  
**slug (кандидат):** `reformas-antes-de-entrar`  
**# в смете:** `#31`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / high-risk  
**Исход:** `Merge`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.  
Роль артефакта: **почему нужна страница** — не полный копирайт (§5.11).

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *reforma antes de entrar a vivir*, *reformar piso recién comprado*, *reforma antes de mudarse* |
| Secondary queries | *llave en mano*, *reforma integral de piso* — тот же путь покупки |
| Existing URL overlap | `/reformas-integrales` testimonial: «piso listo para entrar a vivir». `/reformas-integrales-pisos`: plazos, llave en mano, entrega. `#28` закрывает лёгкий случай «успеть до переезда без integral» |
| Unique commercial value | Срок до заселения и порядок работ — **процесс** integral или `#28`, не другой состав работ и не другие критерии выбора подрядчика |
| Delivery readiness | Совпадает с integrales или с `#28`. Новой компетенции нет |
| SERP evidence | Запрос *reforma antes de entrar a vivir Barcelona* отдаёт integral / llave en mano: BAMPE360, GRIG, Arcada, TrueHomeBuild, Expobrill («pisos recién comprados que necesitan reforma antes de entrar»). Отдельных коммерческих URL «antes de entrar» нет — формулировка сидит внутри reforma de piso |
| Competitor coverage | Покупка + obra до mudanza = стандартный сценарий integrales. Выносить его в Situaciones = второй URL на тот же заказ |

Порог частотности **не** требуется.

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | weak | Поисковик и рынок отвечают integral-страницами |
| 2 | Границы с соседями и leaf ясны? | no | Пересечение с `/reformas-integrales-pisos` и `#28` |
| 3 | Самостоятельная ценность ≠ секция родителя? | no | Календарь и последовательность — блоки leaf / `#28` |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes | Но это delivery соседей, не свой продукт |
| 5 | Конфликт **slug** с leaf / другим product / хабом? | no | Slug свободен; URL не публикуем |

## Если Merge

| Поле | Значение |
|------|----------|
| `mergedInto` | `reformas-integrales-pisos` |
| Что переносится | На leaf pisos: блок «compré y quiero entrar en fecha» (plazos, orden de gremios, no vivir en obra). Лёгкий объём без integral → ссылка на `#28` `puesta-a-punto-viviendas`, не отдельный situation-URL. Хаб `/situaciones/` эту гипотезу не показывает |

`status` в registry → `merge`. Парный alcance `#31` не создаём.

## Решение

**Rationale:** PLAN требовал разные офферы, не разные H1. У `#31` другой ярлык той же работы: купил — сделал — въехал. Рынок закрывает это integral; лёгкий хвост закрывает `#28`. Отдельная страница каннибализирует главный leaf pisos.

- [ ] `validationOutcome` + `validatedAt` (+ `mergedInto`) в registry — Foundation
- [x] Смета: `#31` = Merge; SEO products −1; alcance −1
- [ ] Можно писать спеку — **нет** (Merge)
