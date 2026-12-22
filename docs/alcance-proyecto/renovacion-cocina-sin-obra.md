# Alcance — Renovar la cocina sin obra

**Slug:** `renovacion-cocina-sin-obra`  
**kind:** `product`  
**scopeId / productId:** `renovacion-cocina-sin-obra`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/renovacion-cocina-sin-obra`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`reformas-cocinas.md`](./reformas-cocinas.md) ni [`montaje-muebles-cocinas.md`](./montaje-muebles-cocinas.md). Leaf cocinas queda para reforma con instalaciones; montaje queda para kit ya comprado.

Спека страницы: [`../product-landings/specs/renovacion-cocina-sin-obra.md`](../product-landings/specs/renovacion-cocina-sin-obra.md).

## Цель опросника

Понять, остаётся ли работа **sin mover agua, luz ni gas** или уже reforma / solo kit / solo encimera / abrir al salón; закрыть qué se cambia, estado de bajos y quién aporta piezas — чтобы Irina решила visita vs presupuesto.

### Драйверы цены этого product (§3a)

1. Frontera: sin obra vs mover tomas vs kit montaje vs solo encimera vs abrir al salón  
2. Qué se cambia: frentes, módulos, encimera  
3. Estado de los bajos: sanos vs hinchados o podridos  
4. Encimera y fregadero: se quedan o se cambian  
5. Quién aporta frentes, muebles y encimera  
6. Electrodomésticos que hay que encajar; días sin poder cocinar  

**Frontera:**

- `frontera=mover-tomas` → leaf `reformas-cocinas`.  
- `frontera=kit-ya-comprado` → leaf `montaje-muebles-cocinas`.  
- `frontera=solo-encimera` → `#14`.  
- `frontera=abrir-al-salon` → `#19`.  
- Не auto-redirect v1.

Не спрашивать здесь: gas vs inducción, mover desagüe, abrir salón как layout de reforma integral, estilo de cocina.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки «qué incluye»
- [x] Бюджет §4 ок (~13 body + 2 conditional; required 7; 1 free text)
- [x] Conditional: `encimeraFregadero` solo si `queSeCambia=frentes-muebles-y-encimera`; `medidaValor` solo si `medidaModo=ml-aprox`
- [x] Documentos: понятно, что помогает
- [x] Frontera cocinas / montaje / `#14` / `#19` — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=renovacion-cocina-sin-obra` (contact puede llevar `service=reformas-cocinas`). Alcance — product URL, no `/alcance-proyecto/reformas-cocinas`.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Renovar la cocina sin obra — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Renovar la cocina sin obra**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de renovar la cocina sin picar necesitamos unos datos.  
> Cuestionario: `…/alcance-proyecto/renovacion-cocina-sin-obra`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | La renovación | Frontera, qué se cambia, bajos | required core |
| 2 | Piezas y uso | Encimera, materiales, electrodomésticos, uso | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — La renovación

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué entra en esta obra de cocina? | single **req** | `sin-mover-tomas` (frentes, muebles o encimera; agua, luz y gas se quedan) · `mover-tomas` (hay que mover agua, luz o gas, o picar paredes) · `kit-ya-comprado` (solo montar un kit) · `solo-encimera` · `abrir-al-salon` · `no-lo-se` | Тир: este product vs handoff |
| `queSeCambia` | ¿Qué hay que cambiar? | single **req** | `frentes-y-cajones` · `frentes-y-modulos` (Frentes y muebles: hay que cambiar módulos) · `frentes-muebles-y-encimera` · `no-lo-se` | Composición de partidas |
| `estadoBajos` | ¿Cómo están los muebles bajos? | single **req** | `sanos` · `hinchados-o-podridos` · `no-lo-se` | Cambio de módulo vs solo frente |
| `medidaModo` | ¿Cómo conoces el frente de muebles? | single **req** | `fotos` · `ml-aprox` · `medir-visita` | Escala del pedido; ml de cocina pesa más que m² |
| `medidaValor` | Metros lineales aproximados de muebles | text опц. | Si `medidaModo=ml-aprox` | Triage ml |

### Paso 2 — Piezas y uso

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `encimeraFregadero` | ¿La encimera y el fregadero se quedan o se cambian? | single опц. | `se-quedan` · `cambiar-encimera` · `cambiar-encimera-y-fregadero` · `no-lo-se`. Visible si `queSeCambia=frentes-muebles-y-encimera` | Partida encimera / fontanería menor |
| `materiales` | ¿Quién aporta frentes, muebles y encimera? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs solo montaje |
| `electrodomesticos` | ¿Los electrodomésticos se quedan o hay que encajar otros? | single **req** | `se-quedan` · `encajar-nuevos` · `no-lo-se` | Huecos y ajuste de montaje |
| `usoCocina` | Durante el montaje, ¿se puede dejar de cocinar unos días? | single **req** | `se-puede-parar` · `hay-que-cocinar` · `no-lo-se` | Calendario y fases |
| `ascensor` | ¿Ascensor para subir muebles y encimera? | single опц. | `si` · `no` · `no-lo-se` | Logística |
| `notas` | ¿Algo crítico (humedad en el mueble, gas, comunidad, obra empezada)? | text опц. ≤400 | | Sorpresas |

**Required body = 7.** Conditionals `encimeraFregadero` / `medidaValor` no cuentan como required. Внутри §4.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `medidaModo` solo fotos / visita | Нет масштаба заказа; кухня меряется в ml, как leaf cocinas | `ml-aprox` + conditional `medidaValor` |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es `sin-mover-tomas` ni `no-lo-se`, se ocultan las preguntas de esta renovación. `frentes-y-modulos` se lee como cambio de muebles, no como jerga de módulo.

## Documentos (ожидаемые)

- **Fotos** (recomendado): frente de la cocina entera + interiores de bajos + encimera y fregadero + electrodomésticos + bajos hinchados si hay
- Croquis de planta o frente en ml si no hay `ml-aprox`
- Fichas o pedido si `materiales=cliente|mixto`

## Pendiente en summary (builders, после кода)

- `frontera=mover-tomas` → leaf `reformas-cocinas`
- `frontera=kit-ya-comprado` → leaf montaje
- `frontera=solo-encimera` → `#14`
- `frontera=abrir-al-salon` → `#19`
- `estadoBajos=hinchados-o-podridos` → visita / módulos
- `encimeraFregadero` ∈ {cambiar-encimera, cambiar-encimera-y-fregadero} → partida encimera
- `usoCocina=hay-que-cocinar` → fases en reply
- Sin fotos + (`estadoBajos=no-lo-se` o `frontera=no-lo-se`) → pedir fotos en WA

## Каналы / код

Код `live`. CTA «siguiente paso» из заявки с `productId`. Dynamic `app/alcance-proyecto/[slug]/page.tsx`; API `POST /api/alcance`; kind `product`.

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
