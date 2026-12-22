/** Live grids and grouping for intent hubs. Publication gates live in registry. */

import {
  NAV_FEATURED_BY_COLUMN,
  NAV_FEATURED_LIMIT,
} from './nav-featured';
import {
  canPreviewDraftProducts,
  canPublishIntentHub,
  HUB_LABELS,
  isProductPublishable,
  listLiveProducts,
  listLiveProductsByColumn,
  listProductLandings,
  listPublishableProducts,
} from './registry';
import type {
  ProductColumn,
  ProductGroupId,
  ProductLandingEntry,
} from './types';

export const PRODUCT_GROUP_LABELS: Record<ProductGroupId, string> = {
  suelos: 'Suelos y pavimentos',
  cocina: 'Cocina',
  bano: 'Baño',
  pladur: 'Pladur y techos',
  agua: 'Agua y humedades',
  acustica: 'Acústica',
  confort: 'Confort térmico y acústico',
};

/** Actuaciones hub: thematic families from relatedGroups (no agua/confort — those live on /problemas). */
export const PRODUCT_GROUP_ORDER: readonly ProductGroupId[] = [
  'suelos',
  'cocina',
  'bano',
  'pladur',
];

const ACTUACIONES_SECTION_NOTES: Partial<Record<ProductGroupId, string>> = {
  suelos:
    'Parquet, vinílico o acuchillado. Si el pavimento está estable, a veces se renueva sin demoler.',
  cocina:
    'Frentes, encimera o abrir al salón: renovar la cocina sin pedir (o tocando) el resto de la estancia.',
  bano:
    'Piezas del baño sin reformarlo entero: bañera por ducha o mampara cuando la base ya está.',
  pladur:
    'Falsos techos y divisiones con pladur —no el oficio completo ni insonorizar como objetivo.',
};

/** Singleton H2 sections look empty; fold into flat / Otros. */
export const HUB_MIN_SECTION_SIZE = 2;

export type HubProductCard = {
  productId: string;
  slug: string;
  label: string;
  href: string;
  intent: string;
};

export type HubProductSection = {
  id: string;
  title: string;
  note?: string;
  products: HubProductCard[];
};

export type ColumnHubNav = {
  column: ProductColumn;
  slug: ProductColumn;
  label: string;
  href?: string;
};

/** Problemas hub: agua + confort (acustica maps into confort). */
const PROBLEMAS_HUB_SECTIONS: readonly {
  id: string;
  title: string;
  groups: readonly ProductGroupId[];
  note?: string;
}[] = [
  {
    id: 'agua',
    title: PRODUCT_GROUP_LABELS.agua,
    groups: ['agua'],
    note: 'Manchas, moho o techo dañado: cada ficha parte de un tipo de agua distinto (origen desconocido, daño ya seco, condensación, techo a reparar).',
  },
  {
    id: 'confort',
    title: PRODUCT_GROUP_LABELS.confort,
    groups: ['confort', 'acustica'],
    note: 'Frío o ruido en la vivienda: cada ficha parte del síntoma. El sistema de aislamiento completo sigue en la página de oficio.',
  },
];

/** Merged actuación destinations that still belong on the hub grid (#16). */
const ACTUACIONES_OTROS_LEAF_CARDS: readonly HubProductCard[] = [
  {
    productId: 'leaf:reformas-terrazas-balcones',
    slug: 'reformas-terrazas-balcones',
    label: 'Reforma de terrazas y balcones',
    href: '/reformas-terrazas-balcones',
    intent: 'Terraza o balcón: pavimento, impermeabilización y remates',
  },
];

/**
 * Merge / leaf destinations on `/problemas` — no product URL, but the hub
 * must not look empty after validation Merges (#22, #37, #38).
 */
const PROBLEMAS_LEAF_SECTIONS: readonly {
  id: string;
  title: string;
  note?: string;
  cards: readonly HubProductCard[];
}[] = [
  {
    id: 'instalaciones',
    title: 'Instalaciones',
    note: 'Si el síntoma ya apunta a tuberías o al cuadro eléctrico, el oficio tiene página propia.',
    cards: [
      {
        productId: 'leaf:fontaneria',
        slug: 'fontaneria',
        label: 'Fontanería',
        href: '/fontaneria',
        intent: 'Fugas, desagües y puntos de agua',
      },
      {
        productId: 'leaf:electricidad',
        slug: 'electricidad',
        label: 'Electricidad',
        href: '/electricidad',
        intent: 'Instalación antigua, cuadro, puntos de luz o CIE',
      },
    ],
  },
  {
    id: 'envolvente',
    title: 'Filtraciones y obra',
    note: 'Cuando la causa ya es exterior o de albañilería, vas al oficio —sin ficha de problema duplicada.',
    cards: [
      {
        productId: 'leaf:impermeabilizaciones',
        slug: 'impermeabilizaciones',
        label: 'Impermeabilizaciones',
        href: '/impermeabilizaciones',
        intent: 'Filtración desde terraza, cubierta o muro',
      },
      {
        productId: 'leaf:albanileria',
        slug: 'albanileria',
        label: 'Albañilería',
        href: '/albanileria',
        intent: 'Grietas de acabado, rozas y remates de obra',
      },
    ],
  },
];

/**
 * Situaciones hub: life-moment buckets by productId (not actuacion groups like Baño).
 * Unknown publishable ids fall through to «Otras situaciones».
 */
export const SITUACIONES_HUB_SECTIONS: readonly {
  id: string;
  title: string;
  note?: string;
  productIds: readonly string[];
  /** Leaf destinations for Merged life-moments (e.g. #31 → integrales). */
  leafCards?: readonly HubProductCard[];
}[] = [
  {
    id: 'entrar-vivir',
    title: 'Entrar a vivir',
    note: 'Vivienda para usar: puesta a punto, accesibilidad, obra conviviendo o segunda residencia. Si está vacía y quieres reforma completa antes de mudarte, la ficha de integrales.',
    productIds: [
      'puesta-a-punto-viviendas',
      'adaptacion-viviendas-accesibilidad',
      'obra-en-vivienda-habitada',
      'reformas-segunda-residencia',
    ],
    leafCards: [
      {
        productId: 'leaf:reformas-integrales-pisos',
        slug: 'reformas-integrales-pisos',
        label: 'Reforma integral antes de entrar',
        href: '/reformas-integrales-pisos',
        intent: 'Vivienda vacía: reforma completa antes de mudarte',
      },
    ],
  },
  {
    id: 'alquilar',
    title: 'Alquilar o entregar',
    note: 'Criterio de inversor o de entrega de llaves: resistencia al uso diario, o desperfectos de fianza —no gestión del alquiler.',
    productIds: [
      'reformas-pisos-para-alquilar',
      'reparacion-desperfectos-fin-alquiler',
    ],
  },
  {
    id: 'vender',
    title: 'Vender o heredar',
    note: 'Quitar objeciones de comprador o priorizar tras una herencia. Obra útil; no home staging ni tasación.',
    productIds: [
      'reformas-viviendas-para-vender',
      'reformas-vivienda-heredada',
    ],
  },
  {
    id: 'profesionales',
    title: 'Encargos profesionales',
    note: 'Encargos B2B: obras para administradores de fincas o adecuar un local para un nuevo inquilino.',
    productIds: [
      'servicios-para-administradores-fincas',
      'adecuacion-locales-nuevos-inquilinos',
    ],
  },
];

function toCard(entry: ProductLandingEntry): HubProductCard {
  return {
    productId: entry.productId,
    slug: entry.slug,
    label: entry.label,
    href: `/${entry.slug}`,
    intent: entry.intent.primary,
  };
}

function groupIdOf(entry: ProductLandingEntry): ProductGroupId | null {
  return entry.relations.primaryGroup ?? entry.relations.relatedGroups[0] ?? null;
}

function productsForColumnNav(
  column: ProductColumn,
): readonly ProductLandingEntry[] {
  if (canPublishIntentHub(column)) {
    return listLiveProductsByColumn(column);
  }
  if (!canPreviewDraftProducts()) return [];
  return listPublishableProducts().filter(
    (entry) => entry.navigation.primaryCluster === column,
  );
}

export function canShowSolucionesInNav(): boolean {
  if (canPublishIntentHub('soluciones')) return true;
  if (!canPreviewDraftProducts()) return false;
  return listPublishableProducts().length > 0;
}

export function listPublishableColumnHubs(): ColumnHubNav[] {
  return (['actuaciones', 'problemas', 'situaciones'] as const)
    .filter((column) => canPublishIntentHub(column))
    .map((column) => ({
      column,
      slug: column,
      label: HUB_LABELS[column],
      href: `/${column}`,
    }));
}

/** Live hubs, or draft columns in `next dev` (hub URLs work in preview). */
export function listNavColumnHubs(): ColumnHubNav[] {
  return (['actuaciones', 'problemas', 'situaciones'] as const)
    .filter((column) => productsForColumnNav(column).length > 0)
    .map((column) => ({
      column,
      slug: column,
      label: HUB_LABELS[column],
      href: `/${column}`,
    }));
}

function pushSection(
  sections: HubProductSection[],
  undersized: ProductLandingEntry[],
  draft: {
    id: string;
    title: string;
    note?: string;
    products: ProductLandingEntry[];
  },
): void {
  if (draft.products.length === 0) return;
  if (draft.products.length < HUB_MIN_SECTION_SIZE) {
    undersized.push(...draft.products);
    return;
  }
  sections.push({
    id: draft.id,
    title: draft.title,
    ...(draft.note ? { note: draft.note } : {}),
    products: draft.products.map(toCard),
  });
}

function sectionsActuaciones(
  products: readonly ProductLandingEntry[],
): HubProductSection[] {
  const sections: HubProductSection[] = [];
  const undersized: ProductLandingEntry[] = [];
  const used = new Set<string>();

  for (const groupId of PRODUCT_GROUP_ORDER) {
    const grouped = products.filter((entry) => groupIdOf(entry) === groupId);
    if (grouped.length === 0) continue;
    for (const entry of grouped) used.add(entry.productId);
    pushSection(sections, undersized, {
      id: groupId,
      title: PRODUCT_GROUP_LABELS[groupId],
      note: ACTUACIONES_SECTION_NOTES[groupId],
      products: grouped,
    });
  }

  const rest = [
    ...undersized,
    ...products.filter((entry) => !used.has(entry.productId)),
  ];
  const otrosCards = [
    ...rest.map(toCard),
    ...ACTUACIONES_OTROS_LEAF_CARDS,
  ];
  if (otrosCards.length > 0) {
    sections.push({
      id: 'otros',
      title: 'Otros trabajos',
      note: 'Encargos sueltos fuera de una familia: gotelé, puertas, fachada, terraza o armarios a medida.',
      products: otrosCards,
    });
  }
  return sections;
}

function sectionsProblemas(
  products: readonly ProductLandingEntry[],
): HubProductSection[] {
  const sections: HubProductSection[] = [];
  const undersized: ProductLandingEntry[] = [];
  const used = new Set<string>();

  for (const def of PROBLEMAS_HUB_SECTIONS) {
    const grouped = products.filter((entry) => {
      const group = groupIdOf(entry);
      return group != null && def.groups.includes(group);
    });
    if (grouped.length === 0) continue;
    for (const entry of grouped) used.add(entry.productId);
    pushSection(sections, undersized, {
      id: def.id,
      title: def.title,
      note: def.note,
      products: grouped,
    });
  }

  const rest = [
    ...undersized,
    ...products.filter((entry) => !used.has(entry.productId)),
  ];
  if (rest.length > 0) {
    sections.push({
      id: 'otros',
      title: 'Otros problemas',
      note: 'Síntomas que no encajan en agua ni confort; revisa también las secciones de oficios más abajo.',
      products: rest.map(toCard),
    });
  }

  for (const leaf of PROBLEMAS_LEAF_SECTIONS) {
    if (leaf.cards.length < HUB_MIN_SECTION_SIZE) continue;
    sections.push({
      id: leaf.id,
      title: leaf.title,
      ...(leaf.note ? { note: leaf.note } : {}),
      products: [...leaf.cards],
    });
  }

  return sections;
}

function sectionsSituaciones(
  products: readonly ProductLandingEntry[],
): HubProductSection[] {
  const sections: HubProductSection[] = [];
  const undersized: ProductLandingEntry[] = [];
  const byId = new Map(products.map((entry) => [entry.productId, entry]));
  const used = new Set<string>();

  for (const def of SITUACIONES_HUB_SECTIONS) {
    const grouped = def.productIds
      .map((id) => byId.get(id))
      .filter((entry): entry is ProductLandingEntry => Boolean(entry));
    const leafCards = def.leafCards ?? [];
    if (grouped.length === 0 && leafCards.length === 0) continue;
    for (const entry of grouped) used.add(entry.productId);

    if (leafCards.length > 0) {
      sections.push({
        id: def.id,
        title: def.title,
        ...(def.note ? { note: def.note } : {}),
        products: [...grouped.map(toCard), ...leafCards],
      });
      continue;
    }

    pushSection(sections, undersized, {
      id: def.id,
      title: def.title,
      note: def.note,
      products: grouped,
    });
  }

  const rest = [
    ...undersized,
    ...products.filter((entry) => !used.has(entry.productId)),
  ];
  if (rest.length > 0) {
    sections.push({
      id: 'otros',
      title: 'Otras situaciones',
      note: 'Momentos que no encajan en entrar, alquilar, vender o encargos profesionales.',
      products: rest.map(toCard),
    });
  }
  return sections;
}

function sectionsFromProducts(
  column: ProductColumn,
  products: readonly ProductLandingEntry[],
): HubProductSection[] {
  if (column === 'problemas') return sectionsProblemas(products);
  if (column === 'situaciones') return sectionsSituaciones(products);
  return sectionsActuaciones(products);
}

/** Live-only grid (sitemap / prod publication). */
export function liveHubSections(
  column: ProductColumn,
): HubProductSection[] {
  return sectionsFromProducts(column, listLiveProductsByColumn(column));
}

/** Live grid, or draft products in `next dev`. */
export function hubSections(column: ProductColumn): HubProductSection[] {
  return sectionsFromProducts(column, productsForColumnNav(column));
}

function pickNavProducts(
  column: ProductColumn,
  products: readonly ProductLandingEntry[],
  limit: number,
): HubProductCard[] {
  const byId = new Map(products.map((entry) => [entry.productId, entry]));
  const featuredOrdered = NAV_FEATURED_BY_COLUMN[column]
    .map((productId) => byId.get(productId))
    .filter((entry): entry is ProductLandingEntry => Boolean(entry));
  const source = featuredOrdered.length > 0 ? featuredOrdered : products;
  return source.slice(0, limit).map(toCard);
}

export function liveNavProductsForColumn(
  column: ProductColumn,
  limit = NAV_FEATURED_LIMIT,
): HubProductCard[] {
  return pickNavProducts(column, listLiveProductsByColumn(column), limit);
}

/** Live featured, or draft featured in `next dev`. */
export function navProductsForColumn(
  column: ProductColumn,
  limit = NAV_FEATURED_LIMIT,
): HubProductCard[] {
  return pickNavProducts(column, productsForColumnNav(column), limit);
}

export function listLiveAdministradoresLink(): HubProductCard | null {
  const entry = listLiveProducts().find(
    (item) => item.productId === 'servicios-para-administradores-fincas',
  );
  return entry ? toCard(entry) : null;
}

/** Assert nav-featured ids exist and stay within the column cap. */
export function listNavFeaturedProductIds(): Record<
  ProductColumn,
  readonly string[]
> {
  const publishable = new Set(
    listProductLandings()
      .filter(isProductPublishable)
      .map((entry) => entry.productId),
  );
  const result = {} as Record<ProductColumn, readonly string[]>;
  for (const column of ['actuaciones', 'problemas', 'situaciones'] as const) {
    const ids = NAV_FEATURED_BY_COLUMN[column];
    result[column] = ids.filter((id) => publishable.has(id));
  }
  return result;
}
