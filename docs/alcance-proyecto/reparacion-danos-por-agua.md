# Alcance — Reparación de daños por agua

**Slug:** `reparacion-danos-por-agua`  
**kind:** `product`  
**scopeId / productId:** `reparacion-danos-por-agua`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reparacion-danos-por-agua`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`fontaneria.md`](./fontaneria.md) и не diagnóstico [`reparacion-humedades.md`](./reparacion-humedades.md). El agua **ya no entra**; hay que reponer lo dañado.

Спека страницы: [`../product-landings/specs/reparacion-danos-por-agua.md`](../product-landings/specs/reparacion-danos-por-agua.md).

## Цель опросника

Понять, остаётся ли работа **reponer paredes, techos o suelos cuando el agua ya está cortada**, или ещё gotea / origen desconocido / solo el techo; закрыть superficies, humedad residual y tipo de reposición.

### Драйверы цены этого product (§3a)

1. Frontera: reponer daños vs sigue goteando vs origen desconocido vs solo el techo  
2. Origen del corte: piso propio vs vecino/finca vs no se sabe  
3. Qué quedó dañado: paredes, techo, suelo o alicatado, varias estancias  
4. Estado del soporte: hinchado, mancha seca, aún húmedo  
5. Reposición: sanear y pintar vs rehacer pladur/yeso vs alicatado  
6. Escala de estancias  

**Frontera:**

- `frontera=sigue-goteando` → leaf `fontaneria` o impermeabilización según el caso; no cerrar acabado.  
- `frontera=origen-desconocido` → `#21`.  
- `frontera=solo-el-techo` → `#26`.  
- `estadoSoporte=aun-humedo` → esperar o sanear; no cerrar precio de acabado a ciegas.  
- No auto-redirect v1.

Не спрашивать здесь: achique, secado industrial, parte de seguro, oficios de una fuga activa, diagnóstico de capilaridad.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки «qué incluye»
- [x] Бюджет §4 ок (~9 body + 1 conditional; required 6; 1 free text)
- [x] Conditional: `medidaValor` solo si `medidaModo=m2-aprox`
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera `#21` / `#26` / fontanería — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=reparacion-danos-por-agua` (`service` omit).
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Reparación de daños por agua — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Reparación de daños por agua**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para reponer los daños cuando el agua ya está cortada necesitamos unos datos de las zonas tocadas.  
> Cuestionario: `…/alcance-proyecto/reparacion-danos-por-agua`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El daño | Frontera, origen, superficies, soporte | required core |
| 2 | Reposición | Qué reponer, estancias, metros | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El daño

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué hay que hacer ahora con los daños? | single **req** | `reponer-danos-agua-cortada` (el agua ya no entra y hay que reponer lo dañado) · `sigue-goteando` · `origen-desconocido` (no sé de dónde vino) · `solo-el-techo` (filtración cerrada y el resto está bien) · `no-lo-se` | Eligibility de esta URL vs corte / diagnóstico / solo techo. El label no puede preguntar solo si el agua paró: las otras opciones no son sí/no de agua |
| `origen` | ¿De dónde vino el agua, si lo sabes? | single **req** | `se-corto-en-este-piso` · `vino-del-vecino-o-de-la-finca` · `no-se-de-donde` | Si `no-se-de-donde` → no reponer a ciegas |
| `superficies` | ¿Qué quedó dañado? | multi **req** ≤3 | `paredes` · `techo` · `suelo-o-alicatado` | Conjunto cerrado de superficies de esta reposición; no es un «qué incluye» de oficios |
| `estadoSoporte` | ¿Cómo están ahora las superficies dañadas? | single **req** | `hinchado-o-levantado` · `mancha-seca` · `aun-humedo` · `no-lo-se` | Secado / saneado vs acabado |

### Paso 2 — Reposición

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `reposicion` | ¿Qué hay que reponer, si lo sabes? | single опц. | `sanear-y-pintar` · `rehacer-pladur-o-yeso` · `alicatado-de-la-zona` · `varios-de-esos` · `no-lo-se` | Tir de oficios; el cliente a menudo no sabe pladur vs pintura — no bloquear submit |
| `estancias` | ¿El daño está en una estancia o en varias? | single **req** | `una-estancia` · `varias-estancias` · `no-lo-se` | FAQ «solo el techo» vs reposición amplia |
| `medidaModo` | ¿Cómo conoces los metros tocados? | single **req** | `fotos` · `m2-aprox` · `medir-visita` | Triage |
| `medidaValor` | Metros cuadrados aproximados | text опц. | Si `medidaModo=m2-aprox` | Triage m² |
| `notas` | ¿Algo crítico (vecino, comunidad, humedad que vuelve, obra empezada)? | text опц. ≤400 | | Sorpresas |

**Required body = 6** en el camino de este product (`superficies` cuenta como un campo; `reposicion` optional). Handoff: solo `frontera`.

Handoff en código: si `frontera` no es `reponer-danos-agua-cortada` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| Frontera «¿El agua ya dejó de entrar?» | Label sí/no; las opciones mezclan origen y techo | «¿Qué hay que hacer ahora con los daños?» |
| `reposicion` required | «si lo sabes» + required; 80% no saben el oficio | Optional + pendiente / visita |

### Post-código — calidad en formulario (2026-12-21)

Handoff oculta el body. El label ya no dice «soporte». `reposicion` vacío no dispara pendiente: el campo es opcional; solo `no-lo-se` pide fotos o visita.

## Documentos (ожидаемые)

- **Fotos** de cada superficie dañada: pared hinchada, techo manchado, suelo o alicatado levantado
- Foto de donde se cortó el escape, si se ve
- Croquis o lista de estancias si no hay `m2-aprox`

## Pendiente en summary (builders, после кода)

- `frontera=sigue-goteando` → Derivar a fontanería o impermeabilización; no cerrar acabado
- `frontera=origen-desconocido` o `origen=no-se-de-donde` → Derivar a reparación de humedades
- `frontera=solo-el-techo` o (`superficies` solo `techo` y `estancias=una-estancia`) → valorar techo tras filtraciones
- `estadoSoporte=aun-humedo` → no cerrar acabado; esperar o sanear
- `superficies` incluye `suelo-o-alicatado` → partida de suelo / alicatado
- `reposicion=no-lo-se` → fotos o visita; vacío no bloquea ni marca pendiente
- Sin fotos → pedir fotos en WA

## Каналы / код

Код `live`. CTA «siguiente paso» из заявки с `productId`:

| Канал | Helper / место |
|--------|----------------|
| Page | `app/alcance-proyecto/[slug]/page.tsx` (`noindex`; `#5` остаётся dedicated) |
| Form | `AlcanceProductForm` + config `lib/alcance-product/` |
| Body/summary | config-driven builders; payload `kind: product` + `scopeId` |
| API | тот же `POST /api/alcance`; resolve slug → product; не live/preview → 400 |
| Registry alcance | product-запись; leaf 28 не подменяется |
| CTA из заявки | только cuando ambos `live` |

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
| ¿Multi `superficies`? | Cerrado a 3 superficies de la misma reposición; escala va en `estancias` |
| Feedback Irina | После формы, не gate |
