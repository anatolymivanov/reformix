# Product — Insonorización de viviendas: ruido de vecinos, pisadas y calle

**productId:** `insonorizacion-viviendas` (immutable; = tracking)  
**slug:** `insonorizacion-viviendas` → `https://www.reformix.barcelona/insonorizacion-viviendas/`  
**scopeId:** `insonorizacion-viviendas` → `/alcance-proyecto/insonorizacion-viviendas/` (`noindex`)  
**# в смете:** `#25`  
**Тип:** `problema`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/insonorizacion-viviendas.md`](../validation/insonorizacion-viviendas.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Insonorización de viviendas: ruido de vecinos, pisadas y calle |
| Title | Insonorización de viviendas en Barcelona y Vallès |
| Meta | Vemos por dónde entra el ruido y actuamos en pared, techo o ventanas. Vecinos, pisadas y calle. Barcelona y Vallès. |
| Primary intent (1 фраза) | Bajar el ruido de vecinos, pisadas y calle en la vivienda |
| Не путать с | leaf `/aislamiento-termico-acustico` (sistema térmico + acústico + SATE, facturas); `#27` Merge — dormitorio es sección, no URL |

Hero (черновик): El ruido llega por la medianera, por el techo o por la ventana. Miramos el camino y proponemos trasdosado, techo o carpintería. El límite es realista: se baja el ruido que entra por ese punto.

Запрещено: *silencio total*, *medición de laboratorio*, *certificado acústico normativo*, *SATE*, *ahorro en facturas*, *locales*, URL aparte de dormitorio.

## Scope страницы

Чем URL **не** является:

1. ≠ leaf de aislamiento térmico / SATE / certificado energético.
2. ≠ insonorizar un local o una oficina.
3. ≠ URL propia de dormitorio (`#27` Merge). El descanso se trata como estancia dentro de esta vivienda.

**Incluye (según el caso):** visita y lectura del camino del ruido; trasdosado de la pared que molesta; falso techo si las pisadas vienen de arriba; ventanas si el ruido es de calle; remates de carpintería.

**No incluye por defecto:** SATE; medición en laboratorio; obra en el piso del vecino; promesa de anular todos los ruidos de la finca.

**Eligibility / ограничения:**

- Hace falta identificar el camino: medianera, techo, ventana, o varios.
- Pisadas: el techo de tu piso ayuda; no sustituye actuar en el suelo de arriba, que no es tu obra.
- Ruido de calle: la ventana y el cajón de persiana suelen mandar; un trasdosado solo no cierra ese camino.
- Comunidad: cambiar ventanas a fachada puede pedir el mismo criterio de huecos; no prometemos el acuerdo sin ver el caso.
- Sin ensayo de laboratorio en esta oferta.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | `aislamiento-termico-acustico` |
| `relatedServices` | `aislamiento-termico-acustico`, `pladur`, `ventanas`, `carpinteria` |
| `relatedProducts` | `instalacion-falsos-techos` |
| `relatedGroups` / `primaryGroup` | `acustica` / `acustica` |

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** |
| Fallback evidence | oficios de aislamiento, pladur, ventanas y carpintería; process camino → sistema → remate; presupuesto cerrado y garantía por escrito |

0 tagged. Sin teaser. Credentials `[]`.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | все city-slug покрытия (акцент city-hub; блок только `live`, превью `next dev`) |
| Relevant-контекст | pisos con medianera fina; último o intermedio con pisadas; fachada a calle. Sin geo×product |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | JSON-LD `Inicio → Soluciones → Problemas del hogar → H1` |
| Ссылка «вверх» | `/aislamiento-termico-acustico` — *¿Buscas aislamiento térmico o SATE?* |
| `#27` | sección «si el problema es el descanso», sin URL |
| Contact | `productId=insonorizacion-viviendas`; `service=aislamiento-termico-acustico`; `relatedServices[]` |
| Alcance | live вместе с product; keyed by `scopeId`. Опросник `live`, Questions `approved` |
| Leaf | sistema; product = ruido |

Воронка: Hero → Trust → About → pains (vecinos, pisadas, calle, dormir) → offer (pared, techo, ventanas) → fit → benefits → 6 pasos → FAQ 6 → CTA.

FAQ: camino del ruido, pisadas, calle, dormitorio, laboratorio/límite, comunidad/ventanas.

## Чеклист страницы

- [x] Уникальные title / H1 / meta
- [x] Scope + границы
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ
- [x] Связи в UI (copy; ruta no)
- [x] Evidence fallback; 0 tagged
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/insonorizacion-viviendas.md`](../../alcance-proyecto/insonorizacion-viviendas.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `insonorizacion-viviendas`. `service` = `aislamiento-termico-acustico`.
