/** Shared header/footer IA. Soluciones appears when live, or draft in next dev. */

import { HUB_LABELS } from './product-landings/registry';
import {
  canShowSolucionesInNav,
  listLiveAdministradoresLink,
  listNavColumnHubs,
  navProductsForColumn,
} from './product-landings/hubs';

export type NavLink = { name: string; href: string };

export type NavGroup = {
  title: string;
  href?: string;
  links: readonly NavLink[];
};

export type HeaderSectionId =
  | 'reformas'
  | 'tecnicos'
  | 'soluciones'
  | 'empresas';

export type FooterSectionId =
  | 'reformas-integrales'
  | 'reformas-estancia'
  | 'tecnicos'
  | 'actuaciones'
  | 'problemas'
  | 'situaciones'
  | 'empresas';

export type HeaderSection = {
  id: HeaderSectionId;
  name: string;
  /** Omit when the section title should not navigate (e.g. Soluciones preview). */
  href?: string;
  links: readonly NavLink[];
  groups?: readonly NavGroup[];
};

export type FooterSection = {
  id: FooterSectionId;
  name: string;
  href: string;
  links: readonly NavLink[];
  groups?: readonly NavGroup[];
};

const FOOTER_SECTION_NAMES: Partial<Record<HeaderSectionId, string>> = {
  tecnicos: 'Servicios técnicos',
  empresas: 'Servicios para empresas',
};

/** Footer accordion titles when they differ from header / hub labels. */
const FOOTER_GROUP_NAMES: Partial<Record<FooterSectionId, string>> = {
  situaciones: 'Reformas según situación',
};

export const REFORMAS_INTEGRALES_LINKS: readonly NavLink[] = [
  { name: 'Reformas Integrales de Pisos', href: '/reformas-integrales-pisos' },
  { name: 'Rehabilitación de Casas', href: '/rehabilitacion-casas' },
];

/** B2B partner offer: execution for architecture / interior studios. */
export const INTERIORISMO_ESTUDIOS_LINK: NavLink = {
  name: 'Ejecución para estudios',
  href: '/interiorismo-colaboracion',
};

export const REFORMAS_ESTANCIA_LINKS: readonly NavLink[] = [
  { name: 'Reformas de Cocinas', href: '/reformas-cocinas' },
  { name: 'Reformas de Baños', href: '/reformas-banos' },
  { name: 'Reformas de Salones', href: '/reformas-salones' },
  { name: 'Reformas de Habitaciones', href: '/reformas-habitaciones' },
  { name: 'Reformas de Terrazas y Balcones', href: '/reformas-terrazas-balcones' },
  { name: 'Reformas de Recibidores', href: '/reformas-recibidores' },
];

export const SERVICIOS_TECNICOS_LINKS: readonly NavLink[] = [
  { name: 'Alicatado y Solados', href: '/alicatado' },
  { name: 'Pladur y Falsos Techos', href: '/pladur' },
  { name: 'Ventanas y Aluminio', href: '/ventanas' },
  { name: 'Pintura Interior', href: '/pintura-interior' },
  { name: 'Instalación de papel pintado', href: '/instalacion-papel-pintado' },
  { name: 'Aislamiento Térmico y Acústico', href: '/aislamiento-termico-acustico' },
  { name: 'Fontanería', href: '/fontaneria' },
  { name: 'Electricidad', href: '/electricidad' },
  { name: 'Calefacción y Climatización', href: '/calefaccion-climatizacion' },
  { name: 'Carpintería', href: '/carpinteria' },
  { name: 'Albañilería', href: '/albanileria' },
  { name: 'Impermeabilizaciones', href: '/impermeabilizaciones' },
  { name: 'Montaje de Muebles y Cocinas', href: '/montaje-muebles-cocinas' },
];

export const EMPRESAS_LINKS: readonly NavLink[] = [
  { name: 'Reformas de Oficinas', href: '/reformas-oficinas' },
  { name: 'Locales Comerciales y Retail', href: '/locales-comerciales-retail' },
  { name: 'Restaurantes y Bares', href: '/restaurantes-bares' },
  { name: 'Clínicas y Centros Sanitarios', href: '/clinicas-centros-sanitarios' },
  { name: 'Gimnasios y Centros Deportivos', href: '/gimnasios-centros-deportivos' },
  { name: 'Hoteles y Alojamientos', href: '/hoteles-alojamientos' },
  INTERIORISMO_ESTUDIOS_LINK,
];

function reformasGroups(): NavGroup[] {
  return [
    {
      title: 'Reformas integrales',
      href: '/reformas-integrales',
      links: REFORMAS_INTEGRALES_LINKS,
    },
    {
      title: 'Reformas por estancia',
      href: '/reformas-por-estancia',
      links: REFORMAS_ESTANCIA_LINKS,
    },
  ];
}

function solucionesGroups(): NavGroup[] {
  return listNavColumnHubs().map((hub) => ({
    title: hub.label,
    ...(hub.href ? { href: hub.href } : {}),
    links: navProductsForColumn(hub.column).map((product) => ({
      name: product.label,
      href: product.href,
    })),
  }));
}

function empresasLinks(): NavLink[] {
  const links = [...EMPRESAS_LINKS];
  const admin = listLiveAdministradoresLink();
  if (admin) links.push({ name: admin.label, href: admin.href });
  return links;
}

export function listHeaderSections(): HeaderSection[] {
  const sections: HeaderSection[] = [
    {
      id: 'reformas',
      name: 'Reformas',
      href: '/reformas-integrales',
      links: [...REFORMAS_INTEGRALES_LINKS, ...REFORMAS_ESTANCIA_LINKS],
      groups: reformasGroups(),
    },
    {
      id: 'tecnicos',
      name: 'Técnicos',
      href: '/servicios-tecnicos',
      links: SERVICIOS_TECNICOS_LINKS,
    },
  ];

  if (canShowSolucionesInNav()) {
    const groups = solucionesGroups();
    sections.push({
      id: 'soluciones',
      name: HUB_LABELS.soluciones,
      href: '/soluciones',
      links: groups.flatMap((group) => [
        ...(group.href ? [{ name: group.title, href: group.href }] : []),
        ...group.links,
      ]),
      groups,
    });
  }

  sections.push({
    id: 'empresas',
    name: 'Empresas',
    href: '/servicios-para-empresas',
    links: empresasLinks(),
  });

  return sections;
}

/**
 * Footer: Reformas → integrales / por estancia;
 * Soluciones → three hub accordions (featured only; umbrella stays header).
 */
export function listFooterSections(): FooterSection[] {
  return listHeaderSections().flatMap((section) => {
    const sectionId = section.id;
    if (sectionId === 'reformas' || sectionId === 'soluciones') {
      return (section.groups ?? []).flatMap((group) => {
        if (!group.href) return [];
        const id = footerGroupId(sectionId, group.href);
        return [
          {
            id,
            name: FOOTER_GROUP_NAMES[id] ?? group.title,
            href: group.href,
            links: group.links,
          },
        ];
      });
    }

    const href = section.href;
    if (!href) return [];
    if (sectionId !== 'tecnicos' && sectionId !== 'empresas') return [];
    return [
      {
        id: sectionId,
        name: FOOTER_SECTION_NAMES[sectionId] ?? section.name,
        href,
        links: section.links,
        groups: section.groups,
      },
    ];
  });
}

function footerGroupId(
  sectionId: 'reformas' | 'soluciones',
  href: string,
): FooterSectionId {
  if (sectionId === 'soluciones') {
    if (href === '/problemas') return 'problemas';
    if (href === '/situaciones') return 'situaciones';
    return 'actuaciones';
  }
  return href === '/reformas-por-estancia'
    ? 'reformas-estancia'
    : 'reformas-integrales';
}

export function flattenSectionLinks(
  section: Pick<HeaderSection, 'links' | 'groups'>,
): NavLink[] {
  if (!section.groups?.length) return [...section.links];
  return section.groups.flatMap((group) => [
    ...(group.href ? [{ name: group.title, href: group.href }] : []),
    ...group.links,
  ]);
}
