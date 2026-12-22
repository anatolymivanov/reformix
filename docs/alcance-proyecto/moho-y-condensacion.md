# Alcance — Moho y condensación

**Slug:** `moho-y-condensacion`  
**kind:** `product`  
**scopeId / productId:** `moho-y-condensacion`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/moho-y-condensacion`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`aislamiento-termico-acustico.md`](./aislamiento-termico-acustico.md) и не `#21`. Aquí el moho ya se lee como **pared fría y poca ventilación**; no se vende VMC ni SATE.

Спека страницы: [`../product-landings/specs/moho-y-condensacion.md`](../product-landings/specs/moho-y-condensacion.md).

## Цель опросника

Понять, остаётся ли работа **tratar moho de condensación en pared o puente**, или сначала clasificar filtración / solo lavar; закрыть dónde sale, si el marco suda y si hay armario contra el muro.

### Драйверы цены этого product (§3a)

1. Frontera: tratar condensación vs duda de filtración vs goteo vs solo pintar/lavar  
2. Dónde sale el moho: esquinas, detrás del armario, marco, techo  
3. Cuándo sale: frío/invierno vs crece con la lluvia  
4. Marco de ventana que suda  
5. Armario pegado a la fachada  
6. Remate: tratar y pintar vs dejar listo  

**Frontera:**

- `frontera=duda-filtracion` o `frontera=gotea-o-mancha-agua` → `#21`.  
- `frontera=solo-pintar-o-lavar` → no cerrar como obra de condensación; WA / leaf pintura si el soporte ya está tratado.  
- `donde` incluye `techo` con goteo → no este product hasta clasificar.  
- Leaf `aislamiento-termico-acustico` = sistema térmico/SATE, no este relato de moho.  
- No auto-redirect v1. **No preguntar VMC** ni hábitos como obra.

Не спрашивать здесь: deshumidificador de catálogo, SATE, color de pintura, «¿ventilar más?».

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~10 body; required 8; 1 free text)
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera `#21` / leaf aislamiento — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=moho-y-condensacion` (`service` omit).
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Moho y condensación — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Moho y condensación**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para tratar el moho de la pared fría necesitamos unos datos y fotos de esquinas, marco y detrás de muebles.  
> Cuestionario: `…/alcance-proyecto/moho-y-condensacion`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El moho | Frontera, zona, cuándo sale, marco | required core |
| 2 | Pared y remate | Armario, estancias, pintura, fotos | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El moho

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué hay que hacer con el moho? | single **req** | `tratar-moho-condensacion` (pared fría, sin goteo) · `duda-filtracion` (no sé si es filtración) · `gotea-o-mancha-agua` · `solo-pintar-o-lavar` · `no-lo-se` | Handoff vs `#21` vs no cerrar solo pintura |
| `donde` | ¿Dónde sale el moho? | multi **req** ≤4 | `esquinas` · `detras-del-armario` · `marco-ventana` · `techo` | Dónde se ve; no esconder esquina+marco en un «varias zonas». `estancias` cuenta habitaciones |
| `cuando` | ¿Cuándo sale o empeora el moho? | single **req** | `sobre-todo-con-frio-o-en-invierno` · `crece-con-la-lluvia` · `todo-el-ano` · `no-lo-se` | Condensación vs filtración; `crece-con-la-lluvia` → no cerrar como este product |
| `ventanas` | ¿El marco de la ventana suda o tiene moho? | single **req** | `el-marco-suda` · `la-ventana-esta-bien` · `no-lo-se` | FAQ: si el marco entra, partida de ventana |

### Paso 2 — Pared y remate

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `armario` | ¿Hay un armario o mueble pegado a esa pared? | single **req** | `armario-contra-esa-pared` · `sin-armario-en-esa-pared` · `no-lo-se` | FAQ: tratar detrás; no es un si/no de oficio |
| `estancias` | ¿En cuántas estancias hay moho? | single **req** | `una-estancia` · `varias-estancias` · `no-lo-se` | Metros de pared / plazo |
| `remate` | ¿La pintura de esas zonas entra en esta obra? | single **req** | `tratar-pared-y-pintar` · `dejar-listo-sin-pintar` · `no-lo-se` | Composición de la oferta |
| `medidaModo` | ¿Cómo podemos ver la zona? | single **req** | `fotos` · `medir-visita` | Triage; el puente se confirma en visita si las fotos no bastan |
| `notas` | ¿Algo crítico (invierno, ropa secándose en esa pared, humedad que crece con la lluvia)? | text опц. ≤400 | | Sorpresas; no convertirlo en cuestionario de hábitos |

**Required body = 8** en el camino de este product. Handoff: solo `frontera`.

Handoff en código: si `frontera` no es `tratar-moho-condensacion` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `pared` se-nota-fria / no | Casi si/no; muchos no lo saben; no separa lluvia | `cuando`: frío/invierno vs crece con la lluvia vs todo el año |
| `donde=varias-zonas` + `estancias` | Mismo duplicado de escala que en humedades | `donde` multi de sitios; `estancias` = habitaciones |

### Post-código — calidad en formulario (2026-12-21)

Handoff oculta el body. `cuando=crece-con-la-lluvia` sigue derivando a humedades. El formulario no pregunta hábitos de ventilación: eso queda en visita y en `notas`.

## Documentos (ожидаемые)

- **Fotos** de esquinas, marco de ventana y detrás del armario o mueble
- Una vista de la estancia y, si se ve, condensación en el cristal
- Sin fotos + (`cuando=no-lo-se` o `frontera=no-lo-se`) → pedir visita

## Pendiente en summary (builders, после кода)

- `frontera=duda-filtracion` o `gotea-o-mancha-agua` → Derivar a reparación de humedades
- `frontera=solo-pintar-o-lavar` → no cerrar como obra de condensación
- `donde` incluye `techo` → visita; puede no ser condensación
- `ventanas=el-marco-suda` → valorar ventana en el alcance
- `armario=armario-contra-esa-pared` → tratar el rincón detrás del mueble
- `cuando=crece-con-la-lluvia` → Derivar a reparación de humedades
- `cuando=todo-el-ano` o `no-lo-se` → visita; puede no ser condensación
- Sin fotos → pedir fotos en WA

## Каналы / код

Код `live`. CTA «siguiente paso» из заявки с `productId`:

| Канал | Helper / место |
|--------|----------------|
| Page | `app/alcance-proyecto/[slug]/page.tsx` (`noindex`; `#5` остаётся dedicated) |
| Form | `AlcanceProductForm` + config `lib/alcance-product/` |
| Body/summary | config-driven builders; payload `kind: product` + `scopeId` |
| API | тот же `POST /api/alcance`; resolve slug → product; не live/preview → 400 |
| Registry alcance | product-запись; leaf 28 не подменяется |
| CTA из заявки | только cuando ambos `live` |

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
| ¿Auto-handoff? | v1: нет; flag + WA |
| ¿Preguntar ventilación mecánica? | No. Esta URL no vende VMC |
| Feedback Irina | После формы, не gate |
