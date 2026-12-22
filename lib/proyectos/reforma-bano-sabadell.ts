import type { Project } from './types';

const IMG = '/images/proyectos/reforma-bano-sabadell';

export const project: Project = {
  slug: 'reforma-bano-sabadell',
  title: 'Reforma de baño — Sabadell',
  metaTitle: 'Reforma de baño en Sabadell | Reformix',
  metaDescription:
    'Reforma de baño en Sabadell: alicatado claro, ducha con mampara, mueble de madera, nichos con luz e inodoro suspendido. La puerta se mantiene. Pide presupuesto.',
  h1: 'Reforma de baño en Sabadell',
  subtitle:
    'Baño rehecho de instalaciones a acabado: formato claro, ducha con mampara, mueble de madera, nichos iluminados y puerta original.',
  heroImage: `${IMG}/despues-03-bano-completo.webp`,
  heroImageAlt:
    'Baño reformado en Sabadell con alicatado claro, ducha con mampara, mueble de madera y puerta original',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de reforma de baño',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'sabadell',
  serviceSlugs: ['reformas-banos', 'alicatado', 'fontaneria', 'electricidad'],
  keywords: [
    'reforma baño Sabadell',
    'reforma integral baño Sabadell',
    'alicatado baño Sabadell',
    'ducha con mampara Sabadell',
    'inodoro suspendido Sabadell',
    'nicho ducha con luz Sabadell',
    'mueble baño madera Sabadell',
    'presupuesto reforma baño Sabadell',
  ],
  ficha: {
    tipo: 'Baño en vivienda',
    zona: 'Sabadell',
    trabajos:
      'Demolición, fontanería, electricidad, alicatado, ducha con mampara, inodoro suspendido, mueble, nichos y toallero',
    sistema: 'Demolición + instalaciones + alicatado + sanitarios y mampara',
    remates: 'Nichos con luz, espejo, toallero y puerta original',
  },
  headings: {
    reto: 'Un baño picado hasta la base pide instalaciones nuevas, no solo azulejo',
    solucion: 'Reforma completa, de los tubos al acabado, sin cambiar la puerta',
    proceso: 'Cómo reformamos este baño en Sabadell',
    resultado: 'Baño claro, con ducha, nichos y la puerta de siempre',
    takeaways: 'Qué conviene cerrar antes de picar un baño en Sabadell',
  },
  reto:
    'En esta vivienda de Sabadell el baño se abrió hasta la base: paredes picadas, tubos a la vista, desagües en el suelo y el inodoro antiguo todavía en su sitio. Alicatar encima de eso habría dejado las fugas para más adelante. Había que rehacer agua y desagüe, alicatar con formato claro, montar ducha con plato y mampara, inodoro suspendido, mueble de madera, nichos con luz y toallero. La puerta se mantenía, como pedía el encargo: el remate tenía que encajar con el marco existente.',
  solucion:
    'Cubrimos demolición, nuevas tomas de agua y saneamiento, alicatado de paredes y suelo, ducha con mampara corredera, inodoro suspendido con cisterna oculta, mueble de lavabo, espejo, nichos iluminados y toallero. La electricidad se resolvió para esos puntos de luz y los mecanismos del baño. La puerta original se conservó. El presupuesto se cierra con el estado real de paredes e instalaciones, no con un precio de catálogo que ignore lo que aparece al picar.',
  proceso: [
    {
      title: 'Demolición y nuevas instalaciones',
      text: 'Partimos de paredes picadas, tubos de agua y desagües vistos. Replanteamos tomas, saneamiento y puntos eléctricos antes de cerrar. El inodoro antiguo se retiró cuando la cisterna oculta y el suspendido ya tenían su sitio.',
    },
    {
      title: 'Alicatado, plato y huecos de nicho',
      text: 'Con las instalaciones en su sitio, alicatamos paredes y suelo en formato claro y preparamos plato, pendientes y huecos de nicho. Si el nicho se marca tarde, el azulejo corta mal y la luz queda fuera de eje.',
    },
    {
      title: 'Sanitarios, mueble y remates',
      text: 'Montamos inodoro suspendido, mueble de madera, lavabo, espejo, mampara, nichos con luz y toallero. Ajustamos la mampara a la ducha y dejamos la puerta original en servicio.',
    },
  ],
  resultado:
    'El baño de Sabadell quedó con alicatado claro, ducha con mampara, mueble de madera, nichos iluminados, toallero e inodoro suspendido. La puerta se mantiene. Es un baño nuevo de uso diario, con instalaciones rehechas detrás del azulejo.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Vas a reformar el baño en Sabadell?',
    description:
      'Revisamos instalaciones, medidas y qué quieres conservar antes de cerrar alcance.',
    buttonText: 'Pedir presupuesto de reforma de baño',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'Si al picar aparecen tubos o un soporte dudoso, para y valora antes de alicatar. El azulejo nuevo no arregla una base mal resuelta.',
    'Decide pronto si la puerta se queda: el marco, el sentido de apertura y el encuentro con el alicatado cambian el remate.',
    'Para un presupuesto útil, envía fotos del baño actual, de las tomas y de lo que quieres conservar: ducha, bañera o puerta.',
  ],
  galleryIntro:
    'Del picado al baño terminado en Sabadell: instalaciones, alicatado claro, ducha con mampara y puerta original.',
  gallery: [
    {
      src: `${IMG}/antes-01-demolicion-tuberias.webp`,
      alt: 'Baño en demolición en Sabadell con paredes picadas, tubos de agua y desagües en el suelo',
      caption: 'Antes — demolición, tubos y desagües a la vista',
      phase: 'antes',
    },
    {
      src: `${IMG}/antes-02-inodoro-antiguo.webp`,
      alt: 'Baño picado en Sabadell con el inodoro antiguo todavía instalado durante la obra',
      caption: 'Antes — inodoro antiguo aún en su sitio',
      phase: 'antes',
    },
    {
      src: `${IMG}/despues-01-mueble-nichos.webp`,
      alt: 'Baño reformado en Sabadell con mueble de madera, espejo, nicho iluminado e inodoro suspendido',
      caption: 'Después — mueble, nichos e inodoro suspendido',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-ducha-mampara.webp`,
      alt: 'Ducha reformada en Sabadell con mampara corredera, plato y nicho con luz',
      caption: 'Después — ducha con mampara y nicho',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-bano-completo.webp`,
      alt: 'Baño completo reformado en Sabadell con ducha, mueble, toallero y puerta original',
      caption: 'Después — baño completo y puerta original',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Reformas de baños', href: '/reformas-banos' },
    { name: 'Alicatado', href: '/alicatado' },
    { name: 'Fontanería', href: '/fontaneria' },
    { name: 'Electricidad', href: '/electricidad' },
  ],
  faqs: [
    {
      question: '¿Esta reforma de baño en Sabadell cambió también la puerta?',
      answer:
        'No. La puerta original se mantuvo, como pedía el encargo. El trabajo se centró en demolición, instalaciones, alicatado, ducha, sanitarios, mueble y remates de luz.',
    },
    {
      question: '¿Qué incluye el acabado de este baño?',
      answer:
        'Alicatado claro, ducha con plato y mampara, inodoro suspendido, mueble de madera, espejo, nichos con luz y toallero. La puerta original se dejó en servicio.',
    },
    {
      question: '¿Cuánto cuesta una reforma de baño como esta en Sabadell?',
      answer:
        'Pesan el estado de las instalaciones al picar, el formato de alicatado, si hay ducha con mampara, inodoro suspendido y nichos con luz. Cerramos precio midiendo el baño concreto, no con una tarifa fija por metro.',
    },
    {
      question: '¿Puede subir el presupuesto una vez abiertas las paredes?',
      answer:
        'Lo pactado no cambia. Si aparece una tubería o un soporte en mal estado que no se veía, te lo enseñamos y lo valoramos por separado antes de seguir.',
    },
    {
      question: '¿Hacéis reformas de baño en Sabadell?',
      answer:
        'Sí. Unas fotos del baño actual, de las tomas y de lo que quieres conservar bastan para orientarte antes de la visita.',
    },
    {
      question: '¿Se puede conservar la puerta del baño?',
      answer:
        'En este baño sí. Si el marco está sano, se mantiene y el alicatado remata contra él. Un cerco torcido hay que cambiarlo antes de cerrar el frente.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta reforma de baño'],
  closingCta: {
    title: '¿Quieres reformar tu baño con un presupuesto claro?',
    description:
      'Envíanos fotos del baño y dinos qué quieres cambiar: te proponemos un alcance por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto de reforma de baño',
    buttonHref: '/contacto',
    features: ['Fotos del baño', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Reforma de baño en Sabadell: alicatado claro, ducha con mampara, nichos con luz y puerta original.',
};
