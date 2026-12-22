import type { Project } from './types';

const IMG = '/images/proyectos/reforma-integral-economica-eixample-barcelona';

export const project: Project = {
  slug: 'reforma-integral-economica-eixample-barcelona',
  title: 'Reforma integral económica — Eixample, Barcelona',
  metaTitle: 'Integral económica en el Eixample | Reformix',
  metaDescription:
    'Reforma integral económica en el Eixample, Barcelona: cocina, baño alicatado, laminado, pintura y puertas. Pide presupuesto.',
  h1: 'Reforma integral económica en el Eixample',
  subtitle:
    'Piso actualizado con cocina montada, baño de aspecto mármol, laminado, pintura y puerta de entrada nueva.',
  heroImage: `${IMG}/despues-03-cocina-acabada.webp`,
  heroImageAlt:
    'Cocina acabada en el Eixample con muebles blancos, encimera oscura, gas y frente de aspecto mármol',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de reforma integral',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'barcelona',
  barrio: "l'Eixample",
  serviceSlugs: [
    'reformas-integrales-pisos',
    'reformas-cocinas',
    'reformas-banos',
    'montaje-muebles-cocinas',
    'alicatado',
    'pintura-interior',
    'carpinteria',
  ],
  keywords: [
    'reforma integral Eixample',
    'reforma integral Barcelona',
    'reforma económica piso Barcelona',
    'reforma cocina Eixample',
    'reforma baño Eixample',
    'suelo laminado Eixample',
    'presupuesto reforma integral Barcelona',
  ],
  ficha: {
    tipo: 'Piso en reforma integral económica',
    zona: "Barcelona (l'Eixample)",
    trabajos:
      'Cocina, baño alicatado, pintura, suelo laminado, puertas interiores y puerta de entrada',
    sistema: 'Alicatado de gran formato + montaje de cocina + laminado + pintura',
    remates: 'Puerta de entrada blanca, interfono y carpintería interior',
  },
  headings: {
    reto: 'Un piso que había que actualizar sin inflar el alcance',
    solucion: 'Alicatar, montar cocina, laminar, pintar y cambiar puertas',
    proceso: 'Cómo hicimos esta reforma integral en el Eixample',
    resultado: 'Cocina, baño, pasillo y entrada listos para vivir',
    takeaways: 'Qué cerrar antes de una reforma integral económica en el Eixample',
  },
  reto:
    'En esta vivienda del Eixample, en Barcelona, el piso pedía una actualización completa sin tocar la distribución. El pasillo hacia la entrada llegaba con el techo abierto y el parquet viejo; el baño, en desmontaje, todavía con el inodoro colocado y el suelo oscuro levantado. Había que rehacer el baño con alicatado de aspecto mármol, montar la cocina, colocar laminado, pintar y cambiar puertas, incluida la de entrada. El alcance es económico: cocina, baño, suelo y carpintería, no un cambio de tabiques.',
  solucion:
    'Alicatamos en gran formato, montamos la cocina, colocamos laminado, pintamos y renovamos la carpintería de puertas. El presupuesto se cierra midiendo el piso real y lo que se puede conservar, no con un precio de reforma integral tipo. En una reforma económica el orden importa: primero techo y baño abiertos, después alicatado y laminado, y al final cocina, pintura y puerta de entrada.',
  proceso: [
    {
      title: 'Abrir pasillo y desmontar el baño',
      text: 'Empezamos por el pasillo hacia la entrada, con el techo abierto y el parquet viejo, y por el baño picado con el inodoro todavía en su sitio. Con esas dos zonas abiertas se ve qué hay que rehacer antes de alicatar o laminar.',
    },
    {
      title: 'Enlucido, alicatado y laminado',
      text: 'Enlucimos el pasillo, colocamos el gran formato en crucetas y alicatamos el baño, todavía con el inodoro antiguo puesto. Después montamos la ducha y laminamos el recibidor, con la puerta de entrada marrón aún sin cambiar.',
    },
    {
      title: 'Baño, cocina y puertas acabadas',
      text: 'Cerramos con puerta interior blanca sobre laminado, baño con mueble, inodoro y espejo, cocina blanca con encimera oscura y puerta de entrada nueva con interfono. El piso vuelve a circularse como vivienda.',
    },
  ],
  resultado:
    'El piso del Eixample quedó con baño de aspecto mármol, mueble de lavabo, grifería negra e inodoro, cocina blanca con encimera oscura, placa de gas, campana y fregadero, laminado gris, puerta interior blanca y puerta de entrada nueva. El pasillo y el recibidor se leen ya acabados. El conjunto es una reforma integral económica: cocina, baño, suelo y puertas, no un cambio de tabiques.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Vas a actualizar un piso en el Eixample?',
    description:
      'Revisamos cocina, baño, suelos y puertas antes de cerrar alcance.',
    buttonText: 'Pedir presupuesto de reforma integral',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'En una reforma económica, separa cocina, baño y suelo de lo que solo se pinta. El precio cambia si el baño entra entero.',
    'Si el techo del pasillo o el baño ya están abiertos, enseña esas zonas en la visita. El precio cambia si hay que rehacer soporte o instalaciones.',
    'Para presupuestar, envía fotos de cocina, baño, suelos y de la puerta de entrada.',
  ],
  galleryIntro:
    'Del pasillo abierto y el baño en desmontaje al alicatado, el laminado y la cocina acabada en el Eixample.',
  gallery: [
    {
      src: `${IMG}/antes-01-pasillo-techo-abierto.webp`,
      alt: 'Pasillo hacia la entrada en el Eixample, con techo abierto y parquet viejo',
      caption: 'Antes — pasillo con techo abierto',
      phase: 'antes',
    },
    {
      src: `${IMG}/antes-02-bano-en-desmontaje.webp`,
      alt: 'Baño en desmontaje en el Eixample, con inodoro todavía colocado y paredes picadas',
      caption: 'Antes — baño en desmontaje',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-01-pasillo-enlucido.webp`,
      alt: 'Pasillo enlucido en el Eixample, con techo en reparación y huecos de puerta abiertos',
      caption: 'Proceso — pasillo enlucido',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-02-alicatado-gran-formato.webp`,
      alt: 'Alicatado de gran formato en crucetas durante la reforma en el Eixample',
      caption: 'Proceso — alicatado de gran formato',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-03-bano-alicatado.webp`,
      alt: 'Baño alicatado en el Eixample, todavía con el inodoro antiguo colocado',
      caption: 'Proceso — baño en alicatado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-04-bano-casi-montado.webp`,
      alt: 'Baño casi montado en el Eixample, con ducha de vidrio y plato oscuro',
      caption: 'Proceso — baño casi montado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-05-recibidor-laminado.webp`,
      alt: 'Recibidor con laminado en el Eixample, todavía con la puerta de entrada marrón',
      caption: 'Proceso — recibidor con laminado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-puerta-laminado.webp`,
      alt: 'Puerta interior blanca y suelo laminado gris acabados en el Eixample',
      caption: 'Después — puerta y laminado',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-bano-acabado.webp`,
      alt: 'Baño acabado en el Eixample con alicatado de aspecto mármol, mueble e inodoro',
      caption: 'Después — baño acabado',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-cocina-acabada.webp`,
      alt: 'Cocina acabada en el Eixample con muebles blancos, encimera oscura y placa de gas',
      caption: 'Después — cocina montada',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-04-puerta-entrada.webp`,
      alt: 'Puerta de entrada blanca con interfono en el piso reformado del Eixample',
      caption: 'Después — puerta de entrada',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Reformas integrales de pisos', href: '/reformas-integrales-pisos' },
    { name: 'Reformas de cocinas', href: '/reformas-cocinas' },
    { name: 'Reformas de baños', href: '/reformas-banos' },
    { name: 'Montaje de muebles de cocina', href: '/montaje-muebles-cocinas' },
    { name: 'Alicatado', href: '/alicatado' },
    { name: 'Pintura interior', href: '/pintura-interior' },
    { name: 'Carpintería', href: '/carpinteria' },
  ],
  faqs: [
    {
      question: '¿Esta reforma integral cambia la distribución del piso?',
      answer:
        'No. El alcance es económico: actualizar baño, cocina, laminado, pintura y puertas, incluida la de entrada. No se mueven tabiques ni se rehace la planta.',
    },
    {
      question: '¿La cocina se monta entera, con encimera y campana?',
      answer:
        'Sí. El alcance incluye el montaje de la cocina blanca con encimera oscura, placa de gas, campana y fregadero. El baño, el laminado y las puertas van en el mismo cierre de obra.',
    },
    {
      question: '¿Cuánto cuesta una reforma integral económica como esta en el Eixample?',
      answer:
        'Pesan el baño alicatado, la cocina, el laminado, la pintura y las puertas. Cerramos precio midiendo el piso, no con una tarifa por metro publicada.',
    },
    {
      question: '¿Puede cambiar el presupuesto al abrir el techo o al alicatar?',
      answer:
        'Lo pactado no cambia. Si aparece una instalación o un soporte en mal estado, te lo enseñamos y lo valoramos antes de seguir. Aquí el alcance se mantuvo en actualización de piso.',
    },
    {
      question: '¿Hacéis reformas integrales en el Eixample y el resto de Barcelona?',
      answer:
        'Sí. Trabajamos en el Eixample y en toda Barcelona. Unas fotos de cocina, baño y suelos bastan para orientarte antes de la visita.',
    },
    {
      question: '¿La puerta de entrada entra en esta reforma?',
      answer:
        'Sí. Se sustituye la puerta marrón del recibidor por una puerta blanca nueva con interfono, junto con el laminado de esa zona.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta reforma integral'],
  closingCta: {
    title: '¿Quieres actualizar tu piso con un alcance claro?',
    description:
      'Envíanos fotos del piso: te proponemos un alcance por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto de reforma integral',
    buttonHref: '/contacto',
    features: ['Fotos del piso', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Reforma integral económica en el Eixample: cocina, baño alicatado, laminado, pintura y puertas.',
};
