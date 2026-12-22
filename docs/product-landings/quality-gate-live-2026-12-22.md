# Quality gate — live package ×30 + new pages

**Date:** 2026-12-22  
**Canon:** [`PLAN.md`](./PLAN.md) §5.4b · §5.5 · §5.8 · §5.9  
**Scope:** 30 publishable products `live` + 30 product alcance `live` + intent hubs + new proyectos / wave4 geo / search / empresas.  
**Prior draft DoD:** [`quality-gate-2026-12-22.md`](./quality-gate-2026-12-22.md).  
**Local tree only.** Production `origin/main` is still the previous site until commit/push.

---

## Verdict

| Slice | Result |
|-------|--------|
| Production build (`content:validate` + `next build`) | **PASS** · 307/307 static pages |
| Unit tests after live flip | **PASS** |
| HTTP smoke live matrix | **144 / 144** |
| Products `index,follow` + `productId` CTA | **30 / 30** |
| Product alcance `noindex` | **30 / 30** |
| Intent hubs `#1–4` indexable | **PASS** |
| Sitemap `sitemap-soluciones.xml` | **30 products + hubs**; alcance not leaked |
| Header Soluciones / footer product groups | **PASS** |
| Product lead → product questionnaire CTA | **PASS** (no leaf fallback) |
| Ship blockers | **None** on the local tree |

`draft` on the 30 publishable products was a staged-publish gate, not unfinished pages. DoD draft ×30 closed the same day. Live is the actual project stage.

---

## What the previous `draft` boards hid

The boards still said 0 `live` after the pages, questionnaires, hubs preview, and DoD were done. The live package was more than a status flip:

1. `catalog-build.ts` accepted only `idea|draft` and set `featuredZones` only on `draft`.
2. Contact questionnaire CTA used leaf `service`; a product lead with `primaryService=reformas-banos` would have received the leaf baños questionnaire.
3. Tests still encoded 0 live / Soluciones hidden in production.

Those wiring gaps are closed. Product CTA on the landing still goes to `/contacto?productId=&service=`; the questionnaire is the post-lead step.

---

## Deploy blockers fixed

| Failure | Cause | Fix / lock |
|---------|--------|------------|
| `content:validate` missing image | `/images/proceso-paso-0${index + 1}.webp` | Explicit file map; validator errors on interpolated `/images/` |
| `next build` Partial payload | `sanitize*` required a complete payload | Sanitize accepts `Partial`; undefined keys skipped |
| `privacyConsent: boolean` vs `Record<string, string \| string[]>` | Index signature too narrow | Payload index allows boolean |
| Missing `kind` on 28 leaf `AlcanceServiceMeta` | Shared type widened, literals not updated | `kind: 'leaf'` on every leaf meta |
| `.ts` import suffixes in `lib/schema/*` | Next typecheck | Extensionless app imports |
| Footer `soluciones` not in `FooterSectionId` | Union too narrow | Narrow remaining footer branch |
| `scripts/` + `tools/` failed Next tsconfig | One-off files included in app typecheck | Exclude from Next `tsconfig` |

Rule: [`.cursor/rules/deploy-gates.mdc`](../../.cursor/rules/deploy-gates.mdc). `npm run dev` and `npm test` are not the Vercel gate.

---

## Live smoke

Base: `http://127.0.0.1:3000` (`next start` after production build).

| Surface | Count | Checks |
|---------|------:|--------|
| `/{slug}/` products | 30 | 200 · `index` · CTA `productId=` · no `desde N €` · h1 |
| `/alcance-proyecto/{slug}/` | 30 | 200 · `noindex` |
| `/soluciones` `/actuaciones` `/problemas` `/situaciones` | 4 | 200 · indexable · h1 |
| City hubs `/zonas/{city}` | 37 | 200 · h1 |
| `/proyectos/{slug}` | 33 | 200 · h1 |
| Extra hubs | home, empresas, buscar, proyectos index, alcance hub, 4 wave4 geo | 200 |
| `sitemap_index.xml` + `sitemap-soluciones.xml` | 2 | soluciones listed; 30 product paths; no alcance leak |

Browser re-check (production server):

- Home profiler + header `Reformas · Técnicos · Soluciones · Empresas`
- `/soluciones` H1 + 30 fichas
- `/actuaciones` family filters (Cocina → 3 fichas)
- `/cambio-banera-por-ducha` `index, follow`; CTA `/contacto?productId=cambio-banera-por-ducha&service=reformas-banos`
- Contact form preselects `reformas-banos`; form posts `productId`
- `/alcance-proyecto/cambio-banera-por-ducha` `noindex, nofollow, nocache`; product questions render
- `/zonas/sabadell` featured products (`Encargos habituales`)
- `/zonas/esparreguera/reformas-banos` product forks
- `/buscar?q=banera` ranks Cambio de bañera first
- `/servicios-para-empresas` administradores + tenant forks
- New proyecto `/proyectos/reforma-local-oficina-libreria-horta-guinardo-barcelona`

---

## Soft residuals (not gate-fail)

1. Some products have empty `featuredZones` — city-hub cap is 10.
2. Next 15 sync `params` warning on `/[slug]` — pre-existing; pages return 200.
3. `content:validate` still reports 6 pre-existing soft title/description warnings.
4. `/equipo/` remains paused; not a publish blocker for this package.
5. Commit/push not done.

---

## Method

1. Fix deploy blockers until `npm run build` exits 0 with no `next dev` sharing `.next`.
2. Flip 30 publishable statuses to `live` and wire sitemap / menu / featured / product-alcance CTA.
3. `npm test` + `content:validate`.
4. `npm run start` + HTTP smoke 144 URLs.
5. Browser re-check of menu, hubs, product CTA, alcance noindex, city featured, search, empresas, wave4 geo, new proyecto.
