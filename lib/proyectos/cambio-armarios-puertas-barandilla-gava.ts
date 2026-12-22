import type { Project } from './types';

const IMG = '/images/proyectos/cambio-armarios-puertas-barandilla-gava';

export const project: Project = {
  slug: 'cambio-armarios-puertas-barandilla-gava',
  title: 'Cambio de armarios, puertas y barandilla — Gavà',
  metaTitle: 'Armarios, puertas y barandilla en Gavà | Reformix',
  metaDescription:
    'Cambio de armarios empotrados, puertas interiores y barandilla de balcón en Gavà. Carpintería y balcón. Pide presupuesto.',
  h1: 'Cambio de armarios, puertas y barandilla en Gavà',
  subtitle:
    'Armarios empotrados a medida, puertas interiores nuevas y barandilla metálica en el balcón, en una misma vivienda.',
  heroImage: `${IMG}/despues-01-armario-blanco.webp`,
  heroImageAlt:
    'Armario empotrado blanco con puertas correderas cerrado en un dormitorio de Gavà',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de carpintería',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'gava',
  serviceSlugs: ['carpinteria', 'reformas-terrazas-balcones'],
  keywords: [
    'armarios empotrados Gavà',
    'cambio de puertas Gavà',
    'barandilla balcón Gavà',
    'armario corredera Gavà',
    'carpintería Gavà',
    'reforma balcón Gavà',
    'puertas interiores Gavà',
    'presupuesto armarios Gavà',
  ],
  ficha: {
    tipo: 'Vivienda: dormitorios, paso y balcón',
    zona: 'Gavà',
    trabajos:
      'Cambio de armarios empotrados, puertas interiores y barandilla metálica del balcón',
    sistema: 'Carpintería a medida + barandilla de balcón',
    remates: 'Puertas correderas, espejo y frente de armario en dormitorios',
  },
  headings: {
    reto: 'Puertas rotas, armarios justos y un balcón que pide una barandilla nueva',
    solucion: 'Carpintería interior y barandilla, con el hueco real de cada armario',
    proceso: 'Cómo cambiamos armarios, puertas y barandilla en Gavà',
    resultado: 'Dormitorios con armarios cerrados, puertas nuevas y balcón protegido',
    takeaways: 'Qué medir antes de cambiar armarios, puertas o barandilla',
  },
  reto:
    'En esta vivienda de Gavà las puertas interiores llegaban rotas —cerradura saltada, cantos dañados— y los armarios empotrados pedían un interior nuevo: baldas, cajones y frentes correderos. En el balcón había que montar una barandilla metálica. El riesgo era fabricar con la medida del frente antiguo: unos milímetros de más impiden colgar las correderas, y una hoja nueva no arregla un cerco torcido. Había que medir hueco, sentido de apertura y el frente del balcón antes de fabricar.',
  solucion:
    'Fabricamos e instalamos armarios empotrados al hueco real, con baldas, cajones y puertas correderas, incluido un frente con espejo. Cambiamos las puertas interiores y montamos la barandilla del balcón. El presupuesto se cierra midiendo cada hueco, el sentido de apertura y el frente del balcón, no con un módulo de catálogo que no entra en el nicho.',
  proceso: [
    {
      title: 'Puertas rotas y medición de huecos',
      text: 'Las puertas antiguas tenían cerradura forzada, pintura levantada y un paso que ya no cerraba bien. Medimos cercos y sentido de apertura antes de fabricar las hojas nuevas.',
    },
    {
      title: 'Armarios: cuerpo, baldas y cajones',
      text: 'Montamos el cuerpo empotrado, baldas, barra y cajonera antes de colgar las correderas. El interior se ajusta al nicho real; el frente cierra después, cuando el hueco ya está rematado.',
    },
    {
      title: 'Puertas nuevas y barandilla',
      text: 'Colocamos las puertas interiores y montamos la barandilla metálica del balcón. El frente queda continuo: protección nueva, sin el hueco abierto del montaje.',
    },
  ],
  resultado:
    'La vivienda de Gavà quedó con armarios empotrados cerrados, puertas interiores nuevas y barandilla metálica en el balcón. El cambio se nota en el uso diario: armarios que cierran, puertas que encajan y un balcón con protección nueva.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Vas a cambiar armarios, puertas o la barandilla en Gavà?',
    description:
      'Medimos huecos, puertas y el frente del balcón antes de cerrar alcance y material.',
    buttonText: 'Pedir presupuesto de carpintería',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'Mide el hueco real del armario, no el frente antiguo. Unos milímetros de más impiden colgar las correderas.',
    'Si cambias puertas, revisa cercos y sentido de apertura antes de fabricar. Una hoja nueva no arregla un cerco torcido.',
    'Para presupuestar, envía fotos de cada armario, de las puertas y del balcón de frente y de lado.',
  ],
  galleryIntro:
    'De las puertas rotas al armario cerrado y la barandilla nueva del balcón en Gavà.',
  gallery: [
    {
      src: `${IMG}/antes-01-puerta-bano.webp`,
      alt: 'Puerta de baño antigua rota, con la cerradura saltada, antes del cambio en Gavà',
      caption: 'Antes — puerta de baño rota',
      phase: 'antes',
    },
    {
      src: `${IMG}/antes-02-puertas-antiguas.webp`,
      alt: 'Puertas interiores blancas antiguas antes del cambio en una vivienda de Gavà',
      caption: 'Antes — puertas interiores antiguas',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-01-armario-sin-puertas.webp`,
      alt: 'Armario empotrado sin puertas, con baldas y cajones, durante el montaje en Gavà',
      caption: 'Proceso — armario montado, aún sin frentes',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-02-armario-montado.webp`,
      alt: 'Interior de armario empotrado con barra y cajonera, hueco aún sin rematar en Gavà',
      caption: 'Proceso — interior de armario y hueco abierto',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-03-puertas-nuevas.webp`,
      alt: 'Puertas interiores nuevas ya colocadas durante la obra en Gavà',
      caption: 'Proceso — puertas nuevas ya colocadas',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-04-barandilla-montaje.webp`,
      alt: 'Barandilla metálica de balcón en montaje en una vivienda de Gavà',
      caption: 'Proceso — barandilla del balcón en montaje',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-armario-blanco.webp`,
      alt: 'Armario empotrado blanco con puertas correderas cerrado en Gavà',
      caption: 'Después — armario corredero cerrado',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-armario-espejo.webp`,
      alt: 'Armario empotrado con puerta de espejo y cajones abiertos en Gavà',
      caption: 'Después — armario con frente de espejo',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-armario-dormitorio.webp`,
      alt: 'Segundo armario empotrado de frentes claros en un dormitorio de Gavà',
      caption: 'Después — armario en otro dormitorio',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-04-puertas-recibidor.webp`,
      alt: 'Puertas interiores nuevas en el recibidor de una vivienda de Gavà',
      caption: 'Después — puertas nuevas en el paso',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-05-puerta-bano.webp`,
      alt: 'Puerta de baño nueva ya instalada en la vivienda de Gavà',
      caption: 'Después — puerta de baño nueva',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-06-barandilla.webp`,
      alt: 'Barandilla metálica terminada en el balcón de una vivienda de Gavà',
      caption: 'Después — barandilla del balcón terminada',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Carpintería', href: '/carpinteria' },
    { name: 'Reformas de terrazas y balcones', href: '/reformas-terrazas-balcones' },
  ],
  faqs: [
    {
      question: '¿Este caso cambia solo los armarios o también las puertas?',
      answer:
        'Cambia armarios empotrados, puertas interiores y la barandilla del balcón. Son tres trabajos de la misma vivienda, no un único mueble suelto.',
    },
    {
      question: '¿Los armarios se entregan con el interior a medida?',
      answer:
        'Sí. El interior lleva baldas, barra y cajones, y el frente cierra con correderas. El espejo se usó en uno de los armarios, no en todos.',
    },
    {
      question: '¿Cuánto cuesta cambiar armarios y puertas en Gavà?',
      answer:
        'Pesan el número de huecos, si hay correderas o espejo, el estado de los cercos y los metros de barandilla. Cerramos precio midiendo la vivienda, no con un pack cerrado de catálogo.',
    },
    {
      question: '¿El presupuesto puede cambiar al abrir el hueco del armario?',
      answer:
        'Lo pactado no cambia. Si al desmontar aparece un nicho irregular o un cerco que obliga a otro remate, te lo enseñamos y lo valoramos antes de seguir.',
    },
    {
      question: '¿Hacéis armarios y barandillas en Gavà?',
      answer:
        'Sí. Unas fotos de cada armario, de las puertas y del balcón bastan para orientarte antes de la visita.',
    },
    {
      question: '¿La barandilla del balcón entra en el mismo presupuesto?',
      answer:
        'Se puede pedir en la misma visita. El precio de la barandilla depende de los metros de frente y del anclaje; no se mezcla con el hueco de cada armario.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'estos armarios y la barandilla'],
  closingCta: {
    title: '¿Tus armarios, puertas o la barandilla ya no cumplen?',
    description:
      'Envíanos fotos de los huecos y del balcón: te proponemos un alcance por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto de carpintería',
    buttonHref: '/contacto',
    features: ['Fotos de huecos y balcón', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Cambio de armarios empotrados, puertas interiores y barandilla de balcón en Gavà.',
};
