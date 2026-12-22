# Intent validation — `puesta-a-punto-viviendas`

**productId:** `puesta-a-punto-viviendas` (immutable)  
**slug (кандидат):** `puesta-a-punto-viviendas`  
**# в смете:** `#28`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / high-risk  
**Исход:** `Separate`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.  
Роль артефакта: **почему нужна страница** — не полный копирайт (§5.11).

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *puesta a punto de pisos / viviendas*, *reforma ligera*, *actualizar piso sin integral* |
| Secondary queries | *pintar y arreglar piso*; хвосты *para entrar / alquilar / entregar* — **чужие** ситуации `#31`/`#32`/`#35`, на этой странице не обещать как главный оффер |
| Existing URL overlap | `/reformas-integrales-pisos` и `/reformas-integrales` = redistribución, instalaciones, llave en mano. Leaf pintura / suelos / carpintería закрывают куски, не координацию нескольких дефектов. Сейчас нет URL «без integral» |
| Unique commercial value | Накопленные дефекты и локальные улучшения **без** смены распределения и без полной замены instalaciones. Критерий: что чинить сейчас, что не трогать |
| Delivery readiness | `pintura-interior`, `alicatado`, `carpinteria`, `fontaneria`, `electricidad`, `montaje-muebles-cocinas`; suelos — через `#8`/`#9` когда они live. Не handyman 290 € и не limpieza como producto |
| SERP evidence | Barcelona: отдельные коммерческие URL — `movipiso.com/reformas/` (*Puesta a punto de pisos*), `casafix.online` (*preparación de pisos*), таблицы Expobrill (puesta a punto vs parcial vs integral). Tairu/home staging — другой рынок, не obra Reformix |
| Competitor coverage | Оффер живой, но часто сползает в limpieza / entre inquilinos / staging. Reformix держит **obra ligera coordinada**, не facility-пакет |

Соседи high-risk: `#31` Merge; `#32`/`#33` Refine — только если не копируют эту puesta a punto.

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | yes | *Puesta a punto* ≠ *reforma integral* |
| 2 | Границы с соседями и leaf ясны? | yes | Sin redistribución; `#32` = экономика аренды; `#33` = objeciones de venta; `#35` = fin de contrato |
| 3 | Самостоятельная ценность ≠ секция родителя? | yes | Integrales не должны размываться « también hacemos puesta a punto» как единственный вход |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes | Multi: pintura + oficios puntuales |
| 5 | Конфликт **slug** с leaf / другим product / хабом? | no | Свободен |

## Решение

**Rationale:** Есть свой коммерческий кластер и дыра на текущем сайте: между leaf-услугой и integral нет входа «починить накопившееся». Страница нужна, если scope жёстко лёгкий и не забирает alquiler/venta/antes de entrar.

- [ ] `validationOutcome` + `validatedAt` в registry — Foundation
- [x] Смета slug: без смены
- [ ] Можно писать спеку — после подтверждения волны
