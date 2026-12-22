# Product — Acuchillado y barnizado de parquet

**productId:** `acuchillado-barnizado-parquet` (immutable; = tracking)  
**slug:** `acuchillado-barnizado-parquet` → `https://www.reformix.barcelona/acuchillado-barnizado-parquet/`  
**scopeId:** `acuchillado-barnizado-parquet` → `/alcance-proyecto/acuchillado-barnizado-parquet/` (`noindex`)  
**# в смете:** `#13`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md).  
Validation: [`validation/acuchillado-barnizado-parquet.md`](../validation/acuchillado-barnizado-parquet.md) → **Separate** (2026-12-21).  
Registry не меняем.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Acuchillado y barnizado de parquet |
| Title | Acuchillado y barnizado de parquet en Barcelona y Vallès |
| Meta | Lijamos y barnizamos el parquet de madera que ya tienes. El laminado no se acuchilla. Barcelona y Vallès. |
| Primary intent (1 фраза) | Acuchillar y barnizar parquet existente |
| Не путать с | instalar parquet o laminado nuevo → `#8`; vinilo → `#9`; oficio carpintería → `/carpinteria` |

Hero (черновик): Recuperamos la madera: lijamos el barniz viejo, reparamos lamas sueltas si se pueden salvar y aplicamos el acabado. Un laminado no entra en esta máquina.

Запрещено: acuchillar laminado; vender suelo nuevo como este product.

## Scope страницы

Чем URL **не** является:

1. ≠ instalar parquet o laminado (`#8`).
2. ≠ suelo vinílico (`#9`).
3. ≠ carpintería general (`/carpinteria`).

**Incluye:** lijado del parquet de madera; emplaste de juntas si procede; barniz o acabado; reparación puntual de lamas; rodapié si se desmonta y se vuelve a poner.

**No incluye:** acuchillar laminado o vinilo; sustituir todo el suelo; pintar paredes.

**Eligibility / ограничения:**

- Solo madera (maciza o multicapa lijable). Laminado → no.
- Espesor restante y humedad: si la lama está podrida o muy fina, no se promete un acuchillado.
- Polvo: se protege la casa; no SLA de «en un día».

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `single-service` |
| `primaryService?` | `carpinteria` |
| `relatedServices` | `carpinteria` |
| `relatedProducts` | `instalacion-parquet-laminado` |
| `relatedGroups` / `primaryGroup` | `suelos` / `suelos` |

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** |
| Fallback evidence | oficio carpintería; process; presupuesto cerrado |

Ninguna ficha published es acuchillado. No teaser.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | pisos con parquet de madera oscurecido o rayado |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/carpinteria` — *¿Buscas carpintería de la reforma?* (PLAN: related `#8` / hub; `#8` aún no live → leaf) |
| Развилки (текст) | suelo nuevo `#8`; laminado no se lija. Leaf `/carpinteria`: когда URL рендерится — *¿El parquet de madera pide acuchillado y barniz?* → этот URL |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=acuchillado-barnizado-parquet`; `service=carpinteria`; `relatedServices[]` — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |

Шаблон: `ProductLandingTemplate`. Copy: `lib/product-landings/copy-acuchillado-barnizado-parquet.ts` (aún no cableado).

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

Вопросы: [`docs/alcance-proyecto/acuchillado-barnizado-parquet.md`](../../alcance-proyecto/acuchillado-barnizado-parquet.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `acuchillado-barnizado-parquet`. `service` = `carpinteria`.
