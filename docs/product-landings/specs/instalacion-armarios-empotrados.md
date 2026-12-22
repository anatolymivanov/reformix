# Product — Armarios empotrados a medida

**productId:** `instalacion-armarios-empotrados` (immutable; = tracking)  
**slug:** `instalacion-armarios-empotrados` → `https://www.reformix.barcelona/instalacion-armarios-empotrados/`  
**scopeId:** `instalacion-armarios-empotrados` → `/alcance-proyecto/instalacion-armarios-empotrados/` (`noindex`)  
**# в смете:** `#12`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md).  
Validation: [`validation/instalacion-armarios-empotrados.md`](../validation/instalacion-armarios-empotrados.md) → **Refine** (2026-12-21).  
Registry не меняем.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Armarios empotrados a medida |
| Title | Armarios empotrados a medida en Barcelona y Vallès |
| Meta | Medimos el hueco y montamos armarios empotrados a medida: frentes, interiores y remates. El kit de tienda se monta en otro servicio. Barcelona y Vallès. |
| Primary intent (1 фраза) | Armarios empotrados a medida |
| Не путать с | kit IKEA Pax → `/montaje-muebles-cocinas`; oficio carpintería → `/carpinteria`; reforma de habitación; fábrica o showroom propio |

Hero (черновик): El armario nace del hueco real: alto, fondo y rincón. Frentes e interiores se piden a esas medidas. Un kit de catálogo no es este trabajo.

Запрещено: *taller propio*, *fábrica*, *showroom*, *10 años de fábrica*, kit IKEA como oferta de esta URL.

## Scope страницы

Чем URL **не** является:

1. ≠ montaje de kit de tienda (`/montaje-muebles-cocinas`).
2. ≠ oficio carpintería completo (`/carpinteria`).
3. ≠ reforma de dormitorio (`/reformas-habitaciones`).

**Incluye:** medir hueco; definir frentes (abatibles o correderos) e interiores (baldas, barras, cajones); montaje y remates al techo y laterales; ajuste a rodapié y suelo.

**No incluye:** fabricación en fábrica propia; vestidor como obra de tabiques; pintar toda la habitación salvo remate.

**Eligibility / ограничения:**

- Hueco firme. Humedad en pared de fondo → visita.
- Kit ya comprado → montaje, no a medida.
- Si hay que abrir tabique o mover puerta → más que el armario.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | `carpinteria` |
| `relatedServices` | `carpinteria`, `montaje-muebles-cocinas` |
| `relatedProducts` | `instalacion-puertas-interiores` |
| `relatedGroups` / `primaryGroup` | — / — |

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** |
| Fallback evidence | medición + montaje; presupuesto cerrado |

Ninguna ficha published es armario empotrado a medida como alcance único. No teaser.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | dormitorios de piso con hueco irregular; falta de almacenaje |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/carpinteria` — *¿Buscas más carpintería que el armario?* |
| Развилки | kit → `/montaje-muebles-cocinas` (leaf live, footer del fit). Reforma de habitación: texto, sin URL de product |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=instalacion-armarios-empotrados`; `service=carpinteria`; `relatedServices[]` — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |

Шаблон: `ProductLandingTemplate`. Copy: `lib/product-landings/copy-instalacion-armarios-empotrados.ts` (aún no cableado).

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

Вопросы: [`docs/alcance-proyecto/instalacion-armarios-empotrados.md`](../../alcance-proyecto/instalacion-armarios-empotrados.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `instalacion-armarios-empotrados`. `service` = `carpinteria`.
