# Alcance — Insonorización de viviendas

**Slug:** `insonorizacion-viviendas`  
**kind:** `product`  
**scopeId / productId:** `insonorizacion-viviendas`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/insonorizacion-viviendas`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`aislamiento-termico-acustico.md`](./aislamiento-termico-acustico.md). El pedido es **el camino del ruido** en la vivienda, no SATE ni ahorro de facturas. `#27` dormitorio es sección, no URL.

Спека страницы: [`../product-landings/specs/insonorizacion-viviendas.md`](../product-landings/specs/insonorizacion-viviendas.md).

## Цель опросника

Понять, остаётся ли работа **bajar ruido de vecinos, pisadas o calle**, или уже aislamiento térmico / local; закрыть camino, estancia y si entra la ventana.

### Драйверы цены этого product (§3a)

1. Frontera: ruido de vivienda vs térmico/SATE vs local u oficina  
2. Camino: medianera, pisadas de arriba, calle, varios  
3. Escala: dormitorio vs varias vs vivienda  
4. Si el ruido entra por la ventana  
5. Margen para perder cm al interior  
6. Ventanas a fachada y criterio de comunidad  

**Frontera:**

- `frontera=aislamiento-termico-o-sate` → leaf `aislamiento-termico-acustico`.  
- `frontera=local-u-oficina` → fuera de este product.  
- `camino=pisadas-de-arriba` → el techo de este piso ayuda; no se actúa en el suelo del vecino.  
- `camino=calle` + ventana → carpintería suele mandar; un trasdosado solo no cierra ese camino.  
- No auto-redirect v1. Sin medición de laboratorio.

Не спрашивать здесь: dB, certificado acústico, método SATE, frío/calor, solo dormitorio como URL aparte.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~8 body + 1 conditional; required 6; 1 free text)
- [x] Conditional: `ventanas` si camino calle/varios/`no-lo-se`; `obraVentanas` si calle o `ventanas=si-ventana-o-cajon`
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera leaf aislamiento / locales — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=insonorizacion-viviendas` (`service=aislamiento-termico-acustico` como donor posible). Alcance — este product URL.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Insonorización de viviendas — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Insonorización de viviendas**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para ver por dónde entra el ruido necesitamos unos datos de la estancia y de la ventana.  
> Cuestionario: `…/alcance-proyecto/insonorizacion-viviendas`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El ruido | Frontera, camino, estancias, ventana | required core |
| 2 | Obra posible | Margen de cm, fachada, fotos | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El ruido

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué ruido quieres bajar? | single **req** | `bajar-ruido-vivienda` (vecinos, pisadas o calle) · `aislamiento-termico-o-sate` (frío, calor o fachada) · `local-u-oficina` · `no-lo-se` | Handoff vs leaf térmico vs fuera de vivienda |
| `camino` | ¿Por dónde entra el ruido que más molesta? | single **req** | `medianera-vecinos` · `pisadas-de-arriba` · `calle` · `varios-caminos` · `no-lo-se` | Sistema: trasdosado, techo o ventana |
| `estancias` | ¿Dónde molesta el ruido? | single **req** | `dormitorio` · `varias-estancias` · `vivienda-completa` · `no-lo-se` | FAQ solo dormitorio; escala |
| `ventanas` | ¿La ventana o el cajón de persiana dejan pasar el ruido? | single **req** si visible | `si-ventana-o-cajon` · `no-es-la-ventana` · `no-lo-se`. Visible si `camino=calle` · `varios-caminos` · `no-lo-se` | FAQ ventanas; no preguntar ruido de calle si el camino es solo la medianera |

### Paso 2 — Obra posible

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `espacio` | ¿Se pueden perder unos centímetros al interior? | single **req** | `se-pueden-perder-cm` · `poco-margen` · `no-lo-se` | Trasdosado o falso techo viables |
| `obraVentanas` | ¿Qué entra en esta obra respecto a las ventanas? | single опц. | `cambiar-ventanas-en-esta-obra` · `solo-pared-o-techo` · `no-lo-se`. Visible si `camino=calle` o `ventanas=si-ventana-o-cajon` | Comunidad / huecos; acción, no «puede entrar» |
| `medidaModo` | ¿Cómo podemos ver la estancia? | single **req** | `fotos` · `medir-visita` | El camino se lee en visita; fotos orientan |
| `notas` | ¿Algo crítico (vecino de arriba, persiana, comunidad, estancia ocupada)? | text опц. ≤400 | | Sorpresas |

**Required body = 6** si `ventanas` visible; **5** si el camino es solo medianera o solo pisadas. Handoff: solo `frontera`.

Handoff en código: si `frontera` no es `bajar-ruido-vivienda` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `ventanas` siempre, label de ruido de calle | Absurdo si solo se oye al vecino | Visible si calle / varios / no-lo-se; incluye cajón |
| `ventanasFachada` «puede entrar» | Si/no débil | `cambiar-ventanas-en-esta-obra` · `solo-pared-o-techo` |

### Post-código — calidad en formulario (2026-12-21)

Handoff oculta el body. Medianera no pregunta ventana. Carpintería en summary solo si la ventana o el cajón dejan pasar ruido, o si la obra cambia ventanas: calle sola no basta.

## Documentos (ожидаемые)

- **Fotos** de la pared que molesta, del techo si hay pisadas, y de la ventana / cajón de persiana
- Una vista de la estancia
- Si hay, criterio de fachada de la comunidad

## Pendiente en summary (builders, после кода)

- `frontera=aislamiento-termico-o-sate` → Derivar a aislamiento térmico y acústico
- `frontera=local-u-oficina` → fuera de este product
- `camino=pisadas-de-arriba` → explicar límite del techo de este piso
- `ventanas=si-ventana-o-cajon` o `obraVentanas=cambiar-ventanas-en-esta-obra` → valorar carpintería
- `espacio=poco-margen` → alinear expectativa de trasdosado
- `obraVentanas=cambiar-ventanas-en-esta-obra` → comunidad
- Sin fotos o `camino=no-lo-se` → visita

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
| ¿URL de dormitorio? | No. `#27` Merge; `estancias=dormitorio` basta |
| Feedback Irina | После формы, не gate |
