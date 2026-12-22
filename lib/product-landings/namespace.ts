/** Namespace check for flat `/{slug}/` product URLs. PLAN §5.4a */

import {
  CATEGORY_HUB_SLUGS,
  isLeafServiceSlug,
} from '../zonas/leaf-services';
import { PRODUCT_LANDING_CATALOG } from './catalog';
import type { NamespaceConflict } from './types';

export const INTENT_HUB_SLUGS = [
  'soluciones',
  'actuaciones',
  'problemas',
  'situaciones',
] as const;

export const RESERVED_ROOT_SLUGS = [
  ...INTENT_HUB_SLUGS,
  ...CATEGORY_HUB_SLUGS,
  'zonas',
  'proyectos',
  'alcance-proyecto',
  'contacto',
  'cookies',
  'privacidad',
  'aviso-legal',
  'sitemap',
  'sitemap.xml',
  'api',
  'otro',
  'sentry-smoke',
  'monitoring',
] as const;

const RESERVED = new Set<string>(RESERVED_ROOT_SLUGS);
const HUBS = new Set<string>(INTENT_HUB_SLUGS);
const CATEGORY_HUBS = new Set<string>(CATEGORY_HUB_SLUGS);

export function normalizeRootSlug(slug: string): string {
  return slug.trim().replace(/^\/+|\/+$/g, '').split('/')[0] ?? '';
}

export function checkProductSlug(
  slug: string,
  opts: { ignoreProductId?: string } = {},
): NamespaceConflict | null {
  const clean = normalizeRootSlug(slug);
  if (!clean) {
    return { slug, reason: 'empty', detail: 'Slug vacío' };
  }
  if (isLeafServiceSlug(clean)) {
    return {
      slug: clean,
      reason: 'leaf',
      detail: `Choca con leaf /${clean}`,
    };
  }
  if (CATEGORY_HUBS.has(clean)) {
    return {
      slug: clean,
      reason: 'category-hub',
      detail: `Choca con hub de categoría /${clean}`,
    };
  }
  if (HUBS.has(clean)) {
    const owner = PRODUCT_LANDING_CATALOG.find((e) => e.productId === clean);
    if (!opts.ignoreProductId || owner?.productId !== opts.ignoreProductId) {
      return {
        slug: clean,
        reason: 'intent-hub',
        detail: `Reservado para hub /${clean}`,
      };
    }
  } else if (RESERVED.has(clean)) {
    return {
      slug: clean,
      reason: 'reserved',
      detail: `Ruta reservada /${clean}`,
    };
  }

  const other = PRODUCT_LANDING_CATALOG.find(
    (e) => e.slug === clean && e.productId !== opts.ignoreProductId,
  );
  if (other) {
    return {
      slug: clean,
      reason: 'product',
      detail: `Slug ya usado por productId ${other.productId}`,
    };
  }

  return null;
}

export function assertProductSlugAvailable(
  slug: string,
  opts?: { ignoreProductId?: string },
): void {
  const conflict = checkProductSlug(slug, opts);
  if (conflict) {
    throw new Error(conflict.detail);
  }
}
