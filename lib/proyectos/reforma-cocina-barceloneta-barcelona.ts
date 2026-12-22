import type { Project } from './types';

const IMG = '/images/proyectos/reforma-cocina-barceloneta-barcelona';

export const project: Project = {
  slug: 'reforma-cocina-barceloneta-barcelona',
  title: 'Reforma de cocina — la Barceloneta, Barcelona',
  metaTitle: 'Reforma de cocina en la Barceloneta | Reformix',
  metaDescription:
    'Reforma de cocina en la Barceloneta, Barcelona: montaje, frente alicatado, fontanería y filtro de ósmosis. El suelo de terracotta se conserva. Pide presupuesto.',
  h1: 'Reforma de cocina en la Barceloneta',
  subtitle:
    'Cocina pequeña rehecha con muebles blancos, frente de azulejo y fontanería. El suelo de terracotta original se mantiene.',
  heroImage: `${IMG}/despues-02-cocina-acabada.webp`,
  heroImageAlt:
    'Cocina blanca acabada en la Barceloneta con frente de azulejo, campana y placa sobre encimera de madera',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de reforma de cocina',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'barcelona',
  barrio: 'la Barceloneta',
  serviceSlugs: [
    'reformas-cocinas',
    'montaje-muebles-cocinas',
    'alicatado',
    'fontaneria',
  ],
  keywords: [
    'reforma cocina la Barceloneta',
    'reforma cocina Barcelona',
    'montaje cocina blanca Barcelona',
    'alicatado frente cocina la Barceloneta',
    'fontanería cocina Barcelona',
    'ósmosis cocina la Barceloneta',
    'presupuesto reforma cocina Barcelona',
  ],
  ficha: {
    tipo: 'Cocina en vivienda',
    zona: 'Barcelona (la Barceloneta)',
    trabajos:
      'Montaje de cocina blanca, alicatado de frente, fontanería y colocación de filtro de ósmosis; suelo de terracotta conservado',
    sistema: 'Montaje + alicatado de frente + fontanería',
    remates: 'Frente de azulejo blanco, campana y encimera de madera',
  },
  headings: {
    reto: 'Una cocina estrecha donde caben lavadora, horno y filtro de agua',
    solucion: 'Montar la cocina blanca, alicatar el frente y dejar el suelo existente',
    proceso: 'Cómo reformamos esta cocina en la Barceloneta',
    resultado: 'Cocina blanca, frente alicatado y terracotta original, lista para el uso diario',
    takeaways: 'Qué cerrar antes de reformar una cocina pequeña en Barcelona',
  },
  reto:
    'En esta vivienda de la Barceloneta, en Barcelona, la cocina es pequeña y tenía que seguir alojando lavadora, lavavajillas, placa, calentador, filtro de ósmosis y cajones. Un mueble de catálogo no cabe si primero no se listan esos equipos. Había que montar altos y bajos, alicatar el frente y resolver la fontanería, conservando el suelo de terracotta. El riesgo era forzar un pavimento nuevo o un frente que tapara tomas y caldera.',
  solucion:
    'Cubrimos montaje de la cocina blanca, alicatado del frente, fontanería y la colocación del filtro de ósmosis bajo el fregadero. El suelo de terracotta se conserva: el alcance es mueble, frente e instalaciones, no un pavimento nuevo. El presupuesto se cierra midiendo la cocina real y lo que hay que encajar, no con un precio de cocina tipo.',
  proceso: [
    {
      title: 'Tomas, caldera y espacio útil',
      text: 'Con la cocina abierta se ven caldera, tomas y el suelo de terracotta. En un espacio tan justo, el montaje va pieza a pieza: primero saber qué cabe, después colgar muebles.',
    },
    {
      title: 'Mueble alto y frente en alicatado',
      text: 'Colocamos el mueble alto con tiradores negros y alicatamos el frente en blanco sobre la encimera de madera. La campana entra en su sitio antes de cerrar el hueco de la placa.',
    },
    {
      title: 'Frente rematado y cocina en uso',
      text: 'Cerramos el frente, la campana y la placa sobre la encimera de madera. El suelo sigue siendo la terracotta original.',
    },
  ],
  resultado:
    'La cocina de la Barceloneta quedó con muebles blancos, tiradores negros, frente de azulejo, campana y placa sobre la encimera de madera. El filtro de ósmosis forma parte de la fontanería. El suelo de terracotta se conserva, como se decidió en el alcance.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Vas a reformar la cocina en Barcelona?',
    description:
      'Revisamos medidas, fontanería y qué suelo se conserva antes de cerrar alcance.',
    buttonText: 'Pedir presupuesto de reforma de cocina',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'En una cocina pequeña, lista primero lavadora, horno, caldera y filtro. El mueble se monta después de saber qué cabe.',
    'Si el suelo existente se conserva, dilo en el alcance. Un frente nuevo no obliga a cambiar la terracotta.',
    'Para presupuestar, envía fotos de la cocina actual, de las tomas de agua y de lo que quieres conservar.',
  ],
  galleryIntro:
    'De la cocina en obra y el mueble alto al frente alicatado y el acabado blanco en la Barceloneta.',
  gallery: [
    {
      src: `${IMG}/proceso-01-cocina-en-obra.webp`,
      alt: 'Cocina en obra en la Barceloneta con caldera, mueble abierto y suelo de terracotta',
      caption: 'Proceso — cocina en obra, instalaciones a la vista',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-02-penal-alto.webp`,
      alt: 'Mueble alto blanco con tiradores negros durante el montaje de cocina en la Barceloneta',
      caption: 'Proceso — mueble alto ya montado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-03-frente-alicatado.webp`,
      alt: 'Frente de cocina alicatado en blanco con campana y hueco de placa en la Barceloneta',
      caption: 'Proceso — frente alicatado, placa todavía sin cerrar',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-frente-acabado.webp`,
      alt: 'Frente de cocina acabado con azulejo blanco y campana en la Barceloneta',
      caption: 'Después — frente de azulejo rematado',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-cocina-acabada.webp`,
      alt: 'Cocina acabada en la Barceloneta con muebles blancos, placa, horno y frente de azulejo',
      caption: 'Después — cocina blanca lista para el uso',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Reformas de cocinas', href: '/reformas-cocinas' },
    { name: 'Montaje de muebles de cocina', href: '/montaje-muebles-cocinas' },
    { name: 'Alicatado', href: '/alicatado' },
    { name: 'Fontanería', href: '/fontaneria' },
  ],
  faqs: [
    {
      question: '¿Se cambió el suelo de la cocina?',
      answer:
        'No. Se conservó el suelo de terracotta. El trabajo fue montaje de muebles, frente de azulejo blanco y fontanería.',
    },
    {
      question: '¿El filtro de ósmosis entra en esta reforma?',
      answer:
        'Sí, forma parte de la fontanería de esta cocina, bajo el fregadero.',
    },
    {
      question: '¿Cuánto cuesta una reforma de cocina como esta en la Barceloneta?',
      answer:
        'Pesan las medidas reales, la fontanería, el alicatado del frente y si hay que encajar lavadora, horno y filtro de agua. Cerramos precio midiendo la cocina, no con una tarifa fija.',
    },
    {
      question: '¿Puede cambiar el presupuesto al abrir la cocina?',
      answer:
        'Lo pactado no cambia. Si aparece una toma o un soporte en mal estado, te lo enseñamos y lo valoramos antes de seguir.',
    },
    {
      question: '¿Hacéis reformas de cocina en la Barceloneta y el resto de Barcelona?',
      answer:
        'Sí. Unas fotos de la cocina actual y de las tomas bastan para orientarte antes de la visita.',
    },
    {
      question: '¿Caben lavadora y lavavajillas en una cocina tan pequeña?',
      answer:
        'En esta cocina sí, porque el montaje se replanteó con esos equipos. Si se pide un mueble de catálogo sin listarlos, alguno se queda fuera.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta reforma de cocina'],
  closingCta: {
    title: '¿Quieres reformar tu cocina con un alcance claro?',
    description:
      'Envíanos fotos de la cocina: te proponemos un alcance por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto de reforma de cocina',
    buttonHref: '/contacto',
    features: ['Fotos de la cocina', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Reforma de cocina en la Barceloneta: muebles blancos, frente alicatado y suelo de terracotta conservado.',
};
