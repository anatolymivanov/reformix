# Alcance — Quitar gotelé y alisar paredes

**Slug:** `quitar-gotele-alisar-paredes`  
**kind:** `product`  
**scopeId / productId:** `quitar-gotele-alisar-paredes`  
**Статус:** `live` (страница + CTA «siguiente paso» из заявки с `productId`)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/quitar-gotele-alisar-paredes`  
**Questions:** `approved` (2026-12-21, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

Product-опросник, не копия [`pintura-interior.md`](./pintura-interior.md). Leaf pintura остаётся для заявок с `/pintura-interior` и для pintar paredes ya lisas.

Спека страницы: [`../product-landings/specs/quitar-gotele-alisar-paredes.md`](../product-landings/specs/quitar-gotele-alisar-paredes.md).

## Цель опросника

Понять, остаётся ли работа **quitar gotelé y alisar** или уже solo pintar / obra de estancia; закрыть soporte, humedad, superficie y si la pintura de esas paredes entra — чтобы Irina решила visita vs presupuesto.

### Драйверы цены этого product (§3a)

1. Frontera: alisar gotelé vs solo pintar lisas vs reforma de estancia  
2. Estado del soporte: gotelé firme vs pintura que se suelta vs papel o alicatado  
3. Superficie: unas estancias vs vivienda; techos con gotelé o no  
4. Pintura de las paredes alisadas: entra o el cliente pinta después  
5. Humedad, manchas o yeso hueco  
6. Quién aporta la pintura  

**Frontera:**

- `frontera=solo-pintar-lisas` → leaf `pintura-interior`. Не auto-redirect v1.  
- `frontera=obra-estancia` → WA / leaf de estancia.  
- `puntoPartida=papel-o-alicatado` → no es este alisado; WA.  
- Leaf `instalacion-papel-pintado` — después del paramento liso, no este URL.

Не спрашивать здесь: color, estilo, carpintería de puertas como en leaf pintura, pintar techos si no tienen gotelé.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate (R1)

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared; нет multi-свалки «qué incluye»
- [x] Бюджет §4 ок (~11 body + 2 conditional; required 7; 1 free text)
- [x] Conditional: `pinturaQuien` solo si `pinturaParedes=si-en-este-alcance`; `medidaValor` solo si `medidaModo=m2-aprox`
- [x] Documentos: понятно, что помогает
- [x] Frontera leaf pintura / papel / obra de estancia — см. «Открытые»

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md), с product-контрактом:

1. Клиент пишет с `productId=quitar-gotele-alisar-paredes` (contact puede llevar `service=pintura-interior` como donor). Alcance de esta solicitud — product URL, no `/alcance-proyecto/pintura-interior`.
2. «Siguiente paso» только когда product **и** этот опросник `live`.
3. Submit → Telegram + Gmail admin (`Alcance proyecto — Quitar gotelé y alisar paredes — {Nombre}`). En notify: `productId` / `scopeId` + kind `product`.
4. Maps + `.vcf` при наличии адреса/телефона.
5. Клиенту confirmation mail **не** слать.
6. **Не** отвечать на mail alcance — только в исходном треде / WA.

Label: **Quitar gotelé y alisar paredes**.

CTA (черновик ES, после live):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de quitar el gotelé y alisar las paredes necesitamos unos datos.  
> Cuestionario: `…/alcance-proyecto/quitar-gotele-alisar-paredes`

## Шаги формы

Shared: Documentos + Contacto — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | El alisado | Frontera, soporte, superficie | required core |
| 2 | Pintura y estado | Pintura, humedad, medidas | required core |
| 3 | Documentos | shared | optional files |
| 4 | Contacto | shared | required |

### Paso 1 — El alisado

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `frontera` | ¿Qué quieres hacer con las paredes? | single **req** | `quitar-gotele-y-alisar` · `solo-pintar-lisas` (las paredes ya están lisas) · `obra-estancia` (suelos, instalaciones u otra obra) · `no-lo-se` | Separa este product vs leaf pintura vs reforma |
| `puntoPartida` | ¿Qué hay ahora en las paredes? | single **req** | `gotele-firme` · `gotele-sobre-pintura-suelta` · `papel-o-alicatado` · `no-lo-se` | Saneado extra vs alisado directo |
| `superficie` | ¿Qué paredes hay que alisar? | single **req** | `una-estancia` · `varias-estancias` · `vivienda-completa` · `no-lo-se` | FAQ «solo algunas»; m² / plazo |
| `techos` | ¿Los techos también tienen gotelé? | single **req** | `no-tocar` · `alisar-si-tienen-gotele` · `no-lo-se` | Partida de techo vs solo paredes |

### Paso 2 — Pintura y estado

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `pinturaParedes` | ¿La pintura de esas paredes entra en esta obra? | single **req** | `si-en-este-alcance` (Sí, entra en esta obra) · `no-solo-alisar` · `no-lo-se` | Composición de la oferta |
| `pinturaQuien` | ¿Quién aporta la pintura? | single опц. | `reformix` · `cliente` · `no-lo-se`. Visible si `pinturaParedes=si-en-este-alcance` | Compra vs solo mano de obra |
| `humedad` | ¿Hay manchas, humedad o yeso que suena a hueco? | single **req** | `sin-senales` · `manchas-o-yeso-hueco` · `no-lo-se` | Visita; no cerrar a ciegas |
| `medidaModo` | ¿Cómo conoces los metros de pared? | single **req** | `fotos` · `m2-aprox` · `medir-visita` | Triage vs visita |
| `medidaValor` | Metros cuadrados aproximados | text опц. | Si `medidaModo=m2-aprox` | Triage m² |
| `notas` | ¿Algo crítico (humedad, papel, comunidad, obra empezada, estancias ocupadas)? | text опц. ≤400 | | Sorpresas |

**Required body = 7.** Всего видимых полей ≈ 10 + conditionals. Внутри §4.

### Pre-R1 — что убрали / заменили (2026-12-21)

| Было | Проблема | Стало |
|------|----------|--------|
| `superficie=algunas-estancias` | Смешивало una и varias; FAQ лендинга различает | `una-estancia` · `varias-estancias` · `vivienda-completa` |
| `pinturaQuien` всегда видно | Бессмысленно, если pintura не входит | Conditional на `pinturaParedes=si-en-este-alcance` |

### Post-código — calidad en formulario (2026-12-21)

Si `frontera` no es este product ni `no-lo-se`, el resto del body se oculta: el cliente no rellena alisado cuando el pedido es solo pintar u obra de estancia. La opción de pintura dice «esta obra», no «alcance».

## Documentos (ожидаемые)

- **Fotos estado actual** (recomendado): pared con gotelé a contraluz + zona donde la pintura se suelta + manchas si hay + una vista de cada estancia
- Croquis o lista de estancias si no hay `m2-aprox`
- Ficha de pintura si `pinturaQuien=cliente`

## Pendiente en summary (builders, после кода)

- `frontera=solo-pintar-lisas` → leaf `pintura-interior`
- `frontera=obra-estancia` → WA / estancia
- `puntoPartida=papel-o-alicatado` → no cerrar como alisado
- `puntoPartida=gotele-sobre-pintura-suelta` → saneado en presupuesto
- `humedad=manchas-o-yeso-hueco` → visita
- `pinturaParedes=si-en-este-alcance` → partida pintura
- `techos=alisar-si-tienen-gotele` → partida techo
- Sin fotos + (`humedad=no-lo-se` o `puntoPartida=no-lo-se`) → pedir fotos en WA

## Каналы / код

Код `live`. CTA «siguiente paso» из заявки с `productId`:

| Канал | Helper / место |
|--------|----------------|
| Page | `app/alcance-proyecto/[slug]/page.tsx` (`noindex`; `#5` остаётся dedicated) |
| Form | `AlcanceProductForm` + config `lib/alcance-product/`; shared `alcance-form-ui` |
| Body/summary | config-driven builders; payload `kind: product` + `scopeId` |
| API | тот же `POST /api/alcance`; resolve slug → product; не live → 400 |
| Registry alcance | отдельная product-запись; leaf-матрица 28 не подменяется |
| CTA из заявки | только product `live` + этот опросник `live` |

## DoD

- [x] Этот файл заполнен (вопросы + ops)
- [x] Questions: approved (R1)
- [x] Страница `noindex` в коде
- [x] Submit → Telegram + Gmail (+ Maps/vCard)
- [ ] «Siguiente paso» из заявки с этим `productId`
- [ ] Нет confirmation mail клиенту
- [ ] Product page `live` в тот же выкат, что alcance live

## Открытые по этой услуге

| Вопрос | Заметка |
|--------|---------|
| R1 labels / опции | ✅ approved 2026-12-21; код опросника можно начинать |
| ¿Auto-handoff a pintura? | v1: нет; flag summary + Irina в WA |
| ¿Preguntar si las estancias están amuebladas? | Shared `habitada` + fotos; no duplicar |
| Feedback Irina | После формы на сайте, не gate |
