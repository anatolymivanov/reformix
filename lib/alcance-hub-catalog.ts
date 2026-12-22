/**
 * Server hub index for /alcance-proyecto: leaf + product questionnaires.
 * Search helpers live in alcance-hub-search (client-safe).
 */

import { listBrowsableAlcanceEntries } from './alcance-registry';
import { isAlcanceBodyImplemented } from './alcance-shared';
import {
  ALCANCE_HUB_FAMILY_LABELS,
  ALCANCE_HUB_META,
} from './alcance-hub-meta';
import type { AlcanceHubItem, AlcanceHubKind } from './alcance-hub-search';
import {
  canPreviewDraftProducts,
  isDraftProduct,
  isLiveProduct,
  listPublishableProducts,
} from './product-landings/registry';
import { listWorkSearchAliases } from './site-search/work-aliases';

export type {
  AlcanceHubFamilySection,
  AlcanceHubItem,
  AlcanceHubKind,
} from './alcance-hub-search';
export {
  listAlcanceHubFamilySections,
  normalizeHubSearch,
  searchAlcanceHubItems,
} from './alcance-hub-search';

const KIND_LABEL: Record<AlcanceHubKind, string> = {
  leaf: 'Servicio',
  product: 'Trabajo concreto',
};

const FALLBACK_META = {
  family: 'instalaciones' as const,
  blurb: 'Cuestionario de obra',
  aliases: [] as const,
};

function metaFor(slug: string, fallbackBlurb: string) {
  return ALCANCE_HUB_META[slug] ?? { ...FALLBACK_META, blurb: fallbackBlurb };
}

function toItem(
  slug: string,
  label: string,
  kind: AlcanceHubKind,
  fallbackBlurb: string,
): AlcanceHubItem {
  const meta = metaFor(slug, fallbackBlurb);
  return {
    slug,
    label,
    path: `/alcance-proyecto/${slug}`,
    kind,
    kindLabel: KIND_LABEL[kind],
    family: meta.family,
    familyLabel: ALCANCE_HUB_FAMILY_LABELS[meta.family],
    blurb: meta.blurb,
    aliases: [...new Set([...meta.aliases, ...listWorkSearchAliases(slug)])],
  };
}

function productVisible(
  product: ReturnType<typeof listPublishableProducts>[number],
  includeDraftProducts: boolean,
): boolean {
  if (isLiveProduct(product)) return true;
  return includeDraftProducts && isDraftProduct(product);
}

/** Pages that currently exist on the hub (leaf live/draft + renderable products). */
export function listAlcanceHubItems(options?: {
  includeDraftProducts?: boolean;
}): AlcanceHubItem[] {
  const includeDraftProducts =
    options?.includeDraftProducts ?? canPreviewDraftProducts();

  const leafItems = listBrowsableAlcanceEntries().map((entry) =>
    toItem(entry.slug, entry.label, 'leaf', entry.label),
  );

  const productItems = listPublishableProducts()
    .filter(
      (product) =>
        productVisible(product, includeDraftProducts) &&
        isAlcanceBodyImplemented(product.slug),
    )
    .map((product) =>
      toItem(product.slug, product.label, 'product', product.intent.primary),
    );

  return [...leafItems, ...productItems];
}
