# Product — Reparación de desperfectos antes de entregar un piso de alquiler

**productId:** `reparacion-desperfectos-fin-alquiler` (immutable; = tracking)  
**slug:** `reparacion-desperfectos-fin-alquiler` → `https://www.reformix.barcelona/reparacion-desperfectos-fin-alquiler/`  
**scopeId:** `reparacion-desperfectos-fin-alquiler` → `/alcance-proyecto/reparacion-desperfectos-fin-alquiler/` (`noindex`)  
**# в смете:** `#35`  
**Тип:** `situacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/reparacion-desperfectos-fin-alquiler.md`](../validation/reparacion-desperfectos-fin-alquiler.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Reparación de desperfectos antes de entregar un piso de alquiler |
| Title | Reparar desperfectos de alquiler en Barcelona |
| Meta | Reparamos agujeros, pintura y grifería de una lista corta antes de entregar las llaves del alquiler. Inquilino o propietario. Barcelona y Vallès. |
| Primary intent (1 фраза) | Reparar desperfectos antes de entregar un piso de alquiler |
| Не путать с | puesta a punto amplia → `#28`; reforma para inversor → `#32`; consulta de fianza / LAU |

Hero (черновик): Cerramos una lista corta: agujeros, pintura marcada y grifería que gotea. El plazo mira el día de entrega de llaves. Audiencia: inquilino o propietario.

Запрещено в title / H1 / FAQ / trust: *fianza*, *LAU*, *te devolverán la fianza*, *dictamen*; *puesta a punto* como oferta principal; reforma de inversor; precios; *en 24h*. Аудитория: inquilino или propietario перед сдачей.

## Scope страницы

Чем URL **не** является:

1. ≠ puesta a punto amplia (`#28`): aquí la lista es corta y el plazo es la entrega de llaves.
2. ≠ reforma para alquilar del inversor (`#32`).
3. ≠ consulta jurídica sobre fianza, inventario o contrato.

**Incluye (según el caso):** tapar agujeros y golpes en paredes; pintura de las zonas marcadas o de estancias acordadas; ajuste o cambio puntual de grifería; carpintería menor (puerta que no cierra, tapajuntas). Lista cerrada antes de la fecha de entrega.

**No incluye por defecto:** reforma de baño o cocina; cambio de suelos; gestión de fianza; limpieza como producto; inventario pericial; plazo SLA.

**Eligibility / ограничения:**

- Hace falta la lista de desperfectos y la fecha de entrega de llaves.
- Si el piso pide varios oficios y una puesta a punto amplia → `#28`.
- Si el propietario quiere dejar el piso para un nuevo alquiler con criterio de desgaste → `#32`.
- Agujero que deja ver instalación o humedad → visita; no tapar a ciegas.
- No opinamos sobre si un desperfecto corresponde al inquilino o al propietario.
- Acceso al piso: hace falta poder entrar en las fechas acordadas.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | — (omit) |
| `relatedServices` | `pintura-interior`, `carpinteria`, `fontaneria` |
| `relatedProducts` | `puesta-a-punto-viviendas`, `reformas-pisos-para-alquilar` |
| `relatedGroups` / `primaryGroup` | `[]` / — |

На странице блок «Oficios que intervienen» берёт labels из этих leaf. Не добавлять `electricidad` «на всякий случай».

## Proof

Preflight `#35` / колонка Situaciones · 2026-12-21.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` en registry; no hay tag de este product |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficios из `relatedServices`; process + lista cerrada; presupuesto cerrado y garantía por escrito |

Банк: 13 published. Не тегировать:

| Proyecto | Почему не `#35` |
|----------|-----------------|
| `reforma-basica-piso-ca-n-aurell-terrassa` | reforma de piso, no lista corta de entrega |
| `reforma-integral-piso-vilanova-i-la-geltru` | integral |
| `papel-pintado-piso-sant-gervasi-barcelona` | empapelado, no desperfectos de fin de alquiler |
| `reforma-bano-economica-creu-de-barbera-sabadell` | reforma de baño |

UI: не рендерить «Nuestros proyectos» / пустую галерею. Teaser только когда ≥2 ficha de reparación corta antes de entregar llaves.

Credentials в registry: `[]`.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | fin de contrato; agujeros de cuadros; pintura marcada; grifo que gotea; fecha de llaves. Sin páginas `/zonas/{city}/reparacion-desperfectos-fin-alquiler` |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Según tu situación → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/pintura-interior` — *¿Solo hace falta pintar?* |
| Развилки (текст + ссылка, если цель `live`) | `#28` / `#32` — текст границы без URL |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=reparacion-desperfectos-fin-alquiler`; `service` omit; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Опросник `live`, Questions `approved` |
| Leaf `/pintura-interior` | пока product не открывается: leaf закрывает pintura. Cuando URL рендерится: pregunta de entrega de alquiler → este URL |

Шаблон: `ProductLandingTemplate`. Без секции `Áreas de Servicio`.

Воронка UI:

1. Hero: lista corta antes de entregar llaves + CTA + ссылка на pintura
2. Trust: lista cerrada, plazo de entrega, oficios de la lista, presupuesto cerrado
3. About Reformix desde Sabadell
4. Боли: agujeros, pintura marcada, grifo, fecha de llaves
5. Оффер: paredes, pintura, grifería y carpintería menor
6. Fit: desperfectos de entrega vs puesta a punto vs reforma para alquilar
7. Beneficios для inquilino / propietario
8. Proceso в 6 шагов
9. FAQ своего scope (sin fianza / LAU)
10. CTA закрытия

Без testimonials и без teaser: 0 tagged. FAQ может быть 6.

Copy: `lib/product-landings/copy-reparacion-desperfectos-fin-alquiler.ts`. Primary CTA: *Pide Presupuesto Ahora*. Botón CTA: *Solicita tu Presupuesto Gratuito*. Secondary solo a URL leaf/category live.

## Чеклист страницы

- [x] Уникальные title / H1 / meta (черновик в этой спеке; H1 = Refine)
- [x] Scope + границы (кратко)
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope (5–6)
- [x] Связи в UI (описаны; wiring copy / rutas — fuera de este paquete)
- [x] Evidence по proof-правилу (fallback; 0 tagged)
- [x] Без цен; без invented proyectos; sin consejo de fianza / LAU
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/reparacion-desperfectos-fin-alquiler.md`](../../alcance-proyecto/reparacion-desperfectos-fin-alquiler.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `reparacion-desperfectos-fin-alquiler`. Contact / alcance / GA4 несут `productId`; `service` omit, пока нет `primaryService`.
