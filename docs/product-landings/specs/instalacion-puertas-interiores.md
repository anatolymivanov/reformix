# Product — Instalación de puertas interiores

**productId:** `instalacion-puertas-interiores` (immutable; = tracking)  
**slug:** `instalacion-puertas-interiores` → `https://www.reformix.barcelona/instalacion-puertas-interiores/`  
**scopeId:** `instalacion-puertas-interiores` → `/alcance-proyecto/instalacion-puertas-interiores/` (`noindex`)  
**# в смете:** `#10`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md).  
Validation: [`validation/instalacion-puertas-interiores.md`](../validation/instalacion-puertas-interiores.md) → **Separate** (2026-12-21).  
Registry не меняем.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Instalación de puertas interiores |
| Title | Instalación de puertas interiores en Barcelona y Vallès |
| Meta | Cambiamos o instalamos puertas de paso: hoja, marco y herrajes. El oficio de carpintería completo sigue en su página. Barcelona y Vallès. |
| Primary intent (1 фраза) | Cambiar o instalar puertas interiores |
| Не путать с | oficio carpintería completo → `/carpinteria`; armarios empotrados → `#12`; puerta de entrada de vivienda |

Hero (черновик): Medimos el hueco, retiramos la hoja vieja y colocamos marco, hoja y herrajes. Armarios, rodapiés sueltos y panelados son otro pedido.

Запрещено: vender el leaf entero; clonar testimonios del leaf carpintería.

## Scope страницы

Чем URL **не** является:

1. ≠ oficio `/carpinteria` (puertas + armarios + rodapiés + panelados).
2. ≠ armarios empotrados a medida (`#12`).
3. ≠ puerta blindada o de comunidad.

**Incluye:** medir huecos; retirar puertas viejas; premarco o marco; hoja abatible o corredera de interior; tapajuntas, manillas y cierre; ajuste al suelo nuevo si la cota cambió.

**No incluye:** fabricar a medida en taller propio; cambiar ventanas; pintar toda la casa.

**Eligibility / ограничения:**

- Hueco y muro en condiciones. Marco podrido o jamba irregular → visita.
- Corredera empotrada en tabique nuevo → puede necesitar pladur; si el pedido es el tabique, no es solo la puerta.
- Si el cliente busca armarios o todo el oficio → leaf o `#12`.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `single-service` |
| `primaryService?` | `carpinteria` |
| `relatedServices` | `carpinteria` |
| `relatedProducts` | `instalacion-armarios-empotrados` |
| `relatedGroups` / `primaryGroup` | — / — |

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** |
| Fallback evidence | oficio carpintería; process; presupuesto cerrado |

`reforma-basica-piso-ca-n-aurell-terrassa` incluye puertas dentro de una reforma de piso — no es alcance único de este product. No teaser.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | pisos con puertas hinchadas o que no cierran; cambio de suelo que deja holgura |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/carpinteria` — *¿Necesitas más carpintería que las puertas?* |
| Развилки (текст) | oficio carpintería; armarios `#12`. Sin href a products no `live` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=instalacion-puertas-interiores`; `service=carpinteria`; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |
| Leaf `/carpinteria` | пока product не открывается: leaf cierra el pedido. Cuando URL exista: *¿Solo las puertas de paso?* → este URL |

Шаблон: `ProductLandingTemplate`. Copy: `lib/product-landings/copy-instalacion-puertas-interiores.ts` (aún no cableado).

Воронка UI: Hero → Trust → About → pains → offer → fit → benefits → process 6 → FAQ → CTA. Sin testimonials ni teaser: 0 tagged.

## Чеклист страницы

- [x] Title / H1 / meta
- [x] Scope + границы
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ
- [x] Связи в UI
- [x] Evidence (0 tagged)
- [x] Без цен; без invented proyectos
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/instalacion-puertas-interiores.md`](../../alcance-proyecto/instalacion-puertas-interiores.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `instalacion-puertas-interiores`. `service` = `carpinteria`.
