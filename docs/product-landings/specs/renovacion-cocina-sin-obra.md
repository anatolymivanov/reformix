# Product — Renovar la cocina sin obra: frentes, muebles y encimera

**productId:** `renovacion-cocina-sin-obra` (immutable; = tracking)  
**slug:** `renovacion-cocina-sin-obra` → `https://www.reformix.barcelona/renovacion-cocina-sin-obra/`  
**scopeId:** `renovacion-cocina-sin-obra` → `/alcance-proyecto/renovacion-cocina-sin-obra/` (`noindex`)  
**# в смете:** `#7`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/renovacion-cocina-sin-obra.md`](../validation/renovacion-cocina-sin-obra.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**. Este paquete no cambia el registry.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Renovar la cocina sin obra: frentes, muebles y encimera |
| Title | Renovar la cocina sin obra en Barcelona y Vallès |
| Meta | Cambiamos frentes, muebles y encimera sin mover agua, luz ni gas. Si los bajos están sanos, la cocina sigue en el mismo sitio. Barcelona y Vallès. |
| Primary intent (1 фраза) | Renovar frentes, muebles y encimera sin obra de instalaciones |
| Не путать с | reforma integral de cocina → `/reformas-cocinas`; solo montaje de kit → `/montaje-muebles-cocinas`; solo encimera → `#14`; apertura al salón → `#19` |

Hero (черновик): La distribución y las tomas se quedan. Cambiamos puertas, cajones, cuerpos si hace falta y la encimera, sin picar paredes ni mover desagües.

Запрещено: *cocina nueva* как promesa cuando solo se cambian frentes; *sin obra* si hay que picar alicatado de toda la pared o mover puntos; taller o fábrica propia.

## Scope страницы

Чем URL **не** является:

1. ≠ reforma de cocina de `/reformas-cocinas` (demolición, instalaciones, alicatado de paredes enteras).
2. ≠ montaje de un kit ya comprado (`/montaje-muebles-cocinas`).
3. ≠ solo cambiar la encimera (`#14`) ni abrir la cocina al salón (`#19`).

**Incluye (según el caso):** retirar frentes o módulos; montar muebles nuevos o cambiar puertas y cajones; encimera y fregadero si entran en el alcance; remates, zócalos y ajuste de electrodomésticos existentes; sustituir bajos podridos sin albañilería, si el resto se queda.

**No incluye por defecto:** mover agua, luz o gas; alicatar la pared completa; tirar el tabique; catálogo de cocina de exposición.

**Eligibility / ограничения:**

- Tomas y desagües se quedan donde están. Si hay que moverlos → reforma de cocina.
- Si los bajos están podridos, se cambian módulos; sigue siendo sin albañilería mientras no se pique ni se mueva instalación.
- Encimera sola → este product no es el pedido; el alcance es más estrecho (`#14`).
- Kit IKEA/Leroy ya comprado, solo montaje → leaf montaje.
- Humedad en mueble o encimera hinchada → visita antes de cerrar.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | `reformas-cocinas` |
| `relatedServices` | `reformas-cocinas`, `montaje-muebles-cocinas` |
| `relatedProducts` | `instalacion-encimeras`, `apertura-cocinas-al-salon` |
| `relatedGroups` / `primaryGroup` | `cocina` / `cocina` |

## Proof

Preflight `#7` / group `cocina` · 2026-12-21. Banco: 13 published. `projectTags`: `[]`.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficios cocinas + montaje; process; presupuesto cerrado y garantía por escrito |

Не тегировать:

| Proyecto | Почему не `#7` |
|----------|----------------|
| `reforma-cocina-ikea-cornella-de-llobregat` | agua, desagüe, electricidad, pladur, alicatado + montaje IKEA |
| `montaje-cocina-ikea-horta-guinardo-barcelona` | montaje de kit |
| `reforma-integral-piso-vilanova-i-la-geltru` | piso integral con cocina Obramat |
| `reforma-basica-piso-ca-n-aurell-terrassa` | piso: cocina entre otras partidas |

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | все city-slug покрытия (акцент city-hub; блок только `live`, превью `next dev`) |
| Relevant-контекст | cocinas de piso con distribución usable; frentes hinchados; no querer picar. Sin geo×product |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | JSON-LD `Inicio → Soluciones → Trabajos específicos → H1` |
| Ссылка «вверх» | `/reformas-cocinas` — *¿Hay que reformar la cocina entera?* |
| Развилки (текст) | solo montaje → leaf montaje; solo encimera → `#14`; apertura → `#19`. Sin URL a products no `live` |
| Contact | `productId=renovacion-cocina-sin-obra`; `service=reformas-cocinas` |
| Alcance | no se escribe en este paquete |

Copy: `lib/product-landings/copy-renovacion-cocina-sin-obra.ts`.

## Чеклист страницы

- [x] Уникальные title / H1 / meta
- [x] Scope + границы
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope
- [x] Связи в UI (описаны)
- [x] Evidence (fallback; 0 tagged)
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/renovacion-cocina-sin-obra.md`](../../alcance-proyecto/renovacion-cocina-sin-obra.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `renovacion-cocina-sin-obra`. `service` = `reformas-cocinas`.
