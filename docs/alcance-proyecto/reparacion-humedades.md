# Alcance — Reparación de humedades

**Slug:** `reparacion-humedades`  
**kind:** `product`  
**scopeId / productId:** `reparacion-humedades`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reparacion-humedades`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`impermeabilizaciones.md`](./impermeabilizaciones.md) и не [`fontaneria.md`](./fontaneria.md). Этот URL **классифицирует origen**; leaf cierra terraza/cubierta ya identificada o una fuga puntual.

Спека страницы: [`../product-landings/specs/reparacion-humedades.md`](../product-landings/specs/reparacion-humedades.md).

## Цель опросника

Понять, остаётся ли работа **ver de dónde sale la humedad y reparar la causa**, или уже terraza clara / agua cortada / moho / solo techo; закрыть si el agua sigue, dónde se ve y qué se sospecha — чтобы Irina решила visita vs no cerrar acabado.

### Драйверы цены этого product (§3a)

1. Frontera: clasificar origen vs terraza/cubierta ya clara vs agua ya cortada vs moho vs techo seco  
2. Agua ahora: sigue entrando vs ya no entra  
3. Dónde se ve la mancha: techo, pared, zócalo, baño o cocina  
4. Sospecha del cliente: fuga, terraza, condensación, capilaridad  
5. Escala: superficies y estancias; si la mancha vuelve tras pintar  
6. Si el origen puede estar en un elemento común  

**Frontera:**

- `frontera=terraza-o-cubierta-clara` → leaf `impermeabilizaciones`.  
- `frontera=agua-ya-cortada` → `#23`.  
- `frontera=moho-pared-fria` → `#24`.  
- `frontera=techo-seco-filtracion-cerrada` → `#26`.  
- `aguaAhora=sigue-entrando` → no pintar ni cerrar el acabado.  
- No auto-redirect v1. Comunidad / RASIC: solo flag, no régimen de finca.

Не спрашивать здесь: electroósmosis, inyección de marca, achique, parte de seguro, sistema de impermeabilización antigua, oficios de fontanería como en leaf.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки «qué incluye»
- [x] Бюджет §4 ок (~9 body; required 8 en el camino de este product; 1 free text)
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera leaf impermeabilizaciones / fontanería y `#23` `#24` `#26` — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=reparacion-humedades` (`service` omit). Alcance — este product URL, no `/alcance-proyecto/impermeabilizaciones`.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Reparación de humedades — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Reparación de humedades**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para ver de dónde sale la humedad necesitamos unos datos y, si puedes, fotos de la mancha.  
> Cuestionario: `…/alcance-proyecto/reparacion-humedades`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El origen | Frontera, agua ahora, zona, sospecha | required core |
| 2 | Escala y visita | Estancias, finca, fotos/visita | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El origen

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué hay que resolver con la humedad? | single **req** | `clasificar-origen` (ver de dónde sale y reparar la causa) · `terraza-o-cubierta-clara` (ya sé que viene de terraza o cubierta) · `agua-ya-cortada` (el agua ya no entra y hay que reponer) · `moho-pared-fria` (moho en pared fría, sin goteo) · `techo-seco-filtracion-cerrada` (solo el techo, filtración ya cerrada) · `no-lo-se` | Separa este diagnóstico vs leaf vs `#23` `#24` `#26` |
| `aguaAhora` | ¿El agua sigue entrando? | single **req** | `sigue-entrando` · `ya-no-entra` · `no-lo-se` | No cerrar acabado; urgencia de visita |
| `donde` | ¿Dónde se ve la humedad? | multi **req** ≤4 | `techo` · `pared` · `zocalo` · `bano-o-cocina` | Superficies de esta humedad; no esconder techo+pared en un «varias zonas» |
| `sospecha` | ¿Qué crees que causa la humedad? | single **req** | `fuga-o-bano` · `terraza-vecino-o-cubierta` · `pared-fria-o-moho` · `zocalo-que-sube-humedad` · `no-se-de-donde` | Clasificación; `no-se-de-donde` dispara visita, no un sistema a ciegas |
| `vuelve` | ¿La mancha ya se pintó o tapó y ha vuelto? | single **req** | `es-la-primera-vez` · `vuelve-despues-de-pintar-o-tapar` · `no-lo-se` | Dolor del landing: no cerrar otra vez encima de una causa viva |

### Paso 2 — Escala y visita

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `estancias` | ¿En cuántas estancias se ve? | single **req** | `una-estancia` · `varias-estancias` · `no-lo-se` | Escala de obra; no repetir las superficies de `donde` |
| `origenFinca` | ¿El agua puede venir de la finca o de un vecino? | single **req** | `parece-de-este-piso` · `puede-ser-de-la-finca-o-del-vecino` · `no-lo-se` | No prometer régimen de comunidad; visita |
| `medidaModo` | ¿Cómo podemos ver la zona? | single **req** | `fotos` · `medir-visita` | Triage vs visita; sin origen visto no hay precio cerrado |
| `notas` | ¿Algo crítico (lluvia, baño, zócalo, comunidad, pintura reciente)? | text опц. ≤400 | | Sorpresas |

**Required body = 8** en el camino de este product (`donde` multi cuenta como un campo). Handoff: solo `frontera` (+ shared). Всего видимых полей ≈ 9 + notas.

Handoff en código (después de R1): si `frontera` no es `clasificar-origen` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `donde=varias-zonas` + `estancias` | Дубль масштаба; прятал techo+pared | `donde` multi de superficies; `estancias` = habitaciones |
| Label «¿Qué crees que la causa?» | Gramática | «¿Qué crees que causa la humedad?» |
| Sin `vuelve` | El landing vive de la mancha que vuelve | Campo de historia: primera vez vs vuelve tras pintar |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta. El label de origen habla de finca o vecino, no de «elemento común».

## Documentos (ожидаемые)

- **Fotos** de la mancha de cerca y de lejos; si hay, zócalo descascarillado, junta o plato, techo con gota
- Foto de la terraza, patio o fachada si se sospecha el exterior
- Sin fotos + `sospecha=no-se-de-donde` → pedir visita, no un presupuesto a ciegas

## Pendiente en summary (builders, после кода)

- `frontera=terraza-o-cubierta-clara` → Derivar a impermeabilizaciones
- `frontera=agua-ya-cortada` → Derivar a reparación de daños por agua
- `frontera=moho-pared-fria` → Derivar a moho y condensación
- `frontera=techo-seco-filtracion-cerrada` → Derivar a reparar el techo tras filtraciones
- `aguaAhora=sigue-entrando` → visita; no pintar encima
- `sospecha=no-se-de-donde` → visita
- `vuelve=vuelve-despues-de-pintar-o-tapar` → visita; no pintar otra vez encima
- `origenFinca=puede-ser-de-la-finca-o-del-vecino` → no cerrar como obra solo del piso
- Sin fotos → pedir fotos o visita en WA

## Каналы / код

Код `live`. CTA «siguiente paso» из заявки с `productId`:

| Канал | Helper / место |
|--------|----------------|
| Page | `app/alcance-proyecto/[slug]/page.tsx` (`noindex`; `#5` остаётся dedicated) |
| Form | `AlcanceProductForm` + config `lib/alcance-product/`; shared `alcance-form-ui` |
| Body/summary | config-driven builders; payload `kind: product` + `scopeId` |
| API | тот же `POST /api/alcance`; resolve slug → product; не live/preview → 400 |
| Registry alcance | отдельная product-запись; leaf-матрица 28 не подменяется |
| CTA из заявки | только product `live` + этот опросник `live` |

## DoD

- [x] Этот файл заполнен (вопросы + ops)
- [x] Questions: approved (R1)
- [x] Страница `noindex` в коде
- [x] Submit → Telegram + Gmail (+ Maps/vCard)
- [ ] «Siguiente paso» из заявки с этим `productId`
- [x] Нет confirmation mail клиенту
- [ ] Product page `live` в тот же выкат, что alcance live

## Открытые по этой услуге

| Вопрос | Заметка |
|--------|---------|
| R1 labels / опции | ✅ approved 2026-12-21; опросник `live` |
| ¿Auto-handoff? | v1: нет; flag summary + Irina в WA |
| ¿Preguntar capilaridad como sistema? | No: entra en `sospecha` y en visita; no vender franquicia |
| Feedback Irina | После формы на сайте, не gate |
