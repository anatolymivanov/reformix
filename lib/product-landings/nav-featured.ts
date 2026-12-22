/**
 * Soluciones dropdown accents (≤4 per intent column).
 * Independent of geo `featuredZones` (city-hub accents).
 */

import type { ProductColumn } from './types';

export const NAV_FEATURED_BY_COLUMN: Record<
  ProductColumn,
  readonly string[]
> = {
  actuaciones: [
    'cambio-banera-por-ducha',
    'renovacion-cocina-sin-obra',
    'quitar-gotele-alisar-paredes',
    'instalacion-parquet-laminado',
  ],
  problemas: [
    'reparacion-humedades',
    'insonorizacion-viviendas',
    'vivienda-fria-aislamiento',
    'reparacion-danos-por-agua',
  ],
  situaciones: [
    'puesta-a-punto-viviendas',
    'obra-en-vivienda-habitada',
    'reformas-pisos-para-alquilar',
    'reformas-viviendas-para-vender',
  ],
};

export const NAV_FEATURED_LIMIT = 4;

const NAV_FEATURED_IDS = new Set(
  Object.values(NAV_FEATURED_BY_COLUMN).flatMap((ids) => [...ids]),
);

export function isNavFeaturedProduct(productId: string): boolean {
  return NAV_FEATURED_IDS.has(productId);
}
