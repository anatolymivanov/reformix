# Alcance — Cambiar la encimera de la cocina

**Slug:** `instalacion-encimeras`  
**kind:** `product`  
**scopeId / productId:** `instalacion-encimeras`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/instalacion-encimeras`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия `#7` ni leaf cocinas. Aquí los muebles se quedan; no hay taller de piedra propio.

Спека страницы: [`../product-landings/specs/instalacion-encimeras.md`](../product-landings/specs/instalacion-encimeras.md).

## Цель опросника

Понять, остаётся ли работа **solo encimera** или уже frentes / reforma / mover fregadero; закрыть material, huecos de fregadero y placa, estado de bajos и кто aporta la losa.

### Драйверы цены этого product (§3a)

1. Frontera: solo encimera vs renovar frentes vs reforma vs mover fregadero  
2. Material aproximado: laminada, compacto, piedra/cuarzo — cambia corte y peso  
3. Fregadero y placa: se quedan, se cambia uno, o se cambian los dos  
4. Copete / frente de pared  
5. Bajos capaces de sostener la losa  
6. Quién aporta la encimera; medidas en visita  

**Frontera:**

- `frontera=tambien-frentes` → `#7`.  
- `frontera=reforma-cocina` → leaf `reformas-cocinas`.  
- `fregadero=mover-de-sitio` → no es solo encimera; leaf cocinas / WA.  
- Bajos podridos → visita; puede pasar a `#7`.  
- Не auto-redirect v1. No vender showroom ni waterjet propio.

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
- [x] Frontera `#7` / cocinas — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=instalacion-encimeras`. Alcance — product URL.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Cambiar la encimera de la cocina — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Cambiar la encimera de la cocina**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de encimera necesitamos unos datos de la cocina.  
> Cuestionario: `…/alcance-proyecto/instalacion-encimeras`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | La encimera | Frontera, material, huecos, copete | required core |
| 2 | Muebles y piezas | Bajos, fregadero, materiales | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — La encimera

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué hay que cambiar en la cocina? | single **req** | `solo-encimera` · `tambien-frentes` · `reforma-cocina` · `no-lo-se` | Handoff vs este product |
| `material` | ¿Qué tipo de encimera buscas? | single **req** | `laminada` · `compacto` · `piedra-o-cuarzo` · `no-lo-se` | Corte, peso, plazo del proveedor |
| `huecos` | ¿Qué pasa con fregadero y placa? | single **req** | `se-quedan` · `cambiar-fregadero` · `cambiar-placa` · `cambiar-fregadero-y-placa` · `no-lo-se` | FAQ fregadero/placa; huecos y sellado |
| `copete` | ¿El copete o el frente de pared entra? | single **req** | `incluir` · `no-tocar` · `no-lo-se` | Remate |

### Paso 2 — Muebles y piezas

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `estadoBajos` | ¿Los muebles bajos aguantan la encimera nueva? | single **req** | `sanos` · `hinchados-o-podridos` · `no-lo-se` | Visita / posible `#7` |
| `fregadero` | ¿El fregadero se queda en el mismo sitio o hay que mover las tomas? | single **req** | `mismo-sitio` · `mover-de-sitio` · `no-lo-se` | Frontera fontanería / reforma; no es el mismo dato que cambiar el fregadero |
| `materiales` | ¿Quién aporta la encimera? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Pedido al proveedor |
| `medidaModo` | ¿Cómo conoces las medidas de la encimera? | single **req** | `fotos` · `medir-visita` | La cota fina es en cocina |
| `ascensor` | ¿Ascensor para subir la encimera? | single опц. | `si` · `no` · `no-lo-se` | Logística; piedra/cuarzo pesa |
| `notas` | ¿Algo crítico (humedad, gas, comunidad, obra empezada)? | text опц. ≤400 | | Sorpresas |

**Required body = 8.** Всего ≈ 10. Внутри §4.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `huecos` sin `cambiar-placa` | FAQ: fregadero y placa; se podía cambiar solo la placa | Cuatro acciones + `no-lo-se` |
| Sin ascensor | Encimera de piedra es carga; en `#7` ya había | `ascensor` optional |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es solo encimera ni `no-lo-se`, se ocultan las preguntas de esta encimera. El fregadero pregunta si hay que mover las tomas, no solo si se cambia la pieza.

## Documentos (ожидаемые)

- **Fotos** (recomendado): encimera entera + fregadero y placa + bajos / apoyo + copete
- Ficha de material si `materiales=cliente|mixto`

## Pendiente en summary (builders, после кода)

- `frontera=tambien-frentes` → `#7`
- `frontera=reforma-cocina` или `fregadero=mover-de-sitio` → leaf cocinas / WA
- `estadoBajos=hinchados-o-podridos` → visita
- `material=piedra-o-cuarzo` → plazo de proveedor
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
