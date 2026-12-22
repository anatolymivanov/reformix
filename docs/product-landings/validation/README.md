# Intent validation — очередь

Канон: [`../PLAN.md`](../PLAN.md) §5.0. Шаблон: [`_template.md`](./_template.md).

Один файл = один `productId`. Без файла validation спеку и роут product не начинаем.

Этап 0 `#5–#35` закрыт **2026-12-21**. Wave2 `#36–#41` закрыт **2026-12-22**.

Публикуемый max после Merge: **34 SEO** (4 хаба + 30 products) + **30 alcance**.

## Итог

| # | productId | Исход |
|---|-----------|-------|
| 5 | `cambio-banera-por-ducha` | Refine |
| 6 | `quitar-gotele-alisar-paredes` | Separate |
| 7 | `renovacion-cocina-sin-obra` | Refine |
| 8 | `instalacion-parquet-laminado` | Separate |
| 9 | `instalacion-suelo-vinilico` | Separate |
| 10 | `instalacion-puertas-interiores` | Separate |
| 11 | `rehabilitacion-fachadas` | Refine |
| 12 | `instalacion-armarios-empotrados` | Refine |
| 13 | `acuchillado-barnizado-parquet` | Separate |
| 14 | `instalacion-encimeras` | Refine |
| 15 | `instalacion-mamparas` | Separate |
| 16 | `renovacion-terrazas-y-balcones` | **Merge** → `reformas-terrazas-balcones` |
| 17 | `instalacion-falsos-techos` | Refine |
| 18 | `division-espacios-pladur` | Refine |
| 19 | `apertura-cocinas-al-salon` | Refine |
| 20 | `sustitucion-pavimentos-sin-demolicion` | **Merge** → `hub:actuaciones#suelos` |
| 21 | `reparacion-humedades` | Refine |
| 22 | `reparacion-filtraciones` | **Merge** → `impermeabilizaciones` |
| 23 | `reparacion-danos-por-agua` | Refine |
| 24 | `moho-y-condensacion` | Refine |
| 25 | `insonorizacion-viviendas` | Refine |
| 26 | `reparacion-techos-tras-filtraciones` | Refine |
| 27 | `aislamiento-acustico-dormitorios` | **Merge** → `insonorizacion-viviendas` |
| 28 | `puesta-a-punto-viviendas` | Separate |
| 29 | `adaptacion-viviendas-accesibilidad` | Refine |
| 30 | `servicios-para-administradores-fincas` | Refine |
| 31 | `reformas-antes-de-entrar` | **Merge** → `reformas-integrales-pisos` |
| 32 | `reformas-pisos-para-alquilar` | Refine |
| 33 | `reformas-viviendas-para-vender` | Refine |
| 34 | `adecuacion-locales-nuevos-inquilinos` | Refine |
| 35 | `reparacion-desperfectos-fin-alquiler` | Refine |
| 36 | `vivienda-fria-aislamiento` | Refine |
| 37 | `instalacion-electrica-antigua` | **Merge** → `electricidad` |
| 38 | `reparacion-grietas-paredes` | **Merge** → `albanileria` |
| 39 | `obra-en-vivienda-habitada` | Separate |
| 40 | `reformas-vivienda-heredada` | Refine |
| 41 | `reformas-segunda-residencia` | Refine |

**Merge (7):** `#16` `#20` `#22` `#27` `#31` `#37` `#38`.  
**Separate (8):** `#6` `#8` `#9` `#10` `#13` `#15` `#28` `#39`.  
**Refine (22):** остальные публикуемые.

Хабы `#1–4` validation product не требуют.

Registry: 30 publishable `live`, 7 merge. Hub IA: min section ≥2; Situaciones life-moment map; group `confort`.
