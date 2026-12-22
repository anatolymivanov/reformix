# Alcance — Abrir la cocina al salón

**Slug:** `apertura-cocinas-al-salon`  
**kind:** `product`  
**scopeId / productId:** `apertura-cocinas-al-salon`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/apertura-cocinas-al-salon`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия leaf cocinas ni `#7`. Primero el muro: tabique, carga o bajantes. Reformix no se presenta como arquitecto.

Спека страницы: [`../product-landings/specs/apertura-cocinas-al-salon.md`](../product-landings/specs/apertura-cocinas-al-salon.md).

## Цель опросника

Понять, остаётся ли работа **abrir la cocina al salón** или уже solo frentes / reforma de cocina / dividir; закрыть qué se sabe del muro, bajantes, remates и si la cocina nueva entra como opción.

### Драйверы цены этого product (§3a)

1. Frontera: abrir hueco vs solo frentes vs reforma de cocina vs dividir  
2. Qué se sabe del muro: tabique, carga, bajantes, no lo sé  
3. Qué hay en el muro: muebles, alicatado, enchufes  
4. Remates: suelo, paredes, luz, pintura de lo tocado  
5. Cocina nueva: opción, no paquete  
6. Técnico / comunidad: visita casi siempre  

**Frontera:**

- `frontera=solo-frentes` → `#7`.  
- `frontera=reforma-cocina` → leaf `reformas-cocinas`.  
- `frontera=dividir` → `#18`.  
- `muro=carga` или `bajantes` → técnico / no cerrar como tabique.  
- Не auto-redirect v1. No preguntar si «cualquier muro se puede tirar» como si/no vacío.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~11 body; required 8; 1 free text)
- [x] Documentos: понятно, что помогает
- [x] Frontera `#7` / cocinas / `#18` / carga — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=apertura-cocinas-al-salon` (`service=reformas-cocinas`). Alcance — product URL.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Abrir la cocina al salón — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Abrir la cocina al salón**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de abrir la cocina al salón necesitamos unos datos del muro.  
> Cuestionario: `…/alcance-proyecto/apertura-cocinas-al-salon`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El muro | Frontera, tipo de muro, qué hay en él | required core |
| 2 | Remates y cocina | Remates, cocina nueva, uso, comunidad | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El muro

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué quieres hacer entre cocina y salón? | single **req** | `abrir-el-hueco` · `solo-frentes` · `reforma-cocina` · `dividir-estancia` · `no-lo-se` | Handoff vs este product |
| `muro` | ¿Qué sabes de ese muro? | single **req** | `parece-tabique` · `puede-ser-carga` · `lleva-bajantes` · `no-lo-se` | Eligibility; técnico si hay carga |
| `contenidoMuro` | ¿Qué hay ahora en ese muro? | multi ≤3 **req** | `libre` (El muro está libre) · `muebles-o-alicatado` · `enchufes-o-instalaciones` · `no-lo-se`. `libre` y `no-lo-se` excluyen el resto | Puede haber muebles y enchufes a la vez |
| `medidaModo` | ¿Cómo conoces el ancho del hueco? | single **req** | `fotos` · `medir-visita` | Visita casi siempre |

### Paso 2 — Remates y cocina

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `remates` | ¿Qué remates entran al abrir el hueco? | single **req** | `solo-cerrar-el-hueco` · `rematar-suelo-y-paredes` · `tambien-luz-y-pintura` · `no-lo-se` | Partidas de remate; no un paquete opaco |
| `cocinaNueva` | ¿La cocina nueva entra en esta obra? | single **req** | `no-solo-el-hueco` · `si-como-opcion` · `no-lo-se` | Alcance; no paquete obligatorio |
| `usoCocina` | Durante la obra, ¿se puede dejar de usar cocina y salón? | single **req** | `se-puede-parar` · `hay-que-usarlos` · `no-lo-se` | Fases |
| `comunidad` | ¿Hay que avisar a la comunidad por el cambio de distribución? | single **req** | `si-avisar` · `ya-avisado` · `no-lo-se` | Trámite; no prometemos régimen |
| `notas` | ¿Algo crítico (carga, bajantes, técnico ya contratado, obra empezada)? | text опц. ≤400 | | Sorpresas |

**Required body = 8.** Всего ≈ 9. Внутри §4.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `contenidoMuro` single | En un muro suelen coincidir muebles y enchufes | Multi ≤3; `libre` excluye |
| `remates=suelo-paredes-y-luz` | Un cubo opaco: no se sabía si entra pintura | Tres niveles de remate |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es abrir el hueco ni `no-lo-se`, se ocultan las preguntas de este muro. `libre` se lee como «el muro está libre».

## Documentos (ожидаемые)

- **Fotos** (recomendado): muro cocina-salón por los dos lados + techo del encuentro + muebles o alicatado del muro + bajantes si se ven
- Croquis simple del hueco deseado
- Informe o plano si ya hay técnico

## Pendiente en summary (builders, после кода)

- `frontera` ≠ `abrir-el-hueco` → handoff
- `muro` ∈ {puede-ser-carga, lleva-bajantes, no-lo-se} → visita; técnico si carga
- `contenidoMuro` incluye `enchufes-o-instalaciones` → electricidad
- `remates=tambien-luz-y-pintura` → electricidad + pintura de lo tocado
- `cocinaNueva=si-como-opcion` → valorar `#7` o leaf cocinas además del hueco
- `comunidad=no-lo-se` → explicar comunicación en reply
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
| Técnico de estructuras | Externo; Reformix no se presenta como arquitecto |
| Feedback Irina | После формы, не gate |
