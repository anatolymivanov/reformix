/** Sales copy types and lookup for product landings. */

import { ACUCHILLADO_BARNIZADO_PARQUET } from './copy-acuchillado-barnizado-parquet';
import { ADECUACION_LOCALES_NUEVOS_INQUILINOS } from './copy-adecuacion-locales-nuevos-inquilinos';
import { ADAPTACION_VIVIENDAS_ACCESIBILIDAD } from './copy-adaptacion-viviendas-accesibilidad';
import { APERTURA_COCINAS_AL_SALON } from './copy-apertura-cocinas-al-salon';
import { CAMBIO_BANERA_POR_DUCHA } from './copy-cambio-banera-por-ducha';
import { DIVISION_ESPACIOS_PLADUR } from './copy-division-espacios-pladur';
import { INSONORIZACION_VIVIENDAS } from './copy-insonorizacion-viviendas';
import { INSTALACION_ARMARIOS_EMPOTRADOS } from './copy-instalacion-armarios-empotrados';
import { INSTALACION_ENCIMERAS } from './copy-instalacion-encimeras';
import { INSTALACION_FALSOS_TECHOS } from './copy-instalacion-falsos-techos';
import { INSTALACION_MAMPARAS } from './copy-instalacion-mamparas';
import { INSTALACION_PARQUET_LAMINADO } from './copy-instalacion-parquet-laminado';
import { INSTALACION_PUERTAS_INTERIORES } from './copy-instalacion-puertas-interiores';
import { INSTALACION_SUELO_VINILICO } from './copy-instalacion-suelo-vinilico';
import { MOHO_Y_CONDENSACION } from './copy-moho-y-condensacion';
import { OBRA_EN_VIVIENDA_HABITADA } from './copy-obra-en-vivienda-habitada';
import { PUESTA_A_PUNTO_VIVIENDAS } from './copy-puesta-a-punto-viviendas';
import { QUITAR_GOTELE_ALISAR_PAREDES } from './copy-quitar-gotele-alisar-paredes';
import { REFORMAS_PISOS_PARA_ALQUILAR } from './copy-reformas-pisos-para-alquilar';
import { REFORMAS_SEGUNDA_RESIDENCIA } from './copy-reformas-segunda-residencia';
import { REFORMAS_VIVIENDA_HEREDADA } from './copy-reformas-vivienda-heredada';
import { REFORMAS_VIVIENDAS_PARA_VENDER } from './copy-reformas-viviendas-para-vender';
import { REHABILITACION_FACHADAS } from './copy-rehabilitacion-fachadas';
import { RENOVACION_COCINA_SIN_OBRA } from './copy-renovacion-cocina-sin-obra';
import { REPARACION_DANOS_POR_AGUA } from './copy-reparacion-danos-por-agua';
import { REPARACION_DESPERFECTOS_FIN_ALQUILER } from './copy-reparacion-desperfectos-fin-alquiler';
import { REPARACION_HUMEDADES } from './copy-reparacion-humedades';
import { REPARACION_TECHOS_TRAS_FILTRACIONES } from './copy-reparacion-techos-tras-filtraciones';
import { SERVICIOS_PARA_ADMINISTRADORES_FINCAS } from './copy-servicios-para-administradores-fincas';
import { VIVIENDA_FRIA_AISLAMIENTO } from './copy-vivienda-fria-aislamiento';

export type ProductCopyIcon =
  | 'shield'
  | 'calendar'
  | 'document'
  | 'home'
  | 'wrench'
  | 'sparkles'
  | 'warning'
  | 'squares'
  | 'arrow';

export type ProductCopyCard = {
  title: string;
  description: string;
  icon: ProductCopyIcon;
};

export type ProductLandingCopy = {
  h1: string;
  title: string;
  meta: string;
  keywords: readonly string[];
  heroTitleLines: readonly string[];
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  primaryCta: string;
  secondaryCta?: { text: string; href: string };
  trust: {
    title: string;
    subtitle: string;
    items: readonly ProductCopyCard[];
  };
  about: string;
  pains: {
    title: string;
    subtitle: string;
    items: readonly ProductCopyCard[];
  };
  offer: {
    title: string;
    subtitle: string;
    items: readonly ProductCopyCard[];
  };
  fit: {
    title: string;
    subtitle: string;
    items: readonly ProductCopyCard[];
    footerCta?: { text: string; href: string };
  };
  benefits: {
    title: string;
    subtitle: string;
    items: readonly ProductCopyCard[];
  };
  process: {
    title: string;
    subtitle: string;
    steps: readonly { title: string; description: string }[];
  };
  faqs: readonly { question: string; answer: string }[];
  oficiosTitle: string;
  faqTitleLines: readonly [string, string];
  cta: {
    title: string;
    description: string;
    buttonText: string;
    features: readonly string[];
  };
};

const BY_ID: Record<string, ProductLandingCopy> = {
  'cambio-banera-por-ducha': CAMBIO_BANERA_POR_DUCHA,
  'quitar-gotele-alisar-paredes': QUITAR_GOTELE_ALISAR_PAREDES,
  'renovacion-cocina-sin-obra': RENOVACION_COCINA_SIN_OBRA,
  'instalacion-parquet-laminado': INSTALACION_PARQUET_LAMINADO,
  'instalacion-suelo-vinilico': INSTALACION_SUELO_VINILICO,
  'instalacion-puertas-interiores': INSTALACION_PUERTAS_INTERIORES,
  'rehabilitacion-fachadas': REHABILITACION_FACHADAS,
  'instalacion-armarios-empotrados': INSTALACION_ARMARIOS_EMPOTRADOS,
  'acuchillado-barnizado-parquet': ACUCHILLADO_BARNIZADO_PARQUET,
  'instalacion-encimeras': INSTALACION_ENCIMERAS,
  'instalacion-mamparas': INSTALACION_MAMPARAS,
  'instalacion-falsos-techos': INSTALACION_FALSOS_TECHOS,
  'division-espacios-pladur': DIVISION_ESPACIOS_PLADUR,
  'apertura-cocinas-al-salon': APERTURA_COCINAS_AL_SALON,
  'reparacion-humedades': REPARACION_HUMEDADES,
  'reparacion-danos-por-agua': REPARACION_DANOS_POR_AGUA,
  'moho-y-condensacion': MOHO_Y_CONDENSACION,
  'insonorizacion-viviendas': INSONORIZACION_VIVIENDAS,
  'reparacion-techos-tras-filtraciones': REPARACION_TECHOS_TRAS_FILTRACIONES,
  'vivienda-fria-aislamiento': VIVIENDA_FRIA_AISLAMIENTO,
  'puesta-a-punto-viviendas': PUESTA_A_PUNTO_VIVIENDAS,
  'adaptacion-viviendas-accesibilidad': ADAPTACION_VIVIENDAS_ACCESIBILIDAD,
  'servicios-para-administradores-fincas': SERVICIOS_PARA_ADMINISTRADORES_FINCAS,
  'reformas-pisos-para-alquilar': REFORMAS_PISOS_PARA_ALQUILAR,
  'reformas-viviendas-para-vender': REFORMAS_VIVIENDAS_PARA_VENDER,
  'adecuacion-locales-nuevos-inquilinos': ADECUACION_LOCALES_NUEVOS_INQUILINOS,
  'reparacion-desperfectos-fin-alquiler': REPARACION_DESPERFECTOS_FIN_ALQUILER,
  'obra-en-vivienda-habitada': OBRA_EN_VIVIENDA_HABITADA,
  'reformas-vivienda-heredada': REFORMAS_VIVIENDA_HEREDADA,
  'reformas-segunda-residencia': REFORMAS_SEGUNDA_RESIDENCIA,
};

export function getProductPageCopy(
  productId: string,
): ProductLandingCopy | null {
  return BY_ID[productId] ?? null;
}
