# Hero AI — master prompt + кандидаты

Канон для генерации обложек product-лендингов (ChatGPT Images / DALL·E и аналоги).  
Реальные fotos проектов (`public/images/proyectos/**`) **не заменяются** этим пайплайном — AI только для атмосферного hero, не как «obra Reformix».

Связанные каноны: [`image-assets-contract.md`](../guides/image-assets-contract.md) · Hero UI: `app/components/blocks/Hero.tsx`.

---

## 1. Как пользоваться

1. Вставить **§2 Master prompt** целиком.
2. Добавить **Micro prompt** страницы (сцена + фокус + запреты сцены).
3. Сгенерировать **2–3 варианта**, выбрать один глазом поверх реального H1 (десктоп + мобайл).
4. Экспорт → crop → WebP → имя `{servicio}-{detalle}-hero.webp` → XMP по image-assets-contract → путь в `copy-*.ts`.  
После сдачи пачки: полный пайплайн **P8** в [`hero-ai-tracker.md`](./hero-ai-tracker.md) (тема↔кадр, SEO-имя, strip AI, XMP, `alt`, wire).

Микро-промпты (81 wired): [`hero-ai-micros/ALL.md`](./hero-ai-micros/ALL.md).  
Шаблон микро: §4.  
Исполнение / статусы: [`hero-ai-tracker.md`](./hero-ai-tracker.md).

---

## 2. Master prompt (вставлять целиком)

```text
You are generating a full-bleed website HERO background photo for Reformix Barcelona — a residential reform / renovation company in Greater Barcelona (not luxury staging, not a furniture catalog).

PURPOSE
- Atmospheric cover for a service landing page **or** a geo city hub (see micro).
- Service / product / leaf: believable finished Spanish apartment interior (or exterior only if the micro says so): Mediterranean / Barcelona housing stock — compact rooms, realistic materials, daylight.
- Geo city hub (`/zonas/{city}/`): **exterior of the place** — residential street, facades, housing stock. Not a renovated living room. Not a catalog of finished interiors.
- NOT a documentation of a real Reformix job. Do not invent logos, project IDs, or “before/after” labels.

LAYOUT FOR WEB HERO (critical)
- Ultra-wide landscape, roughly 16:9 or 3:2, high resolution.
- Composition: subject and visual weight on the RIGHT half of the frame; LEFT third quieter and less busy so white headline + CTA can sit on a dark overlay.
- Leave calm negative space on the left (soft wall, soft blur, or empty floor plane). Avoid strong vertical clutter on the left edge.
- Eye-level or slight wide-angle photo (interior for services; street/facade exterior for geo hubs); natural depth of field (subject sharper, distant edges softer). No Dutch tilt, no fisheye, no collage, no split-screen, no picture-in-picture.

BRAND / COLOR PALETTE (subtle — in materials and light, not graphic design)
- Primary navy / deep blue undertones: #002e7c (shadows, cool daylight bounce, distant sky if any).
- Warm terracotta / clay accents used sparingly: #B84A2A (small objects, wood stain, tile nuance — never dominant neon orange).
- Soft beige / sand: #F3e9d2 (walls, textiles, warm plaster).
- Neutral light gray / off-white: #F2f2f2 and clean whites for finished surfaces.
- Overall: warm daylight + cool shadow balance; professional, calm, trustworthy. Avoid purple/magenta AI aesthetic, neon glow, cyberpunk, oversaturated HDR.

STYLE
- Photorealistic architectural interior photography.
- Clean, recently finished renovation — tidy, empty of clutter, ready to live in.
- Materials look real: ceramic tile, porcelain, wood, laminate, vinyl, plaster, paint, aluminum/steel fittings — honest textures, not CGI plastic.
- Soft natural window light; gentle contrast; no harsh flash.

HARD PROHIBITIONS (always)
- No people, no body parts, no hands, no silhouettes of people.
- No animals.
- No text of any kind: no letters, numbers, logos, watermarks, brand names, street signs, UI, stickers, magazine covers, book spines with readable titles.
- No Reformix logo (logo is overlaid by the website).
- No fake blueprints, floor plans, clipboard, measuring tape as hero subject, “AI badge”, holograms.
- No gore, mold close-ups as the main subject, flooding disaster porn, black mold horror (unless a micro prompt explicitly asks a restrained “problem atmosphere”, still without text).
- No luxury palace / Dubai marble mansion look; no American suburban McMansion.
- No stock-photo smiling family vibe; no lifestyle props that scream “catalog”.
- No floating product cutouts, no isometric 3D, no illustration, no watercolor, no anime.

OUTPUT
- Single photograph, one scene, edge-to-edge.
- Ready to sit under a semi-transparent dark gradient overlay with white typography on the left.
```

---

## 3. Кандидаты на новую обложку

Критерии отбора (сейчас):  
(A) ассет **общий** на ≥2 products, (B) ассет **слабо релевантен** теме, (C) высокий коммерческий приоритет product-слоя.

Merge (`#16 #20 #22 #27 #31 #37 #38`) — **вне списка** (нет своего URL).

### Волна 1 — отдельные обложки (приоритет)

| # | productId / slug | Сейчас hero | Почему кандидат |
|---|------------------|-------------|-----------------|
| 5 | `cambio-banera-por-ducha` | `reformas-de-banos-en-barcelona.webp` | Флагман; делит baño-ассет с #15/#29 |
| 15 | `instalacion-mamparas` | тот же baños | Нужен кадр про mampara / ducha, не «baño entero» |
| 8 | `instalacion-parquet-laminado` | `alicatado-y-solados.webp` | Нерелевантно (плитка) |
| 9 | `instalacion-suelo-vinilico` | `reformas-integrales-de-pisos-…` | Слишком общий piso |
| 13 | `acuchillado-barnizado-parquet` | `carpinteria-en-barcelona.webp` | Нерелевантно (carpintería) |
| 12 | `instalacion-armarios-empotrados` | `montaje-muebles-cocinas.webp` | Кухонный монтаж ≠ armarios |
| 10 | `instalacion-puertas-interiores` | `carpinteria-en-barcelona.webp` | Общий oficio; нужен кадр двери |
| 6 | `quitar-gotele-alisar-paredes` | `pintura-interior.webp` | Общий; сцена «lisas vs gotelé» |
| 14 | `instalacion-encimeras` | `reforma-cocina-moderna.webp` | Слишком wide cocina |
| 17 | `instalacion-falsos-techos` | `pladur-en-barcelona.webp` | Делит pladur с #18/#26 |
| 18 | `division-espacios-pladur` | тот же pladur | Нужна сцена tabique / división |
| 7 | `renovacion-cocina-sin-obra` | `reformas-de-cocinas-…` | Акцент *sin obra* / fronts / surface |
| 19 | `apertura-cocinas-al-salon` | `reformas-cocinas.webp` | Нужен open-plan / vacío de tabique |
| 25 | `insonorizacion-viviendas` | `ventanas-aluminio.webp` | Слабо (окна ≠ insonorización) |
| 36 | `vivienda-fria-aislamiento` | `aislamiento-termico-…` | Ок как leaf-reuse; лучше «pared fría / confort» |
| 33 | `reformas-viviendas-para-vender` | `reformas-barcelona-salon-hero.webp` | Дефолтный salon fallback |

### Волна 2 — после волны 1 (общие / ситуационные)

| # | productId / slug | Сейчас | Заметка |
|---|------------------|--------|---------|
| 21 | `reparacion-humedades` | impermeabilizaciones | Диагностика; осторожная атмосфера, без horror-mold |
| 23 | `reparacion-danos-por-agua` | fontanería | Восстановление после аварии, не труба крупным планом |
| 24 | `moho-y-condensacion` | aislamiento térmico | Не делить с #36; сдержанный «condensación» |
| 26 | `reparacion-techos-tras-filtraciones` | pladur | Чистый отремонтированный techo |
| 11 | `rehabilitacion-fachadas` | rehabilitacion casas | Уже ближе; AI только если нужен fresher look |
| 28 | `puesta-a-punto-viviendas` | pintura | Сейчас = #6; нужна «vivienda lista» |
| 29 | `adaptacion-viviendas-accesibilidad` | baños | Сцена accesible (ducha a ras, sin people) |
| 32 | `reformas-pisos-para-alquilar` | integrales pisos | Отличить от #28/#33 |
| 35 | `reparacion-desperfectos-fin-alquiler` | habitaciones | «desperfectos / repasos», не bedroom lifestyle |
| 39 | `obra-en-vivienda-habitada` | integrales | Фазы / аккуратная obra без людей |
| 40 | `reformas-vivienda-heredada` | integrales | Атмосфера «casa antigua → orden» |
| 41 | `reformas-segunda-residencia` | integrales | Temporada / cerramiento light |
| 30 | `servicios-para-administradores-fincas` | integrales | B2B; лучше нейтральный portal/comunidad **без** текста на почтовых ящиках |
| 34 | `adecuacion-locales-nuevos-inquilinos` | locales retail | Уже ближе; низкий приоритет AI |

### Вне AI-волны (пока)

| Что | Почему |
|-----|--------|
| Хабы `/soluciones` `/actuaciones` `/problemas` `/situaciones` | Общие обложки ок; не плодить 4 «красивых» AI без нужды |
| Alcance `/alcance-proyecto/*` | `noindex`; hero не SEO-приоритет |
| Proyectos | Только реальные fotos + watermark |
| Leaf с уже сильным ассетом (salones, cocinas…) | Сначала product-слой |
| Leaf из старого отчёта без ассета (`carpinteria`, `recibidores`, `terrazas`, `aislamiento`) | Отдельная очередь **после** product волны 1 |
| Geo city hubs `/zonas/{city}/` | 37 уникальных **экстерьеров места**; каждый город на своём `hub-hero` |
| Geo-service `/zonas/{city}/{leaf}/` | Пока pillar leaf; кандидат: тот же city hub-hero, без нового AI-набора |
| `/zonas` + `/proyectos` hub + category hubs | Блок E закрыт P8; `/zonas` — только OG |
| `/proyectos/{slug}` | Только реальные fotos + watermark |

---

## 4. Шаблон Micro prompt

```text
MICRO — {productId}
Scene: {1–3 sentences: room type, finished state, key object in focus on the RIGHT}
Focus object: {what must be readable at a glance}
Materials: {tile / wood / vinyl / plaster…}
Light: {daylight from left/right window; soft}
Left third: {quiet wall / soft bokeh / empty floor — for headline}
Do NOT show: {page-specific bans, e.g. bathtub remaining, kitchen appliances brand logos…}
Mood: calm professional Barcelona reform, not luxury showroom.
Follow the Reformix hero master prompt strictly.
```

---

## 5. Приёмка кадра (чеклист)

- [ ] Нет текста / логотипов / людей / людей
- [ ] Сюжет читается на мобайле под оверлеем
- [ ] Левая треть достаточно спокойная для H1
- [ ] Не выглядит как дворец / CGI / purple AI
- [ ] Не путается с соседним product (mampara ≠ baño entero; vinilo ≠ parquet)
- [ ] Geo hub: экстерьер места, не интерьер квартиры и не каталог ремонтов
- [ ] Имя файла + WebP + XMP по image-assets-contract
- [ ] В `copy-{slug}.ts` обновлены `heroImage` + `heroImageAlt`

---

## 6. Журнал

| Дата | Что |
|------|-----|
| 2026-12-22 | Master prompt + список кандидатов зафиксированы |
| 2026-12-22 | Трекер: [`hero-ai-tracker.md`](./hero-ai-tracker.md) — оптимум 38 |
| 2026-12-22 | Микро ×38: [`hero-ai-micros/ALL.md`](./hero-ai-micros/ALL.md); P1 закрыт |
| 2026-12-22 | +37 geo city hubs; микро D; план 75 |
| 2026-12-22 | Geo hubs: экстерьер места, не интерьер квартиры |
| 2026-12-22 | P8: приёмка после сдачи обложек — см. tracker §P8 |
| 2026-12-22 | Geo hub covers: GPS = центроид municipio (исключение из strip GPS) |
| 2026-12-22 | Блок E: микро индексов и category hubs; `/proyectos` без AI |
| 2026-12-22 | `/proyectos` hub переведён на AI-микро; real fotos остаются на карточках |
| 2026-12-22 | Блок E: 6 обложек baked + wired; `/zonas` без фото в Hero |
|
