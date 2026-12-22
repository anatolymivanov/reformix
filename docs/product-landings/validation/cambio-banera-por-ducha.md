# Intent validation — `cambio-banera-por-ducha`

**productId:** `cambio-banera-por-ducha` (immutable)  
**slug (кандидат):** `cambio-banera-por-ducha`  
**# в смете:** `#5`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / actuaciones  
**Исход:** `Refine`

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *cambiar bañera por ducha Barcelona* |
| Secondary queries | *plato de ducha*, accesibilidad → `#29` |
| Existing URL overlap | `/reformas-banos` уже карточка «Cambio de Bañera por Ducha». Product = узкий вход, leaf = baño entero |
| Unique commercial value | Не ломать весь санузел; eligibility desagüe / alicatado / mampara |
| Delivery readiness | primary `reformas-banos`; `fontaneria`, `alicatado`. Mampara → `#15` если только стекло |
| SERP evidence | Сильный коммерческий кластер: Ducha365, GRC Ducha, Duchavida — «en 24h / 1 día» |
| Competitor coverage | Especialistas. Reformix не обязан копировать SLA 24h |

## Если Refine

| Поле | Было | Стало |
|------|------|-------|
| slug | без смены | |
| H1 | | *Cambio de bañera por ducha* |
| scope | Eligibility; развилка baño entero | Не обещать 24h. Если меняются все paredes/instalaciones → `/reformas-banos`. `#29` если критерий = movilidad, не только estética |

Namespace: slug свободен.

## Решение

**Rationale:** Эталонный product слоя; leaf уже упоминает работу, но не закрывает поисковый вход. Refine фиксирует стены с baño entero и без чужого SLA.  
- [x] registry — Foundation  
- [x] спека = эталон этапа 2 — [`specs/cambio-banera-por-ducha.md`](../specs/cambio-banera-por-ducha.md)
