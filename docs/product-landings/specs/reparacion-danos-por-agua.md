# Product — Reparación de daños por agua, cuando ya no entra agua

**productId:** `reparacion-danos-por-agua` (immutable; = tracking)  
**slug:** `reparacion-danos-por-agua` → `https://www.reformix.barcelona/reparacion-danos-por-agua/`  
**scopeId:** `reparacion-danos-por-agua` → `/alcance-proyecto/reparacion-danos-por-agua/` (`noindex`)  
**# в смете:** `#23`  
**Тип:** `problema`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/reparacion-danos-por-agua.md`](../validation/reparacion-danos-por-agua.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Reparación de daños por agua, cuando ya no entra agua |
| Title | Reparar daños por agua en Barcelona y Vallès |
| Meta | Reparamos paredes, techos, suelos y alicatado cuando el agua ya está cortada. Sin prisas de urgencia. Barcelona y Vallès. |
| Primary intent (1 фраза) | Reponer la vivienda después de un escape, cuando el agua ya no entra |
| Не путать с | origen desconocido → `#21`; techo con filtración ya cerrada como alcance único → `#26`; fuga aún abierta → `/fontaneria` |

Hero (черновик): El escape ya está cerrado. Quedan paredes hinchadas, un techo manchado o un suelo levantado. Reponemos lo dañado cuando el soporte puede secar.

Запрещено в title / H1 / FAQ / trust: *en 24h*, *urgencias*, *achique*, *secado LGR*, *informe para el seguro*, *perito*. Срок — tras ver humedad residual y metros, sin SLA ajeno.

## Scope страницы

Чем URL **не** является:

1. ≠ clasificación de un origen que aún no está claro (`#21`).
2. ≠ cerrar la fuga o la filtración: si sigue entrando agua, primero corte (`/fontaneria` o impermeabilización según el caso).
3. ≠ solo el techo cuando la filtración ya está cerrada y el resto de la casa está bien (`#26`).

**Incluye (según el caso):** visita con el agua ya cortada; saneado de lo hinchado; reposición de tabique o falso techo en pladur; albañilería de soporte; alicatado de la zona tocada; pintura del acabado. Fontanería solo si al visitar queda un punto por cerrar o por comprobar.

**No incluye por defecto:** achique; secado industrial; parte o informe para compañía; reforma integral del piso; plazo SLA.

**Eligibility / ограничения:**

- El agua tiene que haber dejado de entrar. Si gotea, no se pinta ni se cierra el pladur.
- Si no se sabe de dónde vino → `#21` antes de reponer.
- Si solo hay que dejar el techo y el origen ya está cerrado → `#26`.
- Soporte húmedo: esperar o sanear; no cerrar precio de acabado a ciegas.
- Comunidad: el daño interior de tu piso no implica un régimen de finca. No prometemos uno concreto.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | — (omit) |
| `relatedServices` | `fontaneria`, `pintura-interior`, `pladur`, `albanileria`, `alicatado` |
| `relatedProducts` | `reparacion-humedades`, `reparacion-techos-tras-filtraciones` |
| `relatedGroups` / `primaryGroup` | `agua` / `agua` |

`suelos` no está en registry: no añadir un leaf de pavimento que no existe. Alicatado cubre el revestimiento de la zona mojada.

## Proof

Preflight `#23` / group `agua` · 2026-12-21.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficios из `relatedServices`; process agua cortada → saneado → reposición → acabado; presupuesto cerrado y garantía por escrito |

No usar fichas de reforma de baño o de piso como si fueran un siniestro de agua. Placeholder no published — no evidence.

UI: sin «Nuestros proyectos». Teaser solo con ≥2 ficha tagged de reposición tras agua cortada.

Credentials: `[]`.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | piso tras rotura o escape del vecino ya cortado; baño o cocina con alicatado levantado; techo y pared a reponer. Sin `/zonas/{city}/reparacion-danos-por-agua` |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | JSON-LD `Inicio → Soluciones → Problemas del hogar → H1`. Sin croquis visuales. |
| Ссылка «вверх» | `/fontaneria` — *¿Todavía entra agua?* |
| Развилки (текст, цель no `live`) | `#21` origen desconocido; `#26` solo el techo. Sin URL de product |
| Меню / хаб-сетка | только `live` |
| Contact | `productId=reparacion-danos-por-agua`; `service` omit; `relatedServices[]` |
| Alcance | live с product; keyed by `scopeId`. Опросник `live`, Questions `approved` |
| Leaf | fontanería cierra o revisa la instalación; pintura/pladur cubren el oficio, no el relato «ya no entra agua». Когда URL рендерится: `/fontaneria` — *¿El agua ya está cortada y quedan daños?* → этот URL |

Воронка UI:

1. Hero: agua cortada + CTA + enlace si aún entra
2. Trust: primero seco, reposición por metros, oficios juntos, presupuesto cerrado
3. About
4. Боли: pared hinchada, techo manchado, suelo/alicatado, prisa de tapar
5. Оффер: saneado, pladur/albañilería/alicatado, pintura
6. Fit: este product vs origen abierto vs solo techo
7. Beneficios
8. Proceso 6 pasos
9. FAQ: agua activa, origen, techo, secado, plazo, comunidad
10. CTA

Sin testimonials. FAQ 6.

## Чеклист страницы

- [x] Уникальные title / H1 / meta
- [x] Scope + границы
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope
- [x] Связи в UI (copy; ruta no)
- [x] Evidence fallback; 0 tagged
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/reparacion-danos-por-agua.md`](../../alcance-proyecto/reparacion-danos-por-agua.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `reparacion-danos-por-agua`. `service` omit.
