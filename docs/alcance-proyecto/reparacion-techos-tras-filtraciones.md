# Alcance — Reparar el techo tras filtraciones

**Slug:** `reparacion-techos-tras-filtraciones`  
**kind:** `product`  
**scopeId / productId:** `reparacion-techos-tras-filtraciones`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reparacion-techos-tras-filtraciones`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`impermeabilizaciones.md`](./impermeabilizaciones.md) и не reposición amplia [`reparacion-danos-por-agua.md`](./reparacion-danos-por-agua.md). El alcance es **el techo**, con la filtración ya cerrada.

Спека страницы: [`../product-landings/specs/reparacion-techos-tras-filtraciones.md`](../product-landings/specs/reparacion-techos-tras-filtraciones.md).

## Цель опросника

Понять, остаётся ли работа **reparar yeso, falso techo y pintura cuando ya no entra agua**, или ещё gotea / origen desconocido / daño en paredes y suelos; закрыть humedad del techo y qué hay ahora.

### Драйверы цены этого product (§3a)

1. Frontera: reparar techo vs todavía gotea vs origen desconocido vs daños en paredes y suelos  
2. Techo seco vs aún húmedo  
3. Qué hay: yeso de obra, falso techo, solo pintura manchada  
4. Si el daño se queda en el techo o bajó por las paredes  
5. Un techo vs varios  
6. Pintura del techo en esta obra  

**Frontera:**

- `frontera=todavia-gotea` → `#21` o leaf `impermeabilizaciones`; no pintar el techo.  
- `frontera=origen-desconocido` → `#21`.  
- `frontera=danos-en-paredes-y-suelos` → `#23`.  
- `humedadTecho=aun-humedo` → no cerrar el acabado.  
- `paredes=bajo-por-las-paredes` → valorar si el alcance sigue siendo solo el techo o pasa a `#23`. Una mancha que bajó un poco por la pared no manda sola a reposición amplia.  
- No auto-redirect v1.

Не спрашивать здесь: sistema de impermeabilización, terraza como obra, achique, pintar un techo seco sin mancha de filtración (eso es leaf pintura).

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~9 body + 1 conditional; required 7; 1 free text)
- [x] Conditional: `medidaValor` solo si `medidaModo=m2-aprox`
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera `#21` / `#23` / impermeabilizaciones — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=reparacion-techos-tras-filtraciones` (`service` omit).
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Reparar el techo tras filtraciones — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Reparar el techo tras filtraciones**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para reparar el techo cuando la filtración ya está cerrada necesitamos unos datos y fotos del plano.  
> Cuestionario: `…/alcance-proyecto/reparacion-techos-tras-filtraciones`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El techo | Frontera, humedad, qué hay, paredes | required core |
| 2 | Remate | Estancias, pintura, metros | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El techo

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué hay que hacer con el techo? | single **req** | `reparar-techo-filtracion-cerrada` (ya no entra agua; hay que dejar el techo usable) · `todavia-gotea` · `origen-desconocido` · `danos-en-paredes-y-suelos` · `no-lo-se` | Eligibility vs corte / diagnóstico / reposición amplia |
| `humedadTecho` | ¿El techo está seco ahora? | single **req** | `seco` · `aun-humedo` · `no-lo-se` | No pintar sobre techo mojado |
| `queHay` | ¿Qué hay ahora en el techo? | single **req** | `yeso-de-obra` · `falso-techo` · `solo-pintura-manchada` · `no-lo-se` | Albañilería vs pladur vs solo acabado |
| `paredes` | ¿El daño se queda en el techo? | single **req** | `el-dano-se-queda-en-el-techo` · `bajo-por-las-paredes` · `no-lo-se` | FAQ agua por paredes; handoff `#23` |

### Paso 2 — Remate

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `estancias` | ¿Cuántos techos hay que reparar? | single **req** | `un-techo` · `varios-techos` · `no-lo-se` | Escala |
| `pintura` | ¿La pintura del techo entra en esta obra? | single **req** | `pintar-el-techo-en-esta-obra` · `dejar-listo-para-pintar` · `no-lo-se` | Composición; no asumir pintura sola de leaf |
| `medidaModo` | ¿Cómo conoces los metros de techo? | single **req** | `fotos` · `m2-aprox` · `medir-visita` | Triage |
| `medidaValor` | Metros cuadrados aproximados | text опц. | Si `medidaModo=m2-aprox` | Triage m² |
| `notas` | ¿Algo crítico (terraza o cubierta común, mancha que vuelve con la lluvia, falso techo hundido)? | text опц. ≤400 | | Sorpresas |

**Required body = 7** en el camino de este product. Handoff: solo `frontera`.

Handoff en código: si `frontera` no es `reparar-techo-filtracion-cerrada` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `paredes=bajo-por-las-paredes` → handoff `#23` | Una mancha en pared ≠ daños en varias estancias | Valorar en visita; handoff solo si frontera ya es paredes y suelos |

### Post-código — calidad en formulario (2026-12-21)

Handoff oculta el body. `bajo-por-las-paredes` sigue como valoración en visita, no como handoff automático a daños por agua.

## Documentos (ожидаемые)

- **Fotos** del techo de cerca (yeso blando, placa vencida, mancha) y una vista de la estancia
- Si el agua bajó por la pared, foto de esa pared
- Sin fotos + `humedadTecho=no-lo-se` → pedir fotos o visita

## Pendiente en summary (builders, после кода)

- `frontera=todavia-gotea` → Derivar a humedades o impermeabilizaciones; no pintar
- `frontera=origen-desconocido` → Derivar a reparación de humedades
- `frontera=danos-en-paredes-y-suelos` → Derivar a daños por agua
- `paredes=bajo-por-las-paredes` → valorar `#23` en visita; no handoff automático
- `queHay=solo-pintura-manchada` y `humedadTecho=seco` → valorar si basta pintura o hay que sanear
- `humedadTecho=aun-humedo` → no cerrar acabado
- `queHay=falso-techo` → partida pladur
- `queHay=yeso-de-obra` → partida albañilería
- `pintura=pintar-el-techo-en-esta-obra` → partida pintura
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
| ¿Cerrar la filtración aquí? | No. Esta URL espera a que el agua deje de entrar |
| Feedback Irina | После формы, не gate |
