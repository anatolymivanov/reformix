# Alcance — Reparación de desperfectos antes de entregar un piso de alquiler

**Slug:** `reparacion-desperfectos-fin-alquiler`  
**kind:** `product`  
**scopeId / productId:** `reparacion-desperfectos-fin-alquiler`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reparacion-desperfectos-fin-alquiler`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`puesta-a-punto-viviendas.md`](./puesta-a-punto-viviendas.md) и не [`reformas-pisos-para-alquilar.md`](./reformas-pisos-para-alquilar.md). La lista es **corta** y el plazo es **la entrega de llaves**.

Спека страницы: [`../product-landings/specs/reparacion-desperfectos-fin-alquiler.md`](../product-landings/specs/reparacion-desperfectos-fin-alquiler.md).

## Цель опросника

Понять, остаётся ли работа **cerrar una lista corta antes de las llaves**, или ya puesta a punto / reforma para un nuevo alquiler; закрыть quién encarga, qué entra en la lista, fecha y acceso. No opinar sobre fianza.

### Драйверы цены этого product (§3a)

1. Frontera: lista corta vs puesta a punto vs reforma para nuevo alquiler  
2. Quién encarga: inquilino o propietario  
3. Qué hay en la lista: agujeros, pintura, grifería, puerta  
4. Agujero que deja ver instalación o humedad; pintura por zonas o estancias  
5. Fecha de entrega de llaves  
6. Acceso al piso  

**Frontera:**

- `frontera=puesta-a-punto` → `#28`.  
- `frontera=reforma-para-nuevo-alquiler` → `#32`.  
- `humedad=agujero-deja-ver-instalacion-o-humedad` → visita; no tapar a ciegas.  
- Fianza / LAU / quién debe pagar: no preguntar.  
- No auto-redirect v1.

Не спрашивать здесь: reforma de baño o cocina, cambio de suelos, inventario pericial, limpieza, dictamen de contrato.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~8 body + 2 conditional; required 6–8 según lista; 1 free text + fecha opcional)
- [x] Conditional: `pinturaZonas` si lista incluye pintura; `humedad` si lista incluye agujeros; `fechaLlaves` si fecha cerrada o aproximada
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera `#28` / `#32` / fianza — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=reparacion-desperfectos-fin-alquiler` (`service` omit).
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Reparación de desperfectos antes de entregar un piso de alquiler — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Reparación de desperfectos antes de entregar un piso de alquiler**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para cerrar la lista antes de entregar las llaves necesitamos la lista, fotos y el día de entrega.  
> Cuestionario: `…/alcance-proyecto/reparacion-desperfectos-fin-alquiler`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar. `urgencia` shared no sustituye la fecha de llaves.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | La lista | Frontera, quién, qué entra, humedad | required core |
| 2 | Entrega | Fecha, acceso, fotos | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — La lista

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué hay que dejar listo? | single **req** | `lista-corta-entrega` (agujeros, pintura, grifería o puerta, antes de las llaves) · `puesta-a-punto` (varios desperfectos más allá de ese día) · `reforma-para-nuevo-alquiler` · `no-lo-se` | Handoff vs `#28` `#32` |
| `quien` | ¿Quién encarga la reparación? | single **req** | `inquilino` · `propietario` · `no-lo-se` | FAQ audiencia; no abre dictamen de fianza |
| `lista` | ¿Qué hay en la lista? | multi **req** ≤4 | `agujeros-y-golpes` · `pintura-marcada` · `griferia-que-gotea` · `puerta-o-tapajuntas` | La lista corta es el alcance; conjunto cerrado, no un «qué incluye» de reforma |
| `pinturaZonas` | ¿La pintura es solo de las zonas marcadas? | single **req** si visible | `solo-zonas-marcadas` · `estancias-acordadas` · `no-lo-se`. Visible si `lista` incluye `pintura-marcada` | Landing: zonas o estancias; cambia metros |
| `humedad` | ¿Algún agujero deja ver instalación o humedad? | single **req** si visible | `sin-senales` · `agujero-deja-ver-instalacion-o-humedad` · `no-lo-se`. Visible si `lista` incluye `agujeros-y-golpes` | Visita; no tapar a ciegas. Sin agujeros la pregunta no aplica |

### Paso 2 — Entrega

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `fecha` | ¿La fecha de entrega de llaves está cerrada? | single **req** | `fecha-cerrada` · `aproximada` · `no-lo-se` | El día manda |
| `fechaLlaves` | Día de entrega de llaves, si lo sabes | text опц. | Visible si `fecha=fecha-cerrada` o `aproximada` | Fecha concreta; no dejarla solo en notas |
| `acceso` | ¿Se puede entrar al piso en las fechas de obra? | single **req** | `se-puede-entrar` · `hay-que-coordinar-llaves` · `no-lo-se` | Eligibility de acceso |
| `medidaModo` | ¿Cómo podemos ver la lista? | single **req** | `fotos` · `medir-visita` | Fotos bastan a menudo; visita si no |
| `notas` | Detalle de la lista, si no cabe en las opciones | text опц. ≤400 | | Complemento; la fecha va en `fechaLlaves`. No un ensayo de fianza |

**Required body = 6** si no hay pintura ni agujeros; **7** si hay agujeros o pintura; **8** si hay ambos. `lista` multi cuenta como un campo. Handoff: solo `frontera`.

Handoff en código: si `frontera` no es `lista-corta-entrega` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `lista` single + `varios-de-esta-lista` | La lista real suele ser agujeros y pintura y grifo a la vez | Multi cerrado ≤4 de esta lista |
| Sin alcance de pintura | Landing: zonas marcadas o estancias | `pinturaZonas` si entra pintura |
| Día de llaves solo en notas | El plazo es el producto | `fechaLlaves` opcional |

### Post-código — calidad en formulario (2026-12-21)

Handoff oculta el body. `pinturaZonas` solo si hay pintura marcada. `humedad` del agujero solo si la lista incluye agujeros. Sin fotos, el summary pide fotos.

## Documentos (ожидаемые)

- **Fotos** de cada punto de la lista: agujeros, pintura marcada, grifo, puerta
- Lista si no cabe en `notas`
- Sin fotos + lista dudosa → visita

## Pendiente en summary (builders, после кода)

- `frontera=puesta-a-punto` → Derivar a puesta a punto
- `frontera=reforma-para-nuevo-alquiler` → Derivar a reforma para alquilar
- `humedad=agujero-deja-ver-instalacion-o-humedad` → visita
- `fecha=fecha-cerrada` → comprobar si se llega a `fechaLlaves`
- `acceso=hay-que-coordinar-llaves` → coordinar entrada
- `lista` con varios puntos → oficios cortos, no reforma
- `pinturaZonas=estancias-acordadas` → más metros de pintura
- Sin fotos y sin lista → pedir en WA o visita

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
| ¿Opinar sobre fianza? | No |
| Feedback Irina | После формы, не gate |
