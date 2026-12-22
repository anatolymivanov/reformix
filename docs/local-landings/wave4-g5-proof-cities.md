# G5 Wave 4 — proof cities (Esparreguera · Lloret · Premià · Sant Cugat +2)

**Статус:** ✅ shipped 2026-12-21  
**Триггер:** published proyectos в новых municipios + Sant Cugat alicatado/albañilería  
**Стратегия:** city-pack ≥2; proof ≠ gate; одинокие geo out.  
**Scope-источник:** [`docs/proyectos-drafts/20261221/DRAFT-список-работ.md`](../proyectos-drafts/20261221/DRAFT-список-работ.md) §Geo

---

## Scope (8 geo-service)

### Esparreguera (pack ×2)

| # | URL |
|---|-----|
| 1 | `/zonas/esparreguera/reformas-banos/` |
| 2 | `/zonas/esparreguera/reformas-cocinas/` |

### Lloret de Mar (pack ×2)

| # | URL |
|---|-----|
| 3 | `/zonas/lloret-de-mar/reformas-banos/` |
| 4 | `/zonas/lloret-de-mar/alicatado/` |

### Premià de Mar (pack ×2)

| # | URL |
|---|-----|
| 5 | `/zonas/premia-de-mar/reformas-habitaciones/` |
| 6 | `/zonas/premia-de-mar/pintura-interior/` |

### Sant Cugat del Vallès (+2; Wave 3 pack сохраняется)

| # | URL |
|---|-----|
| 7 | `/zonas/sant-cugat-del-valles/alicatado/` |
| 8 | `/zonas/sant-cugat-del-valles/albanileria/` |

Wave 3 остаются: `reformas-integrales-pisos` + `reformas-banos` → Sant Cugat total **4** landing.

### Out

- Одинокий geo; full-matrix; Castelldefels / Gavà / Castellar / Cornellà / Vilanova без отдельного pack в этой волне.

---

## Чеклист

- [x] `GEO_SELECTIVE_LANDINGS` ×8
- [x] Unique packs: `geo-content-esparreguera.ts` · `geo-content-lloret.ts` · `geo-content-premia.ts` · Sant Cugat +2
- [x] Waste L3: Can Comelles · La Suïssa · Can Ribalaigua; SCV Can Calopa + alicatado
- [x] Angles: `entities-angles-wave4-proof.ts`
- [x] Hub copy + service teasers
- [x] `zonas.test.ts` asserts
- [x] Smoke URL (dev) — hubs + 8 geo = 200
- [x] Quality gate / editorial raise — [`quality-gate-wave4-2026-12-21.md`](./quality-gate-wave4-2026-12-21.md) · `tools/qg-wave4-proof.ts` **265 PASS · 0 SOFT · 0 FAIL**
- [ ] GSC после индексации

**DoD:** 8× `landing` · unique copy · hub links · sitemap via `getAllLandingCells` · без цен · без invented proyectos.  
**Прогресс 2026-12-21:** Wave 4 **QG PASS** (post raise + district balance) — `zonas.test` · schema · QG 265/0/0 · smoke 14/14 + CTA.
