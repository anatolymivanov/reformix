/** Available → featured helpers for city hubs. Canon: PLAN §5.3 */

import { getCityBySlug } from '../zonas/cities';
import { FEATURED_CITY_HUB_LIMIT } from './geo-featured';
import {
  canPreviewDraftProducts,
  isDraftProduct,
  isLiveProduct,
  listPublishableProducts,
} from './registry';
import type { ProductLandingEntry } from './types';

export { FEATURED_CITY_HUB_LIMIT };

export function isProductAvailableInCity(
  entry: ProductLandingEntry,
  citySlug: string,
): boolean {
  const zones = entry.geography.availableZones;
  if (zones === 'unconfigured') return false;
  if (zones === 'all') return Boolean(getCityBySlug(citySlug));
  return zones.includes(citySlug);
}

export function canShowProductOnCityHub(
  entry: ProductLandingEntry,
  citySlug: string,
): boolean {
  if (!isProductAvailableInCity(entry, citySlug)) return false;
  if (!entry.geography.featuredZones.includes(citySlug)) return false;
  if (isLiveProduct(entry)) return true;
  return canPreviewDraftProducts() && isDraftProduct(entry);
}

export function listFeaturedProductsForCity(
  citySlug: string,
): readonly ProductLandingEntry[] {
  return listPublishableProducts()
    .filter((entry) => canShowProductOnCityHub(entry, citySlug))
    .slice(0, FEATURED_CITY_HUB_LIMIT);
}
