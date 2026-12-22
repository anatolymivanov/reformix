# Product — Adaptar la vivienda: baño, ducha y recorridos seguros

**productId:** `adaptacion-viviendas-accesibilidad` (immutable; = tracking)  
**slug:** `adaptacion-viviendas-accesibilidad` → `https://www.reformix.barcelona/adaptacion-viviendas-accesibilidad/`  
**scopeId:** `adaptacion-viviendas-accesibilidad` → `/alcance-proyecto/adaptacion-viviendas-accesibilidad/` (`noindex`)  
**# в смете:** `#29`  
**Тип:** `situacion`  
**Статус registry:** `live` (`index`; меню / хабы / sitemap)

Канон: [`PLAN.md`](../PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/adaptacion-viviendas-accesibilidad.md`](../validation/adaptacion-viviendas-accesibilidad.md) → **Refine** (2026-12-21).  
Машиночитаемые ids/связи/geo — **source of truth в registry**.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | Adaptar la vivienda: baño, ducha y recorridos seguros |
| Title | Adaptar vivienda: baño y recorridos en Barcelona |
| Meta | Adaptamos baño, ducha, barras y recorridos para un uso más seguro en casa. Obra de vivienda en Barcelona y Vallès. |
| Primary intent (1 фраза) | Adaptar vivienda: baño, ducha y recorridos seguros |
| Не путать с | cambio de bañera por ducha como único trabajo → `#5`; reforma de baño estética → `/reformas-banos`; programas públicos / ayudas |

Hero (черновик): Dejamos el baño más usable, colocamos barras donde hacen falta y despejamos el paso. Obra en casa para mayores y para movilidad reducida.

Запрещено в title / H1 / FAQ / trust: *ayuda concedida*, *subvención*, *tramitamos la ayuda*; *terapia ocupacional*; *product médico*; *instaladora autorizada*; precios; *en 24h*. `#5` — частный случай (solo bañera→ducha), не весь этот product.

## Scope страницы

Чем URL **не** является:

1. ≠ solo cambiar bañera por ducha (`#5`): aquí entran barras, anchos de paso, cocina usable y el recorrido.
2. ≠ reforma de baño por estética de `/reformas-banos`.
3. ≠ servicio de serveis socials, valoración médica u oficina de ayudas. Reformix hace **obra**.

**Incluye (según el caso):** ducha usable (plato o acceso más fácil); barras y asideros; ajuste de puertas o anchos que cortan el paso; baño más seguro; cocina usable (altura, alcance, paso) cuando entra en el encargo; albañilería y carpintería de esos puntos.

**No incluye por defecto:** valoración de dependencia; trámite o promesa de ayuda pública; silla, grúa u ortopedia; redistribución integral de la vivienda; plazo SLA.

**Eligibility / ограничения:**

- Hace falta visita: anchos, desagüe, muros para anclar barras y el recorrido real de la casa.
- Si el único encargo es sacar la bañera y poner plato → el trabajo es `#5`, no este product.
- Si hay que rehacer el baño entero por acabados, sin criterio de uso seguro → `/reformas-banos`.
- Barras sobre tabique débil o baño con humedad → visita; no anclar a ciegas.
- Comunidad: obra interior suele ir por comunicación; no prometemos un régimen concreto sin croquis.
- Normativa de accesibilidad de edificio / itinerario comunitario: solo si la obra lo toca; no abrir un bloque jurídico.

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | `multi-service` |
| `primaryService?` | `reformas-banos` |
| `relatedServices` | `reformas-banos`, `albanileria`, `carpinteria` |
| `relatedProducts` | `cambio-banera-por-ducha` |
| `relatedGroups` / `primaryGroup` | `bano` / `bano` |

На странице блок «Oficios que intervienen» берёт labels из этих leaf. Не добавлять `electricidad` «на всякий случай».

## Proof

Preflight `#29` / group `bano` · 2026-12-21.

| Поле | Значение |
|------|----------|
| `projectTags` | `[]` en registry; no hay tag de este product |
| Tagged proyectos сейчас | **0** (teaser запрещён) |
| Fallback evidence | oficios из `relatedServices`; process + alcance cerrado; presupuesto cerrado y garantía por escrito (формулировки как на `/reformas-banos`) |

Банк: 13 published. Не тегировать:

| Proyecto | Почему не `#29` |
|----------|-----------------|
| `reforma-bano-economica-creu-de-barbera-sabadell` | reforma de baño por acabados, no adaptación de vivienda |
| `reforma-bano-economica-vallcarca-barcelona` | demolición y sanitarios; sin barras ni recorridos |
| `reforma-integral-piso-vilanova-i-la-geltru` | piso integral |
| `reforma-basica-piso-ca-n-aurell-terrassa` | piso: baño + cocina + suelos, sin criterio de accesibilidad |

UI: не рендерить «Nuestros proyectos» / пустую галерею. Teaser только когда ≥2 ficha con adaptación (ducha usable, barras, recorridos), не baño estético.

Credentials в registry: `[]`. Не публиковать дипломы / *instaladora autorizada* / *carnet*.

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` сейчас | `all` — подтверждено 2026-12-21: тот же контур, что leaf (Barcelona y Vallès Occidental). Registry `live` |
| `featuredZones` | house-heavy city-slug (17 городов; блок только `live`, превью `next dev`) |
| Relevant-контекст | pisos con bañera alta; baño estrecho; un solo aseo; personas mayores en casa. Sin páginas `/zonas/{city}/adaptacion-viviendas-accesibilidad` |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | Только JSON-LD `Inicio → Soluciones → Según tu situación → H1`. Визуальных крошек над Hero нет. |
| Ссылка «вверх» | `/reformas-banos` — *¿Reformáis el baño entero?* |
| Развилки (текст + ссылка, если цель `live`) | `#5` *Si solo cambias la bañera por ducha* — текст границы без URL, пока `#5` no esté `live` en prod |
| Меню / хаб-сетка | только после `live` |
| Contact | `productId=adaptacion-viviendas-accesibilidad`; `service=reformas-banos`; `relatedServices[]` из registry — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId`. CTA из заявки product → этот опросник. Опросник `live`, Questions `approved` |
| Leaf `/reformas-banos` | пока product не открывается: leaf закрывает baño. Cuando URL рендерится: pregunta de adaptación → este URL |

Шаблон: `ProductLandingTemplate`. Без секции `Áreas de Servicio`.

Воронка UI:

1. Hero: adaptar baño, ducha y recorridos + CTA + ссылка на baño entero
2. Trust: ducha usable, barras ancladas, recorrido revisado, presupuesto cerrado
3. About Reformix desde Sabadell
4. Боли: borde alto, falta de apoyo, puertas estrechas, cocina difícil de usar
5. Оффер: baño y ducha, barras y apoyos, pasos y carpintería
6. Fit: adaptación de vivienda vs solo bañera→ducha vs baño por estética
7. Beneficios для посетителя
8. Proceso в 6 шагов
9. FAQ своего scope
10. CTA закрытия

Без testimonials и без teaser: 0 tagged. FAQ может быть 6. Sin *ayuda concedida*.

Copy: `lib/product-landings/copy-adaptacion-viviendas-accesibilidad.ts`. Primary CTA: *Pide Presupuesto Ahora*. Botón CTA: *Solicita tu Presupuesto Gratuito*. Secondary solo a URL leaf/category live.

## Чеклист страницы

- [x] Уникальные title / H1 / meta (черновик в этой спеке; H1 = Refine)
- [x] Scope + границы (кратко)
- [x] Eligibility
- [x] Process + deliverables
- [x] FAQ своего scope (5–6)
- [x] Связи в UI (описаны; wiring copy / rutas — fuera de este paquete)
- [x] Evidence по proof-правилу (fallback; 0 tagged)
- [x] Без цен; без invented proyectos; sin ayuda concedida
- [x] Страница в коде, `index` после `live`
- [x] `availableZones` ≠ `unconfigured` (`all`, 2026-12-21)
- [x] Alcance live + Questions approved

## Alcance

Вопросы: [`docs/alcance-proyecto/adaptacion-viviendas-accesibilidad.md`](../../alcance-proyecto/adaptacion-viviendas-accesibilidad.md).  
**Questions:** `approved` (2026-12-21, Anatoly / R1). Опросник `live`, CTA из заявки product.

## Tracking

`tracking.productId` = `adaptacion-viviendas-accesibilidad`. Contact / alcance / GA4 несут `productId`; `service` остаётся scalar `reformas-banos`.
