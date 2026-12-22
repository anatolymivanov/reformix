# Product — Rehabilitación de fachada de vivienda o casa

**productId:** `rehabilitacion-fachadas` (immutable; = tracking)  
**slug:** `rehabilitacion-fachadas` → `https://www.reformix.barcelona/rehabilitacion-fachadas/`  
**scopeId:** `rehabilitacion-fachadas` → `/alcance-proyecto/rehabilitacion-fachadas/` (`noindex`)  
**# в смете:** `#11`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md).  
Validation: [`validation/rehabilitacion-fachadas.md`](../validation/rehabilitacion-fachadas.md) → **Refine** (2026-12-21).  
Registry не меняем.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Rehabilitación de fachada de vivienda o casa |
| Title | Rehabilitar fachada de casa en Barcelona y Vallès |
| Meta | Rehabilitamos fachada, patio o paramento de una casa: saneado, grietas y acabado. El pedido es la vivienda, no el edificio de la comunidad. Barcelona y Vallès. |
| Primary intent (1 фраза) | Rehabilitar fachada de vivienda, casa o patio |
| Не путать с | rehabilitación integral de la casa → `/rehabilitacion-casas`; edificio / ITE / andamio de comunidad; terraza `#16` merge → leaf terrazas; subvenciones Next Generation |

Hero (черновик): Saneamos desconchados, cerramos grietas y dejamos el paramento de la casa o del patio listo. El alcance es la vivienda, con acceso real, no una fachada de bloque.

Запрещено: ITE, trabajos verticales, mantenimiento de comunidades, Next Generation, presentarse como arquitecto, andamio de edificio como oferta.

## Scope страницы

Чем URL **не** является:

1. ≠ rehabilitación integral de casa (`/rehabilitacion-casas`: cubiertas, estructura, interiores).
2. ≠ rehabilitación de fachada de edificio / comunidad / ITE.
3. ≠ renovar terraza o balcón como estancia (leaf terrazas).

**Incluye (según el caso):** saneado de pintura y mortero sueltos; reparación de grietas y desconchados; malla o alisado; pintura o revestimiento de fachada de casa o patio; zócalo si entra; humedad de fachada de vivienda cuando el origen está en ese paramento.

**No incluye:** ITE; andamio de fachada alta de comunidad; trabajos verticales; proyecto de arquitecto; ayudas públicas.

**Eligibility / ограничения:**

- Escala: casa, patio, fachada baja o de vivienda unifamiliar. Edificio entero → fuera de este URL.
- Cosmética (pintura sobre soporte sano) vs saneado profundo: se decide en visita.
- Humedad que entra por cubierta o por junta de comunidad → no cerrar como «pintar la fachada».
- Acceso: patio y fachada baja no se presupuestan como fachada alta.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | `rehabilitacion-casas` |
| `relatedServices` | `rehabilitacion-casas`, `albanileria` |
| `relatedProducts` | — |
| `relatedGroups` / `primaryGroup` | — / — |

## Proof

Preflight `#11` · 2026-12-21. Banco: 13 published. Registry `projectTags`: `[]` — este paquete no etiqueta.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** (teaser запрещён, пока registry не тегирует) |
| Fallback evidence | oficios rehabilitación casas + albañilería; process; presupuesto cerrado |

Fichas published cercanas (не teaser, пока 0 tagged). Candidatas a tag futuro, no evidence de esta página:

| Proyecto | Nota |
|----------|------|
| `rehabilitacion-fachada-montmar-castelldefels` | patio / fachada de casa; escala de vivienda |
| `rehabilitacion-fachada-castelldefels-casa-familiar` | casa familiar; saneado, malla, pintura rugosa |

Не тегировать como `#11`:

| Proyecto | Почему |
|----------|--------|
| `alicatado-exterior-patron-ceramico-montmar-castelldefels` | alicatado de patio, no rehabilitación de fachada |
| `alicatado-exterior-escaleras-montmar-castelldefels` | escaleras exteriores |
| `actualizacion-valla-montmar-castelldefels` | valla |
| `pavimentacion-aparcamiento-montmar-castelldefels` | pavimento |

UI: no teaser con 0 tagged. Credentials `[]`.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | house-heavy city-slug (17 городов; блок только `live`, превью `next dev`) |
| Relevant-контекст | casas y patios; desconchados; humedad de paramento de vivienda. Sin geo×product. Copy: Barcelona y Vallès Occidental |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/rehabilitacion-casas` — *¿La casa pide una rehabilitación integral?* |
| Развилки (текст) | casa entera → leaf; terraza → leaf terrazas; edificio / comunidad fuera de este URL. Leaf `/rehabilitacion-casas`: когда URL рендерится — *¿Hay que rehabilitar solo la fachada o el patio?* → этот URL |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=rehabilitacion-fachadas`; `service=rehabilitacion-casas`; `relatedServices[]` — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |

Шаблон: `ProductLandingTemplate`. Copy: `lib/product-landings/copy-rehabilitacion-fachadas.ts` (aún no cableado).

Воронка UI: Hero → Trust → About → pains → offer → fit → benefits → process 6 → FAQ → CTA. Sin testimonials ni teaser: 0 tagged.

## Чеклист страницы

- [x] Title / H1 / meta
- [x] Scope + границы
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ
- [x] Связи в UI
- [x] Evidence (0 tagged; fichas cercanas documentadas)
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/rehabilitacion-fachadas.md`](../../alcance-proyecto/rehabilitacion-fachadas.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `rehabilitacion-fachadas`. `service` = `rehabilitacion-casas`.
