# Alcance — Reforma de piso para alquilar

**Slug:** `reformas-pisos-para-alquilar`  
**kind:** `product`  
**scopeId / productId:** `reformas-pisos-para-alquilar`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reformas-pisos-para-alquilar`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`reformas-integrales-pisos.md`](./reformas-integrales-pisos.md). El criterio es **desgaste de alquiler y tiempo hasta poder enseñar el piso**, no una integral para vivir.

Спека страницы: [`../product-landings/specs/reformas-pisos-para-alquilar.md`](../product-landings/specs/reformas-pisos-para-alquilar.md).

## Цель опросника

Понять, остаётся ли работа **reformar para alquilar**, или basta puesta a punto / lista de entrega / reforma para vivir; закрыть parcial vs habitable, baño/cocina, suelos e instalaciones.

### Драйверы цены этого product (§3a)

1. Frontera: alquilar vs puesta a punto vs desperfectos de entrega vs reforma para vivir  
2. Alcance: acabados resistentes vs baño/cocina vs instalaciones vs reforma amplia  
3. Zonas húmedas que entran  
4. Suelos: cambiar o quedarse  
5. Instalaciones: aguantan el uso vs hay que tocar luz o agua  
6. Piso vacío vs aún hay inquilino; humedad  

**Frontera:**

- `frontera=puesta-a-punto` → `#28`.  
- `frontera=desperfectos-entrega` → `#35`.  
- `frontera=reforma-para-vivir` → leaf `reformas-integrales-pisos`.  
- Cédula: no preguntar como trámite; si sale, va en `notas` y visita.  
- No auto-redirect v1.

Не спрашивать здесь: gestión de alquiler, captación, rentabilidad, m² y redistribución como brief de integral, materiales llave en mano.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~9 body + 1 conditional; required 8; 1 free text)
- [x] Conditional: `medidaValor` solo si `medidaModo=m2-aprox`
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera `#28` / `#35` / integral — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=reformas-pisos-para-alquilar` (`service=reformas-integrales-pisos` como donor posible). Alcance — este product URL.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Reforma de piso para alquilar — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Reforma de piso para alquilar**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para reformar el piso para el siguiente alquiler necesitamos unos datos del desgaste y fotos o visita.  
> Cuestionario: `…/alcance-proyecto/reformas-pisos-para-alquilar`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El piso | Frontera, alcance, húmedas, suelos | required core |
| 2 | Habitable | Instalaciones, ocupación, humedad, metros | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El piso

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Para qué se reforma el piso? | single **req** | `reformar-para-alquilar` (desgaste y poder enseñarlo) · `puesta-a-punto` (desperfectos, sin criterio de alquiler) · `desperfectos-entrega` (lista corta antes de las llaves) · `reforma-para-vivir` · `no-lo-se` | Handoff vs `#28` `#35` vs integral |
| `alcance` | ¿Hasta dónde llega la obra para alquilar? | single **req** | `suelos-pintura-y-remates` · `hay-que-dejar-bano-o-cocina-alquilables` · `instalaciones-no-aguantan` · `el-piso-no-esta-habitable` · `no-lo-se` | FAQ: no siempre integral. El detalle de baño/cocina, suelos e instalaciones va en los campos siguientes, no otra vez aquí |
| `humedas` | ¿Entran baño o cocina? | single **req** | `bano` · `cocina` · `bano-y-cocina` · `ninguna` · `no-lo-se` | Oficios húmedos |
| `suelos` | ¿Los suelos aguantan un uso de alquiler? | single **req** | `hay-que-cambiar-suelos` · `los-suelos-se-quedan` · `no-lo-se` | Landing: suelos lavables |

### Paso 2 — Habitable

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `instalaciones` | ¿Luz y agua aguantan el siguiente alquiler? | single **req** | `aguantan-el-uso` · `hay-que-tocar-luz-o-agua` · `no-lo-se` | Habitable vs solo acabados; acción, no si/no de oficio |
| `ocupacion` | ¿Queda algún inquilino en el piso? | single **req** | `piso-vacio` · `aun-hay-inquilino` · `no-lo-se` | Calendario; no duplica `habitada` (aquí importa el contrato de alquiler) |
| `humedad` | ¿Hay humedad en el piso? | single **req** | `sin-senales` · `hay-humedad` · `no-lo-se` | Visita; las instalaciones ya van en `instalaciones` |
| `medidaModo` | ¿Cómo conoces el tamaño del piso? | single **req** | `m2-aprox` · `fotos` · `medir-visita` | Escala |
| `medidaValor` | Metros cuadrados aproximados | text опц. | Si `medidaModo=m2-aprox` | Triage |
| `notas` | ¿Algo crítico (fecha para enseñar el piso, cédula, comunidad, inquilino que sale)? | text опц. ≤400 | | Sorpresas; cédula no se garantiza |

**Required body = 8** en el camino de este product. Handoff: solo `frontera`.

Handoff en código: si `frontera` no es `reformar-para-alquilar` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `alcance` repetía baño/cocina e instalaciones | Duplicaba `humedas` e `instalaciones` | Tir: suelos/pintura · húmedas alquilables · instalaciones · no habitable |
| `humedad` mezclaba humedad e instalaciones | Dos drivers | Solo humedad |

### Post-código — calidad en formulario (2026-12-21)

Handoff oculta el body. `ocupacion` pregunta por el inquilino, no «¿el piso está vacío?», para no repetir `habitada` del paso de obra.

## Documentos (ожидаемые)

- **Fotos** de suelos, baño, cocina, cuadro eléctrico y zonas húmedas
- Croquis o m² si se conocen
- Sin fotos + (`instalaciones=no-lo-se` o `humedad=no-lo-se`) → visita

## Pendiente en summary (builders, после кода)

- `frontera=puesta-a-punto` → Derivar a puesta a punto
- `frontera=desperfectos-entrega` → Derivar a desperfectos de fin de alquiler
- `frontera=reforma-para-vivir` → Derivar a reformas integrales
- `alcance=el-piso-no-esta-habitable` → visita; calendario más largo
- `suelos=hay-que-cambiar-suelos` → partida de suelo lavable
- `instalaciones=hay-que-tocar-luz-o-agua` → oficios técnicos
- `ocupacion=aun-hay-inquilino` → acceso / fechas
- `humedad=hay-humedad` → visita

## Каналы / код

Код `live`. CTA «siguiente paso» из заявки с `productId`:

| Канал | Helper / место |
|--------|----------------|
| Page | `app/alcance-proyecto/[slug]/page.tsx` (`noindex`; `#5` остаётся dedicated) |
| Form | `AlcanceProductForm` + config `lib/alcance-product/` |
| Body/summary | config-driven builders; payload `kind: product` + `scopeId` |
| API | тот же `POST /api/alcance`; resolve slug → product; не live/preview → 400 |
| Registry alcance | product-запись; leaf 28 не подменяется |
| CTA из заявки | только когда ambos `live` |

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
| ¿Campo cédula? | No. Eligibility del landing; no trámite |
| Feedback Irina | После формы, не gate |
