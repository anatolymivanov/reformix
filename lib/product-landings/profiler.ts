/**
 * Home profiler routing. Canon: docs/product-landings/PLAN.md §5.7
 * Multi-axis intent router — not site search, not alcance.
 */

import { PRODUCT_GROUP_LABELS } from './hubs';
import {
  canRenderIntentHub,
  canRenderProductPage,
  getProductById,
  getProductBySlug,
  HUB_LABELS,
  isLiveProduct,
  isProductPublishable,
  listPublishableProducts,
} from './registry';
import type {
  ProductColumn,
  ProductGroupId,
  ProductLandingEntry,
} from './types';

export type ProfilerIntentId =
  | 'actuacion'
  | 'problema'
  | 'situacion'
  | 'reforma'
  | 'empresa'
  | 'unsure';

/** productId, leaf:{slug}, situacion-*, group id, or otro */
export type ProfilerFocusId = string;

export type ProfilerOption = {
  id: string;
  label: string;
  hint?: string;
};

export type ProfilerDestination = {
  kind: 'product' | 'hub' | 'leaf' | 'contact';
  href: string;
  label: string;
  blurb?: string;
  productId?: string;
};

export type ProfilerPrior = {
  intentId?: ProfilerIntentId;
  focusId?: ProfilerFocusId;
  suggestedProductIds: readonly string[];
  resumeLabel?: string;
};

const MAX_RESULTS = 8;

const INTENT_TO_COLUMN: Partial<
  Record<ProfilerIntentId, ProductColumn>
> = {
  actuacion: 'actuaciones',
  problema: 'problemas',
  situacion: 'situaciones',
};

/** Leaf path segment → soft profiler hint. */
const LEAF_PRIOR: Record<
  string,
  { intentId: ProfilerIntentId; focusId?: ProfilerFocusId }
> = {
  'reformas-banos': { intentId: 'reforma', focusId: 'leaf:reformas-banos' },
  'reformas-cocinas': { intentId: 'reforma', focusId: 'leaf:reformas-cocinas' },
  pladur: { intentId: 'actuacion', focusId: 'leaf:pladur' },
  carpinteria: { intentId: 'actuacion', focusId: 'leaf:carpinteria' },
  albanileria: { intentId: 'actuacion', focusId: 'leaf:albanileria' },
  'pintura-interior': { intentId: 'actuacion', focusId: 'leaf:pintura-interior' },
  alicatado: { intentId: 'actuacion', focusId: 'leaf:alicatado' },
  ventanas: { intentId: 'actuacion', focusId: 'leaf:ventanas' },
  'instalacion-papel-pintado': {
    intentId: 'actuacion',
    focusId: 'leaf:instalacion-papel-pintado',
  },
  'montaje-muebles-cocinas': {
    intentId: 'actuacion',
    focusId: 'leaf:montaje-muebles-cocinas',
  },
  'calefaccion-climatizacion': {
    intentId: 'actuacion',
    focusId: 'leaf:calefaccion-climatizacion',
  },
  impermeabilizaciones: {
    intentId: 'problema',
    focusId: 'leaf:impermeabilizaciones',
  },
  fontaneria: { intentId: 'problema', focusId: 'leaf:fontaneria' },
  'aislamiento-termico-acustico': {
    intentId: 'problema',
    focusId: 'leaf:aislamiento-termico-acustico',
  },
  'reformas-integrales': {
    intentId: 'reforma',
    focusId: 'leaf:reformas-integrales',
  },
  'reformas-integrales-pisos': {
    intentId: 'reforma',
    focusId: 'leaf:reformas-integrales-pisos',
  },
  'reformas-por-estancia': {
    intentId: 'reforma',
    focusId: 'leaf:reformas-por-estancia',
  },
  'rehabilitacion-casas': {
    intentId: 'reforma',
    focusId: 'leaf:rehabilitacion-casas',
  },
  'servicios-para-empresas': {
    intentId: 'empresa',
    focusId: 'leaf:servicios-para-empresas',
  },
  'reformas-oficinas': { intentId: 'empresa', focusId: 'leaf:reformas-oficinas' },
  'locales-comerciales-retail': {
    intentId: 'empresa',
    focusId: 'leaf:locales-comerciales-retail',
  },
  'restaurantes-bares': {
    intentId: 'empresa',
    focusId: 'leaf:restaurantes-bares',
  },
  'clinicas-centros-sanitarios': {
    intentId: 'empresa',
    focusId: 'leaf:clinicas-centros-sanitarios',
  },
  'gimnasios-centros-deportivos': {
    intentId: 'empresa',
    focusId: 'leaf:gimnasios-centros-deportivos',
  },
  'hoteles-alojamientos': {
    intentId: 'empresa',
    focusId: 'leaf:hoteles-alojamientos',
  },
  'interiorismo-colaboracion': {
    intentId: 'empresa',
    focusId: 'leaf:interiorismo-colaboracion',
  },
  'servicios-para-administradores-fincas': {
    intentId: 'empresa',
    focusId: 'situacion-admin',
  },
};

const SITUACION_FOCUS_PRODUCTS: Record<string, readonly string[]> = {
  'situacion-entrar': [
    'puesta-a-punto-viviendas',
    'obra-en-vivienda-habitada',
    'reformas-segunda-residencia',
  ],
  'situacion-alquilar': ['reformas-pisos-para-alquilar'],
  'situacion-vender': [
    'reformas-viviendas-para-vender',
    'reformas-vivienda-heredada',
  ],
  'situacion-accesibilidad': ['adaptacion-viviendas-accesibilidad'],
  'situacion-admin': ['servicios-para-administradores-fincas'],
  'situacion-local': ['adecuacion-locales-nuevos-inquilinos'],
  'situacion-desperfectos': ['reparacion-desperfectos-fin-alquiler'],
};

/**
 * Short differentiators only when the label alone is ambiguous.
 * Do not mirror intent.primary.
 */
const PRODUCT_OPTION_HINTS: Record<string, string> = {
  'cambio-banera-por-ducha': 'Sin reformar el baño entero',
  'renovacion-cocina-sin-obra': 'Sin tocar instalaciones',
  'apertura-cocinas-al-salon': 'Tabique, carga y trámite',
  'rehabilitacion-fachadas': 'Vivienda o casa, no comunidad',
  'instalacion-armarios-empotrados': 'A medida del hueco, no kit',
  'reparacion-humedades': 'Primero el origen',
  'reparacion-danos-por-agua': 'Cuando ya no entra agua',
  'reparacion-techos-tras-filtraciones': 'La causa ya está cerrada',
  'insonorizacion-viviendas': 'Vecinos, pisadas, calle',
  'vivienda-fria-aislamiento': 'Puentes y pared fría',
  'obra-en-vivienda-habitada': 'Por fases, sin mudarte',
  'reformas-vivienda-heredada': 'Inventario y prioridades',
  'reformas-segunda-residencia': 'Uso por temporadas',
};

/** Stable leaf choices (always-public oficios / pilares). */
const LEAF_FOCUS: Record<
  string,
  { href: string; label: string; blurb?: string }
> = {
  'leaf:reformas-integrales': {
    href: '/reformas-integrales',
    label: 'Reforma integral',
    blurb: 'Obra completa con un interlocutor',
  },
  'leaf:reformas-integrales-pisos': {
    href: '/reformas-integrales-pisos',
    label: 'Reforma integral de piso',
  },
  'leaf:rehabilitacion-casas': {
    href: '/rehabilitacion-casas',
    label: 'Rehabilitación de casa',
  },
  'leaf:reformas-por-estancia': {
    href: '/reformas-por-estancia',
    label: 'Reformas por estancia',
  },
  'leaf:reformas-cocinas': {
    href: '/reformas-cocinas',
    label: 'Reforma de cocina',
    blurb: 'Estancia completa, no solo un detalle',
  },
  'leaf:reformas-banos': {
    href: '/reformas-banos',
    label: 'Reforma de baño',
    blurb: 'Estancia completa, no solo un detalle',
  },
  'leaf:reformas-salones': {
    href: '/reformas-salones',
    label: 'Reforma de salón',
  },
  'leaf:reformas-habitaciones': {
    href: '/reformas-habitaciones',
    label: 'Reforma de habitaciones',
  },
  'leaf:reformas-recibidores': {
    href: '/reformas-recibidores',
    label: 'Reforma de recibidor',
  },
  'leaf:reformas-terrazas-balcones': {
    href: '/reformas-terrazas-balcones',
    label: 'Terraza o balcón',
  },
  'leaf:pintura-interior': {
    href: '/pintura-interior',
    label: 'Pintura interior',
  },
  'leaf:instalacion-papel-pintado': {
    href: '/instalacion-papel-pintado',
    label: 'Papel pintado',
  },
  'leaf:alicatado': { href: '/alicatado', label: 'Alicatado y solados' },
  'leaf:pladur': { href: '/pladur', label: 'Pladur y trasdosados' },
  'leaf:carpinteria': { href: '/carpinteria', label: 'Carpintería' },
  'leaf:albanileria': { href: '/albanileria', label: 'Albañilería' },
  'leaf:ventanas': { href: '/ventanas', label: 'Ventanas y aluminio' },
  'leaf:fontaneria': { href: '/fontaneria', label: 'Fontanería' },
  'leaf:electricidad': { href: '/electricidad', label: 'Electricidad' },
  'leaf:calefaccion-climatizacion': {
    href: '/calefaccion-climatizacion',
    label: 'Calefacción y climatización',
  },
  'leaf:montaje-muebles-cocinas': {
    href: '/montaje-muebles-cocinas',
    label: 'Montaje de muebles y cocinas',
  },
  'leaf:impermeabilizaciones': {
    href: '/impermeabilizaciones',
    label: 'Impermeabilización',
    blurb: 'Filtración desde el exterior',
  },
  'leaf:aislamiento-termico-acustico': {
    href: '/aislamiento-termico-acustico',
    label: 'Aislamiento térmico o acústico',
  },
  'leaf:servicios-tecnicos': {
    href: '/servicios-tecnicos',
    label: 'Todos los servicios técnicos',
  },
  'leaf:servicios-para-empresas': {
    href: '/servicios-para-empresas',
    label: 'Servicios para empresas',
  },
  'leaf:reformas-oficinas': {
    href: '/reformas-oficinas',
    label: 'Oficinas',
  },
  'leaf:locales-comerciales-retail': {
    href: '/locales-comerciales-retail',
    label: 'Locales y retail',
  },
  'leaf:restaurantes-bares': {
    href: '/restaurantes-bares',
    label: 'Restaurantes y bares',
  },
  'leaf:clinicas-centros-sanitarios': {
    href: '/clinicas-centros-sanitarios',
    label: 'Clínicas y centros sanitarios',
  },
  'leaf:gimnasios-centros-deportivos': {
    href: '/gimnasios-centros-deportivos',
    label: 'Gimnasios y centros deportivos',
  },
  'leaf:hoteles-alojamientos': {
    href: '/hoteles-alojamientos',
    label: 'Hoteles y alojamientos',
  },
  'leaf:interiorismo-colaboracion': {
    href: '/interiorismo-colaboracion',
    label: 'Ejecución para estudios',
  },
};

export const PROFILER_INTENTS: readonly ProfilerOption[] = [
  {
    id: 'actuacion',
    label: 'Un encargo acotado',
    hint: 'Bañera por ducha, suelos, puertas, pladur…',
  },
  {
    id: 'problema',
    label: 'Un problema en casa',
    hint: 'Humedades, moho, ruido, techos…',
  },
  {
    id: 'situacion',
    label: 'Según mi momento',
    hint: 'Entrar, alquilar, vender o adaptar',
  },
  {
    id: 'reforma',
    label: 'Una reforma de estancia o integral',
    hint: 'Cocina, baño, piso o casa',
  },
  {
    id: 'empresa',
    label: 'Empresa, local o finca',
    hint: 'Oficinas, retail, HORECA, administradores…',
  },
  {
    id: 'unsure',
    label: 'Prefiero que me orientéis',
    hint: 'Empezamos por una conversación breve',
  },
];

function visibleProducts(): ProductLandingEntry[] {
  return listPublishableProducts().filter((entry) =>
    canRenderProductPage(entry),
  );
}

function productsForColumn(column: ProductColumn): ProductLandingEntry[] {
  return visibleProducts().filter(
    (entry) => entry.navigation.primaryCluster === column,
  );
}

function productOption(entry: ProductLandingEntry): ProfilerOption {
  const hint = PRODUCT_OPTION_HINTS[entry.productId];
  return hint
    ? { id: entry.productId, label: entry.label, hint }
    : { id: entry.productId, label: entry.label };
}

function leafOption(id: keyof typeof LEAF_FOCUS): ProfilerOption {
  const leaf = LEAF_FOCUS[id];
  return leaf.blurb
    ? { id, label: leaf.label, hint: leaf.blurb }
    : { id, label: leaf.label };
}

function uniqueOptions(options: ProfilerOption[]): ProfilerOption[] {
  const seen = new Set<string>();
  return options.filter((option) => {
    if (seen.has(option.id)) return false;
    seen.add(option.id);
    return true;
  });
}

const ACTUACION_OFICIO_LEAFS = [
  'leaf:pintura-interior',
  'leaf:instalacion-papel-pintado',
  'leaf:alicatado',
  'leaf:pladur',
  'leaf:carpinteria',
  'leaf:albanileria',
  'leaf:ventanas',
  'leaf:fontaneria',
  'leaf:electricidad',
  'leaf:calefaccion-climatizacion',
  'leaf:montaje-muebles-cocinas',
  'leaf:servicios-tecnicos',
] as const;

export function profilerFocusOptions(
  intentId: ProfilerIntentId,
): readonly ProfilerOption[] {
  switch (intentId) {
    case 'actuacion': {
      const products = productsForColumn('actuaciones').map(productOption);
      return uniqueOptions([
        ...products,
        ...ACTUACION_OFICIO_LEAFS.map((id) => leafOption(id)),
        { id: 'otro', label: 'Otro encargo' },
      ]);
    }
    case 'problema': {
      const products = productsForColumn('problemas').map(productOption);
      return uniqueOptions([
        ...products,
        leafOption('leaf:impermeabilizaciones'),
        leafOption('leaf:aislamiento-termico-acustico'),
        leafOption('leaf:fontaneria'),
        { id: 'otro', label: 'Otro problema' },
      ]);
    }
    case 'situacion':
      // Admin → empresa only (menu-home). Local B2B stays here as life/context entry.
      return [
        {
          id: 'situacion-entrar',
          label: 'Voy a entrar a vivir',
          hint: 'Puesta a punto, no reforma integral',
        },
        {
          id: 'situacion-alquilar',
          label: 'Preparo el piso para alquilar',
          hint: 'Uso intensivo y reposición fácil',
        },
        {
          id: 'situacion-vender',
          label: 'Preparo la vivienda para vender',
          hint: 'Quitar objeciones sin inflar el presupuesto',
        },
        {
          id: 'situacion-accesibilidad',
          label: 'Necesito adaptar la vivienda',
          hint: 'Ducha, baño y recorridos',
        },
        {
          id: 'situacion-desperfectos',
          label: 'Reparar desperfectos de alquiler',
          hint: 'Antes de entregar las llaves',
        },
        {
          id: 'situacion-local',
          label: 'Adecuar un local para un nuevo inquilino',
          hint: 'Cambio de uso o acondicionamiento',
        },
        { id: 'otro', label: 'Otra situación' },
      ];
    case 'reforma':
      return [
        leafOption('leaf:reformas-integrales'),
        leafOption('leaf:reformas-integrales-pisos'),
        leafOption('leaf:rehabilitacion-casas'),
        leafOption('leaf:reformas-cocinas'),
        leafOption('leaf:reformas-banos'),
        leafOption('leaf:reformas-salones'),
        leafOption('leaf:reformas-habitaciones'),
        leafOption('leaf:reformas-recibidores'),
        leafOption('leaf:reformas-terrazas-balcones'),
        leafOption('leaf:reformas-por-estancia'),
        { id: 'otro', label: 'Todavía no lo tengo claro' },
      ];
    case 'empresa':
      // Administradores: casa aquí (no en situacion).
      return [
        leafOption('leaf:servicios-para-empresas'),
        leafOption('leaf:reformas-oficinas'),
        leafOption('leaf:locales-comerciales-retail'),
        leafOption('leaf:restaurantes-bares'),
        leafOption('leaf:clinicas-centros-sanitarios'),
        leafOption('leaf:gimnasios-centros-deportivos'),
        leafOption('leaf:hoteles-alojamientos'),
        leafOption('leaf:interiorismo-colaboracion'),
        {
          id: 'situacion-admin',
          label: 'Administradores de fincas',
          hint: 'Obra para comunidades y gestores',
        },
        { id: 'otro', label: 'Otro encargo de empresa' },
      ];
    default:
      return [];
  }
}

function primaryGroup(entry: ProductLandingEntry): ProductGroupId | null {
  return entry.relations.primaryGroup ?? entry.relations.relatedGroups[0] ?? null;
}

function productHref(entry: ProductLandingEntry): string {
  return `/${entry.slug}`;
}

function contactHref(productId?: string): string {
  if (!productId) return '/contacto';
  return `/contacto?productId=${encodeURIComponent(productId)}`;
}

function destinationBlurb(entry: ProductLandingEntry): string | undefined {
  const short = PRODUCT_OPTION_HINTS[entry.productId];
  if (short) return short;
  const primary = entry.intent.primary.trim();
  if (!primary) return undefined;
  // Skip near-duplicates of the label.
  const norm = (value: string) =>
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{M}/gu, '');
  if (norm(primary).includes(norm(entry.label).slice(0, 18))) return undefined;
  return primary;
}

function toProductDestination(entry: ProductLandingEntry): ProfilerDestination {
  return {
    kind: 'product',
    href: productHref(entry),
    label: entry.label,
    blurb: destinationBlurb(entry),
    productId: entry.productId,
  };
}

function toLeafDestination(focusId: string): ProfilerDestination | null {
  const leaf = LEAF_FOCUS[focusId];
  if (!leaf) return null;
  return {
    kind: 'leaf',
    href: leaf.href,
    label: leaf.label,
    blurb: leaf.blurb,
  };
}

function hubDestination(column: ProductColumn): ProfilerDestination | null {
  if (!canRenderIntentHub(column)) return null;
  return {
    kind: 'hub',
    href: `/${column}`,
    label: HUB_LABELS[column],
    blurb: 'Más opciones de este tipo',
  };
}

function resolveFocusProduct(
  focusId?: ProfilerFocusId,
): ProductLandingEntry | null {
  if (!focusId || focusId.startsWith('leaf:') || focusId === 'otro') return null;
  const fromSituacion = SITUACION_FOCUS_PRODUCTS[focusId]?.[0];
  const productId = fromSituacion ?? focusId;
  const entry = getProductById(productId);
  if (!entry || !canRenderProductPage(entry)) return null;
  return entry;
}

function scoreEntry(
  entry: ProductLandingEntry,
  intentId: ProfilerIntentId,
  focusId?: ProfilerFocusId,
  priorIds: ReadonlySet<string> = new Set(),
): number {
  let score = 0;
  const column = INTENT_TO_COLUMN[intentId];
  if (column && entry.navigation.primaryCluster === column) score += 20;
  if (entry.navigation.featured) score += 4;
  if (isLiveProduct(entry)) score += 2;
  if (priorIds.has(entry.productId)) score += 12;

  if (!focusId || focusId === 'otro') return score;

  if (focusId === entry.productId) score += 50;
  if (entry.relations.relatedProducts.includes(focusId)) score += 28;

  if (focusId in PRODUCT_GROUP_LABELS) {
    const group = focusId as ProductGroupId;
    if (primaryGroup(entry) === group) score += 30;
    else if (entry.relations.relatedGroups.includes(group)) score += 18;
  }

  const focusProducts = SITUACION_FOCUS_PRODUCTS[focusId];
  if (focusProducts?.includes(entry.productId)) score += 40;

  if (focusId.startsWith('leaf:')) {
    const leafSlug = focusId.slice('leaf:'.length);
    if (entry.delivery?.primaryService === leafSlug) score += 26;
    if (entry.delivery?.relatedServices.includes(leafSlug)) score += 16;
  }

  return score;
}

function appendContact(
  destinations: ProfilerDestination[],
  seedProductId?: string,
): ProfilerDestination[] {
  destinations.push({
    kind: 'contact',
    href: contactHref(seedProductId),
    label: 'Escribirnos',
    blurb: 'Si ninguna opción encaja del todo',
    productId: seedProductId,
  });
  return destinations;
}

export function listProfilerDestinations(input: {
  intentId: ProfilerIntentId;
  focusId?: ProfilerFocusId;
  priorProductIds?: readonly string[];
}): ProfilerDestination[] {
  const { intentId, focusId, priorProductIds = [] } = input;
  const priorIds = new Set(priorProductIds);

  if (intentId === 'unsure') {
    return appendContact([
      {
        kind: 'leaf',
        href: '/reformas-integrales',
        label: 'Reformas integrales',
      },
      {
        kind: 'leaf',
        href: '/servicios-tecnicos',
        label: 'Servicios técnicos',
      },
      {
        kind: 'leaf',
        href: '/servicios-para-empresas',
        label: 'Servicios para empresas',
      },
    ]);
  }

  if (focusId?.startsWith('leaf:')) {
    const leaf = toLeafDestination(focusId);
    const destinations: ProfilerDestination[] = [];
    if (leaf) destinations.push(leaf);

    const related = visibleProducts()
      .map((entry) => ({
        entry,
        score: scoreEntry(entry, intentId, focusId, priorIds),
      }))
      .filter((row) => row.score >= 16)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((row) => toProductDestination(row.entry));

    destinations.push(...related);
    return appendContact(destinations, related[0]?.productId);
  }

  if (intentId === 'reforma' && (!focusId || focusId === 'otro')) {
    return appendContact([
      toLeafDestination('leaf:reformas-integrales')!,
      toLeafDestination('leaf:reformas-por-estancia')!,
      toLeafDestination('leaf:rehabilitacion-casas')!,
      toLeafDestination('leaf:reformas-cocinas')!,
      toLeafDestination('leaf:reformas-banos')!,
    ]);
  }

  if (intentId === 'empresa' && (!focusId || focusId === 'otro')) {
    const destinations: ProfilerDestination[] = [
      toLeafDestination('leaf:servicios-para-empresas')!,
      toLeafDestination('leaf:reformas-oficinas')!,
      toLeafDestination('leaf:locales-comerciales-retail')!,
      toLeafDestination('leaf:restaurantes-bares')!,
      toLeafDestination('leaf:interiorismo-colaboracion')!,
    ];
    const admin = getProductById('servicios-para-administradores-fincas');
    if (admin && canRenderProductPage(admin)) {
      destinations.push(toProductDestination(admin));
    }
    return appendContact(destinations, admin?.productId);
  }

  const focusProduct = resolveFocusProduct(focusId);
  const ranked = visibleProducts()
    .map((entry) => ({
      entry,
      score: scoreEntry(entry, intentId, focusId, priorIds),
    }))
    .filter((row) => row.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || a.entry.label.localeCompare(b.entry.label, 'es'),
    )
    .slice(0, MAX_RESULTS)
    .map((row) => toProductDestination(row.entry));

  const destinations: ProfilerDestination[] = [];

  if (focusProduct) {
    destinations.push(toProductDestination(focusProduct));
    for (const relatedId of focusProduct.relations.relatedProducts) {
      const related = getProductById(relatedId);
      if (
        related &&
        canRenderProductPage(related) &&
        !destinations.some((d) => d.productId === related.productId)
      ) {
        destinations.push(toProductDestination(related));
      }
    }
  }

  for (const item of ranked) {
    if (!destinations.some((d) => d.productId === item.productId)) {
      destinations.push(item);
    }
  }

  const trimmed = destinations.slice(0, MAX_RESULTS);

  const column = INTENT_TO_COLUMN[intentId];
  if (column) {
    const hub = hubDestination(column);
    if (hub) trimmed.push(hub);
  }

  const seedProductId =
    trimmed.find((d) => d.productId)?.productId ??
    (focusId && SITUACION_FOCUS_PRODUCTS[focusId]?.[0]) ??
    priorProductIds[0];

  if (trimmed.filter((d) => d.kind === 'product').length === 0) {
    trimmed.unshift(
      {
        kind: 'leaf',
        href: '/servicios-tecnicos',
        label: 'Servicios técnicos',
      },
      {
        kind: 'leaf',
        href: '/reformas-por-estancia',
        label: 'Reformas por estancia',
      },
    );
  }

  return appendContact(trimmed, seedProductId);
}

function pathSegment(path: string): string {
  const clean = path.split('?')[0]?.split('#')[0] ?? '';
  return clean.replace(/\/+$/, '').replace(/^\//, '').split('/')[0] ?? '';
}

/**
 * Soft prior from session visit-trail paths.
 * Never forces a skip — UI may suggest / pre-highlight only.
 */
export function inferProfilerPrior(
  paths: readonly string[],
): ProfilerPrior {
  const suggested: string[] = [];
  let intentId: ProfilerIntentId | undefined;
  let focusId: ProfilerFocusId | undefined;
  let resumeLabel: string | undefined;

  for (const path of [...paths].reverse()) {
    const segment = pathSegment(path);
    if (!segment) continue;

    const product = getProductBySlug(segment);
    if (product && isProductPublishable(product)) {
      if (!suggested.includes(product.productId)) {
        suggested.push(product.productId);
      }
      if (!intentId) {
        if (product.productId === 'servicios-para-administradores-fincas') {
          intentId = 'empresa';
        } else {
          const cluster = product.navigation.primaryCluster;
          if (cluster === 'actuaciones') intentId = 'actuacion';
          else if (cluster === 'problemas') intentId = 'problema';
          else if (cluster === 'situaciones') intentId = 'situacion';
        }
      }
      if (!focusId && canRenderProductPage(product)) {
        focusId =
          product.productId === 'servicios-para-administradores-fincas'
            ? 'situacion-admin'
            : product.productId;
      }
      if (!resumeLabel) resumeLabel = product.label;
      continue;
    }

    const leafHint = LEAF_PRIOR[segment];
    if (leafHint && !intentId) {
      intentId = leafHint.intentId;
      focusId = leafHint.focusId ?? focusId;
      if (!resumeLabel) {
        const leaf = leafHint.focusId
          ? LEAF_FOCUS[leafHint.focusId]
          : undefined;
        resumeLabel =
          leaf?.label ??
          (leafHint.focusId && leafHint.focusId in PRODUCT_GROUP_LABELS
            ? PRODUCT_GROUP_LABELS[leafHint.focusId as ProductGroupId]
            : undefined);
      }
    }
  }

  return {
    intentId,
    focusId,
    suggestedProductIds: suggested.slice(0, 3),
    resumeLabel,
  };
}

export function profilerNeedsFocus(intentId: ProfilerIntentId): boolean {
  return profilerFocusOptions(intentId).length > 0;
}
