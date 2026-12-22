# Product — Humedades en casa: primero el origen, luego la obra

**productId:** `reparacion-humedades` (immutable; = tracking)  
**slug:** `reparacion-humedades` → `https://www.reformix.barcelona/reparacion-humedades/`  
**scopeId:** `reparacion-humedades` → `/alcance-proyecto/reparacion-humedades/` (`noindex`)  
**# в смете:** `#21`  
**Тип:** `problema`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/reparacion-humedades.md`](../validation/reparacion-humedades.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Humedades en casa: primero el origen, luego la obra |
| Title | Humedades en casa: origen y obra en Barcelona y Vallès |
| Meta | Vemos de dónde sale la humedad y reparamos la causa: filtración, fuga, condensación o capilaridad. Barcelona y Vallès. |
| Primary intent (1 фраза) | Hay humedad en casa y no se sabe la causa: primero origen, luego obra |
| Не путать с | terraza/cubierta ya identificada → `/impermeabilizaciones`; agua ya cortada y hay que reponer acabados → `#23`; moho por pared fría → `#24`; techo a reparar con filtración cerrada → `#26` |

Hero (черновик): Ves la mancha y no sabes si viene de una fuga, de la terraza, de la pared que suda o del muro que chupa agua. Miramos el origen y, cuando está claro, reparamos la causa y el acabado.

Запрещено в title / H1 / FAQ / trust: *empresa de humedades*, *erradicación definitiva*, *sin obras*, *electroósmosis*, *inyección homologada*, *en 24h*, *urgencias*, *seguros*, *comunidades / RASIC*. Capilaridad — solo saneado + barrera si Reformix la hace en esa obra.

## Scope страницы

Чем URL **не** является:

1. ≠ impermeabilización de terraza o cubierta cuando el origen ya está claro (`/impermeabilizaciones`; `#22` Merge в этот leaf).
2. ≠ reposición de daños cuando el agua ya no entra (`#23`) ni pintura/yeso de techo con filtración cerrada (`#26`).
3. ≠ moho y condensación ya clasificados (`#24`). Esta URL clasifica; no vende un tratamiento de marca.

**Incluye (según el caso):** visita; clasificación filtración / fuga / condensación / capilaridad; obra de los oficios Reformix (impermeabilizar lo que toque, fontanería, albañilería, baño, saneado de zócalo y barrera si entra en el alcance); reparación del acabado.

**No incluye por defecto:** electroósmosis; franquicia de inyección; achique; parte para el seguro; mantenimiento de comunidad; plazo SLA; precio a ciegas por foto.

**Eligibility / ограничения:**

- Hace falta ver la zona (fotos o visita). Sin origen no se cierra el alcance de la obra.
- Si ya sabes que el agua viene de terraza o cubierta → `/impermeabilizaciones`, no este product como oferta principal.
- Si el agua ya no entra y solo hay que reponer → `#23`. Si el techo está seco y la filtración cerrada → `#26`. Si es pared fría y poca ventilación → `#24`.
- Capilaridad: saneado y barrera solo si esa obra lo hace Reformix. No prometer un sistema que no está en el alcance.
- Comunidad / RASIC: fuera de scope. Si el origen está en un elemento común, no prometemos el régimen de la finca sin ver el caso.
- Humedad activa: no pintar ni cerrar el acabado encima.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | — (omit; Contact sin `service` scalar) |
| `relatedServices` | `impermeabilizaciones`, `fontaneria`, `albanileria`, `pintura-interior`, `reformas-banos` |
| `relatedProducts` | `reparacion-danos-por-agua`, `moho-y-condensacion`, `reparacion-techos-tras-filtraciones` |
| `relatedGroups` / `primaryGroup` | `agua` / `agua` |

На странице блок «Oficios que intervienen» берёт labels из этих leaf. Не добавлять `electricidad` ni un oficio de «tratamiento» inventado.

## Proof

Preflight `#21` / group `agua` · 2026-12-21.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` (registry) |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficios из `relatedServices`; process visita → origen → obra → acabado; presupuesto cerrado y garantía por escrito |

Банк published no tiene ficha estrecha de este alcance. No etiquetar reformas de baño, fachada o piso integral como `#21`. Placeholder no published — no evidence.

UI: не рендерить «Nuestros proyectos» / пустую галерею. Teaser только когда ≥2 ficha con este tag y alcance de origen + obra, no de baño entero ni de terraza.

Credentials в registry: `[]`. Не публиковать дипломы / *instaladora autorizada* / *carnet*.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | все city-slug покрытия (акцент city-hub; блок только `live`, превью `next dev`) |
| Relevant-контекст | pisos con mancha en techo o pared; zócalo que se descascarilla; baño con junta o plato dudoso. Sin páginas `/zonas/{city}/reparacion-humedades` |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Problemas del hogar → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/impermeabilizaciones` — *¿Ya sabes que es la terraza o la cubierta?* (origen exterior ya identificado). No mandar al leaf a ciegas desde el Hero cuando el origen aún no está clasificado |
| Развилки (текст + ссылка, если цель `live`) | `#23` `#24` `#26` — texto de frontera sin URL mientras no estén `live`. Terraza/cubierta clara → `/impermeabilizaciones` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=reparacion-humedades`; `service` omit; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. CTA из заявки product → este cuestionario, no leaf impermeabilizaciones. Опросник `live`, Questions `approved` |
| Leaf `/impermeabilizaciones` | sigue cubriendo filtración de terraza/cubierta/baño. Cuando el product esté `live`: no repetir el H1 de origen desconocido |

Шаблон: `ProductLandingTemplate`. Sin sección `Áreas de Servicio`. Copy: `lib/product-landings/copy-reparacion-humedades.ts`.

Воронка UI:

1. Hero: origen primero + CTA + enlace si la terraza/cubierta ya está identificada
2. Trust: origen antes de picar, oficios que cierran la causa, acabado cuando el soporte está listo, presupuesto cerrado
3. About Reformix
4. Боли: mancha que vuelve, causa desconocida, pintura encima, miedo a picar de más
5. Оффер: visita/clasificación, obra del origen, reparación del acabado
6. Fit: origen desconocido vs filtración exterior conocida vs agua ya cortada / moho / techo
7. Beneficios
8. Proceso в 6 шагов
9. FAQ: origen, terraza, capilaridad, pintura, plazo, visita
10. CTA закрытия

Без testimonials и без teaser de proyectos: 0 tagged. FAQ 6.

Scope, eligibility, process и FAQ в UI — продажный текст. Границы: `/impermeabilizaciones`; `#23` `#24` `#26` в тексте; sin 24h; sin precios; sin electroósmosis.

## Чеклист страницы

- [x] Уникальные title / H1 / meta (черновик в этой спеке)
- [x] Scope + границы (кратко)
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope (3–5; здесь 6)
- [x] Связи в UI (описаны; copy-модуль в этом пакете; ruta no)
- [x] Evidence по proof-правилу (fallback; 0 tagged)
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/reparacion-humedades.md`](../../alcance-proyecto/reparacion-humedades.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `reparacion-humedades`. Contact / alcance / GA4 несут `productId`; `service` omit (нет `primaryService`).
