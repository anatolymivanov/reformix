/** Lookups and publication gates for the Product Layer registry. */

import { getLeafServiceBySlug } from '../zonas/leaf-services';
import { PRODUCT_LANDING_CATALOG } from './catalog';
import type {
  ProductColumn,
  ProductLandingEntry,
  ProductType,
} from './types';

const BY_ID = new Map(
  PRODUCT_LANDING_CATALOG.map((entry) => [entry.productId, entry]),
);
const BY_SLUG = new Map(
  PRODUCT_LANDING_CATALOG.map((entry) => [entry.slug, entry]),
);

export const HUB_LABELS: Record<ProductColumn | 'soluciones', string> = {
  soluciones: 'Soluciones',
  actuaciones: 'Trabajos específicos',
  problemas: 'Problemas del hogar',
  situaciones: 'Según tu situación',
};

export function listProductLandings(): readonly ProductLandingEntry[] {
  return PRODUCT_LANDING_CATALOG;
}

export function getProductById(
  productId?: string | null,
): ProductLandingEntry | null {
  if (!productId) return null;
  return BY_ID.get(productId) ?? null;
}

export function getProductBySlug(
  slug?: string | null,
): ProductLandingEntry | null {
  if (!slug) return null;
  return BY_SLUG.get(slug) ?? null;
}

export function isProductPublishable(entry: ProductLandingEntry): boolean {
  return (
    entry.type !== 'hub' &&
    entry.status !== 'merge' &&
    entry.status !== 'parked' &&
    (entry.validationOutcome === 'separate' ||
      entry.validationOutcome === 'refine')
  );
}

export function isLiveProduct(entry: ProductLandingEntry): boolean {
  return (
    entry.status === 'live' &&
    entry.type !== 'hub' &&
    entry.geography.availableZones !== 'unconfigured'
  );
}

/** Local `next dev` only. Production keeps draft URLs unpublished. */
export function canPreviewDraftProducts(): boolean {
  return process.env.NODE_ENV === 'development';
}

export function isDraftProduct(entry: ProductLandingEntry): boolean {
  return entry.status === 'draft' && isProductPublishable(entry);
}

export function canRenderProductPage(entry: ProductLandingEntry): boolean {
  if (isLiveProduct(entry)) return true;
  return canPreviewDraftProducts() && isDraftProduct(entry);
}

export function canAcceptProductLead(entry: ProductLandingEntry): boolean {
  return canRenderProductPage(entry);
}

export function listLiveProducts(): readonly ProductLandingEntry[] {
  return PRODUCT_LANDING_CATALOG.filter(isLiveProduct);
}

export function listPublishableProducts(): readonly ProductLandingEntry[] {
  return PRODUCT_LANDING_CATALOG.filter(isProductPublishable);
}

export function listMergedProducts(): readonly ProductLandingEntry[] {
  return PRODUCT_LANDING_CATALOG.filter((e) => e.status === 'merge');
}

export function listLiveProductsByColumn(
  column: ProductColumn,
): readonly ProductLandingEntry[] {
  return listLiveProducts().filter(
    (entry) => entry.navigation.primaryCluster === column,
  );
}

export function canPublishIntentHub(slug: string): boolean {
  if (slug === 'soluciones') return listLiveProducts().length > 0;
  if (
    slug === 'actuaciones' ||
    slug === 'problemas' ||
    slug === 'situaciones'
  ) {
    return listLiveProductsByColumn(slug).length > 0;
  }
  return false;
}

/** Live hubs, or draft grids in `next dev` (noindex; sitemap stays live-only). */
export function canRenderIntentHub(slug: string): boolean {
  if (canPublishIntentHub(slug)) return true;
  if (!canPreviewDraftProducts()) return false;
  if (slug === 'soluciones') return listPublishableProducts().length > 0;
  if (
    slug === 'actuaciones' ||
    slug === 'problemas' ||
    slug === 'situaciones'
  ) {
    return listPublishableProducts().some(
      (entry) => entry.navigation.primaryCluster === slug,
    );
  }
  return false;
}

export function listPublishableIntentHubs(): readonly ProductLandingEntry[] {
  return PRODUCT_LANDING_CATALOG.filter(
    (entry) => entry.type === 'hub' && canPublishIntentHub(entry.slug),
  );
}

export function listLiveHubSitemapPaths(): string[] {
  return listPublishableIntentHubs().map((entry) => `/${entry.slug}`);
}

export function listLiveSitemapPaths(): string[] {
  return [
    ...listLiveHubSitemapPaths(),
    ...listLiveProducts().map((entry) => `/${entry.slug}`),
  ];
}

export function intentHubBreadcrumbs(
  slug: string,
  currentLabel?: string,
): { name: string; href: string }[] {
  const crumbs = [{ name: 'Inicio', href: '/' }];
  if (slug === 'soluciones') {
    crumbs.push({
      name: currentLabel || HUB_LABELS.soluciones,
      href: '/soluciones',
    });
    return crumbs;
  }
  crumbs.push({ name: HUB_LABELS.soluciones, href: '/soluciones' });
  const column = slug as ProductColumn;
  crumbs.push({
    name: currentLabel || HUB_LABELS[column] || slug,
    href: `/${slug}`,
  });
  return crumbs;
}

export function resolveProductPath(productId: string): string | null {
  const entry = getProductById(productId);
  if (!entry || entry.status === 'merge' || entry.status === 'parked') {
    return null;
  }
  if (entry.type === 'hub') return `/${entry.slug}`;
  return `/${entry.slug}`;
}

export function resolveRelatedProductLinks(
  productIds: readonly string[],
): { productId: string; slug: string; label: string; href: string }[] {
  const links: { productId: string; slug: string; label: string; href: string }[] =
    [];
  for (const id of productIds) {
    const entry = getProductById(id);
    if (!entry || !canRenderProductPage(entry)) continue;
    links.push({
      productId: entry.productId,
      slug: entry.slug,
      label: entry.label,
      href: `/${entry.slug}`,
    });
  }
  return links;
}

export function hubForType(
  type: ProductType,
): { slug: string; label: string; href: string } | null {
  if (type === 'hub') return null;
  const cluster: ProductColumn =
    type === 'actuacion'
      ? 'actuaciones'
      : type === 'problema'
        ? 'problemas'
        : 'situaciones';
  return {
    slug: cluster,
    label: HUB_LABELS[cluster],
    href: `/${cluster}`,
  };
}

export function productBreadcrumbs(
  entry: ProductLandingEntry,
  currentLabel?: string,
): { name: string; href: string }[] {
  const crumbs = [
    { name: 'Inicio', href: '/' },
    { name: HUB_LABELS.soluciones, href: '/soluciones' },
  ];
  if (entry.type === 'hub') {
    crumbs.push({ name: currentLabel || entry.label, href: `/${entry.slug}` });
    return crumbs;
  }
  const hub = hubForType(entry.type);
  if (hub) crumbs.push({ name: hub.label, href: hub.href });
  crumbs.push({
    name: currentLabel || entry.label,
    href: `/${entry.slug}`,
  });
  return crumbs;
}

export function relatedServiceLabels(
  slugs: readonly string[],
): { slug: string; label: string }[] {
  return slugs.flatMap((slug) => {
    const leaf = getLeafServiceBySlug(slug);
    return leaf ? [{ slug, label: leaf.label }] : [];
  });
}

export function canSetProductLive(entry: ProductLandingEntry): boolean {
  if (entry.type === 'hub') return false;
  if (!isProductPublishable(entry)) return false;
  if (entry.geography.availableZones === 'unconfigured') return false;
  if (
    Array.isArray(entry.geography.availableZones) &&
    entry.geography.availableZones.length === 0
  ) {
    return false;
  }
  return true;
}
