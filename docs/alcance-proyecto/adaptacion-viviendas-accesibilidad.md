# Alcance — Adaptar la vivienda: baño, ducha y recorridos seguros

**Slug:** `adaptacion-viviendas-accesibilidad`  
**kind:** `product`  
**scopeId / productId:** `adaptacion-viviendas-accesibilidad`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/adaptacion-viviendas-accesibilidad`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`cambio-banera-por-ducha.md`](./cambio-banera-por-ducha.md) и не [`reformas-banos.md`](./reformas-banos.md). El criterio es **uso seguro**: ducha, barras, recorrido y, si entra, cocina usable.

Спека страницы: [`../product-landings/specs/adaptacion-viviendas-accesibilidad.md`](../product-landings/specs/adaptacion-viviendas-accesibilidad.md).

## Цель опросника

Понять, остаётся ли работа **adaptar baño, ducha y recorridos**, или уже solo bañera→ducha / baño por acabados; закрыть barras, anchos, único baño y cocina.

### Драйверы цены этого product (§3a)

1. Frontera: adaptar vivienda vs solo bañera por ducha vs baño por estética  
2. Punto de partida: bañera vs plato  
3. Barras: hay que poner, ya hay, o no entran  
4. Recorrido: puertas o pasos estrechos  
5. Si entra cocina usable  
6. Único baño y humedad del soporte para anclar  

**Frontera:**

- `frontera=solo-banera-por-ducha` → `#5`.  
- `frontera=bano-por-acabados` → leaf `reformas-banos`.  
- Barras / cocina / recorrido en notas de `#5` pueden llegar aquí; este URL no se reduce a sacar la bañera.  
- No preguntar ayudas, subvención ni valoración médica.  
- No auto-redirect v1. Visita casi siempre: anchos y muros para anclar.

Не спрашивать здесь: desagüe y alicatado de zona como en `#5`, sanitarios de baño entero, silla o grúa, trámite de dependencia.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~9 body + 1 conditional; required 8; 1 free text)
- [x] Conditional: `anclaje` solo si `barras=hay-que-poner-barras`
- [x] Handoff: si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta
- [x] Documentos: понятно, что помогает
- [x] Frontera `#5` / leaf baños — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=adaptacion-viviendas-accesibilidad` (`service=reformas-banos` como donor posible). Alcance — este product URL.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Adaptar la vivienda: baño, ducha y recorridos seguros — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Adaptar la vivienda: baño, ducha y recorridos seguros**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para adaptar el baño y los recorridos necesitamos unos datos y fotos del baño, la ducha y los pasos.  
> Cuestionario: `…/alcance-proyecto/adaptacion-viviendas-accesibilidad`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El uso | Frontera, ducha, barras, recorrido | required core |
| 2 | Casa | Cocina, único baño, humedad, visita | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El uso

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué hay que adaptar en casa? | single **req** | `adaptar-bano-y-recorridos` (ducha, apoyos y paso) · `solo-banera-por-ducha` · `bano-por-acabados` (reformar el baño por estética) · `no-lo-se` | Handoff vs `#5` vs leaf baños |
| `puntoPartida` | ¿Qué hay ahora en la zona de ducha? | single **req** | `banera` · `plato` · `no-lo-se` | Si hay que sacar bañera o ya hay plato |
| `barras` | ¿Hacen falta barras o asideros? | single **req** | `hay-que-poner-barras` · `ya-hay-barras` · `solo-ducha-sin-barras` · `no-lo-se` | Anclaje y visita de muro; no si/no vacío |
| `recorrido` | ¿Qué pasa con las puertas y los pasos? | single **req** | `hay-que-ensanchar-o-cambiar-puertas` · `hay-que-abrir-el-paso` · `el-paso-esta-bien` · `no-lo-se` | FAQ casa vs solo baño; acción, no «¿hay puertas?». Escalón o paso estrecho no se pierde si las puertas están bien |

### Paso 2 — Casa

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `cocina` | ¿La cocina también tiene que quedar usable? | single **req** | `entra-cocina-usable` · `solo-bano-y-paso` · `no-lo-se` | Oficios extra; no asumir reforma de cocina |
| `usoBano` | ¿Hay otro aseo en casa? | single **req** | `hay-otro-aseo` · `es-el-unico-bano` · `no-lo-se` | FAQ uso durante la obra |
| `humedad` | ¿Hay humedad en el baño o en el paso? | single **req** | `sin-senales` · `hay-humedad` · `no-lo-se` | Visita; no cerrar obra húmeda |
| `anclaje` | ¿El muro para las barras parece firme? | single **req** si visible | `muro-que-aguanta` · `tabique-debil` · `no-lo-se`. Visible si `barras=hay-que-poner-barras` | FAQ: no anclar en cualquier pared |
| `medidaModo` | ¿Cómo podemos ver el baño y los pasos? | single **req** | `fotos` · `medir-visita` | Anchos y recorrido piden visita si las fotos no bastan |
| `notas` | ¿Algo crítico (silla, ayuda en trámite, comunidad, baño ocupado)? | text опц. ≤400 | | Sorpresas; no abrir trámite de ayudas |

**Required body = 8** si hay que poner barras (`anclaje` visible); **7** si no. Handoff: solo `frontera`.

Handoff en código: si `frontera` no es `adaptar-bano-y-recorridos` ni `no-lo-se`, ocultar el resto del body.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `recorrido` «¿Hay puertas…?» | Casi si/no | Acción: ensanchar/cambiar vs el paso está bien |
| `humedad` mezclaba humedad y tabique | Dos riesgos distintos | `humedad` aparte; `anclaje` solo si hay que poner barras |

### Post-código — calidad en formulario (2026-12-21)

Handoff oculta el body. `recorrido` cubre también escalón o paso estrecho. `anclaje` separa tabique débil de «no lo sé».

## Documentos (ожидаемые)

- **Fotos** del baño, la zona de ducha, las puertas y los pasos
- Si hay, barras actuales y cocina si entra en el encargo
- Sin fotos → visita

## Pendiente en summary (builders, после кода)

- `frontera=solo-banera-por-ducha` → Derivar a cambio de bañera por ducha
- `frontera=bano-por-acabados` → Derivar a reformas de baños
- `barras=hay-que-poner-barras` o `anclaje=tabique-debil` → visita de anclaje
- `humedad=hay-humedad` → visita; no anclar ni cerrar encima
- `recorrido=hay-que-ensanchar-o-cambiar-puertas` o `hay-que-abrir-el-paso` → partida de carpintería / anchos
- `cocina=entra-cocina-usable` → valorar cocina usable, no reforma estética
- `usoBano=es-el-unico-bano` → calendario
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
| ¿Auto-handoff? | v1: нет; flag + WA |
| ¿Preguntar ayudas? | No. Reformix hace obra |
| Feedback Irina | После формы, не gate |
