/**
 * Product Layer catalog. Source of truth for ids, status, delivery, validation.
 * Separate/Refine stay `idea` until a spec exists. Merge keeps `status: merge`.
 * Publishable products use `availableZones: 'all'` (2026-12-21), city-hub `featuredZones`, and `status: 'live'`.
 * Merge and hubs stay `unconfigured`.
 */

import { ACTUACION_PRODUCTS } from './catalog-actuaciones';
import { hub } from './catalog-build';
import { PROBLEMA_PRODUCTS } from './catalog-problemas';
import { SITUACION_PRODUCTS } from './catalog-situaciones';
import type { ProductLandingEntry } from './types';

export const PRODUCT_LANDING_CATALOG: readonly ProductLandingEntry[] = [
  hub(1, 'soluciones', 'soluciones', 'Soluciones', 'soluciones'),
  hub(2, 'actuaciones', 'actuaciones', 'Trabajos específicos', 'actuaciones'),
  hub(3, 'problemas', 'problemas', 'Problemas del hogar', 'problemas'),
  hub(4, 'situaciones', 'situaciones', 'Según tu situación', 'situaciones'),
  ...ACTUACION_PRODUCTS,
  ...PROBLEMA_PRODUCTS,
  ...SITUACION_PRODUCTS,
];
