# Alcance — Puesta a punto de viviendas

**Slug:** `puesta-a-punto-viviendas`  
**kind:** `product`  
**scopeId / productId:** `puesta-a-punto-viviendas`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/puesta-a-punto-viviendas`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`reformas-integrales-pisos.md`](./reformas-integrales-pisos.md) и не [`pintura-interior.md`](./pintura-interior.md). El valor es **coordinar varios desperfectos**, no redistribuir ni un solo oficio.

Спека страницы: [`../product-landings/specs/puesta-a-punto-viviendas.md`](../product-landings/specs/puesta-a-punto-viviendas.md).

## Цель опросника

Понять, остаётся ли работа **poner a punto sin reforma integral**, или ya integral / un solo oficio / otra situación; закрыть qué oficios entran, humedad y listado — чтобы Irina решила visita vs alcance.

### Драйверы цены этого product (§3a)

1. Frontera: puesta a punto vs integral vs un solo oficio vs alquiler/venta/llaves  
2. Qué oficios entran: pintura y remates, carpintería, fontanería o electricidad, varios  
3. Escala: unas estancias vs vivienda  
4. Humedad o juntas que no se pintan encima  
5. Si carpintería de puertas o armarios entra  
6. Listado o visita  

**Frontera:**

- `frontera=reforma-integral` → leaf `reformas-integrales-pisos`.  
- `frontera=un-solo-oficio` → leaf correspondiente (pintura, carpintería, fontanería…).  
- `frontera=alquiler-venta-o-llaves` → `#32` / `#33` / `#35` según el relato; Irina en WA.  
- `humedad=manchas-o-juntas` → visita; no pintar encima.  
- No auto-redirect v1.

Не спрашивать здесь: m² y redistribución como en integral, estilo, colores, materiales llave en mano, listado de 10 oficios en multi.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки «qué incluye»
- [x] Бюджет §4 ок (~7 body + 1 conditional; required 5; 1 free text). Camino corto a propósito: el listado va en `notas` y fotos, no en un brief de integral
- [x] Conditional: `carpinteria` solo si `oficios=varios-oficios`
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera integral / un oficio / `#32` `#33` `#35` — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=puesta-a-punto-viviendas` (`service` omit).
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Puesta a punto de viviendas — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Puesta a punto de viviendas**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para poner a punto la vivienda necesitamos el listado de desperfectos o unas fotos.  
> Cuestionario: `…/alcance-proyecto/puesta-a-punto-viviendas`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar. `habitada` shared cubre vivir durante la obra.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | Los arreglos | Frontera, oficios, estancias, humedad | required core |
| 2 | Listado | Carpintería si hay varios oficios; lista/fotos/visita | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — Los arreglos

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué quieres hacer con el piso? | single **req** | `puesta-a-punto` (arreglar desperfectos acumulados, sin tumbar tabiques) · `reforma-integral` (redistribuir o renovar instalaciones enteras) · `un-solo-oficio` (solo pintar, solo una puerta, etc.) · `alquiler-venta-o-llaves` · `no-lo-se` | Separa este product vs integral vs leaf vs situaciones vecinas |
| `oficios` | ¿Qué tipo de arreglos hay? | single **req** | `pintura-y-remates` · `carpinteria` · `fontaneria-o-electricidad` · `varios-oficios` · `no-lo-se` | FAQ «solo pintura»; varios = este product. No multi de 8 oficios |
| `estancias` | ¿En cuántas estancias hay que actuar? | single **req** | `unas-estancias` · `vivienda-completa` · `no-lo-se` | Plazo / días |
| `humedad` | ¿Hay manchas, juntas abiertas o duda de impermeabilización? | single **req** | `sin-senales` · `manchas-o-juntas` · `no-lo-se` | Visita; no pintar encima |

### Paso 2 — Listado

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `carpinteria` | ¿Entran puertas o armarios en esta obra? | single опц. | `puertas-o-armarios-entran` · `no-entra-carpinteria` · `no-lo-se`. Visible si `oficios=varios-oficios` | Si `oficios=carpinteria` ya está dicho; preguntar solo cuando hay varios arreglos |
| `medidaModo` | ¿Cómo cerramos el listado del piso? | single **req** | `lista-y-fotos` · `solo-fotos` · `medir-visita` | Eligibility: lista, fotos o visita. No duplicar «¿tienes listado?» y «¿fotos?» |
| `notas` | Lista corta de desperfectos, si la tienes | text опц. ≤400 | | El listado es el alcance; no pedir un segundo texto de «proyecto» |

**Required body = 5** en el camino de este product. Handoff: solo `frontera`.

Handoff en código: si `frontera` no es `puesta-a-punto` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `listadoModo` + `medidaModo` | Dos preguntas para el mismo triage lista/fotos/visita | Un `medidaModo`: lista-y-fotos · solo-fotos · visita |
| `carpinteria` si oficios=carpinteria | Redundante | Solo si `varios-oficios` |

### Post-código — calidad en formulario (2026-12-21)

Handoff oculta el body. El paso se llama «Los arreglos», no «El alcance». La opción de varios arreglos no dice «oficios».

## Documentos (ожидаемые)

- **Fotos** de cada desperfecto y una vista de las estancias
- Lista si `medidaModo=lista-y-fotos` (puede ir en `notas` o en PDF)
- Sin lista y sin fotos → visita

## Pendiente en summary (builders, после кода)

- `frontera=reforma-integral` → Derivar a reformas integrales de pisos
- `frontera=un-solo-oficio` → Derivar al leaf del oficio
- `frontera=alquiler-venta-o-llaves` → aclarar `#32` `#33` `#35` en WA
- `oficios=pintura-y-remates` y un solo arreglo → valorar leaf pintura
- `humedad=manchas-o-juntas` → visita
- `carpinteria=puertas-o-armarios-entran` → partida carpintería
- `medidaModo=medir-visita` o sin fotos → visita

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
| ¿Multi de oficios? | No. `oficios` single + listado en `notas` |
| Feedback Irina | После формы, не gate |
