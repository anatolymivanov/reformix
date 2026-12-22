# Product — Reforma para vender: quitar objeciones sin disparar el presupuesto

**productId:** `reformas-viviendas-para-vender` (immutable; = tracking)  
**slug:** `reformas-viviendas-para-vender` → `https://www.reformix.barcelona/reformas-viviendas-para-vender/`  
**scopeId:** `reformas-viviendas-para-vender` → `/alcance-proyecto/reformas-viviendas-para-vender/` (`noindex`)  
**# в смете:** `#33`  
**Тип:** `situacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/reformas-viviendas-para-vender.md`](../validation/reformas-viviendas-para-vender.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Reforma para vender: quitar objeciones sin disparar el presupuesto |
| Title | Reforma para vender piso en Barcelona y Vallès |
| Meta | Arreglamos lo que frena la visita: baño, cocina, pintura, suelos y carpintería. Obra para vender, sin staging. Barcelona y Vallès. |
| Primary intent (1 фраза) | Reformar para vender: quitar objeciones sin disparar presupuesto |
| Не путать с | home staging / fotografía / tasación; puesta a punto ligera → `#28`; reforma para alquilar → `#32`; integral de gusto propio → `/reformas-integrales-pisos` |

Hero (черновик): Priorizamos lo que ve el comprador en la visita: manchas, baño y cocina que frenan, pintura neutra, suelos rotos y carpinterías. Obra acotada al presupuesto de venta, no una reforma para quedarte.

Запрещено в title / H1 / FAQ / trust: *home staging*, *puesta en escena*, *fotografía*; *tasación*; *agencia*; *revalorización garantizada*; *precio de venta*; *se vende más caro*; precios de obra; *en 24h*. Если хватает лёгкого объёма — граница с `#28` текстом, без product URL.

## Scope страницы

Чем URL **не** является:

1. ≠ home staging, decoración de fotos ni servicio de agencia.
2. ≠ puesta a punto ligera (`#28`), si bastan pintura y remates menores.
3. ≠ reforma para alquilar (`#32`): aquí el criterio es la visita de compra, no el desgaste del inquilino.
4. ≠ reforma integral para vivir con gusto personal.

**Incluye (según el caso):** humedades visibles (reparación de lo que se ve; causa exterior — leaf impermeabilizaciones, no esta página como diagnóstico); baño o cocina que frenan la visita (puntual); pintura neutra; suelos rotos; carpinterías (puertas, armarios visibles). Criterio: objeción del comprador vs presupuesto y plazo hasta anunciar.

**No incluye por defecto:** staging; reportaje fotográfico; tasación; promesa de precio de venta; redistribución por gusto; paquete `#28` si el volumen es ligero.

**Eligibility / ограничения:**

- Hace falta visita o fotos claras de lo que verá el comprador.
- Si el volumen es solo pintura y pequeños remates → `#28` o leaf `/pintura-interior`.
- Si el vendedor quiere reformar para vivir después, el criterio deja de ser esta página.
- Humedad: hay que ver si es mancha superficial o filtración; no tapar a ciegas.
- No prometemos que la vivienda se venda ni un precio. No damos tasación.
- Comunidad: obra interior suele ir por comunicación; no prometemos un régimen concreto sin croquis.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | — (omit) |
| `relatedServices` | `pintura-interior`, `alicatado`, `reformas-banos`, `reformas-cocinas`, `carpinteria` |
| `relatedProducts` | `puesta-a-punto-viviendas`, `reformas-pisos-para-alquilar` |
| `relatedGroups` / `primaryGroup` | `[]` / — |

На странице блок «Oficios que intervienen» берёт labels из этих leaf. Suelos — cuando los products de suelos estén live.

## Proof

Preflight `#33` / columna Situaciones · 2026-12-21.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` en registry; no hay tag de este product |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficios из `relatedServices`; process + alcance cerrado; presupuesto cerrado y garantía por escrito |

Банк: 13 published. Не тегировать:

| Proyecto | Почему не `#33` |
|----------|-----------------|
| `reforma-integral-piso-vilanova-i-la-geltru` | integral; sin relato de venta |
| `reforma-basica-piso-ca-n-aurell-terrassa` | reforma para uso; no tag de venta |
| `papel-pintado-piso-sant-gervasi-barcelona` | un oficio; puede leerse como staging |
| `reforma-bano-economica-vallcarca-barcelona` | solo baño |
| `reforma-cocina-ikea-cornella-de-llobregat` | solo cocina |

UI: не рендерить «Nuestros proyectos» / пустую галерею. Teaser только когда ≥2 ficha de obra para quitar objeciones de venta (не staging).

Credentials в registry: `[]`.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | все city-slug покрытия (акцент city-hub; блок только `live`, превью `next dev`) |
| Relevant-контекст | pisos que se anuncian con baño o cocina anticuados; manchas visibles; pintura oscura. Sin páginas `/zonas/{city}/reformas-viviendas-para-vender` |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Según tu situación → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/pintura-interior` — *¿Basta con pintar para la visita?* |
| Развилки (текст + ссылка, если цель `live`) | `#28` / `#32` — текст границы без URL. Baño o cocina que frenan → leaf live |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=reformas-viviendas-para-vender`; `service` omit; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Опросник `live`, Questions `approved` |
| Leaf pintura / baños / cocinas | пока product не открывается: leaf закрывает el oficio. Cuando URL рендерится: pregunta «para vender» → este URL |

Шаблон: `ProductLandingTemplate`. Без секции `Áreas de Servicio`.

Воронка UI:

1. Hero: quitar objeciones sin disparar presupuesto + CTA + ссылка на pintura
2. Trust: prioridad de visita, alcance vs presupuesto, plazo hasta anunciar, precio cerrado
3. About Reformix desde Sabadell
4. Боли: manchas, baño/cocina que frenan, suelos rotos, tentación de reformar de más
5. Оффер: lo que ve el comprador, baño y cocina puntuales, pintura y carpintería
6. Fit: reforma para vender vs puesta a punto vs alquiler / staging
7. Beneficios для продавца (sin precio de venta)
8. Proceso в 6 шагов
9. FAQ своего scope
10. CTA закрытия

Без testimonials и без teaser: 0 tagged. FAQ может быть 6. Sin home staging.

Copy: `lib/product-landings/copy-reformas-viviendas-para-vender.ts`. Primary CTA: *Pide Presupuesto Ahora*. Botón CTA: *Solicita tu Presupuesto Gratuito*. Secondary solo a URL leaf/category live.

## Чеклист страницы

- [x] Уникальные title / H1 / meta (черновик в этой спеке; H1 = Refine)
- [x] Scope + границы (кратко)
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope (5–6)
- [x] Связи в UI (описаны; wiring copy / rutas — fuera de este paquete)
- [x] Evidence по proof-правилу (fallback; 0 tagged)
- [x] Без цен; без invented proyectos; sin staging ni promesa de revalorización
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/reformas-viviendas-para-vender.md`](../../alcance-proyecto/reformas-viviendas-para-vender.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `reformas-viviendas-para-vender`. Contact / alcance / GA4 несут `productId`; `service` omit, пока нет `primaryService`.
