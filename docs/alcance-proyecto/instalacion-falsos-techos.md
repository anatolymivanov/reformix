# Alcance — Instalación de falsos techos

**Slug:** `instalacion-falsos-techos`  
**kind:** `product`  
**scopeId / productId:** `instalacion-falsos-techos`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/instalacion-falsos-techos`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия leaf [`pladur.md`](./pladur.md). El pedido es el techo, no un tabique ni una insonorización de vivienda.

Спека страницы: [`../product-landings/specs/instalacion-falsos-techos.md`](../product-landings/specs/instalacion-falsos-techos.md).

## Цель опросника

Понять, остаётся ли работа **falso techo** или уже tabique / insonorización / techo tras filtración; закрыть altura libre, humedad, registro, luz и metros.

### Драйверы цены этого product (§3a)

1. Frontera: falso techo vs tabique vs insonorizar vs reparar techo tras gotera  
2. Motivo: tapar instalaciones, plano liso, preparar luz  
3. Altura libre: el piso ya es bajo o hay margen  
4. Humedad o filtración activa  
5. Registro / trampilla; puntos de luz  
6. Acabado de juntas; metros / estancias  

**Frontera:**

- `frontera=tabique` → `#18`.  
- `frontera=trasdosado` → leaf `pladur`.  
- `frontera=insonorizar` → `#25`.  
- `frontera=techo-tras-filtracion` → `#26`.  
- `humedad=filtracion-activa` → no cerrar el techo encima.  
- Не auto-redirect v1.

Не спрашивать здесь: diseño de foseado como brief estético largo. Si entra foseado, va en `notas` / visita.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~12 body + 1 conditional; required 9; 1 free text)
- [x] Conditional: `medidaValor` solo si `medidaModo=m2-aprox`
- [x] Documentos: понятно, что помогает
- [x] Frontera `#18` / `#25` / `#26` / leaf pladur — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=instalacion-falsos-techos` (`service=pladur`). Alcance — product URL, no `/alcance-proyecto/pladur`.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Instalación de falsos techos — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Instalación de falsos techos**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de falso techo necesitamos unos datos del techo y de la altura.  
> Cuestionario: `…/alcance-proyecto/instalacion-falsos-techos`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El techo | Frontera, motivo, altura, humedad | required core |
| 2 | Registro, luz y metros | Trampilla, focos, acabado, metros | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El techo

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué obra de techo o pladur necesitas? | single **req** | `falso-techo` · `tabique` · `trasdosado` · `insonorizar` · `techo-tras-filtracion` · `no-lo-se` | Handoff vs este product; trasdosado = leaf pladur |
| `motivo` | ¿Para qué quieres el falso techo? | single **req** | `tapar-instalaciones` · `plano-liso` · `preparar-luz` · `varios` · `no-lo-se` | Estructura y coordinación |
| `altura` | ¿Hay margen para bajar el techo? | single **req** | `hay-margen` · `el-piso-ya-es-bajo` · `no-lo-se` | Eligibility / visita |
| `humedad` | ¿El techo tiene humedad o gotera ahora? | single **req** | `seco` · `filtracion-activa` · `mancha-ya-seca` · `no-lo-se` | No cerrar encima de agua |

### Paso 2 — Registro, luz y metros

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `registro` | ¿El falso techo lleva trampilla de registro? | single **req** | `con-trampilla` · `sin-registro` · `no-lo-se` | Partida de registro; no si/no vacío |
| `luz` | ¿Los puntos de luz cambian con el techo nuevo? | single **req** | `se-quedan` · `reubicar-o-anadir` · `no-lo-se` | Electricidad coordinada |
| `acabado` | ¿El techo queda listo para pintar? | single **req** | `juntas-y-listo-para-pintar` · `tambien-pintar-el-techo` · `no-lo-se` | Acabado |
| `estancias` | ¿En cuántas estancias va el falso techo? | single **req** | `una` · `varias` · `vivienda-completa` · `no-lo-se` | Volumen |
| `medidaModo` | ¿Cómo conoces los metros de techo? | single **req** | `fotos` · `m2-aprox` · `medir-visita` | Triage |
| `medidaValor` | Metros cuadrados aproximados | text опц. | Si `medidaModo=m2-aprox` | Triage m² |
| `notas` | ¿Algo crítico (filtración, conductos, comunidad, obra empezada)? | text опц. ≤400 | | Sorpresas |

**Required body = 9.** Всего ≈ 11 + conditional. Внутри §4.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `registro` si / no | Антипаттерн §3 | `con-trampilla` · `sin-registro` |
| Frontera sin trasdosado | Leaf pladur incluye trasdosado; este URL no | Opción handoff `trasdosado` |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es falso techo ni `no-lo-se`, se ocultan las preguntas de este techo. Tabique, trasdosado, insonorización o techo tras filtración no rellenan registro y luz.

## Documentos (ожидаемые)

- **Fotos** (recomendado): techo actual + tubos o grietas + manchas si hay + una vista de la estancia con la altura
- Croquis si no hay `m2-aprox`

## Pendiente en summary (builders, после кода)

- `frontera` ≠ `falso-techo` → handoff (`tabique` `#18`, `trasdosado` leaf, `insonorizar` `#25`, filtración `#26`)
- `altura=el-piso-ya-es-bajo` → visita
- `humedad=filtracion-activa` → no cerrar techo
- `luz=reubicar-o-anadir` → electricidad
- `acabado=tambien-pintar-el-techo` → partida pintura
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
