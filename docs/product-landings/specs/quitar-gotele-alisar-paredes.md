# Product — Quitar gotelé y alisar paredes

**productId:** `quitar-gotele-alisar-paredes` (immutable; = tracking)  
**slug:** `quitar-gotele-alisar-paredes` → `https://www.reformix.barcelona/quitar-gotele-alisar-paredes/`  
**scopeId:** `quitar-gotele-alisar-paredes` → `/alcance-proyecto/quitar-gotele-alisar-paredes/` (`noindex`)  
**# в смете:** `#6`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/quitar-gotele-alisar-paredes.md`](../validation/quitar-gotele-alisar-paredes.md) → **Separate** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**. Этот пакет пишет спеку и copy; registry не меняем.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Quitar gotelé y alisar paredes |
| Title | Quitar gotelé y alisar paredes en Barcelona y Vallès |
| Meta | Quitamos el gotelé y alisamos las paredes para dejar un paramento liso. La pintura entra si la pides. Barcelona y Vallès. |
| Primary intent (1 фраза) | Quitar gotelé y alisar paredes |
| Не путать с | pintura como acabado principal → `/pintura-interior`; empapelado sobre pladur liso; alisar un techo |

Hero (черновик): Retiramos el relieve, tapamos las irregularidades y dejamos el paramento listo para pintar o empapelar. La pintura puede ir en el mismo presupuesto; el oficio de pintar la casa entera sigue en el leaf.

Запрещено в title / H1 / FAQ / trust: *en 24h*, *obra exprés*, обещать pintura de toda la vivienda como оффер этой страницы.

## Scope страницы

Чем URL **не** является:

1. ≠ servicio de pintura interior de `/pintura-interior` (color, techos, acabado como trabajo principal).
2. ≠ instalar papel pintado.
3. ≠ reforma integral de estancia (suelos, instalaciones, carpintería).

**Incluye (según el caso):** proteger muebles y suelos; retirar o raspar el gotelé; masilla y lijado; imprimación del paramento alisado; pintura de esas paredes si entra en el alcance.

**No incluye por defecto:** pintar techos y el resto de la casa si no se alisa; quitar papel o alicatado salvo que lo pidas; plazo SLA; precio cerrado a ciegas por foto si hay humedad o soporte suelto.

**Eligibility / ограничения:**

- Hace falta ver el soporte: gotelé sobre yeso sano se alisa; gotelé sobre pintura que se desprende hay que sanear antes.
- Humedad, manchas o yeso hueco → visita; no cerrar precio sin ver el paramento.
- Si el pedido es solo pintar paredes ya lisas → `/pintura-interior`.
- Comunidad: trabajo interior; no prometemos un régimen concreto.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `single-service` |
| `primaryService?` | `pintura-interior` |
| `relatedServices` | `pintura-interior` |
| `relatedProducts` | — |
| `relatedGroups` / `primaryGroup` | — / — |

На странице блок oficios берёт el label de `pintura-interior`. Не добавлять otros leaf «на всякий случай».

## Proof

Preflight `#6` · 2026-12-21. Banco: 13 published. Registry `projectTags`: `[]`.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` (в registry; este paquete no los cambia) |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficio `pintura-interior`; process + alcance cerrado; presupuesto cerrado y garantía por escrito |

Не тегировать:

| Proyecto | Почему не `#6` |
|----------|----------------|
| `papel-pintado-piso-sant-gervasi-barcelona` | empapelado sobre pladur, no retirada de gotelé |
| `reforma-basica-piso-ca-n-aurell-terrassa` | reforma de piso: pintura entre otras partidas |
| `reforma-integral-piso-vilanova-i-la-geltru` | piso integral |

UI: не рендерить «Nuestros proyectos» / пустую галерею. Teaser только когда ≥2 ficha con este tag y alcance de quitar gotelé.

Credentials в registry: `[]`.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | все city-slug покрытия (акцент city-hub; блок только `live`, превью `next dev`) |
| Relevant-контекст | pisos de los 80–90 con gotelé; paredes que se quieren lisas antes de entrar o de alquilar. Sin páginas `/zonas/{city}/quitar-gotele-alisar-paredes` |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/pintura-interior` — *¿Solo quieres pintar?* |
| Развилки (текст) | pintura como acabado principal → leaf; empapelado → otro trabajo. Sin href a products no `live` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=quitar-gotele-alisar-paredes`; `service=pintura-interior`; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |
| Leaf `/pintura-interior` | пока product не открывается: leaf cierra el pedido. Cuando URL exista: *¿Hay gotelé?* → este URL |

Шаблон: `ProductLandingTemplate`. Без секции `Áreas de Servicio`. Copy: `lib/product-landings/copy-quitar-gotele-alisar-paredes.ts` (aún no cableado en `product-copy.ts`).

Воронка UI:

1. Hero: quitar relieve + CTA + enlace a pintura
2. Trust: soporte visto, protección, plazo según m², precio cerrado
3. About Reformix
4. Боли: relieve, polvo, pintura que no cubre, no querer pintar encima
5. Оффер: retirada, alisado, imprimación y pintura opcional
6. Fit: este product vs solo pintar vs obra de estancia
7. Beneficios
8. Proceso в 6 шагов
9. FAQ: pintura, polvo, humedad, plazo, comunidad, habitaciones ocupadas
10. CTA закрытия

Без testimonials и без teaser: 0 tagged.

## Чеклист страницы

- [x] Уникальные title / H1 / meta (черновик в этой спеке и в copy)
- [x] Scope + границы (кратко)
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope (5–6)
- [x] Связи в UI (описаны; cableado позже)
- [x] Evidence по proof-правилу (fallback; 0 tagged)
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/quitar-gotele-alisar-paredes.md`](../../alcance-proyecto/quitar-gotele-alisar-paredes.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `quitar-gotele-alisar-paredes`. Contact / alcance / GA4 несут `productId`; `service` остаётся scalar `pintura-interior`.
