# Intent validation — `apertura-cocinas-al-salon`

**productId:** `apertura-cocinas-al-salon` (immutable)  
**slug (кандидат):** `apertura-cocinas-al-salon`  
**# в смете:** `#19`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / средний риск  
**Исход:** `Refine`

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *abrir cocina al salón*, *tirar tabique cocina Barcelona* |
| Secondary queries | *muro de carga cocina*; полная cocina → leaf cocinas / integrales |
| Existing URL overlap | `/reformas-cocinas`, `/reformas-integrales-pisos` (testimonial cocina abierta), `/albanileria` (hueco cocina-comedor), `/pladur` |
| Unique commercial value | Заказ = eligibility стены + derribo + remates + trámite de distribución. Не «новая кухня» |
| Delivery readiness | `albanileria`, `pladur`, `reformas-cocinas`, `electricidad`, `pintura-interior`. Técnico de estructuras — externo; Reformix не ставит себя архитектором |
| SERP evidence | Barcelona: коммерческие URL `reformasmrq.com/abrir-cocina-al-salon`, `reformayahorra.es/.../cocina-abierta`. Первый вопрос рынка: carga vs tabique + comunicat |
| Competitor coverage | Оффер отдельный; цена и срок ломаются на несущей стене |

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой интент? | yes | |
| 2 | Границы ясны? | yes | После Refine |
| 3 | Ценность ≠ секция? | yes | |
| 4 | relatedServices реальные? | yes | |
| 5 | slug conflict? | no | |

## Если Refine

| Поле | Было | Стало |
|------|------|-------|
| slug | `apertura-cocinas-al-salon` | без смены |
| H1 | (не фиксирован) | *Abrir la cocina al salón: tabique, carga y trámite* |
| scope (кратко) | Eligibility несущие | Сначала: tabique / carga / bajantes comunidad. Carga → técnico + viga, не «tiramos igual». Cocina nueva — опция, не обязательный пакет. Не обещать, что любой muro se puede tirar |

## Решение

**Rationale:** Интент отдельный; без eligibility страница опасна и пересечётся с integrales.  
- [ ] registry — Foundation  
- [x] slug без смены  
- [ ] спека после волны
