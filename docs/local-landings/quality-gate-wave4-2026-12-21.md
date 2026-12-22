# Quality gate — Wave 4 proof cities

**Date:** 2026-12-21 (post editorial raise)  
**Canon:** [`playbook-geo.md`](./playbook-geo.md) §3 · [`geo-editorial-standard.md`](./geo-editorial-standard.md) §8 · [`wave4-g5-proof-cities.md`](./wave4-g5-proof-cities.md)  
**Tool:** [`tools/qg-wave4-proof.ts`](../../tools/qg-wave4-proof.ts)

**Scope:** 4 hubs + 10 geo surfaces (EPR×2 · LLO×2 · Premià×2 · SCV×4).

---

## Verdict

| Slice | Result |
|-------|--------|
| Auto QA `lib/zonas/zonas.test.ts` | **PASS** |
| Schema `lib/schema/zonas.test.ts` | **PASS** |
| Editorial QG Wave 4 | **265 PASS · 0 SOFT · 0 FAIL** |
| HTTP smoke 14/14 | **200** · CTA present · Process absent on geo |
| Raise diverge (EPR↔LLO baños · LLO↔SCV alicatado) | **Jaccard &lt; 0.55** |
| Ship blockers | **None** |

---

## Auto QA snapshot

| Gate | Result |
|------|--------|
| Unique packs | EPR×2 · LLO×2 · Premià×2 · SCV×4 |
| Hub landings wired | EPR/LLO/Premià ×2 · SCV ×4 |
| Banned / AI stamps / wave stamps (`Tres encargos`, `se mueve por`) | **0** |
| Origin leak / hub origin FAQ | **0** |
| WA↔sections overlap | **0** |
| Cross-leaf FAQ (within city) | **0** |
| Entity angles + waste L3 | **10 / 10** geo |
| Meta title 45–60 · meta desc in band | **10 / 10** |
| Price cue (`coste` / `precio` / `presupuesto`) | **10 / 10** |
| FAQ ×4 / WA ×3 / sections 3–4 / districts 3–5 | **10 / 10** |

---

## Soft residual

None after district-title rebalance (EPR/LLO baños · Premià pintura).

Proof teasers remain honest-hidden (0 exact `city×service` ≥2 tags) — not a ship blocker.

---

## Smoke

Base: `http://localhost:3000` · **14 / 14** HTTP 200 · `/contacto` present · Process section **absent** on all 10 geo samples.

| Surface | URL |
|---------|-----|
| Hubs ×4 | `/zonas/esparreguera` · `/zonas/lloret-de-mar` · `/zonas/premia-de-mar` · `/zonas/sant-cugat-del-valles` |
| Geo ×10 | EPR baños/cocinas · LLO baños/alicatado · Premià habitaciones/pintura · SCV integrales/baños/alicatado/alba |

---

## Method

1. `node --experimental-strip-types --import ./tools/register-ts-ext.mjs lib/zonas/zonas.test.ts`
2. `node --experimental-strip-types --import ./tools/register-ts-ext.mjs lib/schema/zonas.test.ts`
3. `node --experimental-strip-types --import ./tools/register-ts-ext.mjs tools/qg-wave4-proof.ts`
4. HTTP smoke hubs + geo (CTA + no Process on geo)

---

## Checklist — playbook §3

- [x] No banned / meta-jargon / wave stamps
- [x] FAQ ×4; WA ×3; price factors; scenario districts
- [x] Entities ≥3 + leaf-angles + waste
- [x] Raise pairs diverged (cross-city Jaccard)
- [x] `zonas.test.ts` + schema green
- [x] Smoke 200 · CTA · Process off geo
- [ ] GSC после индексации
