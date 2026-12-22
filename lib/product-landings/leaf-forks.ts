/** Contextual leaf → product forks. Shown only when the product URL can render. */

import { canRenderProductPage, getProductById } from './registry';

export type LeafProductFork = {
  productId: string;
  question: string;
};

const LEAF_FORK_HEADINGS: Record<string, string> = {
  'reformas-banos': '¿El baño pide un trabajo más acotado?',
  'pintura-interior': '¿Además de pintar hay otro trabajo concreto?',
  pladur: '¿Solo hace falta techo o un tabique?',
  carpinteria: '¿Solo puertas, armarios o suelo?',
  albanileria: '¿Solo hay que cambiar el suelo?',
  'reformas-cocinas': '¿La cocina pide un trabajo más acotado?',
  'reformas-integrales-pisos': '¿No hace falta una reforma integral?',
  impermeabilizaciones: '¿La humedad o el techo piden otro alcance?',
  'aislamiento-termico-acustico': '¿El problema es ruido o moho, no el aislamiento?',
  fontaneria: '¿El agua ya paró y quedan daños?',
  'rehabilitacion-casas': '¿Solo hay que rehabilitar la fachada?',
  'locales-comerciales-retail': '¿El local cambia de inquilino?',
  'reformas-oficinas': '¿La oficina cambia de inquilino?',
  'servicios-para-empresas': '¿La obra es de finca o de un local nuevo?',
};

const LEAF_PRODUCT_FORKS: Record<string, readonly LeafProductFork[]> = {
  'reformas-banos': [
    {
      productId: 'cambio-banera-por-ducha',
      question: '¿Buscas solo el cambio de bañera por ducha?',
    },
    {
      productId: 'instalacion-mamparas',
      question: '¿El plato ya está y solo falta la mampara?',
    },
    {
      productId: 'adaptacion-viviendas-accesibilidad',
      question: '¿Hay que adaptar el baño o el recorrido?',
    },
  ],
  'pintura-interior': [
    { productId: 'quitar-gotele-alisar-paredes', question: '¿Hay gotelé?' },
    {
      productId: 'puesta-a-punto-viviendas',
      question: '¿Además de pintar hay que poner a punto la vivienda?',
    },
    {
      productId: 'reformas-viviendas-para-vender',
      question: '¿Preparas la vivienda para vender?',
    },
    {
      productId: 'reparacion-desperfectos-fin-alquiler',
      question: '¿Hay desperfectos que reparar antes de entregar el alquiler?',
    },
  ],
  pladur: [
    {
      productId: 'instalacion-falsos-techos',
      question: '¿Solo el falso techo?',
    },
    {
      productId: 'division-espacios-pladur',
      question: '¿Solo hay que dividir un espacio?',
    },
  ],
  carpinteria: [
    {
      productId: 'instalacion-puertas-interiores',
      question: '¿Solo las puertas de paso?',
    },
    {
      productId: 'instalacion-armarios-empotrados',
      question: '¿Buscas armarios empotrados a medida?',
    },
    {
      productId: 'instalacion-parquet-laminado',
      question: '¿Hay que instalar parquet laminado?',
    },
    {
      productId: 'instalacion-suelo-vinilico',
      question: '¿Buscas suelo vinílico o SPC?',
    },
    {
      productId: 'acuchillado-barnizado-parquet',
      question: '¿El parquet de madera pide acuchillado y barniz?',
    },
  ],
  albanileria: [
    {
      productId: 'instalacion-suelo-vinilico',
      question: '¿Hay que instalar suelo vinílico o SPC?',
    },
  ],
  'reformas-cocinas': [
    {
      productId: 'renovacion-cocina-sin-obra',
      question: '¿Quieres renovar la cocina sin obra?',
    },
    {
      productId: 'instalacion-encimeras',
      question: '¿Solo hay que cambiar la encimera?',
    },
    {
      productId: 'apertura-cocinas-al-salon',
      question: '¿Quieres abrir la cocina al salón?',
    },
  ],
  'reformas-integrales-pisos': [
    {
      productId: 'puesta-a-punto-viviendas',
      question: '¿Basta con poner a punto, sin reforma integral?',
    },
    {
      productId: 'reformas-pisos-para-alquilar',
      question: '¿La reforma es para alquilar el piso?',
    },
    {
      productId: 'reformas-viviendas-para-vender',
      question: '¿La reforma es para vender la vivienda?',
    },
  ],
  impermeabilizaciones: [
    {
      productId: 'reparacion-humedades',
      question: '¿No sabes de dónde sale la humedad?',
    },
    {
      productId: 'reparacion-techos-tras-filtraciones',
      question: '¿La filtración ya está cerrada y queda el techo?',
    },
  ],
  'aislamiento-termico-acustico': [
    {
      productId: 'insonorizacion-viviendas',
      question: '¿El problema es el ruido, no el frío o el calor?',
    },
    {
      productId: 'vivienda-fria-aislamiento',
      question: '¿La vivienda pasa frío por pared o puente?',
    },
    {
      productId: 'moho-y-condensacion',
      question: '¿El moho sale en una pared fría, sin goteo?',
    },
  ],
  fontaneria: [
    {
      productId: 'reparacion-danos-por-agua',
      question: '¿El agua ya está cortada y quedan daños?',
    },
  ],
  'rehabilitacion-casas': [
    {
      productId: 'rehabilitacion-fachadas',
      question: '¿Hay que rehabilitar solo la fachada o el patio?',
    },
  ],
  'locales-comerciales-retail': [
    {
      productId: 'adecuacion-locales-nuevos-inquilinos',
      question: '¿El local cambia de inquilino?',
    },
  ],
  'reformas-oficinas': [
    {
      productId: 'adecuacion-locales-nuevos-inquilinos',
      question: '¿La oficina cambia de inquilino?',
    },
  ],
  'servicios-para-empresas': [
    {
      productId: 'servicios-para-administradores-fincas',
      question: '¿La obra es para la finca, no un local concreto?',
    },
    {
      productId: 'adecuacion-locales-nuevos-inquilinos',
      question: '¿Hay que adecuar el local para un nuevo inquilino?',
    },
  ],
};

export function leafForkHeading(leafSlug: string): string {
  return LEAF_FORK_HEADINGS[leafSlug] ?? '¿Buscas un trabajo más acotado?';
}

export function listLeafProductForks(leafSlug: string): {
  productId: string;
  question: string;
  href: string;
}[] {
  const forks = LEAF_PRODUCT_FORKS[leafSlug] ?? [];
  return forks.flatMap((fork) => {
    const product = getProductById(fork.productId);
    if (!product || !canRenderProductPage(product)) return [];
    return [
      {
        productId: product.productId,
        question: fork.question,
        href: `/${product.slug}`,
      },
    ];
  });
}
