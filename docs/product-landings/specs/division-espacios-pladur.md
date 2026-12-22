# Product — Dividir espacios con pladur

**productId:** `division-espacios-pladur` (immutable; = tracking)  
**slug:** `division-espacios-pladur` → `https://www.reformix.barcelona/division-espacios-pladur/`  
**scopeId:** `division-espacios-pladur` → `/alcance-proyecto/division-espacios-pladur/` (`noindex`)  
**# в смете:** `#18`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md).  
Validation: [`validation/division-espacios-pladur.md`](../validation/division-espacios-pladur.md) → **Refine** (2026-12-21).  
Registry не меняем.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Dividir espacios con pladur |
| Title | Dividir espacios con pladur en Barcelona y Vallès |
| Meta | Levantamos un tabique de pladur para un dormitorio, un despacho o un paso. No es muro de carga. Barcelona y Vallès. |
| Primary intent (1 фраза) | Dividir espacios con tabique de pladur |
| Не путать с | oficio pladur → `/pladur`; falso techo → `#17`; apertura cocina-salón → `#19`; muro de carga |

Hero (черновик): Un tabique nuevo parte el salón o cierra un rincón. Estructura, placas, puerta si entra, y juntas. El muro de carga no se trata como un tabique.

Запрещено: обещать cualquier muro; mezclar con apertura de cocina.

## Scope страницы

Чем URL **не** является:

1. ≠ oficio `/pladur`.
2. ≠ falso techo (`#17`).
3. ≠ abrir cocina al salón (`#19`) ni derribar carga.

**Incluye:** replanteo; estructura; placas (hidrófugas en zona húmeda); aislamiento de tabique si entra; puerta de paso (carpintería); juntas y pintura del tabique si se pide.

**No incluye:** derribo de muro de carga; apertura cocina-salón; insonorización de vivienda como producto.

**Eligibility / ограничения:**

- Tabique, no carga. Si hay duda de estructura → visita; no cerrar derribo.
- Baño: placa hidrófuga + impermeabilización de la zona húmeda.
- Comunidad: cambio de distribución interior suele ir por comunicación; no prometemos régimen concreto.
- Puerta: related `carpinteria`.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | `pladur` |
| `relatedServices` | `pladur`, `carpinteria` |
| `relatedProducts` | `instalacion-falsos-techos`, `apertura-cocinas-al-salon` |
| `relatedGroups` / `primaryGroup` | `pladur` / `pladur` |

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos ahora | **0** |
| Fallback evidence | pladur + puerta; process; presupuesto cerrado |

Ninguna ficha published es división de estancia con tabique como alcance único. No teaser.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | salones grandes de piso; teletrabajo; dormitorio extra |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/pladur` — *¿Buscas pladur más allá del tabique?* |
| Развилки (текст) | falso techo `#17`; apertura cocina `#19`; muro de carga fuera. Sin href a products no `live` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=division-espacios-pladur`; `service=pladur`; `relatedServices[]` — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |

Шаблон: `ProductLandingTemplate`. Copy: `lib/product-landings/copy-division-espacios-pladur.ts` (aún no cableado).

Воронка UI: Hero → Trust → About → pains → offer → fit → benefits → process 6 → FAQ → CTA. Sin testimonials ni teaser: 0 tagged.

## Чеклист страницы

- [x] Title / H1 / meta
- [x] Scope + границы
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ
- [x] Связи в UI
- [x] Evidence (0 tagged)
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/division-espacios-pladur.md`](../../alcance-proyecto/division-espacios-pladur.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `division-espacios-pladur`. `service` = `pladur`.
