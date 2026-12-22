# Alcance — Armarios empotrados a medida

**Slug:** `instalacion-armarios-empotrados`  
**kind:** `product`  
**scopeId / productId:** `instalacion-armarios-empotrados`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/instalacion-armarios-empotrados`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия montaje ni carpintería. Kit ya comprado → leaf montaje. Vestidor con tabiques → reforma, no este URL.

Спека страницы: [`../product-landings/specs/instalacion-armarios-empotrados.md`](../product-landings/specs/instalacion-armarios-empotrados.md).

## Цель опросника

Понять, остаётся ли работа **armario a medida del hueco** или уже kit de tienda / carpintería completa / obra de habitación; закрыть hueco, frentes, interiores и humedad de la pared de fondo.

### Драйверы цены этого product (§3a)

1. Frontera: a medida vs kit ya comprado vs oficio carpintería vs reforma de dormitorio  
2. Cuántos huecos de armario  
3. Punto de partida: armario actual, hueco libre, rincón  
4. Frentes: abatibles vs correderos  
5. Interiores: baldas, barras, cajones  
6. Humedad o desplome de la pared de fondo; si hay que mover puerta o tabique  
7. Quién pide las piezas; cotas en visita  

**Frontera:**

- `frontera=kit-ya-comprado` → leaf `montaje-muebles-cocinas`.  
- `frontera=carpinteria-completa` → leaf `carpinteria`.  
- `frontera=reforma-habitacion` → leaf `reformas-habitaciones` / WA.  
- `obraHueco=hay-que-mover-puerta-o-tabique` → más que el armario; visita.  
- No prometer fábrica ni showroom.  
- Не auto-redirect v1.

Не спрашивать здесь: color / colección como brief de interiorismo.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~13 body + 1 conditional; required 9; 1 free text)
- [x] Conditional: `medidaValor` solo si `medidaModo=cm-aprox`
- [x] Documentos: понятно, что помогает
- [x] Frontera montaje / carpintería / habitación — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=instalacion-armarios-empotrados` (`service=carpinteria`). Alcance — product URL.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Armarios empotrados a medida — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Armarios empotrados a medida**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto del armario a medida necesitamos unos datos del hueco.  
> Cuestionario: `…/alcance-proyecto/instalacion-armarios-empotrados`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El armario | Frontera, cuántos, hueco, frentes, interiores | required core |
| 2 | Pared y piezas | Obra del hueco, humedad, materiales, medidas | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El armario

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué armario necesitas? | single **req** | `a-medida-del-hueco` · `kit-ya-comprado` · `carpinteria-completa` · `reforma-habitacion` (tabiques o distribución) · `no-lo-se` | Handoff vs este product |
| `cuantos` | ¿Cuántos huecos de armario hay que hacer? | single **req** | `1` · `2-3` · `4-o-mas` · `no-lo-se` | Volumen / plazo |
| `puntoPartida` | ¿Qué hay ahora en ese sitio? | single **req** | `armario-actual` · `hueco-libre` · `rincon-sin-armario` · `no-lo-se` | Desmontaje / obra de hueco |
| `frentes` | ¿Qué frentes quieres? | single **req** | `abatibles` · `correderos` · `no-lo-se` | Herrajes y fondo útil |
| `interiores` | ¿Qué interiores hacen falta? | single **req** | `baldas-y-barras` · `baldas-barras-y-cajones` · `no-lo-se` | Composición del pedido |

### Paso 2 — Pared y piezas

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `obraHueco` | ¿El hueco está listo o hay que mover puerta o tabique? | single **req** | `hueco-listo` · `hay-que-mover-puerta-o-tabique` · `no-lo-se` | Eligibility лендинга; más que el armario |
| `paredFondo` | ¿Cómo está la pared de fondo? | single **req** | `seca-y-firme` · `humedad-o-desplome` · `no-lo-se` | Visita; no montar sobre muro húmedo |
| `materiales` | ¿Quién pide las piezas a medida? | single **req** | `reformix` · `cliente-aporta-piezas` · `no-lo-se` | Pedido vs solo montaje |
| `medidaModo` | ¿Cómo conoces alto, ancho y fondo del hueco? | single **req** | `fotos` · `cm-aprox` · `medir-visita` | Cotas definitivas en visita casi siempre |
| `medidaValor` | Alto × ancho × fondo aproximados (cm) | text опц. | Si `medidaModo=cm-aprox` | Triage |
| `ascensor` | ¿Ascensor para subir frentes? | single опц. | `si` · `no` · `no-lo-se` | Logística |
| `notas` | ¿Algo crítico (humedad, comunidad, obra empezada, rincón irregular)? | text опц. ≤400 | | Sorpresas; la puerta/tabique ya va en `obraHueco` |

**Required body = 9.** Conditional `medidaValor`. Всего ≈ 12. Внутри §4.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| Нет числа шкафов | Один vs несколько dormitorios — разный тир | `cuantos` required |
| Нет eligibility hueco | Лендинг: mover puerta o tabique ya no es solo armario; `notas` это не закрывает | `obraHueco` required |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es armario a medida ni `no-lo-se`, se ocultan las preguntas de este hueco. Kit, carpintería completa o reforma de habitación no obligan a rellenar frentes e interiores.

## Documentos (ожидаемые)

- **Fotos** (recomendado): hueco entero + techo y laterales + pared de fondo + armario actual si hay + rodapié / suelo
- Croquis a mano si no hay `cm-aprox`
- Pedido o ficha si `materiales=cliente-aporta-piezas`

## Pendiente en summary (builders, после кода)

- `frontera` ≠ `a-medida-del-hueco` → handoff
- `obraHueco=hay-que-mover-puerta-o-tabique` → visita; no cerrar como solo armario
- `paredFondo=humedad-o-desplome` → visita
- `puntoPartida=armario-actual` → desmontaje
- `frentes=correderos` → fondo útil / herraje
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
