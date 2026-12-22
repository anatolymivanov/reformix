# Product — Instalación de mamparas

**productId:** `instalacion-mamparas` (immutable; = tracking)  
**slug:** `instalacion-mamparas` → `https://www.reformix.barcelona/instalacion-mamparas/`  
**scopeId:** `instalacion-mamparas` → `/alcance-proyecto/instalacion-mamparas/` (`noindex`)  
**# в смете:** `#15`  
**Тип:** `actuacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md).  
Validation: [`validation/instalacion-mamparas.md`](../validation/instalacion-mamparas.md) → **Separate** (2026-12-21).  
Registry не меняем.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Instalación de mamparas |
| Title | Instalación de mamparas en Barcelona y Vallès |
| Meta | Instalamos la mampara cuando la ducha o la bañera ya están. Medimos el hueco, colocamos el cristal y sellamos. Barcelona y Vallès. |
| Primary intent (1 фраза) | Instalar mampara cuando ducha o bañera ya están |
| Не путать с | cambio de bañera por ducha → `#5`; reforma de baño → `/reformas-banos`; tienda de modelos |

Hero (черновик): El plato o la bañera se quedan. Medimos paredes, colocamos la mampara y sellamos para que el agua no salga al resto del baño.

Запрещено: catálogo de 1000 modelos; clonar `#5`; 24h.

## Scope страницы

Чем URL **не** является:

1. ≠ cambio de bañera por ducha (`#5`).
2. ≠ reforma de baño (`/reformas-banos`).
3. ≠ cristalería / tienda de mamparas.

**Incluye:** medir; retirar mampara o cortina vieja; colocar mampara de ducha o de bañera; perfiles y sellado.

**No incluye:** cambiar plato o bañera; alicatar; mover grifería salvo ajuste menor si entra.

**Eligibility / ограничения:**

- Plato o bañera ya instalados y nivelados. Si hay que sacar la bañera → `#5`.
- Paredes fuera de plomo → visita.
- Filtración por plato o junta de suelo → no cerrar solo el cristal.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `single-service` |
| `primaryService?` | `reformas-banos` |
| `relatedServices` | `reformas-banos` |
| `relatedProducts` | `cambio-banera-por-ducha` |
| `relatedGroups` / `primaryGroup` | `bano` / `bano` |

Нет leaf cristalería. Oficios на странице: `reformas-banos`.

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` |
| Tagged proyectos сейчас | **0** |
| Fallback evidence | oficio baños; process; presupuesto cerrado |

Mampara aparece dentro de reformas de baño published (Vallcarca, Creu de Barberà): no es alcance único. No teaser.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | `[]` — без акцента на city-hub; `availableZones` = `all` |
| Relevant-контекст | duchas con cortina; mamparas que no cierran; bañeras con cristal vencido |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Trabajos específicos → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/reformas-banos` — *¿Hay que reformar el baño?* |
| Развилки (текст) | sacar la bañera → `#5`; reforma de baño leaf. Sin href a products no `live` |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=instalacion-mamparas`; `service=reformas-banos`; `relatedServices[]` — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. Este paquete no escribe el cuestionario |

Шаблон: `ProductLandingTemplate`. Copy: `lib/product-landings/copy-instalacion-mamparas.ts` (aún no cableado).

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

Вопросы: [`docs/alcance-proyecto/instalacion-mamparas.md`](../../alcance-proyecto/instalacion-mamparas.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `instalacion-mamparas`. `service` = `reformas-banos`.
