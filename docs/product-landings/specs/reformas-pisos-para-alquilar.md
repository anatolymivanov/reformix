# Product — Reforma de piso para alquilar: resistente, alquilable, sin parar de más

**productId:** `reformas-pisos-para-alquilar` (immutable; = tracking)  
**slug:** `reformas-pisos-para-alquilar` → `https://www.reformix.barcelona/reformas-pisos-para-alquilar/`  
**scopeId:** `reformas-pisos-para-alquilar` → `/alcance-proyecto/reformas-pisos-para-alquilar/` (`noindex`)  
**# в смете:** `#32`  
**Тип:** `situacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/reformas-pisos-para-alquilar.md`](../validation/reformas-pisos-para-alquilar.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Reforma de piso para alquilar: resistente, alquilable, sin parar de más |
| Title | Reforma de piso para alquilar en Barcelona y Vallès |
| Meta | Reformamos el piso para alquilar con suelos lavables, baño y cocina reparables e instalaciones habitables. Menos tiempo parado. Barcelona y Vallès. |
| Primary intent (1 фраза) | Reformar piso para alquilar: resistente y alquilable |
| Не путать с | puesta a punto genérica → `#28`; desperfectos al entregar llaves → `#35`; objeciones de venta → `#33`; integral «para vivir» → `/reformas-integrales-pisos` |

Hero (черновик): Elegimos acabados que aguantan el uso de inquilinos y acotamos la obra para que el piso no esté parado de más. Baño, cocina, suelos e instalaciones mínimas habitables.

Запрещено в title / H1 / FAQ / trust: *rentabilidad*, *se amortiza*, *ocupación garantizada*; *gestión de alquiler*; *captación de inquilinos*; *home staging*; *cédula concedida*; precios; *en 24h*. Habitabilidad / cédula — eligibility, без юридических гарантий.

## Scope страницы

Чем URL **не** является:

1. ≠ puesta a punto cosmética (`#28`): aquí el criterio es desgaste de alquiler y tiempo hasta poder alquilar.
2. ≠ reparación corta antes de devolver un piso (`#35`).
3. ≠ reforma para vender (`#33`) ni integral «como yo viviría».
4. ≠ administración de fincas, captación ni gestión del contrato de alquiler.

**Incluye (según el caso):** alcance parcial o integral **под аренду**: suelos lavables; baño y cocina reparables; pintura resistente; electricidad y fontanería mínimas habitables; alicatado de zonas húmedas. Calendario hasta dejar el piso alquilable.

**No incluye por defecto:** buscar inquilino; tasar renta; home staging; promesa de rentabilidad; trámite de cédula como servicio jurídico; limpieza como producto.

**Eligibility / ограничения:**

- Hace falta visita: estado de instalaciones, humedad y qué aguanta un uso de alquiler.
- Si el piso solo pide pintura y remates menores → `#28`, no este product.
- Si el encargo es tapar desperfectos para entregar llaves al arrendador → `#35`.
- Cédula de habitabilidad / certificado energético: se mencionan como requisito posible del alquiler; **no** garantizamos concesión ni plazo administrativo.
- Humedad o instalaciones al límite → visita; no cerrar precio a ciegas.
- Comunidad: obra interior suele ir por comunicación; no prometemos un régimen concreto sin croquis.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | `reformas-integrales-pisos` |
| `relatedServices` | `reformas-integrales-pisos`, `reformas-cocinas`, `reformas-banos`, `pintura-interior`, `electricidad`, `fontaneria`, `alicatado` |
| `relatedProducts` | `puesta-a-punto-viviendas`, `reformas-viviendas-para-vender`, `reparacion-desperfectos-fin-alquiler` |
| `relatedGroups` / `primaryGroup` | `[]` / — |

На странице блок «Oficios que intervienen» берёт labels из этих leaf.

## Proof

Preflight `#32` / columna Situaciones · 2026-12-21.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` en registry; no hay tag de este product |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficios из `relatedServices`; process + alcance cerrado; presupuesto cerrado y garantía por escrito |

Банк: 13 published. Не тегировать:

| Proyecto | Почему не `#32` |
|----------|-----------------|
| `reforma-integral-piso-vilanova-i-la-geltru` | integral para vivir; sin criterio de alquiler |
| `reforma-basica-piso-ca-n-aurell-terrassa` | reforma básica de piso; no está tagueada como alquiler |
| `reforma-bano-economica-creu-de-barbera-sabadell` | solo baño |
| `reforma-cocina-ikea-cornella-de-llobregat` | solo cocina |
| `montaje-cocina-ikea-horta-guinardo-barcelona` | montaje, no reforma para alquilar |

UI: не рендерить «Nuestros proyectos» / пустую галерею. Teaser только когда ≥2 ficha con alcance de alquiler (acabados resistentes, no integral genérica).

Credentials в registry: `[]`.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | city-slug с плотной застройкой pisos (20 городов; блок только `live`, превью `next dev`) |
| Relevant-контекст | pisos de inversor; rotación de inquilinos; acabados que se lavan y se reparan. Sin páginas `/zonas/{city}/reformas-pisos-para-alquilar` |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Según tu situación → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/reformas-integrales-pisos` — *¿La reforma es para vivir en el piso?* |
| Развилки (текст + ссылка, если цель `live`) | `#28` / `#33` / `#35` — текст границы без URL. Cocina o baño solos → leaf live |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=reformas-pisos-para-alquilar`; `service=reformas-integrales-pisos`; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Опросник `live`, Questions `approved` |
| Leaf `/reformas-integrales-pisos` | пока product не открывается: leaf закрывает integral. Cuando URL рендерится: pregunta «para alquilar» → este URL |

Шаблон: `ProductLandingTemplate`. Без секции `Áreas de Servicio`.

Воронка UI:

1. Hero: resistente, alquilable, sin parar de más + CTA + ссылка на integral para vivir
2. Trust: acabados de alquiler, instalaciones habitables, calendario hasta el alta, presupuesto cerrado
3. About Reformix desde Sabadell
4. Боли: desgaste rápido, piso parado, baño/cocina que no aguantan, obra pensada para el gusto propio
5. Оффер: suelos y pintura, baño y cocina, instalaciones mínimas
6. Fit: reforma para alquilar vs puesta a punto vs venta / entrega de llaves
7. Beneficios для инвестора (sin rentabilidad)
8. Proceso в 6 шагов
9. FAQ своего scope
10. CTA закрытия

Без testimonials и без teaser: 0 tagged. FAQ может быть 6. Sin gestión de alquiler.

Copy: `lib/product-landings/copy-reformas-pisos-para-alquilar.ts`. Primary CTA: *Pide Presupuesto Ahora*. Botón CTA: *Solicita tu Presupuesto Gratuito*. Secondary solo a URL leaf/category live.

## Чеклист страницы

- [x] Уникальные title / H1 / meta (черновик в этой спеке; H1 = Refine)
- [x] Scope + границы (кратко)
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope (5–6)
- [x] Связи в UI (описаны; wiring copy / rutas — fuera de este paquete)
- [x] Evidence по proof-правилу (fallback; 0 tagged)
- [x] Без цен; без invented proyectos; sin promesa de rentabilidad
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/reformas-pisos-para-alquilar.md`](../../alcance-proyecto/reformas-pisos-para-alquilar.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `reformas-pisos-para-alquilar`. Contact / alcance / GA4 несут `productId`; `service` остаётся scalar `reformas-integrales-pisos`.
