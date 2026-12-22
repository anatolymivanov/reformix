# Product — Cambiar la encimera de la cocina

**productId:** `instalacion-encimeras` (immutable; = tracking)  
**slug:** `instalacion-encimeras` → `https://www.reformix.barcelona/instalacion-encimeras/`  
**scopeId:** `instalacion-encimeras` → `/alcance-proyecto/instalacion-encimeras/` (`noindex`)  
**# в смете:** `#14`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md).  
Validation: [`validation/instalacion-encimeras.md`](../validation/instalacion-encimeras.md) → **Refine** (2026-12-21).  
Registry не меняем.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Cambiar la encimera de la cocina |
| Title | Cambiar la encimera de la cocina en Barcelona y Vallès |
| Meta | Medimos, retiramos e instalamos la encimera, con fregadero y sellado. Los muebles se quedan si están sanos. Barcelona y Vallès. |
| Primary intent (1 фраза) | Medir, retirar e instalar encimera de cocina |
| Не путать с | renovar frentes y muebles → `#7`; reforma de cocina → `/reformas-cocinas`; marmolería o taller waterjet propio; showroom |

Hero (черновик): La encimera se mide sobre los muebles que se quedan. Retiramos la vieja, colocamos la nueva y sellamos fregadero y encuentros. El corte de piedra lo hace el proveedor.

Запрещено: *nuestro taller*, *waterjet propio*, *showroom de mármol*, cocina completa como оффер.

## Scope страницы

Чем URL **не** является:

1. ≠ renovación sin obra más amplia (`#7`: frentes + muebles + encimera).
2. ≠ reforma de cocina (`/reformas-cocinas`).
3. ≠ marmolería / exposición de materiales.

**Incluye:** medición; retirada de encimera; colocación; huecos de fregadero y placa; sellado; ajuste de copete si entra.

**No incluye:** cambiar muebles salvo lo que pida el apoyo; mover tomas; fabricar la losa en taller Reformix.

**Eligibility / ограничения:**

- Muebles capaces de soportar la nueva encimera. Bajos podridos → visita; puede pasar a `#7`.
- Tomas se quedan. Si hay que mover fregadero → no es solo encimera.
- Material: lo aporta el pedido al proveedor; Reformix mide e instala.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | `reformas-cocinas` |
| `relatedServices` | `reformas-cocinas`, `montaje-muebles-cocinas` |
| `relatedProducts` | `renovacion-cocina-sin-obra` |
| `relatedGroups` / `primaryGroup` | `cocina` / `cocina` |

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos ahora | **0** |
| Fallback evidence | medición e instalación; presupuesto cerrado |

Fichas de cocina published incluyen encimera dentro de reforma o montaje IKEA — no alcance único. No teaser.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | encimeras hinchadas junto al fregadero; muebles que aún sirven |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/reformas-cocinas` — *¿Hay que reformar la cocina entera?* |
| Развилки (текст) | frentes + encimera `#7`; reforma de cocina leaf. Sin href a products no `live` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=instalacion-encimeras`; `service=reformas-cocinas`; `relatedServices[]` — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |

Шаблон: `ProductLandingTemplate`. Copy: `lib/product-landings/copy-instalacion-encimeras.ts` (aún no cableado).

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

Вопросы: [`docs/alcance-proyecto/instalacion-encimeras.md`](../../alcance-proyecto/instalacion-encimeras.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `instalacion-encimeras`. `service` = `reformas-cocinas`.
