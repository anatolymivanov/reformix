# Quality gate — Product Layer draft ×30 + alcance ×30

**Date:** 2026-12-22  
**Canon:** [`PLAN.md`](./PLAN.md) §5.5 · §5.8 · §5.9 · §5.10 · §5.4b  
**Scope:** 30 publishable products (`draft`) + 30 product alcance (`draft`, Questions `approved`) + gate «0 live → sitemap/меню без product URL».  
**Prior:** [`quality-gate-2026-12-21.md`](./quality-gate-2026-12-21.md) (×26); wave2 `#36` `#39` `#40` `#41` (+ Merge `#37` `#38`).

---

## Verdict

| Slice | Result |
|-------|--------|
| Auto QA product-landings + alcance + hub + search + profiler | **PASS** (82 / 82) |
| Artifact inventory (spec / validation / alcance / copy / body) | **30 / 30** |
| HTTP smoke products + alcance | **60 / 60** · 200 · `noindex` |
| Intent hubs `#1–4` | **200** · `noindex` (preview `next dev`; sitemap без hub/product) |
| Sitemap product leak | **0** |
| Home Profiler `#que-necesitas` | **present** |
| Ship blockers for draft DoD | **None** |

Чеклист §5.5 / §5.8 на `draft` **закрыт** для ×30. Пункты shipment (`live`, indexable хабы, sitemap products, CTA alcance из заявки) — пакет публикации, не этот gate.

---

## Auto QA snapshot

| Gate | Result |
|------|--------|
| Registry `#1–41`, 30 publishable, 7 merge, 0 live | **PASS** |
| Namespace vs leaf / hubs / reserved | **PASS** |
| Unique H1 / title; process ×6 | **30 / 30** |
| `availableZones` = `all`; `canSetProductLive` | **30 / 30** |
| Geo featured cap ≤10 / city + leaf forks preview | **PASS** |
| Contact §5.9 scalar `service` + `relatedServices` | **PASS** |
| Product alcance configs (29 + dedicated `#5`) | **PASS** |
| Alcance hub catalog covers leaf + 30 product drafts | **PASS** |
| Site-search preview products ×30 | **PASS** |
| Profiler axes + soft prior | **PASS** |
| Questions `approved` in alcance specs | **30 / 30** |

Commands:

```text
node --experimental-strip-types --import ./tools/register-ts-ext.mjs --test \
  lib/product-landings/registry.test.ts \
  lib/product-landings/geo.test.ts \
  lib/product-landings/contact.test.ts \
  lib/product-landings/copy.test.ts \
  lib/product-landings/profiler.test.ts \
  lib/product-landings/hubs.test.ts \
  lib/alcance-product.test.ts \
  lib/alcance-registry.test.ts \
  lib/alcance-hub-catalog.test.ts \
  lib/site-search/site-search.test.ts
```

---

## Smoke (full matrix)

Base: `http://127.0.0.1:3000` (`next dev`).

| Surface | Count | Checks |
|---------|------:|--------|
| `/{slug}/` | 30 | HTTP 200 · `noindex` · CTA `productId=` · без `desde N €` |
| `/alcance-proyecto/{slug}/` | 30 | HTTP 200 · `noindex` |
| `/soluciones` `/actuaciones` `/problemas` `/situaciones` | 4 | HTTP **200** · `noindex` (draft preview; прод при 0 `live` = 404) |
| `/` Profiler | 1 | `#que-necesitas` |
| `sitemap.xml` | 1 | 0 product paths |

Wave2 URLs in matrix: `vivienda-fria-aislamiento`, `obra-en-vivienda-habitada`, `reformas-vivienda-heredada`, `reformas-segunda-residencia`.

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

- [x] URL `/alcance-proyecto/{slug}/` для всех 30
- [x] `scopeId` = `productId`; `kind: product`
- [x] Questions: approved (R1 / wave2)
- [x] Body implemented (29 config-driven + dedicated `#5`)
- [x] Shared shell Documentos + Contacto
- [x] CTA alcance из заявки / registry `live` — **отложено** до пакета публикации (ожидаемо)

### Tracking / contact (§5.9) на draft

- [x] CTA несёт стабильный `productId`
- [x] `service` scalar или omit; не массив
- [x] Lead accept для draft только в `development`
- [x] Вне `live` path-tracking `inferProductIdFromPath` пустой (ожидаемо)

### Хабы / меню (§5.4b)

- [x] Intent-хабы и Soluciones: preview `next:dev` + `noindex`; в прод при 0 live не публикуются
- [x] Меню не ссылается на draft products в SEO-контуре прод

---

## Soft residuals (не gate-fail)

1. **Часть products без `featuredZones`** — норма: city-hub cap 10.
2. **Sync `params` warning** на `/[slug]` в Next 15 — существующий warning; страницы отдают 200.
3. **Contact «siguiente paso» → product alcance** — только после `live` пакета.

---

## Deferred to live package (не этот gate)

| Item | Почему не закрыт здесь |
|------|------------------------|
| `status: live` ×30 products + product alcance CTA | Один выкат; **сейчас не делаем** |
| Intent-хабы `#1–4` indexable + меню Soluciones | Нужны live products |
| Sitemap `index` для products | Только live |
| robots `index,follow` на products | Только live |

---

## Method

1. Unit tests listed above (82 pass).
2. Inventory: spec + validation + alcance docs + copy + body + zones для 30 publishable.
3. Full HTTP smoke 60 URLs + hubs noindex + sitemap leak + home profiler against running Next dev server.
