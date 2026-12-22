/** Catalog entry builders. Separate/Refine stay `idea` until a spec exists. */

import { featuredZonesForProduct } from './geo-featured';
import { isNavFeaturedProduct } from './nav-featured';
import type {
  AvailableZones,
  ProductColumn,
  ProductGroupId,
  ProductLandingEntry,
  ProductStatus,
  ProductType,
  ValidationOutcome,
} from './types';

export const VALIDATED_AT = '2026-12-21';
export const VALIDATED_AT_WAVE2 = '2026-12-22';

export type ProductInput = {
  catalogNumber: number;
  productId: string;
  label: string;
  type: Exclude<ProductType, 'hub'>;
  outcome: Exclude<ValidationOutcome, 'merge'>;
  slug?: string;
  primaryService?: string;
  relatedServices: readonly string[];
  relatedProducts?: readonly string[];
  relatedGroups?: readonly ProductGroupId[];
  primaryGroup?: ProductGroupId;
  intentPrimary: string;
  intentExcluded?: readonly string[];
  /** `draft` after the spec exists; `live` only after the publication package. */
  status?: Extract<ProductStatus, 'idea' | 'draft' | 'live'>;
  projectTags?: readonly string[];
  /** Confirmed coverage; default `unconfigured` until geo is set. */
  availableZones?: AvailableZones;
  validatedAt?: string;
};

export type MergeInput = {
  catalogNumber: number;
  productId: string;
  label: string;
  type: Exclude<ProductType, 'hub'>;
  mergedInto: string;
  relatedServices?: readonly string[];
  relatedGroups?: readonly ProductGroupId[];
  intentPrimary: string;
  validatedAt?: string;
};

function columnOf(type: Exclude<ProductType, 'hub'>): ProductColumn {
  if (type === 'actuacion') return 'actuaciones';
  if (type === 'problema') return 'problemas';
  return 'situaciones';
}

function deliveryOf(
  relatedServices: readonly string[],
  primaryService?: string,
): NonNullable<ProductLandingEntry['delivery']> {
  return {
    type: relatedServices.length >= 2 ? 'multi-service' : 'single-service',
    ...(primaryService ? { primaryService } : {}),
    relatedServices,
  };
}

export function hub(
  catalogNumber: number,
  productId: string,
  slug: string,
  label: string,
  cluster: ProductLandingEntry['navigation']['primaryCluster'],
): ProductLandingEntry {
  return {
    productId,
    slug,
    label,
    type: 'hub',
    status: 'idea',
    scopeId: productId,
    catalogNumber,
    relations: { relatedProducts: [], relatedGroups: [] },
    intent: { primary: label, excluded: [] },
    geography: { availableZones: 'unconfigured', featuredZones: [] },
    navigation: { featured: false, primaryCluster: cluster },
    proof: { projectTags: [], credentials: [] },
    tracking: { productId },
  };
}

export function product(input: ProductInput): ProductLandingEntry {
  const slug = input.slug ?? input.productId;
  return {
    productId: input.productId,
    slug,
    label: input.label,
    type: input.type,
    status: input.status ?? 'idea',
    scopeId: input.productId,
    catalogNumber: input.catalogNumber,
    validationOutcome: input.outcome,
    validatedAt: input.validatedAt ?? VALIDATED_AT,
    delivery: deliveryOf(input.relatedServices, input.primaryService),
    relations: {
      relatedProducts: input.relatedProducts ?? [],
      relatedGroups: input.relatedGroups ?? [],
      ...(input.primaryGroup ? { primaryGroup: input.primaryGroup } : {}),
    },
    intent: {
      primary: input.intentPrimary,
      excluded: input.intentExcluded ?? [],
    },
    geography: {
      availableZones: input.availableZones ?? 'unconfigured',
      featuredZones:
        input.status === 'draft' || input.status === 'live'
          ? featuredZonesForProduct(input.productId)
          : [],
    },
    navigation: {
      featured: isNavFeaturedProduct(input.productId),
      primaryCluster: columnOf(input.type),
    },
    proof: { projectTags: input.projectTags ?? [], credentials: [] },
    tracking: { productId: input.productId },
  };
}

export function merged(input: MergeInput): ProductLandingEntry {
  const relatedServices = input.relatedServices ?? [];
  return {
    productId: input.productId,
    slug: input.productId,
    label: input.label,
    type: input.type,
    status: 'merge',
    scopeId: input.productId,
    catalogNumber: input.catalogNumber,
    validationOutcome: 'merge',
    validatedAt: input.validatedAt ?? VALIDATED_AT,
    mergedInto: input.mergedInto,
    delivery:
      relatedServices.length > 0 ? deliveryOf(relatedServices) : undefined,
    relations: {
      relatedProducts: [],
      relatedGroups: input.relatedGroups ?? [],
    },
    intent: { primary: input.intentPrimary, excluded: [] },
    geography: { availableZones: 'unconfigured', featuredZones: [] },
    navigation: { featured: false, primaryCluster: columnOf(input.type) },
    proof: { projectTags: [], credentials: [] },
    tracking: { productId: input.productId },
  };
}
