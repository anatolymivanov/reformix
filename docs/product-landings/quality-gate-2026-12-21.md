# Quality gate — Product Layer draft ×26 + alcance ×26

**Date:** 2026-12-21  
**Canon:** [`PLAN.md`](./PLAN.md) §5.5 · §5.8 · §5.9 · §5.10 · §5.4b  
**Scope:** 26 publishable products (`draft`) + 26 product alcance (`draft`, Questions `approved`) + gate «0 live → хабы/sitemap/меню без product URL».

---

## Verdict

| Slice | Result |
|-------|--------|
| Auto QA product-landings + alcance | **PASS** (56 / 56) |
| Artifact inventory (spec / validation / alcance) | **26 / 26** |
| HTTP smoke products + alcance | **52 / 52** · 200 · `noindex` |
| Intent hubs `#1–4` | **404** (correct at 0 `live`) |
| Sitemap product leak | **0** |
| Ship blockers for draft DoD | **None** |

Чеклист §5.5 / §5.8 на `draft` **закрыт**. Пункты shipment (`live`, хабы, sitemap, CTA alcance из заявки) — пакет публикации, не этот gate.

---

## Auto QA snapshot

| Gate | Result |
|------|--------|
| Registry `#1–35`, 26 publishable, 5 merge, 0 live | **PASS** |
| Namespace vs leaf / hubs / reserved | **PASS** |
| Unique H1 / title; title ≤60; meta ≤160; process ×6 | **26 / 26** |
| `availableZones` = `all`; `canSetProductLive` | **26 / 26** |
| Geo featured cap ≤10 / city + leaf forks preview | **PASS** |
| Contact §5.9 scalar `service` + `relatedServices` | **PASS** |
| Product alcance configs (25 + dedicated `#5`) | **PASS** |
| Alcance hub catalog covers leaf + product drafts | **PASS** |
| Questions `approved` in alcance specs | **26 / 26** |

Commands:

```text
node --experimental-strip-types --import ./tools/register-ts-ext.mjs --test \
  lib/product-landings/registry.test.ts \
  lib/product-landings/geo.test.ts \
  lib/product-landings/contact.test.ts \
  lib/product-landings/copy.test.ts \
  lib/alcance-product.test.ts \
  lib/alcance-registry.test.ts \
  lib/alcance-hub-catalog.test.ts
```

---

## Smoke (full matrix)

Base: `http://127.0.0.1:3000` (`next dev`).

| Surface | Count | Checks |
|---------|-------|--------|
| `/{slug}/` | 26 | HTTP 200 · `noindex` · CTA `/contacto?productId=` · без teaser proyectos · без €-цифр · без CTA на alcance |
| `/alcance-proyecto/{slug}/` | 26 | HTTP 200 · `noindex` |
| `/soluciones` `/actuaciones` `/problemas` `/situaciones` | 4 | HTTP **404** |
| `sitemap.xml` | 1 | 0 product paths |

---

## Checklist — PLAN §5.5 / §5.8 (на `draft`)

### Product form

- [x] Уникальные title / H1 / meta
- [x] Scope + границы в copy (fit / offer / FAQ)
- [x] Связи в UI (`relatedServices` + `relatedProducts` где заданы)
- [x] CTA на `/contacto?productId=` (+ `service` при `primaryService`)
- [x] Без цен-цифр / «desde N €»
- [x] Proyectos-teaser скрыт (0 tagged bank; template без блока)
- [x] Fallback evidence зафиксирован в `specs/{productId}.md`
- [x] `availableZones` ≠ `unconfigured` (все `all`)
- [x] Превью только `next dev`; прод-навигация без draft URL
- [x] Sitemap без product paths

### Product × leaf alcance (§5.8)

- [x] URL `/alcance-proyecto/{slug}/` для всех 26
- [x] `scopeId` = `productId`; `kind: product`
- [x] Questions: approved (R1)
- [x] Body implemented (25 config-driven + dedicated `#5`)
- [x] Shared shell Documentos + Contacto
- [x] CTA alcance из заявки / registry `live` — **отложено** до пакета публикации (ожидаемо)

### Tracking / contact (§5.9) на draft

- [x] CTA несёт стабильный `productId`
- [x] `service` scalar или omit; не массив
- [x] Lead accept для draft только в `development` (`canAcceptProductLead` ≡ `canRenderProductPage`)
- [x] Вне `live` path-tracking `inferProductIdFromPath` пустой (ожидаемо)

### Хабы / меню (§5.4b)

- [x] Intent-хабы и Soluciones не публикуются при 0 live
- [x] Меню не ссылается на draft products

---

## Soft residuals (не gate-fail)

1. **14 products без `featuredZones`** — норма: city-hub cap 10; ядро 8 всегда в featured. Остальные доступны через `availableZones: all` и leaf-развилки, не обязаны быть на каждом city hub.
2. **`#5` `projectTags: ['cambio-banera-por-ducha']` при 0 tagged proyectos** — teaser всё равно скрыт; tag зарезервирован под будущие фичи.
3. **Contact submit с draft URL** работает только в `next dev`; в production draft URL = 404 / notFound.

---

## Deferred to live package (не этот gate)

| Item | Почему не закрыт здесь |
|------|------------------------|
| `status: live` ×26 products + ×26 alcance | Один выкат |
| Intent-хабы `#1–4` + меню Soluciones | Нужны live products |
| Sitemap `index` для products | Только live |
| CTA «siguiente paso» → product alcance из заявки | Alcance shipment DoD |
| robots `index,follow` на products | Только live |

---

## Method

1. Unit tests listed above (56 pass).
2. Inventory script: spec + validation + alcance docs + FAQ ≥3 + Questions approved + zones.
3. Full HTTP smoke 52 URLs + hubs 404 + sitemap leak check against running Next dev server.
