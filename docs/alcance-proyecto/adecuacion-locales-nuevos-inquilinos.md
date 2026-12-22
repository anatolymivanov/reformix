# Alcance — Adecuación de local para un nuevo inquilino

**Slug:** `adecuacion-locales-nuevos-inquilinos`  
**kind:** `product`  
**scopeId / productId:** `adecuacion-locales-nuevos-inquilinos`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/adecuacion-locales-nuevos-inquilinos`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`locales-comerciales-retail.md`](./locales-comerciales-retail.md). El encargo nace del **cambio de inquilino**: actividad, permiso del propietario y fecha de entrada.

Спека страницы: [`../product-landings/specs/adecuacion-locales-nuevos-inquilinos.md`](../product-landings/specs/adecuacion-locales-nuevos-inquilinos.md).

## Цель опросника

Понять, остаётся ли работа **adecuar el local al nuevo inquilino**, или уже reforma de local estable / piso; закрыть actividad, quién autoriza, estado y escala.

### Драйверы цены этого product (§3a)

1. Frontera: nuevo inquilino vs reforma sin cambio vs vivienda  
2. Actividad: tienda, oficina, hostelería, otro uso comercial  
3. Quién autoriza la obra  
4. Local vacío entregado vs hay que vaciar  
5. Alcance: acabados mínimos vs redistribución ligera vs reforma según actividad  
6. m² y fecha de entrada  

**Frontera:**

- `frontera=reforma-local-sin-cambio` → leaf comercial según actividad.  
- `frontera=piso-vivienda` → `#32`, no este URL.  
- `autorizacion=falta-el-permiso` → no cerrar obra que afecte al local.  
- Licencia de actividad: no garantizar; va en `notas` / visita.  
- No auto-redirect v1. Sin LAU ni contrato.

Не спрашивать здесь: días de cierre como en retail, escaparate/mobiliario de catálogo, horario noche como driver principal, consulta jurídica.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~9 body + 1 conditional; required 8; 1 free text + fecha opcional)
- [x] Conditional: `fechaEntrada` solo si `entrada=ya-hay-fecha`
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera leaf comerciales / `#32` — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=adecuacion-locales-nuevos-inquilinos` (`service` omit).
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Adecuación de local para un nuevo inquilino — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Adecuación de local para un nuevo inquilino**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para adecuar el local al nuevo inquilino necesitamos la actividad, quién autoriza la obra y fotos del local.  
> Cuestionario: `…/alcance-proyecto/adecuacion-locales-nuevos-inquilinos`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El local | Frontera, actividad, autorización, estado | required core |
| 2 | Obra y entrada | Alcance, metros, fecha | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El local

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿El local cambia de inquilino? | single **req** | `adecuar-para-nuevo-inquilino` · `reforma-local-sin-cambio` (el uso sigue y solo pide reforma) · `piso-vivienda` · `no-lo-se` | Handoff vs leaf comercial vs `#32` |
| `actividad` | ¿Qué actividad va a tener el nuevo inquilino? | single **req** | `tienda` · `oficina` · `hosteleria` · `clinica-gimnasio-u-otro` · `no-lo-se` | FAQ: el alcance cambia con el uso |
| `autorizacion` | ¿Quién autoriza la obra en el local? | single **req** | `propietario` · `inquilino-con-permiso` · `falta-el-permiso` · `no-lo-se` | Sin visto bueno no se cierra obra del inmueble |
| `estadoLocal` | ¿Cómo se entrega el local? | single **req** | `vacio-entregado` · `hay-que-vaciar` · `no-lo-se` | Plazo hasta poder empezar |

### Paso 2 — Obra y entrada

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `alcance` | ¿Qué obra pide la actividad? | single **req** | `acabados-e-instalaciones-minimas` · `redistribucion-ligera` · `reforma-segun-actividad` · `no-lo-se` | Tir; no copiar «integral / imagen» de retail |
| `metros` | m² aproximados del local | single **req** | `hasta-50` · `50-100` · `100-200` · `mas-200` · `no-lo-se` | Escala |
| `entrada` | ¿Hay fecha de entrada del inquilino? | single **req** | `ya-hay-fecha` · `sin-fecha` · `no-lo-se` | Calendario de esta adecuación; no duplica `urgencia` shared |
| `fechaEntrada` | Fecha de entrada, si la hay | text опц. | Visible si `entrada=ya-hay-fecha` | El día concreto; no dejarlo solo en un «algo crítico» |
| `medidaModo` | ¿Cómo podemos ver el local? | single **req** | `fotos` · `medir-visita` | Triage |
| `notas` | ¿Algo crítico (licencia, horario del edificio, contrato pendiente)? | text опц. ≤400 | | Sorpresas; licencia no se garantiza. La fecha va en `fechaEntrada` |

**Required body = 8** en el camino de este product. Handoff: solo `frontera`. Free text: `notas` + `fechaEntrada` opcional (fecha, no ensayo).

Handoff en código: si `frontera` no es `adecuar-para-nuevo-inquilino` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| Fecha de entrada solo en `notas` | El landing pide la fecha; `notas` se llena de licencia | `fechaEntrada` si ya hay fecha |

### Post-código — calidad en formulario (2026-12-21)

Handoff oculta el body. El hint de documentos pide el permiso del propietario si autoriza el inquilino. Actividad, permiso y fecha de entrada siguen siendo el núcleo de esta URL.

## Documentos (ожидаемые)

- **Fotos** de sala, escaparate si hay, aseo e instalaciones visibles
- Plano si existe
- Permiso del propietario si `autorizacion=inquilino-con-permiso`

## Pendiente en summary (builders, после кода)

- `frontera=reforma-local-sin-cambio` → Derivar al leaf comercial de la actividad
- `frontera=piso-vivienda` → Derivar a reforma de piso para alquilar
- `autorizacion=falta-el-permiso` → no cerrar obra del inmueble
- `actividad=hosteleria` o `clinica-gimnasio-u-otro` → alcance según uso; no prometer licencia
- `entrada=ya-hay-fecha` → calendario hasta `fechaEntrada` o visita si la fecha no vino
- `estadoLocal=hay-que-vaciar` → plazo
- Sin fotos → visita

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
| ¿Auto-handoff a leaf? | v1: нет; flag + WA. El product coordina el cambio de inquilino |
| ¿Preguntar LAU? | No |
| Feedback Irina | После формы, не gate |
