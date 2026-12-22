# Alcance — Dividir espacios con pladur

**Slug:** `division-espacios-pladur`  
**kind:** `product`  
**scopeId / productId:** `division-espacios-pladur`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/division-espacios-pladur`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия leaf pladur. Tabique nuevo para partir una estancia; no muro de carga ni apertura de cocina.

Спека страницы: [`../product-landings/specs/division-espacios-pladur.md`](../product-landings/specs/division-espacios-pladur.md).

## Цель опросника

Понять, остаётся ли работа **tabique de pladur** или уже falso techo / abrir cocina / derribo de carga; закрыть uso, puerta, aislamiento, zona húmeda и metros lineales.

### Драйверы цены этого product (§3a)

1. Frontera: dividir con pladur vs falso techo vs abrir cocina vs duda de carga  
2. Para qué se cierra el espacio nuevo: dormitorio, despacho, paso, baño  
3. Puerta de paso  
4. Aislamiento del tabique  
5. Si un lado toca baño o cocina húmeda → placa hidrófuga  
6. Instalaciones en el tabique  
7. Metros lineales; acabado de pintura  

**Frontera:**

- `frontera=falso-techo` → `#17`.  
- `frontera=abrir-cocina` → `#19`.  
- `carga=puede-ser-carga` или derribo → no cerrar como tabique; visita.  
- Не auto-redirect v1.

Не спрашивать здесь: distribución de toda la vivienda como reforma integral.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~13 body + 1 conditional; required 9; 1 free text)
- [x] Conditional: `medidaValor` solo si `medidaModo=ml-aprox`
- [x] Documentos: понятно, что помогает
- [x] Frontera `#17` / `#19` / carga — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=division-espacios-pladur` (`service=pladur`). Alcance — product URL.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Dividir espacios con pladur — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Dividir espacios con pladur**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto del tabique necesitamos unos datos de la estancia.  
> Cuestionario: `…/alcance-proyecto/division-espacios-pladur`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El tabique | Frontera, uso, carga, puerta | required core |
| 2 | Composición y metros | Aislamiento, zona húmeda, instalaciones, acabado, ml | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El tabique

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué obra de pladur necesitas? | single **req** | `dividir-con-tabique` · `falso-techo` · `abrir-cocina-al-salon` · `no-lo-se` | Handoff vs este product |
| `uso` | ¿Para qué es el espacio que cierra el tabique? | single **req** | `dormitorio` · `despacho` · `paso-o-distribuidor` · `bano` · `no-lo-se` | Placa, puerta, aislamiento |
| `carga` | ¿Hay que derribar un muro o hay duda de carga? | single **req** | `solo-tabique-nuevo` · `hay-que-derribar` · `puede-ser-carga` · `no-lo-se` | Eligibility; no tratar carga como pladur |
| `puerta` | ¿El tabique lleva puerta de paso? | single **req** | `con-puerta` · `sin-puerta` · `no-lo-se` | Carpintería; no si/no vacío |

### Paso 2 — Composición y metros

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `aislamiento` | ¿El tabique lleva lana de aislamiento? | single **req** | `con-lana` · `sin-lana` · `no-lo-se` | Partida de lana |
| `zonaHumeda` | ¿El tabique toca un baño o una cocina húmeda? | single **req** | `zona-seca` · `toca-bano-o-cocina` · `no-lo-se` | Placa hidrófuga; distinto de `uso=bano` |
| `instalaciones` | ¿El tabique nuevo lleva enchufes o luz? | single **req** | `tabique-ciego` (Sin enchufes ni luz) · `enchufes-o-luz` (Con enchufes o luz) · `no-lo-se` | Oficio; leaf pladur ya lo pregunta |
| `acabado` | ¿Hasta dónde llega el acabado del tabique? | single **req** | `juntas-y-listo-para-pintar` · `tambien-pintar` · `no-lo-se` | Acabado |
| `medidaModo` | ¿Cómo conoces el largo del tabique? | single **req** | `fotos-o-croquis` · `ml-aprox` · `medir-visita` | Triage |
| `medidaValor` | Metros lineales aproximados | text опц. | Si `medidaModo=ml-aprox` | Triage ml |
| `notas` | ¿Algo crítico (carga, bajantes, comunidad, obra empezada)? | text опц. ≤400 | | Sorpresas |

**Required body = 9.** Всего ≈ 11 + conditional. Внутри §4.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `uso` «a cada lado» | Single no describe dos lados; el driver es la estancia nueva | «¿Para qué es el espacio que cierra el tabique?» |
| `uso=bano` y `zonaHumeda` | Дубль | `uso` = destino; `zonaHumeda` = toca baño/cocina existente |
| `puerta` si / no; `aislamiento` / `zonaHumeda` no·si | Антипаттерн §3 | Acciones: con/sin puerta, con/sin lana, zona seca vs húmeda |
| Sin instalaciones | Enchufe/luz en tabique nuevo cambia oficio | `instalaciones` required |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es dividir con tabique ni `no-lo-se`, se ocultan las preguntas de este tabique. Los labels de lana e instalaciones evitan jerga de oficio (`tabique ciego`).

## Documentos (ожидаемые)

- **Fotos** (recomendado): estancia entera + techo y suelo donde iría el tabique + croquis a mano del reparto
- Foto de cualquier muro que haya que derribar

## Pendiente en summary (builders, после кода)

- `frontera` ≠ `dividir-con-tabique` → handoff
- `carga` ∈ {hay-que-derribar, puede-ser-carga} → visita; no cerrar derribo
- `uso=bano` или `zonaHumeda=toca-bano-o-cocina` → placa hidrófuga
- `puerta=con-puerta` → partida puerta
- `aislamiento=con-lana` → partida lana
- `instalaciones=enchufes-o-luz` → aviso electricista
- Sin croquis ni fotos → pedir en WA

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
