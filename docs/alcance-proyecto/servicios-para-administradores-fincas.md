# Alcance — Obra y reformas para administradores de fincas

**Slug:** `servicios-para-administradores-fincas`  
**kind:** `product`  
**scopeId / productId:** `servicios-para-administradores-fincas`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/servicios-para-administradores-fincas`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия de leaf de oficios ni de [`rehabilitacion-fachadas.md`](./rehabilitacion-fachadas.md). El cliente es **la gestora**; la obra es de finca, no un contrato de mantenimiento.

Спека страницы: [`../product-landings/specs/servicios-para-administradores-fincas.md`](../product-landings/specs/servicios-para-administradores-fincas.md).

## Цель опросника

Понять, остаётся ли encargo **obra o reforma de finca**, или mantenimiento / ITE / piso particular; закрыть zona, interlocutor, acuerdo y si entra agua.

### Драйверы цены этого product (§3a)

1. Frontera: obra para la finca vs mantenimiento/guardia vs ITE vs piso particular  
2. Zona: cubierta o patio, fachada, interior común, vivienda que deriva la finca  
3. Interlocutor: administrador vs presidente/junta  
4. Acuerdo de comunidad  
5. Filtración activa  
6. Acceso: fácil vs andamio o vía pública  

**Frontera:**

- `frontera=mantenimiento-o-guardia` → fuera de este product.  
- `frontera=ite` → fuera; Reformix ejecuta obra, no el informe.  
- `frontera=piso-particular` → no esta audiencia.  
- Impermeabilización de cubierta entra si es obra de ese oficio; no abrir `#21` como oferta de esta URL.  
- No auto-redirect v1. Sin 24h ni RASIC.

Не спрашивать здесь: cuota mensual, mayorías como tratado jurídico, ITE como servicio, oficios en multi «qué incluye».

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~8 body; required 7 si `filtracion` visible, 6 si no; 1 free text)
- [x] Conditional: `filtracion` si zona cubierta/patio, fachada, varios o no-lo-se
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera mantenimiento / ITE / vivienda — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=servicios-para-administradores-fincas` (`service` omit).
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Obra y reformas para administradores de fincas — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Obra y reformas para administradores de fincas**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar visita y presupuesto de la obra de la finca necesitamos unos datos del encargo.  
> Cuestionario: `…/alcance-proyecto/servicios-para-administradores-fincas`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar. Dirección de obra = finca.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El encargo | Frontera, zona, interlocutor, acuerdo | required core |
| 2 | Obra | Agua, acceso, fotos/visita | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El encargo

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué encargo trae la administración? | single **req** | `obra-para-la-finca` (reforma o reparación de la finca) · `mantenimiento-o-guardia` · `ite` · `piso-particular` · `no-lo-se` | Eligibility de esta URL |
| `zona` | ¿Dónde es la obra? | single **req** | `cubierta-o-patio` · `fachada` · `interior-comun` · `vivienda-que-deriva-la-finca` · `varios` · `no-lo-se` | Oficios y logística; no dump de partidas |
| `interlocutor` | ¿Quién habla por la finca? | single **req** | `administrador` · `presidente-o-junta` · `no-lo-se` | FAQ interlocutor |
| `acuerdo` | ¿Hay encargo o acuerdo para hacer la obra? | single **req** | `hay-encargo-o-acuerdo` · `falta-junta` · `no-lo-se` | No empezar sin saber si la junta falta |

### Paso 2 — Obra

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `filtracion` | ¿Ahora entra agua en la zona? | single **req** si visible | `entra-agua-ahora` · `ya-no-entra` · `no-hay-agua` · `no-lo-se`. Visible si `zona=cubierta-o-patio` · `fachada` · `varios` · `no-lo-se` | Cubierta/fachada: no cerrar con agua activa. En interior común la pregunta de agua no siempre aplica |
| `acceso` | ¿Cómo es el acceso a la zona? | single **req** | `facil` · `andamio-o-via-publica` · `no-lo-se` | Logística; no está en shared |
| `medidaModo` | ¿Cómo podemos ver la zona? | single **req** | `fotos-o-parte` · `medir-visita` | CTA del landing pide parte y fotos |
| `notas` | ¿Algo crítico (ocupación de vía, plazos de junta, vecinos, obra empezada)? | text опц. ≤400 | | Sorpresas |

**Required body = 7** si `filtracion` visible; **6** en interior común o vivienda derivada. Handoff: solo `frontera`.

Handoff en código: si `frontera` no es `obra-para-la-finca` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `filtracion` siempre required | En un portal o un piso derivado no siempre hay agua | Visible en cubierta, patio, fachada, varios o duda |

### Post-código — calidad en formulario (2026-12-21)

Handoff oculta el body. La opción de este product dice «reforma o reparación de la finca», sin «alcance de obra». `filtracion` sigue en el paso Obra y solo si la zona puede tener agua.

## Documentos (ожидаемые)

- Parte o encargo de la administración, si lo hay
- **Fotos** de la zona: cubierta, patio, fachada o interior común
- Croquis si hay ocupación de vía o andamio

## Pendiente en summary (builders, после кода)

- `frontera=mantenimiento-o-guardia` → fuera; no hay guardia 24h
- `frontera=ite` → Derivar: Reformix no hace el informe ITE
- `frontera=piso-particular` → no esta audiencia
- `acuerdo=falta-junta` → no cerrar fechas de picar
- `filtracion=entra-agua-ahora` → visita; no cerrar acabado
- `acceso=andamio-o-via-publica` → logística en presupuesto
- Sin parte ni fotos → pedir en WA o visita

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
| ¿Preguntar 24h? | No. Esta URL no es guardia |
| Feedback Irina | После формы, не gate |
