# Alcance — Reforma para vender

**Slug:** `reformas-viviendas-para-vender`  
**kind:** `product`  
**scopeId / productId:** `reformas-viviendas-para-vender`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reformas-viviendas-para-vender`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`puesta-a-punto-viviendas.md`](./puesta-a-punto-viviendas.md) и не staging. El criterio es **lo que objeta el comprador en la visita**, sin disparar el presupuesto.

Спека страницы: [`../product-landings/specs/reformas-viviendas-para-vender.md`](../product-landings/specs/reformas-viviendas-para-vender.md).

## Цель опросника

Понять, остаётся ли работа **quitar objeciones de obra antes de anunciar**, или basta puesta a punto / es alquiler / es para vivir; закрыть qué frena la visita, baño/cocina, humedad y suelos o carpintería.

### Драйверы цены этого product (§3a)

1. Frontera: vender vs puesta a punto vs alquilar vs vivir  
2. Objeción principal: manchas, baño, cocina, pintura y suelos, varias  
3. Si baño o cocina entran de forma puntual  
4. Humedad visible: mancha o posible filtración  
5. Suelos rotos o puertas que se ven; pintura neutra  
6. Fotos de lo que verá el comprador  

**Frontera:**

- `frontera=puesta-a-punto` → `#28` o leaf pintura si solo pintar.  
- `frontera=para-alquilar` → `#32`.  
- `frontera=para-vivir` → deja de ser este criterio.  
- Staging, fotografía, tasación y precio de venta: no preguntar.  
- No auto-redirect v1.

Не спрашивать здесь: precio de venta, agencia, home staging, reforma integral de gusto propio, desgaste de inquilino como en `#32`.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~8 body; required 7; 1 free text)
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera `#28` / `#32` / staging — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=reformas-viviendas-para-vender` (`service` omit).
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Reforma para vender — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Reforma para vender**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para quitar las objeciones de obra antes de anunciar necesitamos fotos de lo que frena la visita.  
> Cuestionario: `…/alcance-proyecto/reformas-viviendas-para-vender`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | La visita | Frontera, objeciones, baño/cocina, humedad | required core |
| 2 | Lo que se ve | Suelos y carpintería, fotos | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — La visita

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Para qué se hace la obra? | single **req** | `obra-para-vender` (quitar lo que frena la visita) · `puesta-a-punto` (pintura y remates menores) · `para-alquilar` · `para-vivir` · `no-lo-se` | Handoff vs `#28` `#32` vs gusto propio |
| `objeciones` | ¿Qué frena más la visita del comprador? | single **req** | `manchas-o-humedad` · `bano` · `cocina` · `pintura-y-suelos` · `varias-objeciones` · `no-lo-se` | Prioridad de presupuesto; no lista de staging |
| `banoCocina` | ¿Baño o cocina se pueden enseñar así al comprador? | single **req** | `hay-que-arreglarlos-para-la-visita` · `se-pueden-ensenar` · `no-lo-se` | Objeción de visita, no un «¿incluye baño?» |
| `humedad` | ¿Las manchas parecen superficiales o hay filtración? | single **req** | `sin-manchas` · `mancha-superficial` · `posible-filtracion` · `no-lo-se` | No tapar a ciegas; causa exterior → visita / leaf |

### Paso 2 — Lo que se ve

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `suelosCarpinteria` | ¿Suelos o puertas rotas se ven en la visita? | single **req** | `suelos-o-puertas-rotos` · `estan-bien` · `no-lo-se` | Partidas visibles para el comprador |
| `pintura` | ¿Hace falta pintura neutra para la visita? | single **req** | `pintura-neutra-entra` · `no-hace-falta-pintar` · `no-lo-se` | Landing: pintura neutra; no asumir que siempre entra |
| `medidaModo` | ¿Cómo podemos ver lo que verá el comprador? | single **req** | `fotos` · `medir-visita` | Eligibility del landing |
| `notas` | ¿Algo crítico (fecha para anunciar, comunidad, humedad que vuelve)? | text опц. ≤400 | | Sorpresas; no precio de venta |

**Required body = 7** en el camino de este product. Handoff: solo `frontera`.

Handoff en código: si `frontera` no es `obra-para-vender` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `banoCocina` «¿entran en esta obra?» | Include genérico | Si se pueden enseñar al comprador |
| Sin pintura | El landing incluye pintura neutra | `pintura` entra o no hace falta |

### Post-código — calidad en formulario (2026-12-21)

Handoff oculta el body. El segundo paso se llama «Lo que se ve», no «Alcance visible». Las preguntas siguen la mirada del comprador.

## Documentos (ожидаемые)

- **Fotos** de lo que verá el comprador: manchas, baño, cocina, suelos, puertas
- Una vista de salón o pasillo si hay desgaste visible
- Sin fotos → visita

## Pendiente en summary (builders, после кода)

- `frontera=puesta-a-punto` → Derivar a puesta a punto o pintura
- `frontera=para-alquilar` → Derivar a reforma para alquilar
- `frontera=para-vivir` → no este criterio
- `objeciones=manchas-o-humedad` o `humedad=posible-filtracion` → visita; no tapar
- `banoCocina=hay-que-arreglarlos-para-la-visita` → oficios húmedos acotados
- `suelosCarpinteria=suelos-o-puertas-rotos` → partidas visibles
- `pintura=pintura-neutra-entra` → partida pintura
- Sin fotos → pedir fotos o visita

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
| ¿Preguntar precio o tasación? | No |
| Feedback Irina | После формы, не gate |
