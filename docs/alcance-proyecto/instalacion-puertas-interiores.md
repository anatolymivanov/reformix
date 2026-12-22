# Alcance — Instalación de puertas interiores

**Slug:** `instalacion-puertas-interiores`  
**kind:** `product`  
**scopeId / productId:** `instalacion-puertas-interiores`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/instalacion-puertas-interiores`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия leaf [`carpinteria.md`](./carpinteria.md). Leaf queda para el oficio completo; `#12` para armarios.

Спека страницы: [`../product-landings/specs/instalacion-puertas-interiores.md`](../product-landings/specs/instalacion-puertas-interiores.md).

## Цель опросника

Понять, остаётся ли работа **puertas de paso** или уже carpintería completa / armarios / puerta de entrada; закрыть cuántas hojas, marco, tipo de apertura y cota del suelo.

### Драйверы цены этого product (§3a)

1. Frontera: solo puertas de paso vs oficio carpintería vs armarios vs puerta de vivienda  
2. Número de huecos  
3. Qué se cambia: solo hoja, hoja y marco, jamba irregular, hueco sin puerta  
4. Apertura: abatible, corredera, mixto; corredera empotrada puede pedir pladur  
5. Cota del suelo: holgura tras un suelo nuevo  
6. Quién aporta hojas y herrajes  

**Frontera:**

- `frontera=carpinteria-completa` → leaf `carpinteria`.  
- `frontera=armarios` → `#12`.  
- `frontera=puerta-entrada` → fuera de este URL; WA.  
- `apertura=corredera-empotrada` → puede necesitar tabique; no cerrar como solo hoja.  
- Не auto-redirect v1.

Не спрашивать здесь: color / colección de puerta.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~9 body; required 7; 1 free text)
- [x] Documentos: понятно, что помогает
- [x] Frontera carpintería / `#12` / entrada — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=instalacion-puertas-interiores` (`service=carpinteria`). Alcance — product URL, no `/alcance-proyecto/carpinteria`.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Instalación de puertas interiores — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Instalación de puertas interiores**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de puertas de paso necesitamos unos datos de los huecos.  
> Cuestionario: `…/alcance-proyecto/instalacion-puertas-interiores`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | Las puertas | Frontera, número, estado, apertura | required core |
| 2 | Huecos y piezas | Cota, materiales, medidas | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — Las puertas

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué carpintería entra en este pedido? | single **req** | `solo-puertas-de-paso` · `carpinteria-completa` (armarios, rodapiés u otro) · `armarios` · `puerta-entrada` · `no-lo-se` | Handoff vs este product |
| `numeroHuecos` | ¿Cuántas puertas de paso hay que cambiar? | single **req** | `1-2` · `3-5` · `6-o-mas` · `no-lo-se` | Volumen / plazo |
| `estadoHueco` | ¿Qué hay que cambiar en cada hueco? | single **req** | `solo-hoja` (el marco se queda) · `hoja-y-marco` · `jamba-irregular-o-podrida` · `hueco-sin-puerta` · `no-todos-igual` · `no-lo-se` | FAQ marco; premarco / visita; huecos distintos |
| `apertura` | ¿Qué apertura necesitas? | single **req** | `abatible` · `corredera-vista` · `corredera-empotrada` · `mixto` · `no-lo-se` | Oficio y posible pladur |

### Paso 2 — Huecos y piezas

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `cotaSuelo` | ¿El suelo ha subido o va a subir? | single **req** | `cota-igual` · `suelo-nuevo-o-mas-alto` · `no-lo-se` | Recorte / holgura |
| `materiales` | ¿Quién aporta hojas y herrajes? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs solo colocación |
| `medidaModo` | ¿Cómo conoces las medidas de los huecos? | single **req** | `fotos` · `medir-visita` | Visita casi siempre para cotas finas |
| `notas` | ¿Algo crítico (suelo nuevo, tabique, comunidad, obra empezada)? | text опц. ≤400 | | Sorpresas |

**Required body = 7.** Всего ≈ 8. Внутри §4.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `estadoHueco` + `marcos` | Дубль: оба спрашивали, менять ли marco | Одно поле `estadoHueco` с `solo-hoja` / `hoja-y-marco` / jamba / hueco vacío |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es solo puertas de paso ni `no-lo-se`, se ocultan las preguntas de hueco. `no-todos-igual` evita forzar una sola respuesta cuando las puertas no coinciden.

## Documentos (ожидаемые)

- **Fotos** (recomendado): cada puerta de frente + marco / jamba + holgura al suelo + corredera si hay
- Lista de estancias si hay más de dos huecos
- Ficha de hojas si `materiales=cliente|mixto`

## Pendiente en summary (builders, после кода)

- `frontera` ≠ `solo-puertas-de-paso` → handoff
- `estadoHueco=jamba-irregular-o-podrida` → visita
- `estadoHueco=hoja-y-marco` → partida marco
- `estadoHueco=hueco-sin-puerta` → premarco / posible pladur
- `apertura=corredera-empotrada` → valorar pladur
- `cotaSuelo=suelo-nuevo-o-mas-alto` → ajuste de hojas
- Sin fotos → pedir fotos en WA

## Каналы / код

Код `live`. CTA «siguiente paso» из заявки с `productId`. Dynamic `app/alcance-proyecto/[slug]/page.tsx`; kind `product`.

## DoD

- [x] Этот файл заполнен (вопросы + ops)
- [x] Questions: approved (R1)
- [x] Страница `noindex` в коде
- [x] Submit → Telegram + Gmail
- [ ] «Siguiente paso» из заявки с этим `productId`
- [ ] Product page `live` в тот же выкат, что alcance live

## Открытые по этой услуге

| Вопрос | Заметка |
|--------|---------|
| R1 labels / опции | ✅ approved 2026-12-21; код опросника можно начинать |
| ¿Auto-handoff? | v1: нет |
| Feedback Irina | После формы, не gate |
