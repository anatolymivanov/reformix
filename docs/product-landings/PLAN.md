# Product Layer — канон

Коммерческий слой Reformix поверх **leaf** и **geo**: продукт + интент + зоны + компетенции + scope + alcance + доказательства.

Каноны: [`local-landings`](../local-landings/PLAN.md) · [`alcance-proyecto`](../alcance-proyecto/PLAN.md) · [`leaf-services`](../local-landings/leaf-services.md)  
Шаблоны: [`_spec-template`](./_spec-template.md) · [`validation/_template`](./validation/_template.md) · роли — §5.11

---

## Сейчас

`██████████` **100%** · обновлено **2026-12-22** · формула пакетов — §6

| | Состояние | Факт |
|-|-----------|------|
| 🟢 | Закрыто | Канон · validation `#5–#41` · Foundation · IA shell · Specs · Geo/leaf-развилки · baseline GSC · **Profiler** (§5.7) · **Empresas path** · hub IA · **DoD draft ×30** ([`quality-gate-2026-12-22.md`](./quality-gate-2026-12-22.md); ×26: [`quality-gate-2026-12-21.md`](./quality-gate-2026-12-21.md)) · **`live` ×30** ([`quality-gate-live-2026-12-22.md`](./quality-gate-live-2026-12-22.md)) |
| 🟢 | Локальный пакет | **30** products + **30** alcance `live`; Soluciones / хабы / sitemap / меню / CTA alcance включены |
| ⚪ | Прод | `origin/main` ещё без этого пакета — commit/push по запросу |

Публикуемый объём после Merge: **≤34 SEO + ≤30 alcance** (4 хаба + 30 products; `#5` dedicated + 29 config alcance). Каталог §4 = max-план; до контента — intent validation (§5.0). Артефакты: [`validation/`](./validation/README.md).

---

## Следующие работы

Пакет `live` закрыт локально одним выкатом. Дальше — метрики §5.6 после индексации.

| # | | Пакет | Что сделать | Готово когда |
|---|-|-------|-------------|--------------|
| 1 | 🟢 | **Profiler** | Home `¿Qué necesitas?` — многоосевой маршрутизатор (§5.7) | Секция после FeatureGrid; destinations live; soft prior visit-trail |
| 2 | 🟢 | **Empresas path** | `/servicios-para-empresas` + 301 с `/reformas-comerciales` | Path в коде; 301 в `next.config.js` |
| 3 | 🟢 | **DoD draft ×30** | 30 products + 30 alcance: CTA, хабы, geo, proof/fallback, tracking | [`quality-gate-2026-12-22.md`](./quality-gate-2026-12-22.md) |
| 4 | 🟢 | **Публикация `live`** | `draft` → `live` для всех 30; Soluciones + хабы `#1–4`; sitemap; меню; CTA alcance | [`quality-gate-live-2026-12-22.md`](./quality-gate-live-2026-12-22.md): 30 `live`, хабы index, 0 draft в SEO-навигации |

После `live`: метрики по §5.6 (~30 / 90 / 180 дней), единица = relatedGroup / колонка.

Детальная нарезка пакетов и открытые хвосты — **§6**.

---

## 1. Целевая картина

```
                    ┌─────────────────────────────────────┐
  Header            │ Reformas │ Técnicos │ Soluciones │ Empresas │
                    └───────────────┬─────────────────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              ▼                     ▼                     ▼
        /soluciones/          intent-хабы            empresas
         (выбор пути)     /actuaciones/              (+ administradores)
                          /problemas/
                          /situaciones/
                                │
              ┌─────────────────┼─────────────────┐
              ▼                 ▼                 ▼
         Trabajos          Problemas del     Reformas según
         específicos         hogar          tus necesidades
              │                 │                 │
              └────────────┬────┴─────────────────┘
                           ▼
                    Product pages  /{slug}/     ← SEO, index
                           │
         registry: relatedServices + relatedProducts + relatedGroups
                           ▼
                    Leaf / oficios  (+ geo×leaf)
                           ▲
         /zonas/{city}/  ← available → relevant → featured
```

**Два механизма, без смешения:**

| | Роль | URL |
|--|------|-----|
| **Intent-хабы** | Вопрос клиента (работа / проблема / ситуация) | `#1–4` только |
| **relatedGroups** | Тематическое семейство products (suelos, cocina, pladur…) | **Данные** в registry; секции на intent-хабе; отдельный cluster-URL — не в смете |

**Delivery** = компетенции leaf. Product = другой вход в те же (или несколько) компетенций.  
`multi-service` = нужны **несколько компетенций** (разные leaf/oficios), не «несколько операций одним специалистом».  
Колонка delivery в §4B — **ориентир**; финальный `delivery.type` = по фактическому `relatedServices` в registry (≥2 leaf → multi).

**Alcance** — не SEO-страницы слоя. Парный **опросник** на каждый Separate/Refine product (`/alcance-proyecto/{slug}/`) по [`alcance-proyecto`](../alcance-proyecto/PLAN.md): `noindex`, вне меню и XML sitemap.  
Плановые alcance = до **30** конфигураций после validation Merge (wave2) на shared-ядре (модули вопросов), не независимые формы.  
Стык с leaf-опросниками — §5.8.

**Идентификаторы (не смешивать жизненные циклы):**

| Поле | Назначение | Изменяемость |
|------|------------|--------------|
| `productId` | Стабильный id продукта (tracking, registry, validation/spec filenames) | **Неизменяемый** |
| `slug` | Публичный path `/{slug}/` | Изменяемый (Refine + 301, если уже live) |
| `scopeId` | Id конфигурации alcance | Независим от URL; по умолчанию = `productId` |
| `label` | Публичное название | Изменяемый |

На старте `productId` ≈ `slug` ≈ `scopeId` допустимо; при Refine slug **`productId` не меняется**.

---

## 2. Решения (зафиксировано)

| # | Решение |
|---|---------|
| 1 | Каталог §4 — **макс. плановый** объём; intent validation может Refine/Merge до публикации |
| 2 | Три колонки Soluciones + umbrella `/soluciones/`; intent-хабы только `#1–4` |
| 3 | Product/hub — `index`; alcance — `noindex` (канон опросников) |
| 4 | Меню: header **Reformas · Técnicos · Soluciones · Empresas**; footer — полные лейблы (*Servicios técnicos* / *Servicios para empresas*); Soluciones в header и footer — live или preview `next dev` |
| 5 | Публичные лейблы колонок ≠ внутренние id (§3) |
| 6 | Integrales + estancia → пункт **Reformas** |
| 7 | Path empresas: `/servicios-para-empresas`; 301 с `/reformas-comerciales` |
| 8 | Нет авто `geo × product` |
| 9 | Geo: **available → relevant → featured**; `availableZones`: `all` \| список \| `unconfigured` (§5.3) |
| 10 | Связи: `relatedServices` + `relatedProducts` + `relatedGroups[]` + опциональный `primaryService` |
| 11 | Proof: блок proyectos — teaser только при ≥2 tagged; credentials / этапы / регламенты — **отдельный** вид evidence |
| 12 | Цены не показываем |
| 13 | Mantenimiento сообществ / RASIC — вне scope; прочие работы всё равно проверяют разрешения/компетенции в scope |
| 14 | B2B Situaciones = только ремонт/obra |
| 15 | Brand-URL не плодим |
| 16 | Registry `lib/product-landings/` — обязателен |
| 17 | Тематические семьи (suelos, cocina, pladur, acústica…) = **`relatedGroups`**, не отдельные хаб-URL |
| 18 | `/suelos-y-pavimentos/` — **не делаем**; сетка suelos на `/actuaciones/` из group |
| 19 | `reparacion-humedades` = диагностический product; filtración exterior → leaf `impermeabilizaciones` (`#22` Merge) |
| 20 | Administradores: дом меню = **empresas**; Situaciones — вторичная ссылка |

| 21 | Профилировщик на home — секция, не SEO-URL |
| 22 | Path products: **плоские** `/{slug}/` (утверждено до роутов) |
| 23 | Частичный деплой: хабы/меню/sitemap/featured — **только `live`** (§5.4b) |
| 24 | Cluster-URL поверх group — только если позже intent validation = Separate (общее правило, не исключение для floors) |
| 25 | Статусы registry: `idea` \| `validating` \| `draft` \| `live` \| `merge` \| `parked` (§5.4b) |
| 26 | Перед registry/роутом — **namespace check** slug vs leaf + hubs + другие products (§5.4a) |
| 27 | Intent validation = артефакт `validation/{productId}.md` + `validationOutcome` + `validatedAt` (+ `mergedInto` при Merge) |
| 28 | Контент product — спека по [`_spec-template.md`](./_spec-template.md) → `specs/{productId}.md` |
| 29 | Product alcance = тот же shell/API, **kind `product`**; leaf alcance не заменяют (§5.8) |
| 30 | Contact: стабильный **`productId`** + scalar **`service?`** + **`relatedServices[]`**; не путать с slug (§5.9) |
| 31 | Breadcrumbs JSON-LD: `Inicio → Soluciones → {хаб} → product`; визуально над Hero нет. Ссылка «вверх» — отдельно и **контекстно** (§5.2) |
| 32 | Proof preflight до волны: теги + fallback evidence (§5.10) |
| 33 | Метрики: единица = relatedGroup / колонка; primary group для агрегации; §5.6 |
| 34 | `productId` ≠ обязательный lifecycle slug; Refine slug не создаёт «новый продукт» |
| 35 | `live` запрещён при `availableZones: unconfigured` |
| 36 | Пустой intent-хаб (0 live products в колонке) — **не публиковать** |
| 37 | Роли артефактов без дублирования полного scope — §5.11 |
| 38 | Interiorismo en colaboración: дом меню **empresas** (лейбл *Ejecución para estudios*); integrales — вторичная ссылка; geo `groupId` остаётся `integrales`; slug не меняется |

---

## 3. Навигация

| # | Header | Footer | Содержимое |
|---|--------|--------|------------|
| 1 | **Reformas** | Reformas integrales / por estancia | Integrales + por estancia |
| 2 | **Técnicos** | Servicios técnicos | Oficios + montaje |
| 3 | **Soluciones** | Soluciones (live или preview `next dev`) | Три колонки → intent-хабы + **nav featured** ≤4/колонка (`nav-featured.ts`); футер — **три** аккордеона `#2–4` (как Reformas), без umbrella; в `next dev` — draft preview (`canShowSolucionesInNav`, hubs noindex) |
| 4 | **Empresas** | Servicios para empresas | Oficinas, locales, HORECA… + **administradores** + **ejecución para estudios** (`/interiorismo-colaboracion`) |

`navigation.featured` ≠ geo `featuredZones`: меню и city-hub — разные списки.

| Внутренний id | Публичный лейбл |
|---------------|-----------------|
| Actuaciones | Trabajos específicos |
| Problemas | Problemas del hogar |
| Situaciones | Según tu situación (футер: *Reformas según situación*) |

Path products: **плоские** `/{slug}/`. Path empresas: `/servicios-para-empresas` (301 с `/reformas-comerciales`).

---

## 4. Смета страниц (сквозная нумерация)

**Максимальный плановый объём** до intent validation. Merge/Parked уменьшают число публикуемых URL; нумерация `#` в смете сохраняется как id гипотезы.  
Перед контентом каждой product-страницы — §5.0.  
Каннибализация = конкуренция за один интент без самостоятельной ценности (диагностика — §5.6).

### Объём (план max)

| Что | N (max) | Индексация |
|-----|--------:|------------|
| Intent-хабы | 4 | index (если колонка не пуста — §5.4b) |
| Actuaciones | 14 (`#16` `#20` Merge) | index |
| Problemas | 6 (`#22` `#27` `#37` `#38` Merge) | index |
| Situaciones | 10 (`#31` Merge) | index |
| **SEO-страниц слоя** | **≤34** после validation wave2 | index |
| Alcance (пары к Separate/Refine products) | **≤30** | **noindex** |
| **Единиц URL в работе** | **≤64** | |
| Плюс без новых SEO-URL | меню Reformas/empresas, geo-блоки, registry, home profiler | — |

---

### A. Intent-хабы — №1–4

| # | URL | Задача |
|---|-----|--------|
| 1 | `/soluciones/` | Выбор пути: trabajo / problema / situación |
| 2 | `/actuaciones/` | Каталог работ; чем ≠ reforma de estancia; **секции по `relatedGroups`** (напр. Suelos) |
| 3 | `/problemas/` | Каталог проблем; «сначала диагностика» |
| 4 | `/situaciones/` | Контексты заказа; particular vs gestor |

Хабы: `index,follow`, sitemap, без цен и invented proyectos. Без собственного alcance. Сетка — только **live** products.  
Хаб колонки **не публиковать**, пока в ней 0 `live` (§2 #36).

---

### B. Actuaciones — №5–20

| # | Slug (стартовый) | delivery* | Связи (ориентир) | Notes |
|---|------------------|-----------|------------------|-------|
| 5 | `cambio-banera-por-ducha` | multi | primary `reformas-banos`; services fontaneria, alicatado; group `bano` | **Refine** · [validation](./validation/cambio-banera-por-ducha.md) |
| 6 | `quitar-gotele-alisar-paredes` | single | primary `pintura-interior` | **Separate** · [validation](./validation/quitar-gotele-alisar-paredes.md) |
| 7 | `renovacion-cocina-sin-obra` | multi | primary `reformas-cocinas`; + montaje; group `cocina` | **Refine** *sin obra* · [validation](./validation/renovacion-cocina-sin-obra.md) |
| 8 | `instalacion-parquet-laminado` | multi* | group **`suelos`**; services из leaf | **Separate** · [validation](./validation/instalacion-parquet-laminado.md) |
| 9 | `instalacion-suelo-vinilico` | multi* | group **`suelos`** | **Separate** · [validation](./validation/instalacion-suelo-vinilico.md) |
| 10 | `instalacion-puertas-interiores` | single | primary `carpinteria` | **Separate** · [validation](./validation/instalacion-puertas-interiores.md) |
| 11 | `rehabilitacion-fachadas` | multi | primary `rehabilitacion-casas`; + albanileria | **Refine** vivienda/casa, не comunidad · [validation](./validation/rehabilitacion-fachadas.md) |
| 12 | `instalacion-armarios-empotrados` | multi | primary `carpinteria`; + montaje | **Refine** ≠ kit IKEA · [validation](./validation/instalacion-armarios-empotrados.md) |
| 13 | `acuchillado-barnizado-parquet` | single | group **`suelos`**; relatedProducts #8 | **Separate** · [validation](./validation/acuchillado-barnizado-parquet.md) |
| 14 | `instalacion-encimeras` | multi | group `cocina`; cocinas / montaje | **Refine** не marmolería · [validation](./validation/instalacion-encimeras.md) |
| 15 | `instalacion-mamparas` | single | group `bano`; relatedProducts #5 | **Separate** · [validation](./validation/instalacion-mamparas.md) |
| 16 | `renovacion-terrazas-y-balcones` | multi | terrazas, impermeabilizaciones | **Merge** → `reformas-terrazas-balcones` · [validation](./validation/renovacion-terrazas-y-balcones.md) |
| 17 | `instalacion-falsos-techos` | single | `pladur`; group `pladur` | **Refine** vs leaf oficio · [validation](./validation/instalacion-falsos-techos.md) |
| 18 | `division-espacios-pladur` | single | group `pladur`; relatedProducts #17 | **Refine** · [validation](./validation/division-espacios-pladur.md) |
| 19 | `apertura-cocinas-al-salon` | multi | group `cocina`; cocinas, pladur, albanileria… | **Refine** eligibility carga · [validation](./validation/apertura-cocinas-al-salon.md) |
| 20 | `sustitucion-pavimentos-sin-demolicion` | multi | group **`suelos`**; relatedProducts #8 #9 | **Merge** 2026-12-21 → `hub:actuaciones#suelos` ([validation](./validation/sustitucion-pavimentos-sin-demolicion.md)) |

\* `delivery` в таблице — гипотеза. Финал: число **реальных** leaf в `relatedServices` (≥2 → `multi-service`). Один специалист / одна компетенция → `single`, даже если «несколько операций».

`relatedServices` — только реальные slug из [`leaf-services`](../local-landings/leaf-services.md).  
Стартовый `productId` = стартовый slug (пока не задано иное).

**Group `suelos` (#8 #9 #13; `#20` Merge → секция хаба):** без `/suelos-y-pavimentos/`. На `/actuaciones/` — секция «Suelos y pavimentos» из registry, включая eligibility *sin demolición*. Comparador (если нужен) — блок секции, не отдельный хаб.

---

### C. Problemas — №21–27

| # | Slug (стартовый) | Роль | Notes |
|---|------------------|------|-------|
| 21 | `reparacion-humedades` | **Диагностический product** | **Refine** · развилки: impermeabilizaciones / `#23` / `#24` ([validation](./validation/reparacion-humedades.md)) |
| 22 | `reparacion-filtraciones` | Вода извне | **Merge** → `impermeabilizaciones` ([validation](./validation/reparacion-filtraciones.md)) |
| 23 | `reparacion-danos-por-agua` | После аварии | **Refine** без urgencias/seguros ([validation](./validation/reparacion-danos-por-agua.md)) |
| 24 | `moho-y-condensacion` | Condensación | **Refine** без VMC-продукта ([validation](./validation/moho-y-condensacion.md)) |
| 25 | `insonorizacion-viviendas` | Шум по жилью | **Refine** vs leaf ([validation](./validation/insonorizacion-viviendas.md)) |
| 26 | `reparacion-techos-tras-filtraciones` | Восстановление потолка | **Refine** · не устранять причину ([validation](./validation/reparacion-techos-tras-filtraciones.md)) |
| 27 | `aislamiento-acustico-dormitorios` | Шум → сон / спальня | **Merge** 2026-12-21 → `insonorizacion-viviendas` ([validation](./validation/aislamiento-acustico-dormitorios.md)) |
| 36 | `vivienda-fria-aislamiento` | Casa fría / puentes | **Refine** 2026-12-22 · group `confort` ([validation](./validation/vivienda-fria-aislamiento.md)) |
| 37 | `instalacion-electrica-antigua` | Instalación / cuadro | **Merge** 2026-12-22 → `electricidad` ([validation](./validation/instalacion-electrica-antigua.md)) |
| 38 | `reparacion-grietas-paredes` | Grietas / fisuras | **Merge** 2026-12-22 → `albanileria` · §F ([validation](./validation/reparacion-grietas-paredes.md)) |

---

### D. Situaciones — №28–35 · wave2 №39–41

| # | Slug (стартовый) | Аудитория | Коммерческий акцент (должен отличаться) |
|---|------------------|-----------|----------------------------------------|
| 28 | `puesta-a-punto-viviendas` | Particular | **Separate** 2026-12-21 ([validation](./validation/puesta-a-punto-viviendas.md)) |
| 29 | `adaptacion-viviendas-accesibilidad` | Particular | **Refine** obra, не serveis socials · [validation](./validation/adaptacion-viviendas-accesibilidad.md) |
| 30 | `servicios-para-administradores-fincas` | Gestores | **Refine** obra, не mantenimiento 24h · меню-дом empresas · [validation](./validation/servicios-para-administradores-fincas.md) |
| 31 | `reformas-antes-de-entrar` | Particular | **Merge** 2026-12-21 → leaf `reformas-integrales-pisos` ([validation](./validation/reformas-antes-de-entrar.md)) |
| 32 | `reformas-pisos-para-alquilar` | Инвестор | **Refine** 2026-12-21: не `#28` / не `#35` ([validation](./validation/reformas-pisos-para-alquilar.md)) |
| 33 | `reformas-viviendas-para-vender` | Particular | **Refine** 2026-12-21: obra, не home staging ([validation](./validation/reformas-viviendas-para-vender.md)) |
| 34 | `adecuacion-locales-nuevos-inquilinos` | B2B | **Refine** · [validation](./validation/adecuacion-locales-nuevos-inquilinos.md) |
| 35 | `reparacion-desperfectos-fin-alquiler` | Particular / аренда | **Refine** · H1 без смены · [validation](./validation/reparacion-desperfectos-fin-alquiler.md) |
| 39 | `obra-en-vivienda-habitada` | Particular | **Separate** 2026-12-22 · phasing ([validation](./validation/obra-en-vivienda-habitada.md)) |
| 40 | `reformas-vivienda-heredada` | Particular | **Refine** 2026-12-22 · inventario ([validation](./validation/reformas-vivienda-heredada.md)) |
| 41 | `reformas-segunda-residencia` | Particular | **Refine** 2026-12-22 · uso por temporadas ([validation](./validation/reformas-segunda-residencia.md)) |

После validation 2026-12-21: `#28` Separate; `#31` Merge в integrales; `#32` и `#33` остаются только с разными критериями решения (аренда / продажа), не копируя puesta a punto.  
Wave2 2026-12-22: `#36` Refine (confort); `#37` `#38` Merge; `#39` Separate; `#40` `#41` Refine. Hub IA: min section ≥2; Situaciones по life-moment map.

---

### E. Alcance (опросники) — пары к products

На каждый product со статусом Separate/Refine → `/alcance-proyecto/{slug}/` (публичный slug; конфиг keyed by `scopeId`).

| | |
|--|--|
| Зачем | Квалификация заказа |
| Индексация | **`noindex`**; вне sitemap/меню |
| Объём | **≤30** конфигураций после validation Merge (wave2) |
| Архитектура | Shared shell + **модульный body** — см. [`alcance-proyecto/PLAN.md`](../alcance-proyecto/PLAN.md) и **§5.8** |
| Публикация | Live **вместе** с product |
| Kind | `product` (рядом с leaf); leaf-опросники **не** удаляем и не редиректим на product |

---

### F. Вне scope (не делаем)

| Тема | Почему |
|------|--------|
| **`/suelos-y-pavimentos/`** и прочие cluster-хаб URL | Семьи = `relatedGroups`; секции на intent-хабах |
| Mantenimiento comunidades / seguros / urgencias | Лицензии / другой продукт |
| Finalización reformas inacabadas | Плохо стандартизируется |
| Brand-URL | Вшивать в существующие страницы |
| Авто-матрица geo × product | Нет самостоятельной ценности |
| `recuperacion-viviendas-deterioradas` | Тяжёлый multi без стандарта |
| Microcemento / nivelación / rodapiés как URL | Контент group `suelos` / секции; без отдельного go |
| Grietas / ventilación как URL | FAQ / leaf (`#38` Merge → `albanileria`; puentes térmicos → `#36` / leaf) |
| Instalación eléctrica «как problema» URL | Merge → leaf `electricidad` (`#37`) |
| Life-situation «sin grandes obras» | Покрыто actuaciones |

---

## 5. Система слоя

### 5.0 Intent validation (до контента каждой #5–35)

| Проверка | Вопрос |
|----------|--------|
| Intent | Свой поисковый/коммерческий интент? |
| Scope | Границы с соседями и leaf ясны? |
| Value | Самостоятельная ценность ≠ секция родителя? |
| Delivery | Есть `relatedServices` из реального leaf-каталога? |
| Namespace | Slug свободен vs leaf / hubs / другие products (§5.4a)? |

| Исход | Действие |
|-------|----------|
| **Separate** | Отдельный URL; `status → draft` после спеки |
| **Refine** | Уточнить slug/H1/scope; **`productId` без изменений**; обновить смету slug при смене |
| **Merge** | Не публиковать отдельно; `status: merge` + обязательный **`mergedInto`** (productId / leaf / hub-секция) |

То же правило — для гипотезы «нужен ли cluster-URL поверх group» (по умолчанию нет).  
Порог частотности **не** обязателен: низкочастотный коммерческий интент с высоким чеком может быть Separate.

**Артефакт (обязателен):** `docs/product-landings/validation/{productId}.md` по [`validation/_template.md`](./validation/_template.md).  
В registry: `validationOutcome`, **`validatedAt`**, при Merge — **`mergedInto`**. Без файла validation → контент/роуты product не начинаем.

**Минимальный evidence-блок** (поля шаблона; без обязательного «мин. volume»):

| Поле | Содержание | Обязательность |
|------|------------|----------------|
| Primary query cluster | Основная группа запросов / потребность | всегда |
| Secondary queries | Смежные формулировки | кратко / `n/a` |
| Existing URL overlap | Пересечение с leaf / products / хабами | всегда |
| Unique commercial value | Чем оффер ≠ секция соседа | всегда |
| Delivery readiness | Реальные leaf / компетенции | всегда |
| SERP evidence | Характер выдачи в целевой гео | **high-risk** очередь; иначе опц. |
| Competitor coverage | Есть ли самостоятельные коммерческие URL | **high-risk**; иначе опц. |
| Decision + Rationale | Separate / Refine / Merge + почему | всегда |

#### Очередь риска (не «все products подряд»)

| Приоритет | # | Почему |
|-----------|---|--------|
| Высокий | `#20` | **закрыто 2026-12-21 → Merge** |
| Высокий | `#28` vs `#31–#33` | **закрыто 2026-12-21:** `#28` Separate; `#31` Merge; `#32` `#33` Refine |
| Высокий | `#25` / `#27` vs leaf `aislamiento-termico-acustico` | **закрыто 2026-12-21:** `#25` Refine; `#27` Merge |
| Высокий | `#21` | **закрыто → Refine**; `#22` Merge в leaf |
| Средний | `#16` | **закрыто → Merge** в leaf terrazas |
| Средний | `#7` | **закрыто → Refine** |
| Средний | `#19` | **закрыто → Refine** |
| Низкий | `#6`, `#10`, однозначные actuaciones | **закрыто 2026-12-21** — см. [`validation/README.md`](./validation/README.md) |

Каталог `#5–#35` прошёл §5.0. Спеки — только Separate / Refine.

---

### 5.1 Связи

| Тип | Назначение |
|-----|------------|
| `primaryService?` | Главный leaf (scalar donor для Contact `service`) |
| `relatedServices` | Компетенции delivery (slug из leaf-каталога) |
| `relatedProducts` | Другие products: дополняют / заменяют / развилка |
| `relatedGroups[]` | Тематические семьи; **единственный** механизм кластеров без URL |
| `primaryGroup` | Одна group для агрегации метрик (анти-double-count) |
| `deliveryType` | `single-service` \| `multi-service` (≥2 компетенций в `relatedServices`) |
| `availableZones` | `all` \| `string[]` \| `unconfigured` |
| `featuredZones` | Акцент на city-hub (подмножество available) |

**Стартовые group id (не URL):** `suelos` · `cocina` · `bano` · `pladur` · `agua` · `confort` · `acustica` (tag).  
UI: секции на `#2` / `#3` по группам живых products.

---

### 5.2 Антиканнибализация и «вверх»

1. Один primary intent на URL.  
2. На leaf: «¿Buscas solo X?» → product (где уместно).  
3. На product: ссылка «вверх» **контекстно** — leaf / related product / diagnostic #21 (это **не** breadcrumb).  
4. Contact/alcance: стабильный **`productId`** (+ slug только как URL).  
5. FAQ своего scope + eligibility.

**Breadcrumbs:** JSON-LD `Inicio → Soluciones → {лейбл хаба} → {H1 product}`. Визуальных крошек над Hero на product нет — как на leaf-лендингах.  
Хабы: Actuaciones → *Trabajos específicos*; Problemas → *Problemas del hogar*; Situaciones → *Según tu situación*.

**Примеры «вверх» (отдельно от крошек):**

| Product | Контекстная ссылка «вверх» |
|---------|----------------------------|
| `#5` cambio bañera→ducha | leaf `reformas-banos` (+ развилка «baño entero») |
| `#21` humedades | хаб проблем; развилки: leaf impermeabilizaciones / `#23` / `#24`; не уводит в leaf «наугад» |
| `#13` acuchillado | related `#8` / секция group `suelos` на `/actuaciones/` |
| `#30` administradores | меню-дом **empresas**; Situaciones — вторично |

Особо: `#28` vs `#32`/`#33`/`#35`; `#25` vs leaf; `#21` vs `/impermeabilizaciones`; `#26` ≠ причина протечки; `#17`/`#18` vs leaf pladur; `#5` vs baño entero. Не публикуются: `#16` `#20` `#22` `#27` `#31` `#37` `#38`.

---

### 5.3 Geo — Available → Relevant → Featured

**`availableZones` — три состояния (пустое значение запрещено в registry):**

| Значение | Смысл |
|----------|--------|
| `all` | **Явно** подтверждена доступность во всех зонах покрытия |
| `string[]` | Только перечисленные city-slug |
| `unconfigured` | Ещё не определено → **нельзя** `status: live` |

1. **Available** — по `availableZones` (`all` или список).  
2. **Relevant** — контекст города / жилого фонда.  
3. **Featured** — блок на city-hub (~до 10, не квота); только `live` **и** город ∈ available.  

Остальное → intent-хабы `#2–4`, не dump всех products.  
Нет `/zonas/{city}/{product}`.

---

### 5.4 Registry (обязателен)

`lib/product-landings/` → меню, sitemap, хабы, секции groups, geo, alcance, breadcrumbs, tracking.

```
productId          # stable, immutable
slug               # public URL segment; mutable
label
type               # actuacion | problema | situacion | hub
status             # idea | validating | draft | live | merge | parked
scopeId            # alcance config; default = productId
validationOutcome?: separate | refine | merge
validatedAt?: ISO date
mergedInto?: <productId | leaf-slug | hub-section-id>
delivery:
  type: single-service | multi-service
  primaryService?: <leaf-slug>
  relatedServices: [<leaf-slug>, …]
relations:
  relatedProducts: [<productId>, …]
  relatedGroups: [<group-id>, …]
  primaryGroup?: <group-id>   # метрики
intent: { primary, excluded[] }
geography:
  availableZones: all | [<city>, …] | unconfigured
  featuredZones: [<city>, …]
navigation: { featured, primaryCluster }
proof: { projectTags, credentials }
tracking.productId             # = productId (не slug)
```

Связи `relatedProducts` в данных — по **`productId`**; в UI резолв → текущий `slug`.

#### 5.4a Namespace check (до фиксации slug)

Плоские `/{slug}/` делят пространство с leaf pillars и хабами. Перед сменой/фиксацией slug:

1. Сверить с [`leaf-services`](../local-landings/leaf-services.md) и category hubs.  
2. Сверить с intent-хабами и зарезервированными путями (`zonas`, `proyectos`, `alcance-proyecto`, …).  
3. Сверить с **другими product slug** (не с `productId`).  
4. **Conflict → Refine slug**; `productId` не трогать; не «переезжать» на leaf.

Стартовый каталог §4B–D с leaf-списком **не пересекается**; check обязателен при любом Refine slug и при новых URL.

#### 5.4b Статусы и partial deploy

| Status | Значение | Sitemap | Меню / хаб-сетка / featured | Публичный URL product |
|--------|----------|---------|-----------------------------|------------------------|
| `idea` | В смете, работы нет | нет | нет | нет |
| `validating` | Идёт §5.0 | нет | нет | нет |
| `draft` | Спека/код есть, не shipped | нет | нет | нет (staging/`noindex` — не прод-навигация) |
| `live` | DoD + `availableZones` ≠ `unconfigured` | да | да | да, `index` |
| `merge` | Validation = Merge (+ `mergedInto`) | нет | нет | нет |
| `parked` | Отложен сознательно | нет | нет | нет |

- Intent-хаб колонки (`#2–4`) и umbrella `#1` в прод: только если есть что показать (live products / живые ветки). **Пустой хаб не публиковать.**  
- Публичные SEO-хабы/меню: **только `live`** products; ссылок на draft — нет.  
- Alcance-хаб `/alcance-proyecto/` (`noindex`, ops): live+draft **допустимы** как внутренний каталог; это не публичная SEO-навигация и не отменяет запрет draft-ссылок с product/intent-хабов.

---

### 5.5 DoD product-страницы (#5–35)

**До контента:** intent validation (§5.0) + файл validation + namespace check.  
**До вёрстки/копира:** спека `specs/{productId}.md` по [`_spec-template.md`](./_spec-template.md).  
**До `live`:** `availableZones` = `all` или список; alcance live; DoD ниже.

**Форма:** уникальные title/H1/meta · scope + границы · связи в UI · CTA · alcance live · хаб/меню · geo при available · без цен · proyectos-teaser только при ≥2 tagged · иначе другой evidence · sitemap index.

**Суть:** eligibility · process + deliverables · qualification в alcance · tracking · зоны · юр./тех. ограничения в scope где нужны.

Хабы (#1–4): выбор пути + сетка/секции **live** + CTA; без alcance.

---

### 5.6 Измерение (кластер / group, не одиночный URL)

| Этап | Задача |
|------|--------|
| До публикации | Baseline leaf и geo×leaf по затронутым кластерам |
| После индексации | Coverage, canonical, распределение запросов |
| ~30 дней | Интенты, техника, каннибализация |
| ~90 дней | Охват, пересечения, первые конверсии |
| ~180 дней | Коммерция при достаточном объёме данных |

Единица анализа — **relatedGroup / колонка**, не один URL.  
Product может быть в нескольких `relatedGroups`; для сумм/дашбордов считать по **`primaryGroup`** (иначе double-count). Доп. groups — теги, не вторая единица объёма.

**Seed-кластеры (минимум для baseline):**

| Cluster | URL / entities | Фокус запросов (ориентир) |
|---------|----------------|---------------------------|
| `suelos` | #8 #9 #13 + `/actuaciones/` секция (`#20` Merge) | parquet, vinílico, acuchillado, sin demolición |
| `agua` | #21 #23 #24 #26 + leaf impermeabilizaciones (`#22` Merge) | humedades, filtraciones, moho, techos tras agua |
| `confort` | #25 #36 + leaf aislamiento (`#27` Merge; `#37`/`#38` вне group) | insonorización, vivienda fría / puentes |
| `acustica` | tag на `#25` (primary = `confort`) | ruido; legacy seed |
| `cocina` / `bano` / `pladur` | products group + primary leaf | транзакционные + anti-overlap с estancia |
| Situaciones | #28–#35 без `#31` | life-intent; следить за пересечением `#28`↔`#32`/`#33`/`#35` |

**Диагностические признаки каннибализации** (не авто-Merge; смотреть суммарный результат кластера):

- существенное пересечение групп запросов между URL;
- регулярная смена ранжируемого URL по одному intent;
- в выдаче по целевому запросу стабильно «не та» страница;
- нет самостоятельной коммерческой ценности у одного из URL;
- ухудшение суммарной эффективности кластера (трафик/лиды), а не только перераспределение.

Уникальные H1/title **недостаточны** как единственный антидот. Одиночный overlap в хвосте без вреда кластеру — наблюдение.

---

### 5.7 Home profiler

Многоосевой **маршрутизатор намерения** на home — не витрина одной колонки, не `/buscar`, не mini-alcance.

| | |
|--|--|
| Где | Home, **после FeatureGrid, перед ServicesSection**; `id="que-necesitas"` |
| URL | Только секция (§2 #21); отдельного SEO-path нет |
| Destinations | Только **`live`** products / publishable intent-hubs / стабильные leaf-хабы / `/contacto`. В `next dev` допустим preview `draft` (как geo/featured). Ссылок на draft в проде — нет |
| Alcance | **Не** заменяет; квалификация заказа — на `/alcance-proyecto/…` |
| Поиск | **Не** дублирует: нет free-text ядра; `/buscar` = retrieval |
| Tracking | Исход → product: contact/`productId` (§5.9); trail сессии — soft prior |

**Оси (1–3 шага, не анкета):**

| Ось | Примеры | Роль |
|-----|---------|------|
| Интент | trabajo / problema / situación / reforma amplia / empresa / no lo sé | Первый шаг |
| Объект / контекст | **Конкретные** products / leaf (baño→ducha, oficios, oficinas…) + life-context; admin → только empresa; без abstract-only groups | Второй шаг по ветке |
| Готовность | уже в результатах: 1 hit / 2–3 варианта / «hablar» | Не отдельный длинный шаг |

**Исходы:** 1 релевантный product · 2–3 карточки · publishable hub «ver más» · `/contacto` (+ `productId`, если угадали группу/product).  
Fallback при 0 live: leaf-хабы (`/reformas-integrales`, `/servicios-tecnicos`, `/servicios-para-empresas`) + contact — без битых intent-хабов.

**Visit-trail (soft prior):** читать существующий `lib/visit-trail` (session, last N paths). Можно подсветить / предзаполнить ось или показать «¿Sigues con …?». **Не** авто-скипать шаги и не редиректить. Пустой/шумный trail → старт с нуля.

**Данные:** registry (`type`, `relatedGroups`, `intent`, status). Матрица веток — в коде (`lib/product-landings/profiler*`), без второго SEO-каталога.

---


### 5.8 Product × leaf alcance (стык)

Leaf-опросники (28) остаются каноном для leaf-заявок. Product добавляет **параллельные** конфигурации, не подмену.

| Тема | Правило |
|------|---------|
| URL | `/alcance-proyecto/{slug}/` — публичный slug product |
| Config key | `scopeId` (default = `productId`) |
| Shell | Shared Documentos + Contacto + notify + draft |
| Body | **Reuse** leaf-модулей где delivery совпадает; **product-модули** где интент другой |
| Registry alcance | `kind: product` \| `leaf`; product live только вместе с product-страницей |
| API | Один `POST /api/alcance`; resolve slug → registry (leaf или product). Неизвестный / не live → 400 |
| Payload | slug + kind; в summary/notify: productId / scopeId + label |
| CTA из заявки | Лид с product → product alcance; с leaf → leaf. Без авто-подмены |
| Hub `/alcance-proyecto/` | `noindex`, ops: live+draft ok; не смешивать с SEO-навигацией Product Layer |
| Спека вопросов | `docs/alcance-proyecto/{slug}.md` (или path = slug; id = scopeId) + [`question-quality.md`](../alcance-proyecto/question-quality.md) |

---

### 5.9 Contact и tracking

Контракт полей (типы стабильны; `service` всегда **scalar string | omit**, никогда массив):

| Поле | Тип | Когда |
|------|-----|-------|
| `productId` | string | Лид с product / profiler→product |
| `service` | string \| omit | Leaf-лид = leaf slug; product-лид = `primaryService`, если есть; иначе omit |
| `relatedServices` | string[] \| omit | Опционально для ops/notify при multi; **не** подменять `service` |

| Источник | Поведение |
|----------|-----------|
| Product page | `productId` обязателен; `service?` = primaryService; `relatedServices` из registry |
| Leaf page | `service` = leaf slug; без `productId` |
| Alcance submit | resolve kind + `scopeId` / `productId`; GA4 / visit-trail согласованы с contact |

`tracking.productId` = стабильный id. Смена **slug** → 301 со старого URL (если был live); история заявок/аналитики по `productId` сохраняется.

Меню/хабы не подставляют leaf slug вместо product в CTA «заявка с этой страницы».

---

### 5.10 Proof preflight

До волны products по group:

1. Завести `projectTags` в registry (стабильные теги; не обязаны = slug).  
2. Посчитать tagged proyectos (≥2 → teaser разрешён).  
3. Если <2 — в спеке зафиксировать **fallback evidence**; teaser не показывать.  
4. Groups `agua` / `acustica` / situaciones — проверить банк кейсов **до** обещания teaser в копире.

Нет invented proyectos. Нет пустого блока «Nuestros proyectos» без тегов.

---

### 5.11 Роли артефактов (без дублирования)

| Артефакт | Вопрос | Держит |
|----------|--------|--------|
| **PLAN.md** | Как устроен слой? | Правила, смета max, DoD, пакеты |
| **validation/{productId}.md** | Почему нужна эта страница? | Evidence + Separate/Refine/Merge + rationale |
| **specs/{productId}.md** | Что продаём на URL? | H1/copy-структура, eligibility, FAQ, evidence UI, CTA |
| **alcance-proyecto/{slug}.md** | Что спросить у клиента? | Вопросы / ветки / ops опросника |
| **Registry** | Как сущность живёт в системе? | Ids, status, связи, geo, tracking — source of truth для машины |

Не копировать полный scope/delivery/intent во все пять мест:  
- validation → «зачем Separate» + overlap;  
- spec → пользовательский оффер и чеклист страницы (ссылка на validation outcome);  
- registry → канонические поля для кода;  
- при расхождении **registry + validation decision** побеждают над устаревшим абзацем в spec.

---

## 6. Рабочий режим (нарезка, не модель)

Очередь «что делать дальше» — в шапке (**Следующие работы**). Здесь — полный список пакетов и хвосты реализации.

Канон §1–5 — целое. Пакеты — для темпа; можно склеивать в один выкат.  
При раздельном деплое: хабы и меню ссылаются **только на live** (§2 #23, §5.4b).

**Легенда:** 🟢 готово (=1) · 🟡 `draft` / в коде, не `live` (=0.5) · ⚪ не начато (=0)  
**Бар:** `(сумма весов / N) × 10` → `█`/`░` · сейчас **12 / 12 = 100%** → `██████████`

| | Пакет | Состав |
|-|-------|--------|
| 🟢 | Foundation | Registry (`productId`/`slug`/`scopeId`, statuses, geo states, validationOutcome, mergedInto), шаблон страницы, contact-контракт §5.9, alcance kind=product, tracking, namespace helpers |
| 🟢 | IA shell | Header Reformas/Técnicos/Soluciones/Empresas; nav-featured ≤4; Soluciones live или `next dev`; хабы #1–4; ES-copy |
| 🟢 | Validation wave | Очередь §5.0 (высокий приоритет → артефакты); Refine/Merge в смету |
| 🟢 | Specs | `specs/{productId}.md` + парные alcance-спеки; proof preflight |
| 🟢 | Products Actuaciones | #5–20 + alcance (по validation ≠ merge) — `live` |
| 🟢 | Products Problemas | #21–27 + #36 + Merge #37–38 + alcance — `live` |
| 🟢 | Products Situaciones | #28–35 + #39–41 + alcance + empresas↔administradores — `live` |
| 🟢 | Geo + leaf-развилки | Available→featured; контекстные ссылки на leaf |
| 🟢 | DoD перед `live` | Quality gate §5.5/§5.8 на `draft` ×30 — [`quality-gate-2026-12-22.md`](./quality-gate-2026-12-22.md) |
| 🟢 | Profiler | Home `¿Qué necesitas?` — оси + soft prior visit-trail; destinations live |
| 🟢 | Empresas path | `/servicios-para-empresas` + 301 с `/reformas-comerciales` (+ sitemap) |
| 🟢 | Публикация `live` | Все 30 products + alcance + хабы/меню/sitemap/CTA **одним пакетом** — [`quality-gate-live-2026-12-22.md`](./quality-gate-live-2026-12-22.md) |

**Хвосты реализации** (не правка канона; детали к шапке «Следующие работы»):

| | Тема | Где |
|-|------|-----|
| 🟢 | ES-copy хабов `#1–4` | IA shell; хабы index при live products |
| 🟢 | H1 + scope `#16` | validation + spec (`#16` Merge → leaf) |
| 🟢 | Path/redirect empresas | `/servicios-para-empresas` + 301 |
| 🟢 | Product alcance | 30 опросников `live` (#5 dedicated + 29 configs); Questions `approved`; CTA из заявки с `productId` |
| 🟢 | Profiler home | Секция после FeatureGrid; soft prior; live destinations |
| 🟢 | Публикация каталога | `live` одним пакетом |
| 🟢 | Baseline §5.6 | [`baseline-2026-12-21.md`](./baseline-2026-12-21.md); сырьё GSC в `docs/seo/research/gsc/2026-12-21/` |
| 🟢 | `availableZones` | все 30 = `all`; `featuredZones` заданы; `live` |
| 🟢 | DoD draft gate ×30 | [`quality-gate-2026-12-22.md`](./quality-gate-2026-12-22.md): wave2 + ×26 baseline |

---

## 7. Журнал

| Дата | Событие |
|------|---------|
| 2026-12-07 | Канон слоёв утверждён; PLAN создан |
| 2026-12-07 | Product Layer: связи, registry, лейблы, DoD+, метрики; смета 36+31 |
| 2026-12-07 | Точечные правки фидбека (intent gate, geo, modules, slugs…) |
| 2026-12-07 | **Убран** `/suelos-y-pavimentos/`; кластеры = `relatedGroups`; смета **35 SEO + 31 alcance**; products перенумерованы #5–35 |
| 2026-12-07 | Докрутка: statuses, namespace, validation-артефакт, product×alcance, contact, proof, metrics; шаблоны |
| 2026-12-07 | Фидбек R3: `productId`≠slug, geo `all\|list\|unconfigured`, contact-контракт, evidence validation, cannibal-признаки, `validatedAt`/`mergedInto`/`primaryGroup`, max-объём, роли артефактов §5.11; канон → готов к Foundation |
| 2026-12-21 | High-risk intent validation: Merge `#20` `#27` `#31`; Refine `#21` `#25` `#32` `#33`; Separate `#28`. Публикуемый max **32 SEO + 28 alcance**. Артефакты в `validation/` |
| 2026-12-21 | Этап 0 закрыт по `#5–#35`. Доп. Merge `#16` → leaf terrazas, `#22` → leaf impermeabilizaciones. Публикуемый max **30 SEO + 26 alcance** |
| 2026-12-21 | Foundation: `lib/product-landings/` (все `#1–35`, 0 `live`), contact §5.9, alcance resolve `kind: product`, шаблон страницы без публичных URL |
| 2026-12-21 | IA shell: меню Reformas + label empresas; хабы `#1–4` и пункт Soluciones закрыты гейтом «0 live → не публиковать» |
| 2026-12-21 | Спека-эталон `#5` + alcance `spec` (Questions `draft`); proof: 0 tagged, fallback; registry `#5` → `draft`, geo `unconfigured` |
| 2026-12-21 | Черновик страницы `#5`: copy из спеки, `noindex`, превью только в `next dev`; прод/меню/sitemap без изменений; alcance не кодился (Questions `draft`) |
| 2026-12-21 | R1 alcance `#5`: Questions `approved`; код опросника можно начинать; `live` только после зон |
| 2026-12-21 | Опросник `#5` `draft`: `/alcance-proyecto/cambio-banera-por-ducha` превью `next dev`; без CTA; `live` вместе с product после зон |
| 2026-12-21 | `#5` `availableZones` = `all` (контур leaf baños / 32 ciudades); status остаётся `draft`; `featuredZones` `[]`; `live` отдельно |
| 2026-12-21 | Решение: сначала все product-лендинги в `draft`, публикация (`live` + хабы + sitemap + CTA) одним пакетом, не по одному URL |
| 2026-12-21 | 26 publishable product-лендингов: спеки + copy + registry `draft`; превью `next dev`; merge URL не создавались; 0 `live` |
| 2026-12-21 | Редактура 26 лендингов: сняты общие штампы и длинные title/meta. Все publishable `availableZones` = `all`; status остаётся `draft`; 0 `live` |
| 2026-12-21 | IA: `interiorismo-colaboracion` в меню **Servicios para empresas** (*Ejecución para estudios*); integrales — вторичная ссылка; geo group не менялся |
| 2026-12-21 | Copy-pass 26 лендингов: About и связанные формулировки переписаны в пользу читателя, без внутренних обрывов и исключений в блоке компании; 0 `live` |
| 2026-12-21 | Спеки alcance Actuaciones `#6–#19`: вопросы `draft`, ждут R1; код опросников не начат; 0 `live` |
| 2026-12-21 | Pre-R1 alcance `#6–#19`: правки вопросов по лендингам/канону; Questions остаются `draft`; код не начат |
| 2026-12-21 | Опросники alcance Actuaciones `#6–#19` → `draft`: config-driven form + `/alcance-proyecto/[slug]`; превью `next dev`; без CTA; `#5` dedicated; 0 `live` |
| 2026-12-21 | R1 alcance `#6–#19`: Questions `approved`; код опросников можно начинать; `live` вместе с product; 0 `live` |
| 2026-12-21 | Post-código calidad опросников `#5–#19`: handoff, labels и дыры объёма; status `draft`; 0 `live` |
| 2026-12-21 | Спеки alcance Problemas / Situaciones `#21–#35` excepto merge: status `spec`, Questions `draft`; код не начат; 0 `live` |
| 2026-12-21 | Pre-R1 alcance `#21–#35` excepto merge: правки вопросов по лендингам/канону; Questions остаются `draft`; код не начат |
| 2026-12-21 | Опросники alcance Problemas / Situaciones `#21–#35` excepto merge → `draft`: config-driven form; превью `next dev`; без CTA; 0 `live` |
| 2026-12-21 | R1 alcance `#21–#35` excepto merge: Questions `approved`; код опросников можно начинать; `live` вместе с product; 0 `live` |
| 2026-12-21 | Post-código calidad опросников `#21–#35` excepto merge: labels без внутреннего жаргона, дыры recorrido/agujeros, handoff; status `draft`; 0 `live` |
| 2026-12-21 | Geo + leaf-развилки: `featuredZones` city-hub (≤10), блок на `/zonas/{city}` и развилки leaf/geo; превью `next dev`; меню/хабы/sitemap без product URL; 0 `live` |
| 2026-12-21 | Редактура Geo + leaf-развилки: H2 по услуге, тизеры без повтора label, входы vinilo/acuchillado/daños por agua/fachadas; 0 `live` |
| 2026-12-21 | Related-граф: `#5`→`#29`, двери↔шкафы, vinilo→acuchillado, insonorización→falso techo; пустые related у leaf-развилок не заполнялись; 0 `live` |
| 2026-12-21 | Baseline GSC §5.6: leaf + geo×leaf seed-кластеров, окно 28д 2026-11-20…2026-12-18; [`baseline-2026-12-21.md`](./baseline-2026-12-21.md); product URL в выдаче нет; 0 `live` |
| 2026-12-21 | **DoD перед `live` закрыт на `draft`:** quality gate 26 products + 26 alcance — [`quality-gate-2026-12-21.md`](./quality-gate-2026-12-21.md); 0 ship blockers; `live` отдельно |
| 2026-12-21 | Empresas path: hub `/servicios-para-empresas`; 301 с `/reformas-comerciales` (+ sitemap); contact legacy `reformas-comerciales` → новый value |
| 2026-12-21 | Empresas hub copy: H1/title/FAQ/schema под *Servicios para empresas*; keywords держат *reformas comerciales* |
| 2026-12-21 | **Profiler** §5.7: многоосевой маршрутизатор на home (после FeatureGrid); soft prior visit-trail; destinations live / draft preview; не поиск и не alcance |
| 2026-12-21 | Profiler copy/coverage pass: H2 SEO-light, без штампов; oficios montaje/ventanas/alicatado/papel/clima; admin только empresa; hints без дубля intent.primary |
| 2026-12-21 | Empresas polish: лейбл группы `comerciales` → *Servicios para empresas*; CTA `?service=`; карточка administradores при canRender; IndexNow/GSC — на деплой |
| 2026-12-21 | Menu polish: `nav-featured.ts` (≤4/колонка, ≠ geo); header Técnicos/Empresas; Soluciones preview в `next dev`; 0 `live` |
| 2026-12-21 | Intent-хабы `#1–4`: preview в `next dev` (`canRenderIntentHub`, noindex); sitemap/прод по-прежнему только `live` |
| 2026-12-22 | Wave2 Problemas/Situaciones: validation `#36–#41` — Refine `#36` `#40` `#41`, Separate `#39`, Merge `#37`→electricidad `#38`→albanileria. Publishable **30** + alcance **30**. Hub IA: min≥2, Situaciones life-moment map, group `confort` |
| 2026-12-22 | **DoD draft ×30:** [`quality-gate-2026-12-22.md`](./quality-gate-2026-12-22.md) — 82/82 tests · smoke 60/60 · hubs preview noindex · 0 sitemap leak · Profiler closed. Цифры «26» в каноне → **30**. **`live` не делаем** |
| 2026-12-22 | **`live` ×30 одним пакетом:** registry `draft`→`live`; Soluciones + хабы `#1–4` index; sitemap products; CTA product→product alcance; deploy gates. [`quality-gate-live-2026-12-22.md`](./quality-gate-live-2026-12-22.md). Локально; прод после commit/push |
