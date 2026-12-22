# Product — Abrir la cocina al salón: tabique, carga y trámite

**productId:** `apertura-cocinas-al-salon` (immutable; = tracking)  
**slug:** `apertura-cocinas-al-salon` → `https://www.reformix.barcelona/apertura-cocinas-al-salon/`  
**scopeId:** `apertura-cocinas-al-salon` → `/alcance-proyecto/apertura-cocinas-al-salon/` (`noindex`)  
**# в смете:** `#19`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md).  
Validation: [`validation/apertura-cocinas-al-salon.md`](../validation/apertura-cocinas-al-salon.md) → **Refine** (2026-12-21).  
Registry не меняем.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Abrir la cocina al salón: tabique, carga y trámite |
| Title | Abrir la cocina al salón en Barcelona y Vallès |
| Meta | Abrimos la cocina al salón después de ver si el muro es tabique o carga, y el trámite de distribución. La cocina nueva es opción, no el paquete obligatorio. Barcelona y Vallès. |
| Primary intent (1 фраза) | Abrir cocina al salón: tabique, carga y trámite |
| Не путать с | presentarse como arquitecto; solo renovar muebles → `#7`; reforma de cocina entera → `/reformas-cocinas`; dividir con pladur → `#18` |

Hero (черновик): Primero se mira el muro: tabique, carga o bajantes de comunidad. Si hay carga, entra técnico y viga; no se tira igual. Reformix ejecuta la obra; no se presenta como arquitecto.

Запрещено: *cualquier muro se puede tirar*; *somos arquitectos*; cocina nueva como obligatorio; 24h.

## Scope страницы

Чем URL **не** является:

1. ≠ renovar frentes y encimera (`#7`).
2. ≠ reforma integral de cocina como oferta principal (`/reformas-cocinas`).
3. ≠ levantar un tabique para dividir (`#18`).

**Incluye (según el caso):** visita de eligibility; derribo de tabique; apeo / viga si hay carga, con técnico externo; remates de pladur o albañilería; electricidad de la zona abierta; pintura de lo tocado; comunicación / trámite de distribución según el caso.

**No incluye:** proyecto de arquitecto firmado por Reformix; cocina nueva obligatoria; prometer que todo muro cae.

**Eligibility / ограничения:**

- Primero: tabique / carga / bajantes. Carga → técnico + viga, no «tiramos igual».
- Bajantes o elementos de comunidad → no cerrar como tabique interior.
- Cocina nueva: opción, no paquete.
- Técnico de estructuras: externo. Reformix no se presenta como arquitecto.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | `reformas-cocinas` |
| `relatedServices` | `albanileria`, `pladur`, `reformas-cocinas`, `electricidad`, `pintura-interior` |
| `relatedProducts` | `division-espacios-pladur`, `renovacion-cocina-sin-obra` |
| `relatedGroups` / `primaryGroup` | `cocina` / `cocina` |

Técnico de estructuras no es leaf del catálogo: se nombra como externo en eligibility, no se añade a `relatedServices`.

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos ahora | **0** |
| Fallback evidence | oficios del registry; process de eligibility; presupuesto cerrado |

`reforma-integral-piso-vilanova-i-la-geltru` entrega salón y cocina juntos dentro de un integral — no es alcance único de apertura. No teaser.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | pisos con cocina cerrada; primer pregunta: carga vs tabique |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/reformas-cocinas` — *¿Además hay que reformar la cocina?* |
| Развилки (текст) | renovar sin picar `#7`; tabique nuevo `#18`. Sin href a products no `live` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=apertura-cocinas-al-salon`; `service=reformas-cocinas`; `relatedServices[]` — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |

Шаблон: `ProductLandingTemplate`. Copy: `lib/product-landings/copy-apertura-cocinas-al-salon.ts` (aún no cableado).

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

Вопросы: [`docs/alcance-proyecto/apertura-cocinas-al-salon.md`](../../alcance-proyecto/apertura-cocinas-al-salon.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `apertura-cocinas-al-salon`. `service` = `reformas-cocinas`.
