/**
 * City hub hero covers. Every service-area city has a baked exterior asset.
 *
 * GPS for these files is the Idescat municipality centroid (P8, 2026-12-22).
 * HTML city-geo-meta stays unchanged.
 */

export type CityHubHero = {
  src: string;
  alt: string;
};

const CITY_HUB_HERO_BY_SLUG: Record<string, CityHubHero> = {
  barcelona: {
    src: '/images/reformas-barcelona-hub-hero.webp',
    alt: 'Fachadas residenciales del Eixample en Barcelona',
  },
  'hospitalet-de-llobregat': {
    src: '/images/reformas-hospitalet-de-llobregat-hub-hero.webp',
    alt: 'Bloques residenciales en Hospitalet de Llobregat',
  },
  badalona: {
    src: '/images/reformas-badalona-hub-hero.webp',
    alt: 'Calle residencial costera en Badalona',
  },
  'santa-coloma-de-gramenet': {
    src: '/images/reformas-santa-coloma-de-gramenet-hub-hero.webp',
    alt: 'Bloques residenciales en ladera en Santa Coloma de Gramenet',
  },
  'cornella-de-llobregat': {
    src: '/images/reformas-cornella-de-llobregat-hub-hero.webp',
    alt: 'Avenida residencial arbolada en Cornellà de Llobregat',
  },
  'esplugues-de-llobregat': {
    src: '/images/reformas-esplugues-de-llobregat-hub-hero.webp',
    alt: 'Calle residencial arbolada en Esplugues de Llobregat',
  },
  'sant-just-desvern': {
    src: '/images/reformas-sant-just-desvern-hub-hero.webp',
    alt: 'Casas y bloques bajos en Sant Just Desvern',
  },
  'sant-joan-despi': {
    src: '/images/reformas-sant-joan-despi-hub-hero.webp',
    alt: 'Calle residencial suburbana en Sant Joan Despí',
  },
  'sant-boi-de-llobregat': {
    src: '/images/reformas-sant-boi-de-llobregat-hub-hero.webp',
    alt: 'Calle residencial de bloques en Sant Boi de Llobregat',
  },
  'el-prat-de-llobregat': {
    src: '/images/reformas-el-prat-de-llobregat-hub-hero.webp',
    alt: 'Calle de viviendas bajas en El Prat de Llobregat',
  },
  viladecans: {
    src: '/images/reformas-viladecans-hub-hero.webp',
    alt: 'Bloques y casas familiares en Viladecans',
  },
  castelldefels: {
    src: '/images/reformas-castelldefels-hub-hero.webp',
    alt: 'Calle residencial con pinos en Castelldefels',
  },
  gava: {
    src: '/images/reformas-gava-hub-hero.webp',
    alt: 'Casas de pueblo y bloques bajos en Gavà',
  },
  esparreguera: {
    src: '/images/reformas-esparreguera-hub-hero.webp',
    alt: 'Casas de pueblo con sierra al fondo en Esparreguera',
  },
  'sant-adria-de-besos': {
    src: '/images/reformas-sant-adria-de-besos-hub-hero.webp',
    alt: 'Bloques residenciales densos en Sant Adrià de Besòs',
  },
  'montcada-i-reixac': {
    src: '/images/reformas-montcada-i-reixac-hub-hero.webp',
    alt: 'Casas y bloques al pie de la sierra en Montcada i Reixac',
  },
  sabadell: {
    src: '/images/reformas-sabadell-hub-hero.webp',
    alt: 'Calle residencial de bloques en Sabadell',
  },
  terrassa: {
    src: '/images/reformas-terrassa-hub-hero.webp',
    alt: 'Bloques residenciales altos en Terrassa',
  },
  'sant-cugat-del-valles': {
    src: '/images/reformas-sant-cugat-del-valles-hub-hero.webp',
    alt: 'Calle residencial arbolada en Sant Cugat del Vallès',
  },
  'cerdanyola-del-valles': {
    src: '/images/reformas-cerdanyola-del-valles-hub-hero.webp',
    alt: 'Calle de pueblo con árboles en Cerdanyola del Vallès',
  },
  ripollet: {
    src: '/images/reformas-ripollet-hub-hero.webp',
    alt: 'Bloques residenciales compactos en Ripollet',
  },
  'barbera-del-valles': {
    src: '/images/reformas-barbera-del-valles-hub-hero.webp',
    alt: 'Bloques residenciales ordenados en Barberà del Vallès',
  },
  'sant-quirze-del-valles': {
    src: '/images/reformas-sant-quirze-del-valles-hub-hero.webp',
    alt: 'Casas bajas con setos en Sant Quirze del Vallès',
  },
  'badia-del-valles': {
    src: '/images/reformas-badia-del-valles-hub-hero.webp',
    alt: 'Bloques de ciudad planificada en Badia del Vallès',
  },
  'castellar-del-valles': {
    src: '/images/reformas-castellar-del-valles-hub-hero.webp',
    alt: 'Casas de pueblo con colinas en Castellar del Vallès',
  },
  sentmenat: {
    src: '/images/reformas-sentmenat-hub-hero.webp',
    alt: 'Casas modestas de pueblo en Sentmenat',
  },
  'santa-perpetua-de-mogoda': {
    src: '/images/reformas-santa-perpetua-de-mogoda-hub-hero.webp',
    alt: 'Calle residencial mixta en Santa Perpètua de Mogoda',
  },
  polinya: {
    src: '/images/reformas-polinya-hub-hero.webp',
    alt: 'Casas bajas de pueblo en Polinyà',
  },
  'palau-solita-i-plegamans': {
    src: '/images/reformas-palau-solita-i-plegamans-hub-hero.webp',
    alt: 'Casas bajas con jardín en Palau-solità i Plegamans',
  },
  rellinars: {
    src: '/images/reformas-rellinars-hub-hero.webp',
    alt: 'Casas en ladera rural en Rellinars',
  },
  ullastrell: {
    src: '/images/reformas-ullastrell-hub-hero.webp',
    alt: 'Calle de casas de pueblo en Ullastrell',
  },
  matadepera: {
    src: '/images/reformas-matadepera-hub-hero.webp',
    alt: 'Casas entre pinos en Matadepera',
  },
  gallifa: {
    src: '/images/reformas-gallifa-hub-hero.webp',
    alt: 'Casas de piedra y revoco en Gallifa',
  },
  'vilanova-i-la-geltru': {
    src: '/images/reformas-vilanova-i-la-geltru-hub-hero.webp',
    alt: 'Calle residencial costera en Vilanova i la Geltrú',
  },
  sitges: {
    src: '/images/reformas-sitges-hub-hero.webp',
    alt: 'Casas blancas con persianas en Sitges',
  },
  'premia-de-mar': {
    src: '/images/reformas-premia-de-mar-hub-hero.webp',
    alt: 'Bloques residenciales en Premià de Mar',
  },
  'lloret-de-mar': {
    src: '/images/reformas-lloret-de-mar-hub-hero.webp',
    alt: 'Casas y bloques residenciales en Lloret de Mar',
  },
};

const CITY_HUB_HERO_FALLBACK_SRC = '/images/reformas-barcelona-salon-hero.webp';

export function getCityHubHero(
  citySlug: string,
  cityName: string,
): CityHubHero {
  return (
    CITY_HUB_HERO_BY_SLUG[citySlug] ?? {
      src: CITY_HUB_HERO_FALLBACK_SRC,
      alt: `Reformas en ${cityName}`,
    }
  );
}
