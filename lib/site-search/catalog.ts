/**
 * Server index for public site search.
 * Draft products are included only when preview is requested.
 */

import { ALCANCE_HUB_META } from '../alcance-hub-meta';
import { getAllProyectos } from '../proyectos-data';
import {
  canPreviewDraftProducts,
  HUB_LABELS,
  isDraftProduct,
  isLiveProduct,
  listPublishableIntentHubs,
  listPublishableProducts,
} from '../product-landings/registry';
import { CITIES, cityHubPath, getCityBySlug } from '../zonas/cities';
import {
  geoServicePath,
  getLeafServiceBySlug,
  LEAF_SERVICES,
} from '../zonas/leaf-services';
import { getAllLandingCells } from '../zonas/matrix';
import { CITY_SEARCH_ALIASES } from './city-aliases';
import { listWorkSearchAliases } from './work-aliases';
import {
  SITE_SEARCH_KIND_LABEL,
  type SiteSearchItem,
  type SiteSearchKind,
} from './types';

function item(
  partial: Omit<SiteSearchItem, 'kindLabel'> & { kind: SiteSearchKind },
): SiteSearchItem {
  return { ...partial, kindLabel: SITE_SEARCH_KIND_LABEL[partial.kind] };
}

function unique(values: readonly string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

function productVisible(
  product: ReturnType<typeof listPublishableProducts>[number],
  includeDraftProducts: boolean,
): boolean {
  if (isLiveProduct(product)) return true;
  return includeDraftProducts && isDraftProduct(product);
}

function unpublishedParentSlug(
  product: ReturnType<typeof listPublishableProducts>[number],
): string | undefined {
  if (product.delivery?.primaryService) return product.delivery.primaryService;
  return product.delivery?.relatedServices.find((slug) =>
    Boolean(getLeafServiceBySlug(slug)),
  );
}

function unpublishedProductAliases(leafSlug: string): string[] {
  return listPublishableProducts()
    .filter((product) => !isLiveProduct(product))
    .filter((product) => unpublishedParentSlug(product) === leafSlug)
    .flatMap((product) => [
      product.label,
      ...(ALCANCE_HUB_META[product.slug]?.aliases ?? []),
      ...listWorkSearchAliases(product.slug),
    ]);
}

function cityAliases(name: string, slug: string): string[] {
  const stripped = name.replace(/^l'/i, '').replace(/^el\s+/i, '');
  return unique([
    name,
    slug.replace(/-/g, ' '),
    stripped,
    slug,
    ...(CITY_SEARCH_ALIASES[slug] ?? []),
  ]);
}

function categoryHubs(): SiteSearchItem[] {
  return [
    item({
      id: 'hub-integrales',
      label: 'Reformas integrales',
      path: '/reformas-integrales',
      kind: 'hub',
      blurb: 'Pisos y casas: obra completa con un interlocutor',
      aliases: ['integral', 'llave en mano', 'reformes integrals', 'clau en ma'],
    }),
    item({
      id: 'hub-estancia',
      label: 'Reformas por estancia',
      path: '/reformas-por-estancia',
      kind: 'hub',
      blurb: 'Cocina, baño, salón y otras estancias',
      aliases: ['estancia', 'habitacion', 'estanca', 'habitacio'],
    }),
    item({
      id: 'hub-tecnicos',
      label: 'Servicios técnicos',
      path: '/servicios-tecnicos',
      kind: 'hub',
      blurb: 'Oficios e instalaciones: agua, luz, pladur, acabados',
      aliases: ['oficios', 'instalaciones', 'oficis', 'installacions'],
    }),
    item({
      id: 'hub-comerciales',
      label: 'Servicios para empresas',
      path: '/servicios-para-empresas',
      kind: 'hub',
      blurb: 'Oficinas, locales y espacios de empresa',
      aliases: [
        'empresas',
        'local comercial',
        'empreses',
        'reformas comerciales',
        'reformas-comerciales',
      ],
    }),
  ];
}

function utilityPages(): SiteSearchItem[] {
  return [
    item({
      id: 'page-home',
      label: 'Inicio',
      path: '/',
      kind: 'page',
      blurb: 'Empresa de reformas en Barcelona y Vallès Occidental',
      aliases: ['reformix', 'home'],
    }),
    item({
      id: 'page-contacto',
      label: 'Contacto y presupuesto',
      path: '/contacto',
      kind: 'page',
      blurb: 'Pedir visita y presupuesto cerrado',
      aliases: [
        'presupuesto',
        'contacto',
        'telefono',
        'precio',
        'precios',
        'cuanto cuesta',
        'cuesta',
        'pressupost',
        'preu',
        'quant costa',
        'telefon',
        'telèfon',
      ],
    }),
    item({
      id: 'page-zonas',
      label: 'Zonas de servicio',
      path: '/zonas',
      kind: 'page',
      blurb: 'Municipios donde trabajamos',
      aliases: ['zonas', 'municipios', 'ciudades', 'zones', 'municipis', 'ciutats'],
    }),
    item({
      id: 'page-proyectos',
      label: 'Proyectos realizados',
      path: '/proyectos',
      kind: 'page',
      blurb: 'Obras documentadas',
      aliases: ['proyectos', 'obras', 'fotos', 'projectes', 'obres'],
    }),
  ];
}

export function listSiteSearchItems(options?: {
  includeDraftProducts?: boolean;
}): SiteSearchItem[] {
  const includeDraftProducts =
    options?.includeDraftProducts ?? canPreviewDraftProducts();

  const leafItems = LEAF_SERVICES.map((leaf) => {
    const meta = ALCANCE_HUB_META[leaf.slug];
    return item({
      id: `leaf-${leaf.slug}`,
      label: leaf.label,
      path: `/${leaf.slug}`,
      kind: 'leaf',
      blurb: meta?.blurb ?? leaf.label,
      aliases: unique([
        ...(meta?.aliases ?? []),
        ...listWorkSearchAliases(leaf.slug),
        ...(includeDraftProducts ? [] : unpublishedProductAliases(leaf.slug)),
      ]),
      serviceSlug: leaf.slug,
    });
  });

  const productItems = listPublishableProducts()
    .filter((product) => productVisible(product, includeDraftProducts))
    .map((product) => {
      const meta = ALCANCE_HUB_META[product.slug];
      return item({
        id: `product-${product.slug}`,
        label: product.label,
        path: `/${product.slug}`,
        kind: 'product',
        blurb: meta?.blurb ?? product.intent.primary,
        aliases: unique([
          ...(meta?.aliases ?? []),
          ...listWorkSearchAliases(product.slug),
          product.intent.primary,
        ]),
        serviceSlug: product.delivery?.primaryService,
      });
    });

  const intentHubs = listPublishableIntentHubs().map((hub) =>
    item({
      id: `hub-${hub.slug}`,
      label: HUB_LABELS[hub.slug as keyof typeof HUB_LABELS] ?? hub.label,
      path: `/${hub.slug}`,
      kind: 'hub',
      blurb: hub.intent.primary,
      aliases: [hub.slug.replace(/-/g, ' ')],
    }),
  );

  const cityItems = CITIES.map((city) =>
    item({
      id: `city-${city.slug}`,
      label: city.name,
      path: cityHubPath(city.slug),
      kind: 'city',
      blurb: `Reformas en ${city.name}`,
      aliases: cityAliases(city.name, city.slug),
      citySlug: city.slug,
    }),
  );

  const geoItems = getAllLandingCells().flatMap((cell) => {
    const city = getCityBySlug(cell.citySlug);
    const leaf = getLeafServiceBySlug(cell.serviceSlug);
    if (!city || !leaf) return [];
    const meta = ALCANCE_HUB_META[leaf.slug];
    return [
      item({
        id: `geo-${city.slug}-${leaf.slug}`,
        label: `${leaf.label} en ${city.name}`,
        path: geoServicePath(city.slug, leaf.slug),
        kind: 'geo',
        blurb: `${leaf.label} en ${city.name}`,
        aliases: unique([
          leaf.label,
          ...(meta?.aliases ?? []),
          ...listWorkSearchAliases(leaf.slug),
          city.name,
          ...cityAliases(city.name, city.slug),
        ]),
        citySlug: city.slug,
        serviceSlug: leaf.slug,
      }),
    ];
  });

  const proyectoItems = getAllProyectos().map((project) => {
    const city = getCityBySlug(project.municipioSlug);
    return item({
      id: `proyecto-${project.slug}`,
      label: project.title,
      path: `/proyectos/${project.slug}`,
      kind: 'proyecto',
      blurb: project.cardSummary,
      aliases: unique([
        project.h1,
        project.ficha.zona,
        ...(city ? cityAliases(city.name, city.slug) : []),
        ...project.serviceSlugs,
        ...project.keywords,
      ]),
      citySlug: project.municipioSlug,
    });
  });

  return [
    ...utilityPages(),
    ...categoryHubs(),
    ...intentHubs,
    ...leafItems,
    ...productItems,
    ...cityItems,
    ...geoItems,
    ...proyectoItems,
  ];
}
