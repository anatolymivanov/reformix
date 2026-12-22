# Alcance — Instalación de parquet laminado

**Slug:** `instalacion-parquet-laminado`  
**kind:** `product`  
**scopeId / productId:** `instalacion-parquet-laminado`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/instalacion-parquet-laminado`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия de `#9` vinilo ni de `#13` acuchillado. No hay leaf suelos: carpintería / albañilería cierran el oficio hasta `live`.

Спека страницы: [`../product-landings/specs/instalacion-parquet-laminado.md`](../product-landings/specs/instalacion-parquet-laminado.md).

## Цель опросника

Понять, остаётся ли работа **instalar parquet o laminado** или уже vinilo / acuchillar / gres; закрыть base, overlay vs retirada, rodapié y cota de puertas — чтобы Irina решила visita vs presupuesto.

### Драйверы цены этого product (§3a)

1. Frontera: laminado/parquet nuevo vs vinilo vs acuchillar el suelo actual vs gres  
2. Qué hay ahora: baldosa, parquet, otro  
3. Overlay sobre la base vs retirar el suelo actual  
4. Estado de la base: plana y seca vs desnivel vs humedad  
5. Zona seca vs cocina/baño; rodapié y puertas al subir la cota  
6. Quién aporta las lamas; metros  

**Frontera:**

- `frontera=vinilo` → `#9`.  
- `frontera=acuchillar-existente` → `#13`.  
- `frontera=gres` → leaf `alicatado`.  
- Laminado hinchado: no se acuchilla; se valora sustituir.  
- `zona=cocina-o-bano` → no cerrar como salón; puede ser `#9` o visita.  
- Не auto-redirect v1.

Не спрашивать здесь: tono / colección / sentido de lama como brief de decoración.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~13 body + 1 conditional; required 10; 1 free text). Required 10: tope §4; `zona` no se puede dejar optional — cambia eligibility.
- [x] Conditional: `medidaValor` solo si `medidaModo=m2-aprox`
- [x] Documentos: понятно, что помогает
- [x] Frontera `#9` / `#13` / gres — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=instalacion-parquet-laminado` (`service` omit). Alcance — product URL.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Instalación de parquet laminado — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Instalación de parquet laminado**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de parquet o laminado necesitamos unos datos del suelo.  
> Cuestionario: `…/alcance-proyecto/instalacion-parquet-laminado`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El suelo nuevo | Frontera, tipo, zona, qué hay, overlay | required core |
| 2 | Base y remates | Base, rodapié, puertas, materiales, metros | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El suelo nuevo

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué suelo quieres poner? | single **req** | `parquet-o-laminado` · `vinilo` · `acuchillar-el-actual` · `gres` · `no-lo-se` | Handoff vs este product |
| `tipoSuelo` | ¿Parquet de madera o laminado? | single **req** | `laminado` · `parquet-madera` · `no-lo-se` | Producto y colocación |
| `zona` | ¿Dónde va el suelo nuevo? | single **req** | `estancias-secas` · `cocina-o-bano` · `varias-zonas-secas` · `varias-zonas-con-cocina-o-bano` · `no-lo-se` | Eligibility; cocina/baño no es el mismo criterio que el salón |
| `queHay` | ¿Qué hay ahora en el suelo? | single **req** | `baldosa` · `parquet-o-laminado` · `otro` (Moqueta, vinilo u otro suelo) · `no-lo-se` | Retirada / overlay |
| `colocacion` | ¿Se puede colocar encima o hay que retirar el suelo actual? | single **req** | `encima-si-la-base-lo-permite` · `retirar-el-actual` · `no-lo-se` | Partida de demolición / cota |

### Paso 2 — Base y remates

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `base` | ¿Cómo está la base? | single **req** | `plana-y-seca` · `desnivel-o-juntas-marcadas` · `humedad` · `no-lo-se` | Nivelación / visita |
| `rodapie` | ¿El rodapié entra en esta obra? | single **req** | `incluir` · `se-queda-el-actual` · `no-lo-se` | Carpintería de remate |
| `puertas` | Si el suelo sube, ¿las puertas pueden rozar o hay que recortarlas? | single **req** | `holgura-suficiente` · `habra-que-recortar-o-ya-rozan` · `no-lo-se` | Recorte de hojas; el cliente no tiene que adivinar la cota |
| `materiales` | ¿Quién aporta las lamas? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs solo colocación |
| `medidaModo` | ¿Cómo conoces los metros? | single **req** | `fotos` · `m2-aprox` · `medir-visita` | Triage |
| `medidaValor` | Metros cuadrados aproximados | text опц. | Si `medidaModo=m2-aprox` | Triage m² |
| `ascensor` | ¿Ascensor para subir lamas? | single опц. | `si` · `no` · `no-lo-se` | Logística |
| `notas` | ¿Algo crítico (humedad, suelo hinchado, comunidad, obra empezada)? | text опц. ≤400 | | Sorpresas |

**Required body = 10.** Всего ≈ 13 + conditional. Required en el tope §4: `zona` cambia eligibility.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| Нет зоны | Ламинат в кухне/бане — другой критерий, чем салон; лендинг это говорит | `zona` required |
| `puertas` «¿cierran bien ahora?» | Не про подъём коты | Recorte / holgura si el suelo sube |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es parquet/laminado ni `no-lo-se`, se ocultan tipo, zona, base y remates. `varias-zonas` distingue si entra cocina o baño. `queHay=otro` nombra moqueta o vinilo.

## Documentos (ожидаемые)

- **Fotos** (recomendado): suelo actual + encuentro con rodapié + puertas + zona con desnivel o humedad si hay
- Croquis de estancias si no hay `m2-aprox`
- Ficha de lamas si `materiales=cliente|mixto`

## Pendiente en summary (builders, после кода)

- `frontera` ≠ `parquet-o-laminado` → handoff `#9` / `#13` / gres
- `base=humedad` o `desnivel-o-juntas-marcadas` → visita
- `colocacion=retirar-el-actual` → partida retirada
- `zona=cocina-o-bano` → no cerrar como salón; valorar `#9` / visita
- `puertas=habra-que-recortar-o-ya-rozan` → ajuste de hojas
- `rodapie=incluir` → partida rodapié
- Sin fotos + `base=no-lo-se` → pedir fotos en WA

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
