# Intent validation — `reformas-vivienda-heredada`

**productId:** `reformas-vivienda-heredada` (immutable)  
**slug (кандидат):** `reformas-vivienda-heredada`  
**# в смете:** `#40`  
**validatedAt:** 2026-12-22  
**Автор:** wave problemas/situaciones expand  
**Исход:** `Refine`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *reforma piso herencia*, *reformar piso de los padres*, *vivienda heredada Barcelona* |
| Secondary queries | *vender piso herencia* → `#33`; *poner a punto* → `#28` |
| Existing URL overlap | `#28` desperfectos genéricos; `#33` objeciones de venta; `#32` alquiler. Herencia: estado desconocido, varios herederos, a menudo vacío años |
| Unique commercial value | Momento **herencia**: inventario real, priorizar habitabilidad vs venta, decisiones compartidas. No home staging ni asesoría fiscal/legal |
| Delivery readiness | `pintura-interior`, `alicatado`, `fontaneria`, `electricidad`, `reformas-banos`, `carpinteria` — según inventario |
| SERP evidence | Intent situacional fuerte en ES; landings «piso herencia» en inmobiliarias y reformas. Hueco vs nuestros `#28`/`#33` |
| Competitor coverage | Inmobiliarias + reformas. Reformix: obra, no gestión sucesoria |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой интент? | yes | Herencia ≠ venta genérica |
| 2 | Границы? | yes | Legal/fiscal fuera; `#33` si el criterio ya es «vender ya» |
| 3 | Valor ≠ sección? | yes | |
| 4 | Delivery? | yes | |
| 5 | Slug? | no | Libre |

## Если Refine

| Поле | Было | Стало |
|------|------|-------|
| slug | sin cambio | |
| H1 | | *Reforma de vivienda heredada: inventario y prioridades* |
| scope | | Visita e inventario; obra para habitar o preparar venta/alquiler. **Excluir:** asesoría sucesoria, impuestos, home staging |

## Решение

**Rationale:** Situación con drivers distintos (inventario, herederos). Refine H1/scope.

- [x] Registry Refine → draft
- [x] Spec OK
