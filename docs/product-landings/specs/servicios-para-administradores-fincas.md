# Product — Obra y reformas para administradores de fincas

**productId:** `servicios-para-administradores-fincas` (immutable; = tracking)  
**slug:** `servicios-para-administradores-fincas` → `https://www.reformix.barcelona/servicios-para-administradores-fincas/`  
**scopeId:** `servicios-para-administradores-fincas` → `/alcance-proyecto/servicios-para-administradores-fincas/` (`noindex`)  
**# в смете:** `#30`  
**Тип:** `situacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/servicios-para-administradores-fincas.md`](../validation/servicios-para-administradores-fincas.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Obra y reformas para administradores de fincas |
| Title | Reformas para administradores de fincas en Barcelona |
| Meta | Un responsable de obra para la gestora: visita, alcance escrito, presupuesto y partes en comunidades. Barcelona y Vallès. |
| Primary intent (1 фраза) | Obra y reformas para administradores de fincas |
| Не путать с | mantenimiento de comunidades / cuotas; guardia y urgencias; despacho de ITE; RASIC |

Hero (черновик): Un interlocutor de obra para la administración: visita, alcance escrito, presupuesto cerrado y partes de avance. Reformas y reparaciones de finca, no un contrato de mantenimiento.

Запрещено в title / H1 / FAQ / trust: *mantenimiento 24h*, *urgencias*, *cuota de mantenimiento*, *ITE como servicio propio*, *RASIC*, *guardia*; precios; *en 24h*. Path дома — empresas (`/servicios-para-empresas`). Situaciones — вторичная ссылка, без product URL.

## Scope страницы

Чем URL **не** является:

1. ≠ contrato de mantenimiento de comunidad, facility 24h ni guardia de averías.
2. ≠ despacho técnico de ITE ni inscripción RASIC.
3. ≠ reforma de vivienda particular como audiencia principal: aquí el cliente es la gestora / el administrador.

**Incluye (según el caso):** visita con el administrador o el presidente; alcance escrito de la obra; presupuesto por partidas; albañilería, fontanería, electricidad, pintura, impermeabilización y carpintería según el encargo; partes de avance; cierre y garantía por escrito. Trabajos en elementos comunes o en encargos que la finca deriva a obra.

**No incluye por defecto:** cuota mensual; atención 24h; informe ITE; libro del edificio como servicio propio; gestión de comunidad; plazo SLA de urgencia.

**Eligibility / ограничения:**

- Hace falta interlocutor de la finca (administrador, presidente o acuerdo de junta según el caso). No prometemos un régimen de mayorías sin ver el encargo.
- El alcance se cierra por escrito antes de picar. Visita si hay duda de soporte, filtración o instalación.
- Impermeabilización de cubierta o patio: entra si es obra de ese oficio; no abrir un product de filtraciones en esta página.
- Licencias y ocupación de vía pública: se valoran en el alcance; no prometemos un trámite concreto sin croquis.
- Si el pedido es solo mantenimiento preventivo o una guardia → fuera de este product.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | — (omit) |
| `relatedServices` | `albanileria`, `fontaneria`, `electricidad`, `pintura-interior`, `impermeabilizaciones`, `carpinteria` |
| `relatedProducts` | `[]` |
| `relatedGroups` / `primaryGroup` | `[]` / — |

На странице блок «Oficios que intervienen» берёт labels из этих leaf. Не добавлять ITE / mantenimiento «на всякий случай».

## Proof

Preflight `#30` / columna Situaciones · 2026-12-21.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` en registry; no hay tag de este product |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficios из `relatedServices`; process + alcance cerrado; presupuesto cerrado y garantía por escrito |

Банк: 13 published. Не тегировать:

| Proyecto | Почему не `#30` |
|----------|-----------------|
| `rehabilitacion-fachada-castelldefels-casa-familiar` | casa unifamiliar, no encargo de gestora |
| `rehabilitacion-fachada-montmar-castelldefels` | fachada de vivienda; sin relato de administración |
| `actualizacion-valla-montmar-castelldefels` | valla de casa |
| `reforma-integral-piso-vilanova-i-la-geltru` | piso particular |

UI: не рендерить «Nuestros proyectos» / пустую галерею. Teaser только когда ≥2 ficha de obra para finca / comunidad con este tag.

Credentials в registry: `[]`. Не публиковать дипломы / *instaladora autorizada* / *carnet*. Не presentar a Reformix como técnico ITE.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | comunidades; encargos de gestora; elementos comunes que piden obra. Sin páginas `/zonas/{city}/servicios-para-administradores-fincas` |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Según tu situación → H1`. Визуальных крошек над Hero нет. Меню-дом — empresas. |
| Ссылка «вверх» | `/servicios-para-empresas` — *¿Buscáis servicios para empresas?* |
| Развилки (текст + ссылка, если цель `live`) | leaf de oficios cuando el encargo es un solo servicio; situaciones de vivienda — texto, sin URL de product |
| Меню / хаб-сетка | только после `live`; дом меню = empresas |
| Contact | `productId=servicios-para-administradores-fincas`; `service` omit; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Опросник `live`, Questions `approved` |
| Category `/servicios-para-empresas` | ссылка «вверх»; product no sustituye el hub empresas |

Шаблон: `ProductLandingTemplate`. Без секции `Áreas de Servicio`.

Воронка UI:

1. Hero: interlocutor de obra para la gestora + CTA + ссылка a `/servicios-para-empresas`
2. Trust: alcance escrito, un interlocutor, partes de avance, presupuesto cerrado
3. About Reformix desde Sabadell
4. Боли: oficios sueltos, alcance que cambia en junta, obra sin partes, pedidos que no son reforma
5. Оффер: visita y alcance, oficios de la finca, partes y cierre
6. Fit: obra para administrador vs mantenimiento/ITE vs un solo oficio
7. Beneficios para la gestora
8. Proceso в 6 шагов
9. FAQ своего scope (sin 24h, sin ITE propio, sin RASIC)
10. CTA закрытия

Без testimonials и без teaser: 0 tagged. FAQ может быть 6.

Copy: `lib/product-landings/copy-servicios-para-administradores-fincas.ts`. Primary CTA: *Pide Presupuesto Ahora*. Botón CTA: *Solicita tu Presupuesto Gratuito*. Secondary: `/servicios-para-empresas`.

## Чеклист страницы

- [x] Уникальные title / H1 / meta (черновик в этой спеке; H1 = Refine)
- [x] Scope + границы (кратко)
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope (5–6)
- [x] Связи в UI (описаны; wiring copy / rutas — fuera de este paquete)
- [x] Evidence по proof-правилу (fallback; 0 tagged)
- [x] Без цен; без invented proyectos; sin mantenimiento 24h / ITE / RASIC
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/servicios-para-administradores-fincas.md`](../../alcance-proyecto/servicios-para-administradores-fincas.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `servicios-para-administradores-fincas`. Contact / alcance / GA4 несут `productId`; `service` omit, пока нет `primaryService`.
