# Intent validation — `obra-en-vivienda-habitada`

**productId:** `obra-en-vivienda-habitada` (immutable)  
**slug (кандидат):** `obra-en-vivienda-habitada`  
**# в смете:** `#39`  
**validatedAt:** 2026-12-22  
**Автор:** wave problemas/situaciones expand  
**Исход:** `Separate`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *reforma viviendo en casa*, *obra con la vivienda habitada*, *reforma por fases sin mudarse* |
| Secondary queries | *reformar piso sin dejar de vivir*; *cocina provisional* |
| Existing URL overlap | `#28` puesta a punto (desperfectos, no phasing). Leaf integrales / estancia no venden «vivir durante la obra» как критерий. `#31` Merge → integrales (antes de entrar = vacío) |
| Unique commercial value | Criterio de decisión: **ocupación** → fases, polvo, baño/cocina provisional, horario. ≠ alcance de oficios de `#28` ni «piso vacío» de integral |
| Delivery readiness | Multi: `pintura-interior`, `reformas-banos`, `reformas-cocinas`, `albanileria`, `pladur`, `fontaneria`, `electricidad` según fase |
| SERP evidence | Búsqueda situacional; blogs y reformas locales. Pocas landings con H1 explícito «vivienda habitada» — hueco comercial |
| Competitor coverage | Algunos generalistas lo mencionan en FAQ; pocos URL dedicados |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой интент? | yes | Situación de ocupación |
| 2 | Границы? | yes | ≠ `#28` (qué arreglar); ≠ integral vacío; ≠ `#31` |
| 3 | Valor ≠ sección? | yes | Criterio transversal no vive en un leaf |
| 4 | Delivery? | yes | Oficios reales por fases |
| 5 | Slug? | no conflict | Libre |

## Решение

**Rationale:** Situación con criterio propio (habitada). Separate.

- [x] Registry Separate → draft после spec
- [x] Spec + alcance OK
