# Intent validation — `reformas-segunda-residencia`

**productId:** `reformas-segunda-residencia` (immutable)  
**slug (кандидат):** `reformas-segunda-residencia`  
**# в смете:** `#41`  
**validatedAt:** 2026-12-22  
**Автор:** wave problemas/situaciones expand  
**Исход:** `Refine`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *reforma segunda residencia*, *reformar piso fin de semana*, *casa de verano reforma* |
| Secondary queries | *puesta a punto* → `#28`; estancia leaf |
| Existing URL overlap | `#28` = desperfectos en vivienda habitual. Segunda residencia: uso intermitente, humedad al abrir, plazos en vacaciones, acceso remoto |
| Unique commercial value | Criterio **segunda vivienda**: habitabilidad por temporadas, ventilación/humedad al reabrir, priorizar baño/cocina/climatización según uso |
| Delivery readiness | `pintura-interior`, `reformas-banos`, `fontaneria`, `electricidad`, `calefaccion-climatizacion`, `carpinteria` |
| SERP evidence | Intent claro en costa / segunda ciudad; poca competencia con H1 exacto en BCN metro — Vallès + segunda vivienda de barceloneses |
| Competitor coverage | Más fuerte en costa. Reformix: obra en zona; no gestión de alquiler vacacional |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой интент? | yes | Uso intermitente |
| 2 | Границы? | yes | ≠ `#28` habitual; ≠ `#32` alquiler largo |
| 3 | Valor ≠ sección? | yes | |
| 4 | Delivery? | yes | |
| 5 | Slug? | no | Libre |

## Если Refine

| Поле | Было | Стало |
|------|------|-------|
| slug | sin cambio | |
| H1 | | *Reforma de segunda residencia: uso por temporadas* |
| scope | | Obra para abrir y cerrar la vivienda con seguridad. **Excluir:** alquiler turístico como producto, mantenimiento 24h, gestión de llaves |

## Решение

**Rationale:** Situación con drivers de uso intermitente. Refine.

- [x] Registry Refine → draft
- [x] Spec OK
