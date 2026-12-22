# Product — Instalación de parquet laminado

**productId:** `instalacion-parquet-laminado` (immutable; = tracking)  
**slug:** `instalacion-parquet-laminado` → `https://www.reformix.barcelona/instalacion-parquet-laminado/`  
**scopeId:** `instalacion-parquet-laminado` → `/alcance-proyecto/instalacion-parquet-laminado/` (`noindex`)  
**# в смете:** `#8`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/instalacion-parquet-laminado.md`](../validation/instalacion-parquet-laminado.md) → **Separate** (2026-12-21).  
Registry не меняем в этом пакете.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Instalación de parquet laminado |
| Title | Instalación de parquet laminado en Barcelona y Vallès |
| Meta | Instalamos parquet o suelo laminado, con base y rodapié según el caso. Sin confundirlo con gres, vinilo ni acuchillado. Barcelona y Vallès. |
| Primary intent (1 фраза) | Instalar parquet o suelo laminado |
| Не путать с | solado cerámico → `/alicatado`; vinilo → `#9`; acuchillado del parquet existente → `#13`; oficio carpintería → `/carpinteria` |

Hero (черновик): Colocamos lama a lama sobre una base nivelada, con junta de dilatación y rodapié. El laminado no se lija: si el suelo de madera ya está, es otro trabajo.

Запрещено: H1 de cerámica; overlay genérico `#20`; acuchillar laminado.

## Scope страницы

Чем URL **не** является:

1. ≠ solado de gres o porcelánico (`/alicatado`).
2. ≠ suelo vinílico o SPC (`#9`).
3. ≠ acuchillar y barnizar parquet existente (`#13`).

**Incluye (según el caso):** nivelar o preparar base; barrera de vapor o manta si el sistema lo pide; colocación flotante o encolada según producto; juntas, perfiles y rodapié; retirada del suelo anterior si entra en el alcance.

**No incluye por defecto:** demoler forjado; cambiar toda la carpintería de la casa; lijar el laminado nuevo o el viejo.

**Eligibility / ограничения:**

- Base plana y seca. Humedad de solera → visita; no cerrar precio a ciegas.
- Overlay sobre baldosa solo si el desnivel y las puertas lo permiten (eligibility *sin demolición* de suelos).
- Laminado hinchado por agua: no se acuchilla; se valora sustituir.
- Puertas que rozan al subir cota → se ajustan o se avisa antes.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | — (omit en contact) |
| `relatedServices` | `carpinteria`, `albanileria` |
| `relatedProducts` | `instalacion-suelo-vinilico`, `acuchillado-barnizado-parquet` |
| `relatedGroups` / `primaryGroup` | `suelos` / `suelos` |

## Proof

Preflight `#8` / group `suelos` · 2026-12-21. Banco: 13 published. `projectTags`: `[]`.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** |
| Fallback evidence | colocación + base; rodapié vía carpintería; process; presupuesto cerrado |

Не тегировать: reformas de piso o baño published (suelo es una partida dentro de otra obra). Ninguna ficha es instalación de parquet laminado como alcance único.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | все city-slug покрытия (акцент city-hub; блок только `live`, превью `next dev`) |
| Relevant-контекст | pisos con baldosa o parquet viejo; salones y dormitorios. Sin geo×product |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/carpinteria` — *¿Buscas carpintería de la reforma?* (нет leaf suelos) |
| Развилки (текст) | vinilo `#9`, acuchillado `#13`, cerámica leaf alicatado. Sin href a products no `live` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=instalacion-parquet-laminado`; `service` omit; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |

Шаблон: `ProductLandingTemplate`. Copy: `lib/product-landings/copy-instalacion-parquet-laminado.ts` (aún no cableado).

Воронка UI: Hero → Trust → About → pains → offer → fit → benefits → process 6 → FAQ → CTA. Sin testimonials ni teaser: 0 tagged.

## Чеклист страницы

- [x] Уникальные title / H1 / meta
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

Вопросы: [`docs/alcance-proyecto/instalacion-parquet-laminado.md`](../../alcance-proyecto/instalacion-parquet-laminado.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `instalacion-parquet-laminado`. `service` omit (нет `primaryService`).
