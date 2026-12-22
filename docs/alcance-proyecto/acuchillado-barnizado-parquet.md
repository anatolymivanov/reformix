# Alcance — Acuchillado y barnizado de parquet

**Slug:** `acuchillado-barnizado-parquet`  
**kind:** `product`  
**scopeId / productId:** `acuchillado-barnizado-parquet`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/acuchillado-barnizado-parquet`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия `#8`. Aquí se recupera la madera que ya está; el laminado no entra en la máquina.

Спека страницы: [`../product-landings/specs/acuchillado-barnizado-parquet.md`](../product-landings/specs/acuchillado-barnizado-parquet.md).

## Цель опросника

Понять, остаётся ли работа **acuchillar madera** или уже suelo nuevo / vinilo; закрыть tipo de suelo, estado de lamas, humedad и rodapié — чтобы Irina решила visita vs presupuesto.

### Драйверы цены этого product (§3a)

1. Frontera: acuchillar madera vs instalar suelo nuevo vs vinilo  
2. Tipo: maciza, multicapa lijable, laminado (este último no se acuchilla)  
3. Estado: barniz gastado vs lamas sueltas vs podridas o muy finas  
4. Humedad / hinchazón  
5. Rodapié: se desmonta o se queda  
6. Metros y estancias; vivienda habitada en shared  

**Frontera:**

- `tipoSuelo=laminado` или `frontera=suelo-nuevo` → `#8`.  
- `frontera=vinilo` → `#9`.  
- Lamas podridas o muy finas → no prometer acuchillado; visita.  
- Не auto-redirect v1.

Не спрашивать здесь: tono / brillo como brief de color. El tipo de acabado (barniz vs aceite) sí: cambia manos y secado.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки
- [x] Бюджет §4 ок (~11 body + 1 conditional; required 8; 1 free text)
- [x] Conditional: `medidaValor` solo si `medidaModo=m2-aprox`
- [x] Documentos: понятно, что помогает
- [x] Frontera `#8` / `#9` — см. «Открытые»

## Uso ops

1. Клиент пишет с `productId=acuchillado-barnizado-parquet`. Alcance — product URL.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Acuchillado y barnizado de parquet — {Nombre}`).
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Acuchillado y barnizado de parquet**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de acuchillado necesitamos unos datos de la madera.  
> Cuestionario: `…/alcance-proyecto/acuchillado-barnizado-parquet`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | La madera | Frontera, tipo, estado, humedad | required core |
| 2 | Remates y metros | Rodapié, acabado, estancias, metros | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — La madera

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué quieres hacer con el suelo? | single **req** | `acuchillar-la-madera` · `poner-suelo-nuevo` · `vinilo` · `no-lo-se` | Handoff vs este product |
| `tipoSuelo` | ¿Qué suelo hay ahora? | single **req** | `madera-maciza` · `multicapa-lijable` · `laminado` · `no-lo-se` | Eligibility: laminado no se lija |
| `estadoLamas` | ¿Cómo están las lamas? | single **req** | `barniz-gastado` · `lamas-sueltas` · `podridas-o-muy-finas` · `no-lo-se` | Reparación vs sustituir |
| `humedad` | ¿Hay hinchazón, manchas de agua o lamas levantadas? | single **req** | `sin-senales` · `hinchazon-o-agua` · `no-lo-se` | Visita; no lijar madera mojada |

### Paso 2 — Remates y metros

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `rodapie` | ¿Hay que desmontar el rodapié para lijar? | single **req** | `desmontar-y-volver-a-poner` · `se-queda` · `no-lo-se` | Partida de carpintería |
| `acabado` | ¿Qué acabado buscas después del lijado? | single **req** | `barniz` · `aceite` · `no-lo-se` | Manos y plazo de secado; tono no se pregunta |
| `estancias` | ¿En cuántas estancias hay que acuchillar? | single **req** | `una` · `varias` · `vivienda-completa` · `no-lo-se` | Polvo, fases, plazo |
| `medidaModo` | ¿Cómo conoces los metros? | single **req** | `fotos` · `m2-aprox` · `medir-visita` | Triage |
| `medidaValor` | Metros cuadrados aproximados | text опц. | Si `medidaModo=m2-aprox` | Triage m² |
| `notas` | ¿Algo crítico (humedad, comunidad, muebles que no se pueden mover)? | text опц. ≤400 | | Sorpresas |

**Required body = 8.** Всего ≈ 10 + conditional. Внутри §4.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| Спека: «acabado на visita», поле required | Противоречие | Acabado = barniz vs aceite (срок сушки); тон не спрашиваем |
| `aceite-u-otro` | `otro` пустой | `aceite` |
| Нет estancias | Пыль и фазы: una vs vivienda | `estancias` required |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es acuchillar ni `no-lo-se`, se ocultan las preguntas de esta madera. Poner suelo nuevo o vinilo no obliga a describir lamas y acabado.

## Documentos (ожидаемые)

- **Fotos** (recomendado): suelo a ras + junta entre lamas + rodapié + zona hinchada o gastada
- Croquis de estancias si no hay `m2-aprox`

## Pendiente en summary (builders, после кода)

- `tipoSuelo=laminado` → no acuchillar; `#8` / WA
- `frontera` ≠ `acuchillar-la-madera` → handoff
- `estadoLamas=podridas-o-muy-finas` → visita; no prometer lijado
- `humedad=hinchazon-o-agua` → visita
- `rodapie=desmontar-y-volver-a-poner` → partida rodapié
- `estancias=vivienda-completa` → fases / polvo en reply
- `acabado=aceite` → plazo de secado distinto al barniz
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
