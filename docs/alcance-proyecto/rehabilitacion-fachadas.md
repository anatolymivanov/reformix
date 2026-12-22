# Alcance — Rehabilitación de fachada de vivienda o casa

**Slug:** `rehabilitacion-fachadas`  
**kind:** `product`  
**scopeId / productId:** `rehabilitacion-fachadas`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/rehabilitacion-fachadas`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия leaf `rehabilitacion-casas`. Este URL es la fachada o el patio de una vivienda, no el edificio ni la ITE.

Спека страницы: [`../product-landings/specs/rehabilitacion-fachadas.md`](../product-landings/specs/rehabilitacion-fachadas.md).

## Цель опросника

Понять, остаётся ли работа **fachada de casa o patio** или уже casa entera / edificio / terraza; закрыть estado del paramento, humedad, acceso y acabado — чтобы Irina решила visita vs presupuesto.

### Драйверы цены этого product (§3a)

1. Frontera: casa/patio vs rehabilitación integral vs edificio/comunidad vs terraza  
2. Escala y acceso: patio, fachada baja, fachada alta de vivienda  
3. Estado: pintura cansada vs desconchados vs grietas  
4. Humedad: del paramento vs cubierta o junta de comunidad  
5. Acabado: pintura vs revestimiento; zócalo  
6. Metros aproximados  

**Frontera:**

- `frontera=casa-entera` → leaf `rehabilitacion-casas`.  
- `frontera=edificio-comunidad` → fuera de este URL.  
- `frontera=terraza` → leaf `reformas-terrazas-balcones`.  
- `humedad=cubierta-o-comunidad` → no cerrar como pintar la fachada.  
- No preguntar ITE, Next Generation ni trabajos verticales.  
- Не auto-redirect v1.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~11 body + 1 conditional; required 8; 1 free text)
- [x] Conditional: `medidaValor` solo si `medidaModo=m2-aprox`
- [x] Documentos: понятно, что помогает
- [x] Frontera casa / edificio / terraza — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=rehabilitacion-fachadas` (`service=rehabilitacion-casas`). Alcance — product URL.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Rehabilitación de fachada de vivienda — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Rehabilitación de fachada de vivienda**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de la fachada o el patio necesitamos unos datos del paramento.  
> Cuestionario: `…/alcance-proyecto/rehabilitacion-fachadas`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | La fachada | Frontera, escala, estado, humedad | required core |
| 2 | Acceso y acabado | Acceso, acabado, zócalo, metros | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — La fachada

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué hay que rehabilitar? | single **req** | `fachada-o-patio-de-casa` · `casa-entera` · `edificio-comunidad` · `terraza` · `no-lo-se` | Handoff vs este product |
| `escala` | ¿Qué fachada o patio de la casa hay que tratar? | single **req** | `patio` · `fachada-baja` · `fachada-alta-de-casa` (no el bloque de la comunidad) · `no-lo-se` | Acceso y medios; no ITE |
| `estado` | ¿Cómo está esa fachada o patio? | single **req** | `pintura-cansada` · `desconchados` · `grietas` · `no-lo-se` | Cosmética vs saneado |
| `humedad` | ¿Hay humedad en esa fachada o patio? | single **req** | `sin-senales` · `humedad-del-paramento` · `puede-venir-de-cubierta-o-comunidad` · `no-lo-se` | Visita / no pintar encima |

### Paso 2 — Acceso y acabado

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `acceso` | ¿Cómo se llega a esa fachada o patio? | single **req** | `desde-patio-o-calle` · `hace-falta-andamio-o-elevador` · `no-lo-se` | Logística; no presupuestar como bloque |
| `acabado` | ¿Qué acabado buscas? | single **req** | `pintura` · `revestimiento` · `no-lo-se` | Partida de acabado |
| `zocalo` | ¿El zócalo entra en esta obra? | single **req** | `incluir` · `no-tocar` · `no-lo-se` | Partida de zócalo |
| `medidaModo` | ¿Cómo conoces los metros de fachada? | single **req** | `fotos` · `m2-aprox` · `medir-visita` | Triage |
| `medidaValor` | Metros cuadrados aproximados | text опц. | Si `medidaModo=m2-aprox` | Triage m² |
| `notas` | ¿Algo crítico (comunidad, humedad interior, obra empezada, acceso de camión)? | text опц. ≤400 | | Sorpresas |

**Required body = 8.** Всего ≈ 10 + conditional. Внутри §4.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `fachada-alta-de-vivienda` | Se podía leer como bloque / ITE | `fachada-alta-de-casa` + ancla «no el bloque» |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es fachada o patio de casa ni `no-lo-se`, se ocultan las preguntas de este paño. Los labels dejan «paramento» y hablan de fachada o patio.

## Documentos (ожидаемые)

- **Fotos** (recomendado): fachada o patio entero + desconchados / grietas + zócalo + manchas interiores junto a la fachada si hay
- Croquis de metros si no hay `m2-aprox`

## Pendiente en summary (builders, после кода)

- `frontera` ≠ `fachada-o-patio-de-casa` → handoff
- `humedad=puede-venir-de-cubierta-o-comunidad` → no cerrar como pintura
- `estado` ∈ {desconchados, grietas} → saneado
- `acceso=hace-falta-andamio-o-elevador` → medios en presupuesto
- `zocalo=incluir` → partida zócalo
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
