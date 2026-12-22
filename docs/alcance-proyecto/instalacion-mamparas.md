# Alcance — Instalación de mamparas

**Slug:** `instalacion-mamparas`  
**kind:** `product`  
**scopeId / productId:** `instalacion-mamparas`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/instalacion-mamparas`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия `#5`. Plato o bañera ya están. Si hay que sacar la bañera, es `#5`.

Спека страницы: [`../product-landings/specs/instalacion-mamparas.md`](../product-landings/specs/instalacion-mamparas.md).

## Цель опросника

Понять, остаётся ли работа **solo mampara** или уже cambio de bañera / reforma de baño; закрыть qué hay ahora, tipo de cristal, plomo de paredes и filtración.

### Драйверы цены этого product (§3a)

1. Frontera: solo mampara vs sacar bañera vs reforma de baño  
2. Base: plato, bañera, o hay que cambiarla  
3. Mampara actual: cortina, mampara vieja, nada  
4. Tipo: fijo, corredera, abatible, de bañera  
5. Paredes fuera de plomo; filtración por plato o junta  
6. Quién aporta la mampara; medida en visita  

**Frontera:**

- `puntoPartida=hay-que-sacar-banera` → `#5`.  
- `frontera=reforma-bano` → leaf `reformas-banos`.  
- Filtración por plato → no cerrar solo el cristal.  
- Не auto-redirect v1. No catálogo de modelos.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~11 body; required 8; 1 free text)
- [x] Documentos: понятно, что помогает
- [x] Frontera `#5` / baños — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=instalacion-mamparas`. Alcance — product URL, no `/alcance-proyecto/reformas-banos`.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Instalación de mamparas — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Instalación de mamparas**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de mampara necesitamos unos datos del hueco.  
> Cuestionario: `…/alcance-proyecto/instalacion-mamparas`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El hueco | Frontera, base, mampara actual, tipo | required core |
| 2 | Paredes y piezas | Plomo, filtración, materiales | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El hueco

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué entra en esta obra de baño? | single **req** | `solo-mampara` · `cambiar-banera-por-ducha` · `reforma-bano` · `no-lo-se` | Handoff vs este product |
| `puntoPartida` | ¿Qué hay ahora en la zona? | single **req** | `plato-instalado` · `banera-instalada` · `hay-que-sacar-banera` · `no-lo-se` | Mampara de ducha vs bañera vs `#5` |
| `mamparaActual` | ¿Qué hay ahora para cerrar el agua? | single **req** | `cortina` · `mampara-vieja` · `nada` · `no-lo-se` | Retirada |
| `tipoMampara` | ¿Qué mampara necesitas? | single **req** | `fijo` · `corredera` · `abatible` · `de-banera` · `no-lo-se`. Si `puntoPartida=plato-instalado`, ocultar `de-banera`; si `banera-instalada`, dejar `de-banera` como opción natural | Sistema y precio |

### Paso 2 — Paredes y piezas

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `paredes` | ¿Las paredes del hueco están a plomo? | single **req** | `parecen-rectas` · `fuera-de-plomo` · `no-lo-se` | Visita / mampara a medida |
| `filtracion` | ¿Hay filtración por el plato, la bañera o la junta del suelo? | single **req** | `sin-senales` · `filtracion` · `no-lo-se` | No cerrar solo el cristal |
| `materiales` | ¿Quién aporta la mampara? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Pedido a medida |
| `medidaModo` | ¿Cómo conoces el hueco? | single **req** | `fotos` · `medir-visita` | Cota fina en visita |
| `notas` | ¿Algo crítico (humedad, plato roto, comunidad, obra empezada)? | text опц. ≤400 | | Sorpresas |

**Required body = 8.** Всего ≈ 9. Внутри §4.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `de-banera` siempre visible | Con plato ya puesto esa opción confunde | Conditional según `puntoPartida` |
| Frontera + `hay-que-sacar-banera` | Parece дубль | Se deja: intención vs objeto; summary cruza ambos |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es solo mampara ni `no-lo-se`, se ocultan las preguntas de este cristal. Cambiar bañera por ducha o reforma de baño no rellenan tipo de mampara.

## Documentos (ожидаемые)

- **Fotos** (recomendado): hueco entero + plato o bañera + paredes laterales + mampara o cortina actual + junta / filtración si hay
- Ficha si `materiales=cliente|mixto`

## Pendiente en summary (builders, после кода)

- `frontera=cambiar-banera-por-ducha` или `puntoPartida=hay-que-sacar-banera` → `#5`
- `frontera=reforma-bano` → leaf baños
- `paredes=fuera-de-plomo` → visita
- `filtracion=filtracion` → no cerrar solo mampara
- Sin fotos → pedir fotos en WA

## Каналы / код

Код `live`. CTA «siguiente paso» из заявки с `productId`. Dynamic `app/alcance-proyecto/[slug]/page.tsx`; kind `product`.

## DoD

- [x] Этот файл заполнен (вопросы + ops)
- [x] Questions: approved (R1)
- [x] Страница `noindex` в коде
- [x] Submit → Telegram + Gmail
- [ ] «Siguiente paso» из заявки с этим `productId`
- [ ] Product page `live` в тот же выкат, что alcance live

## Открытые по этой услуге

| Вопрос | Заметка |
|--------|---------|
| R1 labels / опции | ✅ approved 2026-12-21; код опросника можно начинать |
| ¿Auto-handoff? | v1: нет |
| Feedback Irina | После формы, не gate |
