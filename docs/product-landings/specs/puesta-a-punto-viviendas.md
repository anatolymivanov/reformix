# Product — Puesta a punto de viviendas

**productId:** `puesta-a-punto-viviendas` (immutable; = tracking)  
**slug:** `puesta-a-punto-viviendas` → `https://www.reformix.barcelona/puesta-a-punto-viviendas/`  
**scopeId:** `puesta-a-punto-viviendas` → `/alcance-proyecto/puesta-a-punto-viviendas/` (`noindex`)  
**# в смете:** `#28`  
**Тип:** `situacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/puesta-a-punto-viviendas.md`](../validation/puesta-a-punto-viviendas.md) → **Separate** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Puesta a punto de viviendas |
| Title | Puesta a punto de viviendas en Barcelona y Vallès |
| Meta | Arreglamos desperfectos acumulados y dejamos el piso usable sin reforma integral. Barcelona y Vallès. |
| Primary intent (1 фраза) | Poner a punto la vivienda sin reforma integral |
| Не путать с | redistribución e instalaciones completas → `/reformas-integrales-pisos`; criterio de alquiler → `#32`; objeciones de venta → `#33`; lista corta antes de entregar llaves → `#35` |

Hero (черновик): Coordinamos pintura, carpintería y arreglos puntuales para que el piso vuelva a estar usable. Sin tumbar tabiques ni renovar todas las instalaciones.

Запрещено в title / H1 / FAQ / trust: *para entrar a vivir* como oferta principal (`#31` Merge → integrales); *para alquilar / vender / entregar llaves* como oferta; *handyman* de bajo coste; *limpieza* como producto; precios; *en 24h*.

## Scope страницы

Чем URL **не** является:

1. ≠ reforma integral o redistribución de `/reformas-integrales-pisos` (tabiques, instalaciones completas, llave en mano).
2. ≠ un solo oficio leaf (`/pintura-interior`, carpintería, fontanería): aquí el valor es coordinar varios desperfectos.
3. ≠ situaciones vecinas: `#32` economía y desgaste de alquiler; `#33` objeciones de venta; `#35` desperfectos cortos antes de entregar un alquiler.

**Incluye (según el caso):** pintura de estancias; remates de alicatado; ajuste o reparación de carpintería (puertas, armarios); fontanería y electricidad puntuales; montaje o arreglo de muebles de cocina si entra en el alcance. Criterio: qué se arregla ahora y qué no se toca.

**No incluye por defecto:** cambiar distribución; renovar todas las instalaciones; limpieza como producto; catálogo de materiales; plazo SLA; trámite de ayudas.

**Eligibility / ограничения:**

- Hace falta un listado de desperfectos o una visita: no cerrar precio a ciegas sobre fotos incompletas.
- Si hay que tumbar tabiques, mover cocina o baño, o renovar instalaciones enteras → el trabajo es reforma integral.
- Un solo oficio (solo pintar, solo una puerta) → leaf correspondiente; no forzar este product.
- Humedad, juntas abiertas o duda de impermeabilización → visita; no pintar encima.
- Comunidad: obra interior ligera suele ir por comunicación; no prometemos un régimen concreto sin croquis.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | — (omit) |
| `relatedServices` | `pintura-interior`, `alicatado`, `carpinteria`, `fontaneria`, `electricidad`, `montaje-muebles-cocinas` |
| `relatedProducts` | `reformas-pisos-para-alquilar`, `reformas-viviendas-para-vender`, `reparacion-desperfectos-fin-alquiler` |
| `relatedGroups` / `primaryGroup` | `[]` / — |

На странице блок «Oficios que intervienen» берёт labels из этих leaf. Suelos — cuando `#8`/`#9` estén live; no añadir leaf «por si acaso».

## Proof

Preflight `#28` / columna Situaciones · 2026-12-21.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` en registry; no hay tag de este product |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficios из `relatedServices`; process + alcance cerrado; presupuesto cerrado y garantía por escrito |

Банк: 13 published. Не тегировать:

| Proyecto | Почему не `#28` |
|----------|-----------------|
| `reforma-basica-piso-ca-n-aurell-terrassa` | reforma de piso: instalaciones, baño, cocina, ventanas |
| `reforma-integral-piso-vilanova-i-la-geltru` | piso integral |
| `reforma-bano-economica-creu-de-barbera-sabadell` | reforma de baño |
| `reforma-bano-economica-vallcarca-barcelona` | reforma de baño |
| `papel-pintado-piso-sant-gervasi-barcelona` | un solo oficio |

UI: не рендерить «Nuestros proyectos» / пустую галерею. Teaser только когда ≥2 ficha con alcance ligero coordinado (не integral).

Credentials в registry: `[]`. Не публиковать дипломы / *instaladora autorizada* / *carnet*.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | все city-slug покрытия (акцент city-hub; блок только `live`, превью `next dev`) |
| Relevant-контекст | pisos con desperfectos acumulados; varios oficios en una sola coordinación. Sin páginas `/zonas/{city}/puesta-a-punto-viviendas` |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Según tu situación → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/reformas-integrales-pisos` — *¿La obra pide reforma integral?* |
| Развилки (текст + ссылка, если цель `live`) | `#32` / `#33` / `#35` — текст границы без URL, пока vecinos no estén `live`. Pintura sola → `/pintura-interior` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=puesta-a-punto-viviendas`; `service` omit (нет primaryService); `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. CTA из заявки product → этот опросник. Опросник `live`, Questions `approved` |
| Leaf `/pintura-interior` y `/reformas-integrales-pisos` | пока product не открывается: leaf закрывает el oficio o la integral. Cuando URL рендерится (`live`, либо draft в `next dev`): desarrollos «puesta a punto» → este URL |

Шаблон: `ProductLandingTemplate` на тех же блоках, что leaf-лендинги (`Hero`, `FeatureGrid`, `AboutSection`, FAQ, `CTA`). Без секции `Áreas de Servicio`. Не каркас «тезисы + список».

Воронка UI (канон copy — `lib/product-landings/product-copy.ts`; módulo `copy-puesta-a-punto-viviendas.ts`):

1. Hero: puesta a punto sin integral + CTA + ссылка на integral
2. Trust: alcance cerrado, oficios coordinados, plazo según visita, presupuesto cerrado
3. About Reformix desde Sabadell
4. Боли: desperfectos acumulados, cada oficio por su lado, no querer vaciar el piso, pintura que no basta
5. Оффер: listado, pintura y remates, carpintería / fontanería / electricidad puntuales
6. Fit: este product vs integral vs un solo oficio vs otra situación
7. Beneficios для посетителя
8. Proceso в 6 шагов
9. FAQ своего scope
10. CTA закрытия

Без testimonials и без teaser de proyectos: 0 tagged. FAQ может быть 6.

Scope, eligibility, process и FAQ в UI — продажный текст. Границы те же: integral → `/reformas-integrales-pisos`; alquiler / venta / entrega de llaves — vecinos, sin URL de product; sin SLA 24h; sin precios.

Copy: `lib/product-landings/copy-puesta-a-punto-viviendas.ts`. Primary CTA: *Pide Presupuesto Ahora*. Botón CTA: *Solicita tu Presupuesto Gratuito*. Secondary solo a URL leaf/category live.

## Чеклист страницы

- [x] Уникальные title / H1 / meta (черновик в этой спеке)
- [x] Scope + границы (кратко)
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope (5–6)
- [x] Связи в UI (описаны; wiring copy / rutas — fuera de este paquete)
- [x] Evidence по proof-правилу (fallback; 0 tagged)
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/puesta-a-punto-viviendas.md`](../../alcance-proyecto/puesta-a-punto-viviendas.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `puesta-a-punto-viviendas`. Contact / alcance / GA4 несут `productId`; `service` omit, пока нет `primaryService`.
