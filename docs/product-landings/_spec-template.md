# Product — {Label}

<!-- Скопировать в `specs/{productId}.md`. Удалить комментарии HTML перед `live`. -->

**productId:** `{productId}` (immutable; = tracking)  
**slug:** `{slug}` → `https://www.reformix.barcelona/{slug}/`  
**scopeId:** `{scopeId}` (default = productId) → `/alcance-proyecto/{slug}/` (`noindex`)  
**# в смете:** `#N`  
**Тип:** `actuacion` | `problema` | `situacion`  
**Статус registry:** `idea` | `validating` | `draft` | `live` | `merge` | `parked`

Канон: [`PLAN.md`](./PLAN.md). Роли артефактов — §5.11.  
Validation: [`validation/{productId}.md`](./validation/_template.md) → **Separate** | **Refine** обязателен **до** этой спеки.  
Машиночитаемые ids/связи/geo — **source of truth в registry**; здесь только то, что нужно автору страницы.

## Intent (для копира)

| Поле | Значение |
|------|----------|
| H1 | … |
| Title / meta | … |
| Primary intent (1 фраза) | … |
| Не путать с (3 буллета max) | → детали overlap в validation |

## Scope страницы

Чем URL **не** является (коротко; полный rationale — в validation):

1. ≠ …
2. ≠ …

**Eligibility / ограничения** (юр., тех., лицензии…): …

## Delivery (сверка с registry)

| Поле | Значение |
|------|----------|
| `delivery.type` | по числу leaf в `relatedServices` |
| `primaryService?` | … |
| `relatedServices` | … |
| `relatedProducts` | productId… |
| `relatedGroups` / `primaryGroup` | … |

## Proof

| Поле | Значение |
|------|----------|
| `projectTags` | … |
| Tagged proyectos сейчас | N (teaser при ≥2) |
| Fallback evidence | credentials / этапы / регламенты / — |

## Geo

| Поле | Значение |
|------|----------|
| `availableZones` | `all` \| `[cities…]` \| **не** `unconfigured` перед live |
| `featuredZones` | … |
| Relevant-контекст | … |

## UI / CTA

| Элемент | Правило |
|---------|---------|
| Breadcrumbs | JSON-LD `Inicio → Soluciones → {хаб-лейбл} → {H1}`. Визуально над Hero нет. |
| Ссылка «вверх» | leaf / related product / #21 — указать |
| Меню / хаб-сетка | только `live` |
| Contact | `productId` + `service?` (primaryService) + `relatedServices[]` — PLAN §5.9 |
| Alcance | live вместе с product; keyed by `scopeId` |

## Чеклист страницы

- [ ] Уникальные title / H1 / meta
- [ ] Scope + границы (кратко)
- [ ] Eligibility
- [ ] Process + deliverables
- [ ] FAQ своего scope (3–5)
- [ ] Связи в UI
- [ ] Evidence по proof-правилу
- [ ] Без цен; без invented proyectos

## Alcance

Вопросы: `docs/alcance-proyecto/{slug}.md` (не дублировать сюда body-форму).  
**Questions:** `draft` | `approved` (дата)

## Tracking

`tracking.productId` = `{productId}` (не slug). События согласованы с contact / alcance.
