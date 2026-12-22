# Hero AI — трекер исполнения

Оптимальный максимум: **30 products** + **4 intent-хаба** + **4 leaf gaps** + **37 geo city hubs** + **6 блок E**.  
Блок E закрыт: `/zonas` (только OG) + `/proyectos` hub + 4 category hubs. Real fotos — только `/proyectos/{slug}`.  
Канон: [`hero-ai-master-prompt.md`](./hero-ai-master-prompt.md) · **все микро:** [`hero-ai-micros/ALL.md`](./hero-ai-micros/ALL.md) · ассеты: [`image-assets-contract.md`](../guides/image-assets-contract.md).

**Не в скоупе:** Merge-products · alcance (`noindex`) · proyectos (только real fotos) · geo-service (берут pillar leaf).

---

## Статусы пайплайна

| Код | Значение |
|-----|----------|
| `todo` | В плане, ничего не начато |
| `micro` | Микро-промпт написан |
| `gen` | Есть варианты генерации (черновики вне `public/` или в inbox) |
| `pick` | Выбран финальный кадр |
| `asset` | WebP + имя + XMP в `public/images/` |
| `wired` | Путь в copy / hub-copy / city-hub map |
| `done` | Приёмка по чеклисту master §5 |
| `skip` | Осознанно оставляем текущий ассет |
| `park` | Отложено (причина в Notes) |

Движение только вперёд по цепочке; откат → Notes + новый статус.

---

## Сводка

| Блок | План | done | skip | micro | gen+ | todo |
|------|------|------|------|-------|------|------|
| A · Products (30) | 30 | **30** | 0 | 0 | 0 | 0 |
| B · Intent hubs (4) | 4 | **4** | 0 | 0 | 0 | 0 |
| C · Leaf gaps | 4 | **4** | 0 | 0 | 0 | 0 |
| D · Geo city hubs (37) | 37 | **37** | 0 | 0 | 0 | 0 |
| E · Индексы + category hubs | 6 | **6** | 0 | 0 | 0 | 0 |
| **Всего** | **81** | **81** | **0** | **0** | **0** | **0** |

P8 закрыт для 81 кадров (A+B+C + 37 geo + блок E).

---

## Фазы исполнения

| Фаза | Что | DoD фазы | Status |
|------|-----|----------|--------|
| **P0** | Инфра | Master · Tracker · ALL micros | ✅ |
| **P1** | Микро ×75 | Все блоки в `hero-ai-micros/ALL.md` | ✅ |
| **P2** | Gen + pick волна 1 (16) | Выбранный кадр на каждый # A1 | ✅ |
| **P3** | Asset + wire волна 1 | WebP/XMP + `copy-*.ts` + приёмка | ✅ |
| **P4** | Gen → done волна 2 (14) | То же для A2 | ✅ |
| **P5** | Intent hubs | 4 hub covers или `skip` | ✅ |
| **P6** | Leaf gaps | 4 leaf covers или `skip` | ✅ |
| **P7** | Geo city hubs (37) | 37 covers + карта в `CityHubView` | ✅ |
| **P8** | Приёмка после сдачи обложек | Чеклист §P8 на каждый файл → `done` | ✅ 81/81 |

---

## A. Products — полный максимум (30)

Целевое имя: `{slug}-hero.webp` в `public/images/`.

### A1 · Волна 1

| # | productId | Target file | Status | Micro | Asset | Wired | Notes |
|---|-----------|-------------|--------|-------|-------|-------|-------|
| 5 | `cambio-banera-por-ducha` | `cambio-banera-por-ducha-hero.webp` | `done` | ALL | webp | wired | Флагман |
| 15 | `instalacion-mamparas` | `instalacion-mamparas-hero.webp` | `done` | ALL | webp | wired | ≠ #5 |
| 8 | `instalacion-parquet-laminado` | `instalacion-parquet-laminado-hero.webp` | `done` | ALL | webp | wired | |
| 9 | `instalacion-suelo-vinilico` | `instalacion-suelo-vinilico-hero.webp` | `done` | ALL | webp | wired | ≠ parquet |
| 13 | `acuchillado-barnizado-parquet` | `acuchillado-barnizado-parquet-hero.webp` | `done` | ALL | webp | wired | |
| 12 | `instalacion-armarios-empotrados` | `instalacion-armarios-empotrados-hero.webp` | `done` | ALL | webp | wired | |
| 10 | `instalacion-puertas-interiores` | `instalacion-puertas-interiores-hero.webp` | `done` | ALL | webp | wired | |
| 6 | `quitar-gotele-alisar-paredes` | `quitar-gotele-alisar-paredes-hero.webp` | `done` | ALL | webp | wired | ≠ #28 |
| 14 | `instalacion-encimeras` | `instalacion-encimeras-hero.webp` | `done` | ALL | webp | wired | |
| 17 | `instalacion-falsos-techos` | `instalacion-falsos-techos-hero.webp` | `done` | ALL | webp | wired | ≠ #18 |
| 18 | `division-espacios-pladur` | `division-espacios-pladur-hero.webp` | `done` | ALL | webp | wired | |
| 7 | `renovacion-cocina-sin-obra` | `renovacion-cocina-sin-obra-hero.webp` | `done` | ALL | webp | wired | |
| 19 | `apertura-cocinas-al-salon` | `apertura-cocinas-al-salon-hero.webp` | `done` | ALL | webp | wired | |
| 25 | `insonorizacion-viviendas` | `insonorizacion-viviendas-hero.webp` | `done` | ALL | webp | wired | |
| 36 | `vivienda-fria-aislamiento` | `vivienda-fria-aislamiento-hero.webp` | `done` | ALL | webp | wired | ≠ #24 |
| 33 | `reformas-viviendas-para-vender` | `reformas-viviendas-para-vender-hero.webp` | `done` | ALL | webp | wired | |

### A2 · Волна 2

| # | productId | Target file | Status | Micro | Asset | Wired | Notes |
|---|-----------|-------------|--------|-------|-------|-------|-------|
| 21 | `reparacion-humedades` | `reparacion-humedades-hero.webp` | `done` | ALL | webp | wired | Без horror |
| 23 | `reparacion-danos-por-agua` | `reparacion-danos-por-agua-hero.webp` | `done` | ALL | webp | wired | |
| 24 | `moho-y-condensacion` | `moho-y-condensacion-hero.webp` | `done` | ALL | webp | wired | |
| 26 | `reparacion-techos-tras-filtraciones` | `reparacion-techos-tras-filtraciones-hero.webp` | `done` | ALL | webp | wired | |
| 11 | `rehabilitacion-fachadas` | `rehabilitacion-fachadas-hero.webp` | `done` | ALL | webp | wired | |
| 28 | `puesta-a-punto-viviendas` | `puesta-a-punto-viviendas-hero.webp` | `done` | ALL | webp | wired | ≠ #6 |
| 29 | `adaptacion-viviendas-accesibilidad` | `adaptacion-viviendas-accesibilidad-hero.webp` | `done` | ALL | webp | wired | |
| 32 | `reformas-pisos-para-alquilar` | `reformas-pisos-para-alquilar-hero.webp` | `done` | ALL | webp | wired | |
| 35 | `reparacion-desperfectos-fin-alquiler` | `reparacion-desperfectos-fin-alquiler-hero.webp` | `done` | ALL | webp | wired | |
| 39 | `obra-en-vivienda-habitada` | `obra-en-vivienda-habitada-hero.webp` | `done` | ALL | webp | wired | |
| 40 | `reformas-vivienda-heredada` | `reformas-vivienda-heredada-hero.webp` | `done` | ALL | webp | wired | |
| 41 | `reformas-segunda-residencia` | `reformas-segunda-residencia-hero.webp` | `done` | ALL | webp | wired | |
| 30 | `servicios-para-administradores-fincas` | `servicios-para-administradores-fincas-hero.webp` | `done` | ALL | webp | wired | Sin text on mailboxes |
| 34 | `adecuacion-locales-nuevos-inquilinos` | `adecuacion-locales-nuevos-inquilinos-hero.webp` | `done` | ALL | webp | wired | |

---

## B. Intent hubs

| Hub | Target file | Status | Micro | Notes |
|-----|-------------|--------|-------|-------|
| Soluciones | `soluciones-hero.webp` | `done` | ALL | |
| Actuaciones | `actuaciones-hero.webp` | `done` | ALL | |
| Problemas | `problemas-hero.webp` | `done` | ALL | |
| Situaciones | `situaciones-hero.webp` | `done` | ALL | |

---

## C. Leaf gaps

| Leaf slug | Target file | Status | Micro | Notes |
|-----------|-------------|--------|-------|-------|
| `carpinteria` | `carpinteria-puertas-armarios-hero.webp` | `done` | ALL | |
| `reformas-recibidores` | `reforma-recibidor-entrada-hero.webp` | `done` | ALL | |
| `reformas-terrazas-balcones` | `reforma-terraza-balcon-hero.webp` | `done` | ALL | |
| `aislamiento-termico-acustico` | `aislamiento-termico-acustico-hero.webp` | `done` | ALL | намеренный кадр с открытым утеплителем |

---

## D. Geo city hubs (37)

Все 37 городов `/zonas/{slug}/` → свой `reformas-{slug}-hub-hero.webp`.  
Карта: `lib/zonas/city-hub-heroes.ts` → `CityHubView` + OG в `app/zonas/[city]/page.tsx`.  
`/zonas/` index без Hero-фото.

### D1 · Barcelona y AMB (16)

| City slug | Target file | Status | Micro | Notes |
|-----------|-------------|--------|-------|-------|
| `barcelona` | `reformas-barcelona-hub-hero.webp` | `done` | ALL | Exterior: Eixample-like street |
| `hospitalet-de-llobregat` | `reformas-hospitalet-de-llobregat-hub-hero.webp` | `done` | ALL | Exterior: dense metro blocks |
| `badalona` | `reformas-badalona-hub-hero.webp` | `done` | ALL | Exterior: coastal-city street |
| `santa-coloma-de-gramenet` | `reformas-santa-coloma-de-gramenet-hub-hero.webp` | `done` | ALL | Exterior: hillside blocks |
| `cornella-de-llobregat` | `reformas-cornella-de-llobregat-hub-hero.webp` | `done` | ALL | Exterior: metro street |
| `esplugues-de-llobregat` | `reformas-esplugues-de-llobregat-hub-hero.webp` | `done` | ALL | Exterior: greener street |
| `sant-just-desvern` | `reformas-sant-just-desvern-hub-hero.webp` | `done` | ALL | Exterior: low-rise |
| `sant-joan-despi` | `reformas-sant-joan-despi-hub-hero.webp` | `done` | ALL | Exterior: suburban |
| `sant-boi-de-llobregat` | `reformas-sant-boi-de-llobregat-hub-hero.webp` | `done` | ALL | Exterior: residential street |
| `el-prat-de-llobregat` | `reformas-el-prat-de-llobregat-hub-hero.webp` | `done` | ALL | Exterior: plain town; no airport |
| `viladecans` | `reformas-viladecans-hub-hero.webp` | `done` | ALL | Exterior: family blocks |
| `castelldefels` | `reformas-castelldefels-hub-hero.webp` | `done` | ALL | Exterior: coastal residential |
| `gava` | `reformas-gava-hub-hero.webp` | `done` | ALL | Exterior: coastal town |
| `esparreguera` | `reformas-esparreguera-hub-hero.webp` | `done` | ALL | Exterior: inland town |
| `sant-adria-de-besos` | `reformas-sant-adria-de-besos-hub-hero.webp` | `done` | ALL | Exterior: dense metro |
| `montcada-i-reixac` | `reformas-montcada-i-reixac-hub-hero.webp` | `done` | ALL | Exterior: town + hill |

### D2 · Vallès Occidental (17)

| City slug | Target file | Status | Micro | Notes |
|-----------|-------------|--------|-------|-------|
| `sabadell` | `reformas-sabadell-hub-hero.webp` | `done` | ALL | Exterior: Vallès city street |
| `terrassa` | `reformas-terrassa-hub-hero.webp` | `done` | ALL | Exterior: larger city fabric |
| `sant-cugat-del-valles` | `reformas-sant-cugat-del-valles-hub-hero.webp` | `done` | ALL | Exterior: green low-rise |
| `cerdanyola-del-valles` | `reformas-cerdanyola-del-valles-hub-hero.webp` | `done` | ALL | Exterior: town + trees |
| `ripollet` | `reformas-ripollet-hub-hero.webp` | `done` | ALL | Exterior: dense town |
| `barbera-del-valles` | `reformas-barbera-del-valles-hub-hero.webp` | `done` | ALL | Exterior: planned blocks |
| `sant-quirze-del-valles` | `reformas-sant-quirze-del-valles-hub-hero.webp` | `done` | ALL | Exterior: quiet residential |
| `badia-del-valles` | `reformas-badia-del-valles-hub-hero.webp` | `done` | ALL | Exterior: compact planned town |
| `castellar-del-valles` | `reformas-castellar-del-valles-hub-hero.webp` | `done` | ALL | Exterior: town houses + hills |
| `sentmenat` | `reformas-sentmenat-hub-hero.webp` | `done` | ALL | Exterior: small town |
| `santa-perpetua-de-mogoda` | `reformas-santa-perpetua-de-mogoda-hub-hero.webp` | `done` | ALL | Exterior: residential town |
| `polinya` | `reformas-polinya-hub-hero.webp` | `done` | ALL | Exterior: small town |
| `palau-solita-i-plegamans` | `reformas-palau-solita-i-plegamans-hub-hero.webp` | `done` | ALL | Exterior: low-rise |
| `rellinars` | `reformas-rellinars-hub-hero.webp` | `done` | ALL | Exterior: rural hillside |
| `ullastrell` | `reformas-ullastrell-hub-hero.webp` | `done` | ALL | Exterior: village |
| `matadepera` | `reformas-matadepera-hub-hero.webp` | `done` | ALL | Exterior: pines / hillside |
| `gallifa` | `reformas-gallifa-hub-hero.webp` | `done` | ALL | Exterior: village houses |

### D3 · Garraf · Maresme · Selva (4)

| City slug | Target file | Status | Micro | Notes |
|-----------|-------------|--------|-------|-------|
| `vilanova-i-la-geltru` | `reformas-vilanova-i-la-geltru-hub-hero.webp` | `done` | ALL | Exterior: coastal town |
| `sitges` | `reformas-sitges-hub-hero.webp` | `done` | ALL | Exterior: white coastal town |
| `premia-de-mar` | `reformas-premia-de-mar-hub-hero.webp` | `done` | ALL | Exterior: Maresme street |
| `lloret-de-mar` | `reformas-lloret-de-mar-hub-hero.webp` | `done` | ALL | Exterior: coastal town; no hotels |

---

## E. Индексы и category hubs

Микро: [`hero-ai-micros/ALL.md`](./hero-ai-micros/ALL.md) блок E.

| Page | Target file | Status | Micro | Notes |
|------|-------------|--------|-------|-------|
| `/zonas` | `zonas-servicio-hero.webp` | `done` | ALL | Только OG; на странице Hero без фото |
| `/proyectos` | `proyectos-hero.webp` | `done` | ALL | Hub AI; real fotos только на карточках |
| `/reformas-integrales` | `reformas-integrales-categoria-hero.webp` | `done` | ALL | Whole-home; ≠ leaf pisos |
| `/reformas-por-estancia` | `reformas-por-estancia-hero.webp` | `done` | ALL | Салон + кухня, не kitchen-only |
| `/servicios-tecnicos` | `servicios-tecnicos-hero.webp` | `done` | ALL | Окно + радиатор; без людей |
| `/servicios-para-empresas` | `servicios-para-empresas-hero.webp` | `done` | ALL | Пустой local; ≠ oficinas |

---

## P8 · После сдачи обложек (обязательный пайплайн)

Когда файлы отданы (inbox / папка черновиков), по **каждому** кадру:

1. **Тема ↔ картинка.** Сверить со slug, H1, микро в `ALL.md` и соседними страницами. Product/leaf = работа в кадре; geo hub = экстерьер места, не квартира. Брак → не публиковать, в Notes `regen`.
2. **Визуальная гигиена.** Нет текста, людей, логотипов, водяных знаков, AI-артефактов. Левая треть читается под H1. Десктоп + мобайл.
3. **SEO-имя файла.** Испанский kebab-case по [`image-assets-contract.md`](../guides/image-assets-contract.md) §2. Если черновик назван иначе — переименовать до публикации. Имя = сцена + geo при необходимости, без keyword-stuffing.
4. **Формат.** Re-encode в WebP; PNG/JPEG в `public/images` не класть. Max width ориентир ~1800, разумный вес для LCP hero.
5. **Стереть следы генерации.** Полный strip: EXIF, XMP исходника, IPTC, C2PA / Content Credentials, PNG tEXt/iTXt, поля `Software` / `CreatorTool` / OpenAI / ChatGPT / DALL·E / prompt. Не оставлять сырой экспорт модели.
6. **Не подделывать камеру.** Не писать фейковый Make/Model/Lens «как будто снято на Canon». После strip — только канонический бренд-блок Reformix.
7. **Расширенные метаданные.** Записать XMP по контракту §3: creator, rights, Credit, Source, WebStatement, `dc:title` из basename, `dc:description` = `Reformix Barcelona — {title}`. Не дублировать HTML `alt` вторым SEO-текстом в бинарнике.
8. **HTML SEO.** Обновить `heroImage` + испанский `alt` (описание + ключ + geo где уместно). OG берёт page meta, не бинарник.
9. **Wire.** Products → `copy-*.ts`; intent hubs → `hub-copy.ts`; geo hubs → карта в `CityHubView`; leaf → pillar/page. Статус строки → `done`.

### Геометки — решение 2026-12-22: **B**

На **37 geo city hub** обложках писать GPS = **центроид municipio** (не улица, не объект Reformix).  
Исключение только для этих AI geo-hero. Остальные растры сайта (products, leaf, proyectos) по-прежнему **без GPS**.

Правила bake:

- Координаты — публичный центроид муниципалитета, округление ~4 знака.
- Таблица центроидов (Idescat, 4 знака), P8 2026-12-22: все 37 municipios. Примеры: Barcelona `41.3835, 2.1784`; Hospitalet `41.3617, 2.1033`; Badalona `41.4481, 2.2460`; Sabadell `41.5466, 2.1106`; Lloret de Mar `41.7017, 2.8498` (provincia Girona). HTML `city-geo-meta.ts` не расширяли.
- В XMP рядом: City / Province (comarca или Barcelona) / Country `ES`.
- Product / intent / leaf обложки GPS не получают.
- HTML page geo **не** расширяем автоматически: `city-geo-meta.ts` остаётся как есть, пока отдельно не решим.

### Чеклист P8 на файл

Пачка 41, geo-пачка 37 и блок E (2026-12-22) прошли пункты ниже.

- [x] Тема совпала (и geo = экстерьер)
- [x] Имя SEO / kebab-case
- [x] WebP, без сырого PNG/JPEG в `public/`
- [x] AI-метаданные и C2PA сняты
- [x] Нет фейкового camera EXIF
- [x] Канонический XMP Reformix записан
- [x] GPS: только geo hub — центроид municipio; иначе нет
- [x] `alt` + путь на странице
- [x] Трекер: `done` или `regen`

---

## Inbox / артефакты

| Артефакт | Где |
|----------|-----|
| Master prompt | `docs/product-landings/hero-ai-master-prompt.md` |
| Все микро | `docs/product-landings/hero-ai-micros/ALL.md` |
| Черновики генераций | локально / вне git |
| Финал | `public/images/{target}.webp` + XMP |
| Wire products / intent hubs | `lib/product-landings/copy-{slug}.ts` · `hub-copy.ts` |
| Wire geo hubs | `lib/zonas/city-hub-heroes.ts` → `CityHubView` + `app/zonas/[city]/page.tsx` |

---

## Журнал

| Дата | Что |
|------|-----|
| 2026-12-22 | Трекер создан: план 38 |
| 2026-12-22 | P1 ✅ — все 38 микро в `hero-ai-micros/ALL.md` |
| 2026-12-22 | +37 geo city hubs: план **75**; микро D в ALL.md; P7 в фазах |
| 2026-12-22 | Geo D: экстерьер места, не интерьер квартиры |
| 2026-12-22 | P8 записан: приёмка, SEO-имена, strip AI, XMP |
| 2026-12-22 | Геометки geo-обложек: вариант **B** — GPS центроид municipio на 37 hub; остальные ассеты без GPS |
| 2026-12-22 | P8 пачки 41: WebP + strip AI + XMP + wire. Leaf aislamiento оставлен с открытым утеплителем. 4 «слабые» темы оставлены. |
| 2026-12-22 | P8 geo 37/37: визуальная приёмка, WebP + Idescat GPS + wire. Черновик без SEO-имени = Sant Joan Despí. Живые Barcelona / Hospitalet / Badalona совпали с PNG (только lossy WebP). |
| 2026-12-22 | Блок E: микро `/zonas` + 4 category hubs; `/proyectos` = real photo brief. Статус `micro`. |
| 2026-12-22 | `/proyectos` hub: AI-микро `proyectos-hero.webp`; real fotos только на карточках. |
| 2026-12-22 | P8 блок E 6/6: WebP + strip AI + XMP без GPS. `/zonas` только OG; остальные — Hero + OG + карточки главной. |
