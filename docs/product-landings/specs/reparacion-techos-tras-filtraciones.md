# Product — Reparar el techo cuando la filtración ya está cerrada

**productId:** `reparacion-techos-tras-filtraciones` (immutable; = tracking)  
**slug:** `reparacion-techos-tras-filtraciones` → `https://www.reformix.barcelona/reparacion-techos-tras-filtraciones/`  
**scopeId:** `reparacion-techos-tras-filtraciones` → `/alcance-proyecto/reparacion-techos-tras-filtraciones/` (`noindex`)  
**# в смете:** `#26`  
**Тип:** `problema`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/reparacion-techos-tras-filtraciones.md`](../validation/reparacion-techos-tras-filtraciones.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Reparar el techo cuando la filtración ya está cerrada |
| Title | Reparar el techo tras filtración en Barcelona y Vallès |
| Meta | Reparamos yeso, falso techo y pintura cuando la filtración ya está cerrada y el techo puede secar. Barcelona y Vallès. |
| Primary intent (1 фраза) | Dejar el techo usable cuando el agua ya no entra |
| Не путать с | cerrar la filtración → `/impermeabilizaciones` o `#21` si el origen no está claro; daños en varias estancias → `#23`; pintar sobre techo mojado |

Hero (черновик): La gotera ya no cae. Queda la mancha, el yeso blando o un falso techo hundido. Reparamos el techo cuando el soporte puede secar. No tapamos una filtración abierta con pintura.

Запрещено: vender el cierre de la causa en esta URL; pintar sobre techo mojado; 24h.

## Scope страницы

Чем URL **не** является:

1. ≠ impermeabilizar terraza o cubierta (`/impermeabilizaciones`).
2. ≠ diagnosticar un origen desconocido (`#21`).
3. ≠ reponer paredes, suelos y varias estancias tras un escape (`#23`).

**Incluye (según el caso):** comprobar que no entra agua; sanear yeso o placa dañada; rehacer falso techo en pladur si hace falta; albañilería de soporte; pintura del techo.

**No incluye por defecto:** cerrar la filtración; pintar en húmedo; reforma de toda la vivienda.

**Eligibility / ограничения:**

- Si sigue goteando → primero origen (`#21` o impermeabilización). Esta URL espera.
- El techo tiene que poder secar. Mancha húmeda: no se cierra el acabado.
- Si el daño baja por paredes y suelos de varias habitaciones → `#23`.
- Comunidad: la causa en terraza o cubierta común no se resuelve pintando tu techo.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | — (omit) |
| `relatedServices` | `pintura-interior`, `pladur`, `albanileria` |
| `relatedProducts` | `reparacion-humedades`, `reparacion-danos-por-agua` |
| `relatedGroups` / `primaryGroup` | `agua` / `agua` |

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** |
| Fallback evidence | oficios pintura, pladur, albañilería; process seco → saneado → reposición → pintura; presupuesto cerrado y garantía por escrito |

0 tagged. Sin teaser. Credentials `[]`.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | techo bajo terraza o bajo baño del vecino, ya reparado arriba; falso techo manchado. Sin geo×product |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | JSON-LD `Inicio → Soluciones → Problemas del hogar → H1` |
| Ссылка «вверх» | `/pintura-interior` — *¿Solo hay que pintar un techo seco?* |
| Filtración abierta | `/impermeabilizaciones` en FAQ/fit texto; Hero secundario puede ser pintura si el techo ya está seco, o impermeabilizaciones si aún entra. Copy: secundario *¿Todavía entra agua?* → `/impermeabilizaciones` |
| Развилки texto | `#21` `#23` sin URL |
| Contact | `productId=reparacion-techos-tras-filtraciones`; `service` omit |
| Alcance | live вместе с product; keyed by `scopeId`. Опросник `live`, Questions `approved` |

Воронка: Hero → Trust → About → pains → offer → fit → benefits → 6 pasos → FAQ 6 → CTA.

FAQ: gotea aún, pintar mojado, pladur vs yeso, daños en paredes, plazo de secado, comunidad.

## Чеклист страницы

- [x] Уникальные title / H1 / meta
- [x] Scope + границы
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ
- [x] Связи в UI (copy; ruta no)
- [x] Evidence fallback; 0 tagged
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/reparacion-techos-tras-filtraciones.md`](../../alcance-proyecto/reparacion-techos-tras-filtraciones.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `reparacion-techos-tras-filtraciones`. `service` omit.
