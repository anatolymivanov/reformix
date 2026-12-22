# Product — Adecuación de local para un nuevo inquilino

**productId:** `adecuacion-locales-nuevos-inquilinos` (immutable; = tracking)  
**slug:** `adecuacion-locales-nuevos-inquilinos` → `https://www.reformix.barcelona/adecuacion-locales-nuevos-inquilinos/`  
**scopeId:** `adecuacion-locales-nuevos-inquilinos` → `/alcance-proyecto/adecuacion-locales-nuevos-inquilinos/` (`noindex`)  
**# в смете:** `#34`  
**Тип:** `situacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/adecuacion-locales-nuevos-inquilinos.md`](../validation/adecuacion-locales-nuevos-inquilinos.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Adecuación de local para un nuevo inquilino |
| Title | Adecuar local para nuevo inquilino en Barcelona |
| Meta | Adecuamos el local al nuevo inquilino: fecha de entrada, permiso del propietario y obra según la actividad. Barcelona y Vallès. |
| Primary intent (1 фраза) | Adecuar local para un nuevo inquilino |
| Не путать с | vivienda de alquiler → `#32`; reforma comercial genérica sin cambio de inquilino → leaf `/locales-comerciales-retail` / `/reformas-oficinas`; consulta jurídica LAU |

Hero (черновик): Dejamos el local usable para la actividad del nuevo inquilino. Coordinamos plazos de entrada, lo que autoriza el propietario y el tipo de obra: tienda, oficina u hostelería.

Запрещено в title / H1 / FAQ / trust: asesoría *LAU* / contrato; *licencia concedida*; vivienda (#32); precios; *en 24h*. Fork retail / oficina / HORECA — a leaf live cuando el href está en la lista permitida; HORECA y otros leaf comerciales — texto sin href de product.

## Scope страницы

Чем URL **не** является:

1. ≠ reforma de piso para alquilar (`#32`): aquí el inmueble es un local y el criterio es la actividad del inquilino.
2. ≠ leaf de un solo tipo de local cuando el encargo ya es «reforma de tienda / oficina / restaurante» sin situación de nuevo inquilino: esas páginas siguen en `/locales-comerciales-retail`, `/reformas-oficinas` y demás leaf comerciales.
3. ≠ consulta jurídica sobre contrato, fianza o LAU.

**Incluye (según el caso):** visita al local; alcance según actividad; obra de adecuación (distribución ligera o reforma según el caso); oficios del tipo de local (retail, oficina, hostelería, clínica, gimnasio, alojamiento); calendario hasta la entrada; coordinación con propietario e inquilino en lo que toca la obra.

**No incluye por defecto:** redacción de contrato; dictamen LAU; tramitación de licencia como garantía de concesión; mobiliario de catálogo; plazo SLA.

**Eligibility / ограничения:**

- Hace falta saber la actividad prevista y quién autoriza la obra (propietario / inquilino).
- Sin autorización del propietario no se cierra obra que afecte al local.
- Licencia de actividad: se menciona como requisito posible; **no** garantizamos concesión ni plazo municipal.
- Si el pedido es solo jurídica de arrendamiento → fuera.
- Si el local ya tiene inquilino estable y solo pide reforma de tienda u oficina → leaf comercial correspondiente.
- Comunidad / edificio: horarios y elementos comunes se ven en visita; no prometemos un régimen concreto sin croquis.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | — (omit) |
| `relatedServices` | `reformas-oficinas`, `locales-comerciales-retail`, `restaurantes-bares`, `clinicas-centros-sanitarios`, `gimnasios-centros-deportivos`, `hoteles-alojamientos` |
| `relatedProducts` | `[]` |
| `relatedGroups` / `primaryGroup` | `[]` / — |

На странице блок «Oficios que intervienen» берёт labels из этих leaf. Fork в UI: retail → `/locales-comerciales-retail`; oficina → `/reformas-oficinas`. HORECA y resto — texto, sin href fuera de la lista permitida de este paquete.

## Proof

Preflight `#34` / columna Situaciones · 2026-12-21.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` en registry; no hay tag de este product |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficios / leaf из `relatedServices`; process + alcance cerrado; presupuesto cerrado y garantía por escrito |

Банк: 13 published. Не тегировать: все fichas actuales son vivienda, fachada, patio o aparcamiento. Нет commercial fit-out para nuevo inquilino.

UI: не рендерить «Nuestros proyectos» / пустую галерею. Teaser только когда ≥2 ficha de adecuación de local para nuevo inquilino.

Credentials в registry: `[]`.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | locales en rotación de inquilino; cambio de actividad; plazos de entrada. Sin páginas `/zonas/{city}/adecuacion-locales-nuevos-inquilinos` |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Según tu situación → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/locales-comerciales-retail` — *¿Reformáis el local comercial?* |
| Развилки (текст + ссылка, если цель `live`) | oficina → `/reformas-oficinas`; categoría empresas → `/servicios-para-empresas`. HORECA / clínica / gimnasio / hotel — texto sin URL fuera de la lista permitida. `#32` vivienda — texto, sin product URL |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=adecuacion-locales-nuevos-inquilinos`; `service` omit; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Опросник `live`, Questions `approved` |
| Leaf comerciales | пока product не открывается: leaf закрывает el tipo de local. Cuando URL рендерится: pregunta «nuevo inquilino» → este URL |

Шаблон: `ProductLandingTemplate`. Без секции `Áreas de Servicio`.

Воронка UI:

1. Hero: adecuación para nuevo inquilino + CTA + ссылка на retail
2. Trust: plazos de entrada, autorización, alcance por actividad, presupuesto cerrado
3. About Reformix desde Sabadell
4. Боли: local que no encaja con la actividad, plazos cortos, obra sin autorización clara, tipo de local distinto
5. Оффер: visita y actividad, obra de adecuación, calendario de entrada
6. Fit: adecuación para inquilino vs leaf de tipo de local vs vivienda
7. Beneficios для propietario / inquilino
8. Proceso в 6 шагов
9. FAQ своего scope (sin LAU)
10. CTA закрытия

Без testimonials и без teaser: 0 tagged. FAQ может быть 6.

Copy: `lib/product-landings/copy-adecuacion-locales-nuevos-inquilinos.ts`. Primary CTA: *Pide Presupuesto Ahora*. Botón CTA: *Solicita tu Presupuesto Gratuito*. Secondary solo a URL leaf/category live.

## Чеклист страницы

- [x] Уникальные title / H1 / meta (черновик в этой спеке; H1 = Refine)
- [x] Scope + границы (кратко)
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope (5–6)
- [x] Связи в UI (описаны; wiring copy / rutas — fuera de este paquete)
- [x] Evidence по proof-правилу (fallback; 0 tagged)
- [x] Без цен; без invented proyectos; sin consulta LAU
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/adecuacion-locales-nuevos-inquilinos.md`](../../alcance-proyecto/adecuacion-locales-nuevos-inquilinos.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `adecuacion-locales-nuevos-inquilinos`. Contact / alcance / GA4 несут `productId`; `service` omit, пока нет `primaryService`.
