# Intent validation — `instalacion-parquet-laminado`

**productId:** `instalacion-parquet-laminado` (immutable)  
**slug (кандидат):** `instalacion-parquet-laminado`  
**# в смете:** `#8`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / suelos  
**Исход:** `Separate`

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *instalación parquet / suelo laminado Barcelona*, *reforma parquet* |
| Secondary queries | GSC: *reforma de parquet* + geo; *presupuesto de parquet*. Overlay → секция `#20` Merge |
| Existing URL overlap | `/alicatado` = cerámica/porcelánico, не ламинат. FAQ salones/habitaciones упоминают parquet без URL |
| Unique commercial value | Укладка деревянного/ламинированного пола ≠ solado cerámico ≠ vinilo `#9` ≠ acuchillado `#13` |
| Delivery readiness | Компетенция укладки есть в практике reformas; leaf-якорь: `alicatado` не parent, related: `carpinteria` (rodapié), `albanileria` если нужна база. Semrush: *reforma parquet barcelona* ~40–50 commercial |
| SERP evidence | Много установщиков: Lamifácil, Comparquets, Parquetec, Pintparket. Отдельные URL laminado vs vinílico |
| Competitor coverage | Рынок держит parquet/laminado как свой продукт |

Namespace: slug свободен vs leaf.

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | yes | | |
| 2 | yes | Не parent `/alicatado` |
| 3 | yes | | |
| 4 | yes | | |
| 5 | no | | |

## Решение

**Rationale:** Свой коммерческий кластер; GSC уже показывает спрос без целевой страницы. Eligibility *sin demolición* живёт здесь и в секции suelos.  
- [ ] registry — Foundation  
- [x] slug ок  
- [ ] спека после волны
