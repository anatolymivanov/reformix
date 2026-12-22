# Product — Cambio de bañera por ducha

**productId:** `cambio-banera-por-ducha` (immutable; = tracking)  
**slug:** `cambio-banera-por-ducha` → `https://www.reformix.barcelona/cambio-banera-por-ducha/`  
**scopeId:** `cambio-banera-por-ducha` → `/alcance-proyecto/cambio-banera-por-ducha/` (`noindex`)  
**# в смете:** `#5`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/cambio-banera-por-ducha.md`](../validation/cambio-banera-por-ducha.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

Эталон пакета Specs: остальные product-спеки копируют структуру этого файла, не текст.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Cambio de bañera por ducha |
| Title | Cambio de bañera por ducha en Barcelona y Vallès |
| Meta | Cambiamos la bañera por ducha sin reformar el baño entero. Desagüe, alicatado, grifería y mampara según el caso. Barcelona y Vallès. |
| Primary intent (1 фраза) | Cambiar bañera por ducha sin reformar el baño entero |
| Не путать с | baño entero → `/reformas-banos`; solo mampara → `#15`; movilidad como oferta principal → `#29` |

Hero (черновик): Sacamos la bañera, ponemos un plato y dejamos inodoro y lavabo en uso. Ganas paso en el baño sin reformarlo entero.

Запрещено в title / H1 / FAQ / trust: *en 24h*, *en 1 día*, *obra exprés*, *accesibilidad* как главный оффер. Срок — через «depende del desagüe / alicatado / único baño», без чужого SLA.

## Scope страницы

Чем URL **не** является:

1. ≠ reforma integral o parcial amplia de `/reformas-banos` (inodoro, lavabo, todas las paredes, redistribución).
2. ≠ instalación de mampara cuando el plato o la bañera ya están (`#15`).
3. ≠ adaptación de vivienda por movilidad (`#29`): barras, recorridos, cocina usable.

**Incluye (según el caso):** retirar bañera; plato de ducha; fontanería de la zona (mismas tomas o ajuste de desagüe); alicatado e impermeabilización de lo que toca el cambio; mampara si entra en el alcance; grifería si se cambia.

**No incluye por defecto:** renovar el resto del baño; tienda / catálogo de modelos; plazo SLA; trámite de ayudas.

**Eligibility / ограничения:**

- Hace falta poder evacuar el desagüe del plato y cerrar la zona húmeda.
- Si hay que mover inodoro/lavabo o rehacer alicatado e instalaciones de todo el baño → el trabajo es reforma de baño, no este product.
- Humedad, juntas abiertas o duda de impermeabilización → visita; no cerrar precio a ciegas.
- Comunidad: el cambio interior suele ir por comunicación, igual que en el FAQ geo de baños; no prometemos un régimen concreto sin croquis.
- Normativa de zona húmeda / extractor: solo si la obra lo toca; no abrir un bloque de electricidad genérico.

Geo-copy existente (`¿Hacéis solo el cambio de bañera a ducha?` en Cerdanyola y Montcada) ya describe este alcance. Product URL es la página de destino cuando el URL se renderiza (`live`, o draft en `next dev`). El FAQ geo sigue en texto plano; las bifurcaciones a products van en el bloque leaf de `/zonas/{city}/reformas-banos`.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | `reformas-banos` |
| `relatedServices` | `reformas-banos`, `fontaneria`, `alicatado` |
| `relatedProducts` | `instalacion-mamparas`, `adaptacion-viviendas-accesibilidad` |
| `relatedGroups` / `primaryGroup` | `bano` / `bano` |

На странице блок «Oficios que intervienen» берёт labels из этих leaf. Не добавлять `electricidad` в registry «на всякий случай».

## Proof

Preflight `#5` / group `bano` · 2026-12-21.

| Поле | Значение |
|------|----------|
| `projectTags` | `cambio-banera-por-ducha` |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficios из `relatedServices`; process + alcance cerrado; presupuesto cerrado y garantía por escrito (те же формулировки, что на `/reformas-banos`) |

Банк: 13 published. Не тегировать:

| Proyecto | Почему не `#5` |
|----------|----------------|
| `reforma-bano-economica-creu-de-barbera-sabadell` | reforma de baño: rozas, alicatado, pintura, techo PVC, mueble, radiador, mampara |
| `reforma-bano-economica-vallcarca-barcelona` | demolición + enfoscado + alicatado + sanitarios + puerta |
| `reforma-integral-piso-vilanova-i-la-geltru` | piso integral |
| `reforma-basica-piso-ca-n-aurell-terrassa` | piso: baño + cocina + suelos + carpintería |

Placeholder в `content/landings/02-002-reformas-banos.md` («Proyecto 2: Cambio de bañera por ducha en Barcelona») **не** published ficha — не evidence и не teaser.

UI: не рендерить «Nuestros proyectos» / пустую галерею. Teaser только когда ≥2 ficha с этим тегом, узкий alcance (bañera→ducha, не baño entero).

Credentials в registry: `[]`. Не публиковать дипломы / *instaladora autorizada* / *carnet*.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf baños (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | все city-slug покрытия (акцент city-hub; блок только `live`, превью `next dev`) |
| Relevant-контекст | pisos con bañera alta; baño pequeño; un solo baño usable durante la obra. Sin páginas `/zonas/{city}/cambio-banera-por-ducha` |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет — как на leaf-лендингах. |
| Ссылка «вверх» | `/reformas-banos` — *¿Reformáis el baño entero?* |
| Развилки (текст + ссылка, если цель рендерится) | `#15` *Si solo falta la mampara*; `#29` *Si el objetivo es adaptar la vivienda*. URL если цель `live`, либо draft в `next dev` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=cambio-banera-por-ducha`; `service=reformas-banos`; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. CTA из заявки product → этот опросник, не leaf baños |
| Leaf `/reformas-banos` | пока product не открывается: leaf держит карточку и закрывает запрос. Когда URL рендерится (`live`, либо draft в `next dev`): карточка больше не повторяет H1 product; блок развилок с «¿Buscas solo el cambio de bañera por ducha?» → этот URL, плюс mampara / adaptación. Тот же блок на geo baños. FAQ geo остаётся текстом без URL в schema |

Шаблон: `ProductLandingTemplate` на тех же блоках, что leaf-лендинги (`Hero`, `FeatureGrid`, `AboutSection`, FAQ, `CTA`). Без секции `Áreas de Servicio`. Не каркас «тезисы + список».

Воронка UI (канон copy — `lib/product-landings/product-copy.ts`):

1. Hero: обещание + CTA + ссылка на baño entero
2. Trust: estanqueidad, sin vaciar el baño, plazo realista, presupuesto cerrado
3. About Reformix
4. Боли: borde alto, poco espacio, juntas, no querer integral
5. Оффер: retirada/plato, desagüe, alicatado e impermeabilización
6. Fit: этот product vs baño entero vs otro alcance
7. Beneficios для посетителя
8. Proceso в 6 шагов
9. FAQ своего scope: baño entero, mampara/grifería, plazo, humedad, comunidad, uso del baño en obra
10. CTA закрытия

Без testimonials и без teaser de proyectos: 0 tagged. FAQ может быть 6, если шестой про uso del baño durante la obra.

Scope, eligibility, process и FAQ в UI — продажный текст, не внутренние тезисы. Границы те же: baño entero → `/reformas-banos`; solo mampara; movilidad → `#29`; без SLA 24h; без цен.

## Чеклист страницы

- [x] Уникальные title / H1 / meta (черновик в этой спеке)
- [x] Scope + границы (кратко)
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope (3–5)
- [x] Связи в UI (описаны; в коде — пакет Products Actuaciones)
- [x] Evidence по proof-правилу (fallback; 0 tagged)
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/cambio-banera-por-ducha.md`](../../alcance-proyecto/cambio-banera-por-ducha.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `cambio-banera-por-ducha`. Contact / alcance / GA4 несут `productId`; `service` остаётся scalar `reformas-banos`.
