/**
 * City-hub featured accents. Subset of available coverage; cap is applied at read time.
 * House-heavy towns get fachada/adaptación; dense-piso towns get moho/alquiler.
 */

import { CITIES } from '../zonas/cities';

const ALL_CITY_SLUGS = CITIES.map((city) => city.slug);

const HOUSE_CITY_SLUGS = [
  'sant-cugat-del-valles',
  'sant-just-desvern',
  'esplugues-de-llobregat',
  'castelldefels',
  'cerdanyola-del-valles',
  'sant-joan-despi',
  'castellar-del-valles',
  'sentmenat',
  'polinya',
  'palau-solita-i-plegamans',
  'rellinars',
  'ullastrell',
  'matadepera',
  'gallifa',
  'sant-quirze-del-valles',
  'vilanova-i-la-geltru',
  'sitges',
] as const;

const HOUSE = new Set<string>(HOUSE_CITY_SLUGS);
const PISO_CITY_SLUGS = ALL_CITY_SLUGS.filter((slug) => !HOUSE.has(slug));

const CORE_FEATURED = [
  'cambio-banera-por-ducha',
  'quitar-gotele-alisar-paredes',
  'renovacion-cocina-sin-obra',
  'instalacion-parquet-laminado',
  'reparacion-humedades',
  'insonorizacion-viviendas',
  'puesta-a-punto-viviendas',
  'reformas-viviendas-para-vender',
] as const;

/** Cap: CORE(8) + 2 accents = 10 per city type (FEATURED_CITY_HUB_LIMIT). */
const PISO_FEATURED = [
  ...CORE_FEATURED,
  'vivienda-fria-aislamiento',
  'obra-en-vivienda-habitada',
] as const;

const HOUSE_FEATURED = [
  ...CORE_FEATURED,
  'reformas-segunda-residencia',
  'reformas-vivienda-heredada',
] as const;

export const FEATURED_CITY_HUB_LIMIT = 10;

export function featuredZonesForProduct(productId: string): readonly string[] {
  const zones: string[] = [];
  for (const city of PISO_CITY_SLUGS) {
    if ((PISO_FEATURED as readonly string[]).includes(productId)) zones.push(city);
  }
  for (const city of HOUSE_CITY_SLUGS) {
    if ((HOUSE_FEATURED as readonly string[]).includes(productId)) zones.push(city);
  }
  return zones;
}

export function listFeaturedCitySlugs(): readonly string[] {
  return ALL_CITY_SLUGS;
}
