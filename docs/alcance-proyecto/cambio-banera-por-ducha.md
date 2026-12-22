# Alcance — Cambio de bañera por ducha

**Slug:** `cambio-banera-por-ducha`  
**kind:** `product`  
**scopeId / productId:** `cambio-banera-por-ducha`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/cambio-banera-por-ducha`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`reformas-banos.md`](./reformas-banos.md). Leaf baños остаётся для заявок с `/reformas-banos` и для baño entero.

Спека страницы: [`../product-landings/specs/cambio-banera-por-ducha.md`](../product-landings/specs/cambio-banera-por-ducha.md).

## Цель опросника

Понять, остаётся ли работа **узким cambio bañera → ducha** или уже baño entero / solo mampara / adaptación; закрыть драйверы desagüe, alicatado de zona (paredes y suelo), impermeabilización и mampara — чтобы Irina решила visita vs presupuesto и не гоняла клиента по leaf-опроснику baños.

### Драйверы цены этого product (§3a)

1. Punto de partida: bañera instalada vs plato ya puesto  
2. Frontera de alcance: solo zona ducha vs también resto del baño  
3. Desagüe: misma posición vs mover  
4. Alicatado de la zona: remate vs rehacer paredes vs paredes y suelo  
5. Impermeabilización / humedad / plato de obra  
6. Mampara: entra en esta obra vs solo cristal vs sin mampara  
7. Quién aporta plato, mampara y azulejos  
8. Único baño en casa (calendario)

**Frontera:**

- `alcanceBano=tambien-resto-bano` → leaf `reformas-banos` (Irina в WA / siguiente paso leaf). Не auto-redirect v1.
- `puntoPartida=ya-hay-plato` или `mampara=solo-mampara` → product `#15` cuando esté live; иначе WA.
- В `notas` barras / recorridos / cocina usable → `#29`. Сам по себе доступ к душу этот URL не отменяет.
- Leaf `alicatado` / `fontaneria` — oficios внутри этого product, не отдельные CTA.

Не спрашивать здесь: nº de baños как в leaf, `cambioLayout` sanitarios, electricidad genérica, sanitarios inodoro/lavabo (если клиент их отмечает — это граница `tambien-resto-bano`), мотив замены (`ganar-espacio` / estética), modelo de plato.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки «qué incluye»
- [x] Бюджет §4 ок (~12 body + 1 conditional; required 9; 1 free text)
- [x] Conditional: `medidaValor` solo si `medidaModo=cm-aprox`
- [x] Documentos: понятно, что помогает
- [x] Frontera leaf baños / `#15` / `#29` — см. «Открытые»

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `objetivoUso` req | Мотив не меняет тир; `#29` уже в `notas`; занимал required-слот | Поле убрано; `#29` только по notas |
| `alcanceBano` с `zona-ducha-y-alicatado` | Дубль `alicatadoZona` | `alcanceBano` = только frontera product vs leaf baños |
| `alicatadoZona` только paredes | После снятия ванны часто открывается пол | Label + опция `rehacer-paredes-y-suelo` |
| `¿Mampara?` | Слишком короткий label | `¿Qué hacemos con la mampara?` + якоря опций |
| `medidaModo` про hueco de la bañera | Ломается, если plato уже стоит | Hueco de la zona de ducha |

### Post-código — calidad en formulario (2026-12-21)

Вопросы формы оставляем: драйверы смены ванны на душ уже специфичны (зона, mampara, desagüe, alicatado, único baño). В summary для Irina убраны внутренние id leaf/`#15`/`#29`.

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=cambio-banera-por-ducha` (contact может нести `service=reformas-banos` как donor). Alcance **этой** заявки — product URL, не `/alcance-proyecto/reformas-banos`.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Cambio de bañera por ducha — {Nombre}`). В notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Cambio de bañera por ducha**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto del cambio de bañera por ducha necesitamos unos datos de la zona.  
> Cuestionario: `…/alcance-proyecto/cambio-banera-por-ducha`

## Шаги формы

Shared: Documentos + Contacto (nombre, phone, email, dirección, urgencia, horario, habitada) — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El cambio | Partida, frontera baño, mampara, materiales | required core |
| 2 | Zona de ducha | Desagüe, alicatado paredes/suelo, impermeabilización, grifería | required core |
| 3 | Medidas y obra | Hueco zona ducha, único baño, acceso | required core |
| 4 | Documentos | shared | optional files |
| 5 | Contacto | shared | required |

### Paso 1 — El cambio

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `puntoPartida` | ¿Qué hay ahora en la zona? | single **req** | `banera-instalada` · `ya-hay-plato` · `no-lo-se` | Separa cambio de bañera vs `#15` / visita |
| `alcanceBano` | ¿Qué entra en esta obra? | single **req** | `solo-zona-ducha` (retirar bañera + plato; inodoro y lavabo se quedan) · `tambien-resto-bano` (inodoro, lavabo u otras paredes) · `no-lo-se` | Тир: product узкий vs handoff leaf baños |
| `mampara` | ¿Qué hacemos con la mampara? | single **req** | `incluir-en-esta-obra` · `ya-esta-puesta` · `sin-mampara` · `solo-mampara` (plato o bañera ya están; solo cristal) · `no-lo-se` | Состав оферты; `solo-mampara` → `#15` |
| `materiales` | ¿Quién aporta plato, mampara y azulejos? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs solo mano de obra |

### Paso 2 — Zona de ducha

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `desague` | ¿El desagüe del plato se queda en el mismo sitio? | single **req** | `misma-posicion` · `mover-desague` · `no-lo-se` | Oficio fontanería; no basta si/no |
| `alicatadoZona` | ¿Qué pasa con las paredes y el suelo de la zona de ducha? | single **req** | `remate-minimo` (remate de pared y hueco que deja la bañera) · `rehacer-paredes-ducha` · `rehacer-paredes-y-suelo` · `no-toca` · `no-lo-se` | Alicatado / plazo; пол под ванной |
| `impermeabilizacion` | ¿Hay humedad, juntas abiertas o plato de obra? | single **req** | `sin-senales` · `humedad-juntas` · `plato-obra` · `no-lo-se` | Риск filtraciones; visita |
| `griferia` | ¿La grifería de la ducha se queda o se cambia? | single опц. | `misma` · `nueva` · `no-lo-se` | Мелкий состав; не блокирует submit |

### Paso 3 — Medidas y obra

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `medidaModo` | ¿Cómo conoces el hueco de la zona de ducha? | single **req** | `fotos` · `cm-aprox` · `medir-visita` | Plato a medida vs visita |
| `medidaValor` | Largo × ancho aproximados (cm) | text опц. | Si `medidaModo=cm-aprox` | Triage medidas |
| `habitabilidad` | Durante la obra, ¿hay otro baño usable? | single **req** | `otro-bano-ok` · `unico-bano` · `provisional` · `no-lo-se` | Calendario; FAQ «único baño» |
| `ascensor` | ¿Ascensor para escombros y material? | single опц. | `si` · `no` · `no-lo-se` | Logística; не в shared |
| `descarga` | ¿Descarga cerca (parking / entrada)? | single опц. | `si` · `no` · `no-lo-se` | Idem |
| `notas` | ¿Algo crítico (humedades, barras, recorridos, cocina, comunidad, obra empezada)? | text опц. ≤400 | | Сюрпризы + сигнал `#29` |

**Required body = 9.** Всего видимых полей ≈ 12 + conditional `medidaValor`. Внутри §4.

## Documentos (ожидаемые)

- **Fotos estado actual** (recomendado): bañera entera + desagüe / pie de bañera + paredes de la zona + suelo / hueco que deja la bañera + juntas / humedad si hay
- Croquis a mano del hueco (если нет `cm-aprox`)
- Fichas de plato / mampara / azulejos si `materiales=cliente|mixto`
- Foto rellano / ascensor si el acceso es dudoso (опц.)

## Pendiente en summary (builders, после кода)

- `alcanceBano=tambien-resto-bano` → Derivar a reforma de baño
- `puntoPartida=ya-hay-plato` или `mampara=solo-mampara` → Derivar a instalación de mamparas / WA
- `notas` с barras / recorridos / cocina → valorar baño adaptado
- `desague=mover-desague` → visita probable
- `alicatadoZona=rehacer-paredes-y-suelo` → partida suelo в presupuesto
- `impermeabilizacion` ∈ {humedad-juntas, plato-obra} → visita / pendiente técnico
- `habitabilidad=unico-bano` → plazos / fases в reply
- `mampara=incluir-en-esta-obra` → partida mampara в presupuesto
- Sin fotos + (`impermeabilizacion=humedad-juntas` или `desague=no-lo-se`) → pedir fotos en WA

## Каналы / код

Код `live`. CTA «siguiente paso» из заявки с `productId`:

| Канал | Helper / место |
|--------|----------------|
| Page | `app/alcance-proyecto/cambio-banera-por-ducha/page.tsx` (`noindex`) |
| Form | product form + shared `alcance-form-ui`; reuse leaf-модулей только для совпадающих oficios |
| Body/summary | per-product builders; payload `kind: product` + `scopeId` |
| API | тот же `POST /api/alcance`; resolve slug → product; не live → 400 |
| Registry alcance | отдельная product-запись; leaf-матрица 28 не подменяется |
| CTA из заявки | только product `live` + этот опросник `live` |

## DoD

- [x] Этот файл заполнен (вопросы + ops)
- [x] Questions: approved (R1)
- [x] Страница `noindex` жива (превью `next dev`; прод 404 пока product не `live`)
- [x] Submit → Telegram + Gmail (+ Maps/vCard) — API принимает slug в `next dev`; прод 400 пока product не `live`
- [ ] «Siguiente paso» из заявки с этим `productId`
- [ ] Нет confirmation mail клиенту
- [ ] Product page `live` в тот же выкат, что alcance live

## Открытые по этой услуге

| Вопрос | Заметка |
|--------|---------|
| R1 labels / опции | ✅ approved 2026-12-21; код опросника можно начинать |
| ¿Auto-handoff на leaf baños? | v1: нет; flag summary + Irina в WA |
| ¿Спрашивать modelo de plato / antideslizante? | Fuera v1 (эстетика / каталог). Фото + visita |
| Feedback Irina | После появления формы на сайте, не gate |
