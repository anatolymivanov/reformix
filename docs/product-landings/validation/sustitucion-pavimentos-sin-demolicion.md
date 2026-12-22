# Intent validation — `sustitucion-pavimentos-sin-demolicion`

**productId:** `sustitucion-pavimentos-sin-demolicion` (immutable)  
**slug (кандидат):** `sustitucion-pavimentos-sin-demolicion`  
**# в смете:** `#20`  
**validatedAt:** 2026-12-21  
**Автор:** этап 0 / high-risk  
**Исход:** `Merge`

Канон: [`../PLAN.md`](../PLAN.md) §5.0.  
Роль артефакта: **почему нужна страница** — не полный копирайт (§5.11).

## Evidence

| Поле | Содержание |
|------|------------|
| Primary query cluster | *cambiar suelo sin obra*, *suelo sobre baldosa*, *vinílico / laminado sin levantar el suelo* — вопрос про **метод**, не про отдельную работу |
| Secondary queries | *cambiar azulejos sin levantar*, *microcemento sin escombros* (microcemento вне сметы URL) |
| Existing URL overlap | Сейчас: `/alicatado` (solados cerámicos), GSC *cambiar el suelo / reformar suelo / parquet*. План: `#8` parquet-laminado, `#9` vinílico, секция group `suelos` на `/actuaciones/`. Overlay — штатный способ укладки `#8`/`#9` |
| Unique commercial value | Eligibility («можно ли класть сверху») нужна клиенту, но это чеклист и развилка, не самостоятельный заказ. Заказ = укладка конкретного покрытия или подъём старого пола |
| Delivery readiness | Те же leaf, что у `#8`/`#9`: `alicatado`, `albanileria`; при необходимости `carpinteria` (rodapié / puertas). Отдельной компетенции «sin demolición» нет |
| SERP evidence | Barcelona: коммерческие URL — установщики suelos / vinílico / parquet. *Sin obra* сидит в FAQ и в selling point vinyl-страниц (`lamifacil.com`, `barcelonaparquet.net`, `reforify.com`). Отдельные выдачи — блоги (`tunuevopiso.es`, `tureforma.barcelona`) и microcemento. Своего коммерческого кластера «pavimento sin demolición» как работы нет |
| Competitor coverage | Установщики продают **материал + укладку**; overlay упоминают как преимущество. Хаб «suelos» у реформ (Mopri, Goian) тоже про материал, не про отдельную услугу «без демонтажа» |

Порог частотности **не** требуется. GSC сайта (2026-11-29): suelo/parquet/porcelánico есть; отдельного хвоста *sin demolición* нет.

## Проверки (gate)

| # | Проверка | Ответ | Заметки |
|---|----------|-------|---------|
| 1 | Свой поисковый/коммерческий интент? | weak | Интент = метод укладки `#8`/`#9` или вопрос «нужно ли поднимать» |
| 2 | Границы с соседями и leaf ясны? | no | Любой честный H1 пересечётся с vinílico/laminado *sobre suelo existente* |
| 3 | Самостоятельная ценность ≠ секция родителя? | no | Eligibility + comparador уже предусмотрены секцией `suelos` на `/actuaciones/` (PLAN §4B) |
| 4 | Есть `relatedServices` из реального leaf-каталога? | yes | Те же, что у соседних products; отдельной delivery нет |
| 5 | Конфликт **slug** с leaf / другим product / хабом? | no | Slug свободен; URL всё равно не публикуем |

## Если Merge

| Поле | Значение |
|------|----------|
| `mergedInto` | `hub:actuaciones#suelos` |
| Что переносится | Чеклист eligibility (firme, juntas, humedad, cotas/puertas); когда **нельзя** класть сверху и нужен подъём → `#8` / `#9` / `/alicatado`; FAQ «¿se puede cambiar el suelo sin picar?»; внутренние ссылки с `#8` и `#9`. Microcemento / azulejo sobre azulejo — не отдельные URL (PLAN §4F) |

`status` в registry → `merge`. Парный alcance `#20` не создаём.

`#8` и `#9` validated **Separate** 2026-12-21: eligibility *sin demolición* живёт на них и в секции `suelos`.

## Решение

**Rationale:** *Sin demolición* — ограничение и способ работ для плавающего/клеевого покрытия, не отдельный продукт. Коммерческий спрос в гео садится на установку vinílico/laminado/parquet или на смену керамики. Отдельный URL каннибализирует `#8`/`#9` и дублирует comparador секции suelos. Eligibility сохраняем как контент хаба и соседних products.

- [ ] `validationOutcome` + `validatedAt` (+ `mergedInto`) в registry — Foundation
- [x] Смета: `#20` = Merge; SEO products −1; alcance −1
- [ ] Можно писать спеку — **нет** (Merge)
