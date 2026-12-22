# Alcance — Instalación de suelo vinílico

**Slug:** `instalacion-suelo-vinilico`  
**kind:** `product`  
**scopeId / productId:** `instalacion-suelo-vinilico`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/instalacion-suelo-vinilico`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия de `#8`. Aquí el criterio es agua de diario, juntas de baldosa y overlay, no la cota de un laminado de salón.

Спека страницы: [`../product-landings/specs/instalacion-suelo-vinilico.md`](../product-landings/specs/instalacion-suelo-vinilico.md).

## Цель опросника

Понять, остаётся ли работа **vinilo o SPC** или уже laminado / gres; закрыть zona húmeda, juntas de baldosa, overlay vs retirada и humedad — чтобы Irina решила visita vs presupuesto.

### Драйверы цены этого product (§3a)

1. Frontera: vinilo/SPC vs laminado vs gres vs acuchillar  
2. Zona: estancias secas vs cocina vs baño de diario  
3. Overlay sobre baldosa vs retirar el suelo  
4. Juntas de baldosa que pueden marcarse; base plana  
5. Humedad de solera; el vinilo no sustituye impermeabilizar un baño  
6. Quién aporta el material; rodapié; puertas si sube la cota; metros  

**Frontera:**

- `frontera=laminado` → `#8`.  
- `frontera=gres` → leaf `alicatado`.  
- `frontera=acuchillar-existente` → `#13`.  
- `zona=bano` + humedad / plato → no cerrar como solo vinilo; puede ser reforma de baño.  
- Не auto-redirect v1.

Не спрашивать здесь: dibujo / color del vinilo.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~13 body + 1 conditional; required 10; 1 free text). Required 10: tope §4; `puertas` no optional — overlay sube cota.
- [x] Conditional: `medidaValor` solo si `medidaModo=m2-aprox`
- [x] Documentos: понятно, что помогает
- [x] Frontera `#8` / gres / baño — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=instalacion-suelo-vinilico` (`service` omit). Alcance — product URL.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Instalación de suelo vinílico — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Instalación de suelo vinílico**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de suelo vinílico necesitamos unos datos de la base.  
> Cuestionario: `…/alcance-proyecto/instalacion-suelo-vinilico`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El vinilo | Frontera, tipo, zona, overlay | required core |
| 2 | Base y agua | Juntas, humedad, rodapié, puertas, materiales, metros | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El vinilo

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué suelo quieres poner? | single **req** | `vinilo-o-spc` · `laminado` · `gres` · `acuchillar-el-actual` · `no-lo-se` | Handoff vs este product |
| `tipoSuelo` | ¿Vinilo en lama, loseta o SPC? | single **req** | `vinilo-lama` · `vinilo-loseta` · `spc` · `no-lo-se` | Sistema de colocación |
| `zona` | ¿Dónde va el suelo? | single **req** | `estancias-secas` · `cocina` · `bano` · `varias-zonas-sin-bano` · `varias-zonas-con-bano` · `no-lo-se` | Agua / criterio de baño; varias zonas no pueden esconder un baño |
| `colocacion` | ¿Se puede colocar encima del suelo actual o hay que retirarlo? | single **req** | `encima-si-la-base-lo-permite` · `retirar-el-actual` · `no-lo-se` | Overlay vs demolición; no asume que ahora hay baldosa |

### Paso 2 — Base y agua

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `juntas` | ¿Las juntas de la baldosa se notan mucho? | single **req** | `juntas-finas` · `juntas-marcadas` · `no-hay-baldosa` · `no-lo-se` | Nivelar o no overlay |
| `humedad` | ¿Hay humedad en el suelo o en el zócalo? | single **req** | `sin-senales` · `humedad` · `no-lo-se` | Visita; no cerrar a ciegas |
| `rodapie` | ¿El rodapié entra en esta obra? | single **req** | `incluir` · `se-queda-el-actual` · `no-lo-se` | Remate |
| `puertas` | Si el suelo sube, ¿las puertas pueden rozar o hay que recortarlas? | single **req** | `holgura-suficiente` · `habra-que-recortar-o-ya-rozan` · `no-lo-se` | Overlay y SPC suben cota; recorte |
| `materiales` | ¿Quién aporta el vinilo o SPC? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs solo colocación |
| `medidaModo` | ¿Cómo conoces los metros? | single **req** | `fotos` · `m2-aprox` · `medir-visita` | Triage |
| `medidaValor` | Metros cuadrados aproximados | text опц. | Si `medidaModo=m2-aprox` | Triage m² |
| `notas` | ¿Algo crítico (baño, filtración, comunidad, obra empezada)? | text опц. ≤400 | | Sorpresas + frontera baño |

**Required body = 10.** Всего ≈ 13 + conditional. Required en el tope §4: `puertas` cambia remate.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| Нет дверей | Overlay на плитку поднимает коту; на `#8` это уже спрашивали | `puertas` required, тот же калибр что parquet |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es vinilo/SPC ni `no-lo-se`, se ocultan las preguntas de este suelo. SPC se explica como vinilo rígido. La colocación pregunta por el suelo actual, no solo por baldosa. `varias-zonas` distingue si entra un baño.

## Documentos (ожидаемые)

- **Fotos** (recomendado): suelo actual a ras + juntas de baldosa + zócalo / humedad si hay + holgura de puertas + cocina o baño si entran
- Croquis de estancias si no hay `m2-aprox`
- Ficha de vinilo/SPC si `materiales=cliente|mixto`

## Pendiente en summary (builders, после кода)

- `frontera` ≠ `vinilo-o-spc` → handoff
- `juntas=juntas-marcadas` → nivelación / no overlay
- `humedad=humedad` → visita
- `zona=bano` → revisar frontera reforma de baño
- `colocacion=retirar-el-actual` → partida retirada
- `puertas=habra-que-recortar-o-ya-rozan` → ajuste de hojas
- Sin fotos + (`juntas=no-lo-se` o `humedad=no-lo-se`) → pedir fotos en WA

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
