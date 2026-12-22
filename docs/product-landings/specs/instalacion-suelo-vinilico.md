# Product — Instalación de suelo vinílico

**productId:** `instalacion-suelo-vinilico` (immutable; = tracking)  
**slug:** `instalacion-suelo-vinilico` → `https://www.reformix.barcelona/instalacion-suelo-vinilico/`  
**scopeId:** `instalacion-suelo-vinilico` → `/alcance-proyecto/instalacion-suelo-vinilico/` (`noindex`)  
**# в смете:** `#9`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md).  
Validation: [`validation/instalacion-suelo-vinilico.md`](../validation/instalacion-suelo-vinilico.md) → **Separate** (2026-12-21).  
Registry не меняем.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Instalación de suelo vinílico |
| Title | Instalación de suelo vinílico en Barcelona y Vallès |
| Meta | Instalamos suelo vinílico o SPC, también sobre baldosa cuando la base lo permite. Distinto del laminado y del gres. Barcelona y Vallès. |
| Primary intent (1 фраза) | Instalar suelo vinílico o SPC |
| Не путать с | parquet laminado → `#8`; solado cerámico → `/alicatado`; acuchillado → `#13` |

Hero (черновик): El vinilo o SPC se coloca sobre una base plana y sella mejor el agua que un laminado. En cocina o baño de diario el criterio no es el mismo que en un salón de lama.

Запрещено: mezclar H1 con parquet; prometer que cualquier baldosa admite overlay.

## Scope страницы

Чем URL **не** является:

1. ≠ parquet o laminado (`#8`).
2. ≠ solado de gres (`/alicatado`).
3. ≠ acuchillar madera (`#13`).

**Incluye:** preparar base; colocación de lamas o losetas vinílicas / SPC; juntas y perfiles; rodapié si entra; retirada del suelo anterior si se pide.

**No incluye:** impermeabilizar un baño entero como reforma; cambiar sanitarios; lijar el suelo nuevo.

**Eligibility / ограничения:**

- Base plana. Juntas de baldosa muy marcadas pueden telegrafiarse: hay que nivelar o no overlay.
- Humedad de solera → visita.
- Zona húmeda: el vinilo ayuda, no sustituye una impermeabilización de reforma de baño.
- Overlay *sin demolición* vive aquí como eligibility, no como product `#20`.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | — |
| `relatedServices` | `carpinteria`, `albanileria` |
| `relatedProducts` | `instalacion-parquet-laminado`, `acuchillado-barnizado-parquet` |
| `relatedGroups` / `primaryGroup` | `suelos` / `suelos` |

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** |
| Fallback evidence | process + base + presupuesto cerrado |

Banco 13 published: ninguna ficha es instalación de vinilo en vivienda. Validation cita un borrador local de caso vinílico en Eixample — **no** published; no teaser.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | cocinas, pasillos, pisos con baldosa; overlay cuando la base lo permite |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/albanileria` — *¿Hay que preparar la base del suelo?* |
| Развилки (текст) | laminado `#8`, gres `/alicatado`, acuchillado `#13`. Sin href a products no `live` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=instalacion-suelo-vinilico`; `service` omit; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |
| Leaf | нет leaf suelos; carpintería / albañilería cierran el oficio. Когда URL рендерится (`live` или draft в `next dev`): развилка vinilo/SPC → этот URL |

Шаблон: `ProductLandingTemplate`. Без секции `Áreas de Servicio`. Copy: `lib/product-landings/copy-instalacion-suelo-vinilico.ts` (aún no cableado en `product-copy.ts`).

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

Вопросы: [`docs/alcance-proyecto/instalacion-suelo-vinilico.md`](../../alcance-proyecto/instalacion-suelo-vinilico.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `instalacion-suelo-vinilico`. `service` omit.
