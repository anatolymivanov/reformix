/** Client-safe site search types. Index is built on the server. */

export type SiteSearchKind =
  | 'page'
  | 'hub'
  | 'leaf'
  | 'product'
  | 'city'
  | 'geo'
  | 'proyecto';

export type SiteSearchItem = {
  id: string;
  label: string;
  path: string;
  kind: SiteSearchKind;
  kindLabel: string;
  blurb: string;
  aliases: readonly string[];
  citySlug?: string;
  serviceSlug?: string;
};

export const SITE_SEARCH_KIND_LABEL: Record<SiteSearchKind, string> = {
  page: 'Página',
  hub: 'Catálogo',
  leaf: 'Servicio',
  product: 'Trabajo concreto',
  city: 'Zona',
  geo: 'Servicio en zona',
  proyecto: 'Proyecto',
};

export const SITE_SEARCH_OVERLAY_LIMIT = 8;
export const SITE_SEARCH_PAGE_LIMIT = 24;

export const SITE_SEARCH_SUGGESTION_PATHS = [
  '/reformas-banos',
  '/reformas-cocinas',
  '/reformas-integrales-pisos',
  '/zonas',
  '/proyectos',
  '/contacto',
] as const;
