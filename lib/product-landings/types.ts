/** Product Layer registry types. Canon: docs/product-landings/PLAN.md §5.4 */

export type ProductType = 'actuacion' | 'problema' | 'situacion' | 'hub';

export type ProductStatus =
  | 'idea'
  | 'validating'
  | 'draft'
  | 'live'
  | 'merge'
  | 'parked';

export type ValidationOutcome = 'separate' | 'refine' | 'merge';

export type DeliveryType = 'single-service' | 'multi-service';

export type AvailableZones = 'all' | 'unconfigured' | readonly string[];

export type ProductColumn = 'actuaciones' | 'problemas' | 'situaciones';

export type ProductGroupId =
  | 'suelos'
  | 'cocina'
  | 'bano'
  | 'pladur'
  | 'agua'
  | 'acustica'
  | 'confort';

export type ProductLandingEntry = {
  /** Immutable id (tracking, validation/spec filenames). */
  productId: string;
  /** Public path segment `/{slug}/`. Mutable on Refine. */
  slug: string;
  label: string;
  type: ProductType;
  status: ProductStatus;
  /** Alcance config key; default = productId. */
  scopeId: string;
  /** Estimate number from PLAN §4. Hubs are 1–4. */
  catalogNumber: number;
  validationOutcome?: ValidationOutcome;
  validatedAt?: string;
  mergedInto?: string;
  delivery?: {
    type: DeliveryType;
    primaryService?: string;
    relatedServices: readonly string[];
  };
  relations: {
    relatedProducts: readonly string[];
    relatedGroups: readonly ProductGroupId[];
    primaryGroup?: ProductGroupId;
  };
  intent: {
    primary: string;
    excluded: readonly string[];
  };
  geography: {
    availableZones: AvailableZones;
    featuredZones: readonly string[];
  };
  navigation: {
    featured: boolean;
    primaryCluster: ProductColumn | 'soluciones';
  };
  proof: {
    projectTags: readonly string[];
    credentials: readonly string[];
  };
  tracking: {
    productId: string;
  };
};

export type NamespaceConflict = {
  slug: string;
  reason:
    | 'leaf'
    | 'category-hub'
    | 'intent-hub'
    | 'reserved'
    | 'product'
    | 'empty';
  detail: string;
};
