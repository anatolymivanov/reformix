# Product — Vivienda fría: puentes térmicos y aislamiento interior

**productId:** `vivienda-fria-aislamiento` (immutable)  
**slug:** `vivienda-fria-aislamiento`  
**scopeId:** `vivienda-fria-aislamiento` → `/alcance-proyecto/vivienda-fria-aislamiento/` (`noindex`)  
**# в смете:** `#36`  
**Тип:** `problema`  
**Статус registry:** `live`

Validation: [`../validation/vivienda-fria-aislamiento.md`](../validation/vivienda-fria-aislamiento.md) → **Refine** (2026-12-22).

## Intent

| Поле | Значение |
|------|----------|
| H1 | Vivienda fría: puentes térmicos y aislamiento interior |
| Title | Vivienda fría y puentes térmicos en Barcelona y Vallès |
| Meta | Tratamos pared fría y puentes con aislamiento interior. Sin SATE como oferta principal. Barcelona y Vallès. |
| Primary intent | Quitar el frío de pared/puente con obra interior |
| Не путать с | SATE/leaf sistema; `#25` ruido; `#24` moho |

## Scope

1. ≠ `/aislamiento-termico-acustico` como pack SATE + ahorro.  
2. ≠ insonorización (`#25`).  
3. ≠ moho activo sin clasificar (`#21` / `#24`).

**Incluye:** visita; puentes y pared fría; trasdosado / remate; ventanas si entran.  
**No incluye:** SATE como oferta principal; certificado energético; VMC; medición de laboratorio.

## Delivery

| Поле | Значение |
|------|----------|
| `delivery.type` | multi-service |
| `primaryService` | `aislamiento-termico-acustico` |
| `relatedServices` | `aislamiento-termico-acustico`, `pladur`, `pintura-interior`, `ventanas` |
| `relatedProducts` | `insonorizacion-viviendas`, `moho-y-condensacion` |
| `primaryGroup` | `confort` |

## Proof / Geo

`projectTags` `[]`. `availableZones` `all`. CTA alcance con product.

## Чеклист

- [x] H1 / title / meta únicos
- [x] Scope + границы
- [x] FAQ propio
- [x] Copy + alcance live
