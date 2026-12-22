# Product — Moho y condensación: pared fría y poca ventilación

**productId:** `moho-y-condensacion` (immutable; = tracking)  
**slug:** `moho-y-condensacion` → `https://www.reformix.barcelona/moho-y-condensacion/`  
**scopeId:** `moho-y-condensacion` → `/alcance-proyecto/moho-y-condensacion/` (`noindex`)  
**# в смете:** `#24`  
**Тип:** `problema`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/moho-y-condensacion.md`](../validation/moho-y-condensacion.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Moho y condensación: pared fría y poca ventilación |
| Title | Moho y condensación en paredes en Barcelona y Vallès |
| Meta | Tratamos el moho cuando la pared está fría y el aire no se renueva. Aislamiento interior, puentes y remate. Barcelona y Vallès. |
| Primary intent (1 фраза) | Quitar el moho de condensación actuando sobre pared fría y poca ventilación |
| Не путать с | origen dudoso filtración vs condensación → `#21`; leaf aislamiento como sistema térmico/SATE; pintura sola sobre moho |

Hero (черновик): El moho sale en esquinas, detrás del armario o en el marco. La pared está fría y el aire de la habitación no se mueve. Actuamos sobre el puente y el remate; pintar encima no basta.

Запрещено: vender *VMC* o un equipo de ventilación mecánica como producto de esta URL. *Hábitos* de ventilación — en FAQ, no como obra. Sin *filtración no diagnosticada* como si ya estuviera clasificada.

## Scope страницы

Чем URL **не** является:

1. ≠ diagnóstico cuando no está claro si es filtración, fuga o condensación (`#21`).
2. ≠ página de sistema `/aislamiento-termico-acustico` (frío/calor, SATE, ahorro).
3. ≠ instalación de ventilación mecánica como oferta.

**Incluye (según el caso):** visita; confirmar condensación; aislamiento interior de la pared fría; tratar puentes en mochetas y encuentros; ventanas si el marco condensa y entra en el alcance; limpieza del soporte y pintura del remate.

**No incluye por defecto:** VMC; deshumidificador de catálogo; reforma de fachada SATE como oferta principal; pintura sobre moho activo sin tratar la pared.

**Eligibility / ограничения:**

- Si hay duda filtración vs condensación → `#21`.
- Moho en techo con mancha de agua que gotea: no es este product hasta clasificar.
- Hace falta poder actuar en la pared o el puente; si solo se pide un bote de pintura, no cerrar como obra de condensación.
- Ventilar y no secar ropa pegada al muro ayuda; no sustituye el puente frío.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | — (omit) |
| `relatedServices` | `aislamiento-termico-acustico`, `pintura-interior`, `ventanas` |
| `relatedProducts` | `reparacion-humedades` |
| `relatedGroups` / `primaryGroup` | `agua` / `agua` |

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** |
| Fallback evidence | oficios de aislamiento, ventanas y pintura; process confirmar → pared/puente → remate; presupuesto cerrado y garantía por escrito |

0 tagged. Sin teaser. Credentials `[]`.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | city-slug с плотной застройкой pisos (20 городов; блок только `live`, превью `next dev`) |
| Relevant-контекст | dormitorios al norte; armarios contra fachada; marcos que sudan en invierno. Sin geo×product |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | JSON-LD `Inicio → Soluciones → Problemas del hogar → H1` |
| Ссылка «вверх» | `/aislamiento-termico-acustico` — *¿Buscas aislamiento térmico o SATE?* |
| Развилка texto | `#21` si no está claro el origen. Sin URL de product |
| Contact | `productId=moho-y-condensacion`; `service` omit |
| Alcance | live вместе с product; keyed by `scopeId`. Опросник `live`, Questions `approved` |
| Leaf aislamiento | sistema térmico/acústico/SATE; product = moho por condensación |

Воронка: Hero → Trust → About → pains (esquinas, armario, marco, pintar y vuelve) → offer (pared, puentes/ventanas, remate) → fit → benefits → 6 pasos → FAQ 6 → CTA.

FAQ: pintar, filtración, hábitos, ventanas, plazo, armario.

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

Вопросы: [`docs/alcance-proyecto/moho-y-condensacion.md`](../../alcance-proyecto/moho-y-condensacion.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `moho-y-condensacion`. `service` omit.
