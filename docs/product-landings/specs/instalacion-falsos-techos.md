# Product — Instalación de falsos techos

**productId:** `instalacion-falsos-techos` (immutable; = tracking)  
**slug:** `instalacion-falsos-techos` → `https://www.reformix.barcelona/instalacion-falsos-techos/`  
**scopeId:** `instalacion-falsos-techos` → `/alcance-proyecto/instalacion-falsos-techos/` (`noindex`)  
**# в смете:** `#17`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md).  
Validation: [`validation/instalacion-falsos-techos.md`](../validation/instalacion-falsos-techos.md) → **Refine** (2026-12-21).  
Registry не меняем.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Instalación de falsos techos |
| Title | Instalación de falsos techos en Barcelona y Vallès |
| Meta | Instalamos falso techo de pladur: estructura, placas, juntas y registro si hace falta. El oficio de pladur completo sigue en su página. Barcelona y Vallès. |
| Primary intent (1 фраза) | Instalar falso techo |
| Не путать с | oficio pladur completo → `/pladur`; tabique → `#18`; insonorización como oferta principal → `#25`; techo tras filtración → product problemas |

Hero (черновик): Bajamos un techo nuevo para tapar instalaciones, ganar un plano liso o preparar luz. El pedido es el techo, no un tabique ni un aislamiento acústico de toda la casa.

Запрещено: копировать H1 leaf «Pladur y Falsos Techos»; vender insonorización como главный оффер.

## Scope страницы

Чем URL **не** является:

1. ≠ oficio `/pladur` (tabiques + techos + trasdosados).
2. ≠ dividir espacios (`#18`).
3. ≠ insonorización (`#25`) ni reparación de techo tras filtración (`#26`).

**Incluye:** estructura; placas; juntas y lijado; trampilla si hay registro; foseado o cortinero si entra; puntos de luz en coordinación con el techo.

**No incluye:** tabique nuevo; aislamiento acústico como producto; pintar toda la casa salvo el techo si se pide.

**Eligibility / ограничения:**

- Altura libre: bajar el techo tiene que dejar uso. Visita si el piso ya es bajo.
- Humedad o filtración activa → no cerrar el techo encima.
- Si el pedido es una pared nueva → `#18`.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `single-service` |
| `primaryService?` | `pladur` |
| `relatedServices` | `pladur` |
| `relatedProducts` | `division-espacios-pladur`, `insonorizacion-viviendas` |
| `relatedGroups` / `primaryGroup` | `pladur` / `pladur` |

`electricidad` не в registry — не добавлять «на всякий случай»; luz se menciona en copy como coordinación, не как leaf extra.

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** |
| Fallback evidence | oficio pladur; process; presupuesto cerrado |

Techos de pladur aparecen dentro de reformas de baño o cocina IKEA published — no alcance único de falso techo de vivienda. `papel-pintado-piso-sant-gervasi-barcelona` menciona pladur alisado — no es este product. No teaser.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | techos con instalaciones a la vista; pisos que quieren plano liso y luz |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/pladur` — *¿Buscas pladur más allá del techo?* |
| Развилки (текст) | tabique `#18`; insonorización `#25`. Sin href a products no `live` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=instalacion-falsos-techos`; `service=pladur`; `relatedServices[]` — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |
| Leaf `/pladur` | пока product не открывается: leaf cierra el pedido. Cuando URL exista: *¿Solo el falso techo?* → este URL |

Шаблон: `ProductLandingTemplate`. Copy: `lib/product-landings/copy-instalacion-falsos-techos.ts` (aún no cableado).

Воронка UI: Hero → Trust → About → pains → offer → fit → benefits → process 6 → FAQ → CTA. Sin testimonials ni teaser: 0 tagged.

## Чеклист страницы

- [x] Title / H1 / meta
- [x] Scope + границы
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ
- [x] Связи в UI
- [x] Evidence (0 tagged)
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/instalacion-falsos-techos.md`](../../alcance-proyecto/instalacion-falsos-techos.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `instalacion-falsos-techos`. `service` = `pladur`.
