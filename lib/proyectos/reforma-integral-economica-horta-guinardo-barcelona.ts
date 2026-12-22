import type { Project } from './types';

const IMG = '/images/proyectos/reforma-integral-economica-horta-guinardo-barcelona';

export const project: Project = {
  slug: 'reforma-integral-economica-horta-guinardo-barcelona',
  title: 'Reforma integral económica — Horta-Guinardó, Barcelona',
  metaTitle: 'Reforma integral en Horta-Guinardó | Reformix',
  metaDescription:
    'Reforma integral económica en Horta-Guinardó, Barcelona: cocina, baño, pintura, laminado y galería. Pide presupuesto.',
  h1: 'Reforma integral económica en Horta-Guinardó',
  subtitle:
    'Piso actualizado con cocina montada, baño alicatado, pintura, suelo laminado y galería repasada.',
  heroImage: `${IMG}/despues-02-cocina-acabada.webp`,
  heroImageAlt:
    'Cocina acabada en Horta-Guinardó con muebles blancos, mesa redonda y suelo laminado gris',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de reforma integral',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'barcelona',
  barrio: 'Horta-Guinardó',
  serviceSlugs: [
    'reformas-integrales-pisos',
    'reformas-banos',
    'reformas-cocinas',
    'montaje-muebles-cocinas',
    'alicatado',
    'pintura-interior',
    'carpinteria',
    'reformas-terrazas-balcones',
    'fontaneria',
  ],
  keywords: [
    'reforma integral Horta-Guinardó',
    'reforma integral Barcelona',
    'reforma económica piso Barcelona',
    'reforma cocina Horta-Guinardó',
    'reforma baño Horta-Guinardó',
    'pintura interior Barcelona',
    'presupuesto reforma integral Barcelona',
  ],
  ficha: {
    tipo: 'Piso en reforma integral económica',
    zona: 'Barcelona (Horta-Guinardó)',
    trabajos:
      'Cocina, baño alicatado, pintura de paredes, techos, puertas y ventanas, suelo laminado, zócalos y galería',
    sistema: 'Pintura + laminado + alicatado + montaje de cocina',
    remates: 'Zócalos, carpintería pintada y grifería de ducha',
  },
  headings: {
    reto: 'Un piso que había que actualizar sin inflar el alcance',
    solucion: 'Pintar, laminar, alicatar el baño y montar la cocina',
    proceso: 'Cómo hicimos esta reforma integral en Horta-Guinardó',
    resultado: 'Cocina, estancias y galería listas, con baño alicatado',
    takeaways: 'Qué cerrar antes de una reforma integral económica en Barcelona',
  },
  reto:
    'En esta vivienda de Horta-Guinardó, en Barcelona, el piso pedía una actualización sin inflar el alcance. La galería-lavadero llegaba con lavadora y lavavajillas junto al fregadero, paredes sin repasar y suelo rojo. Había que pintar paredes, techos, puertas y ventanas, colocar laminado gris de aspecto piedra con zócalos, alicatar el baño, montar la cocina y dejar la galería usable. La terraza entra con pintura y cierre de policarbonato. El alcance es económico: actualizar el piso, no rehacer la distribución.',
  solucion:
    'Pintamos el interior y la carpintería, colocamos laminado, alicatamos el baño, montamos la cocina y resolvimos la grifería de ducha. El presupuesto se cierra midiendo el piso real y lo que se puede conservar, no con un precio de reforma integral tipo. En una reforma económica conviene separar lo que solo se pinta de lo que hay que alicatar o laminar: el baño entero mueve el precio más que un repaso de paredes.',
  proceso: [
    {
      title: 'Repaso de la galería-lavadero',
      text: 'Partimos de la galería con fregadero, mueble bajo y suelo rojo, paredes sin repasar y electrodomésticos todavía en su sitio. El objetivo era dejarla usable, no convertirla en otra estancia.',
    },
    {
      title: 'Alicatado del baño y grifería',
      text: 'Alicatamos el baño con el azulejo en crucetas, dejamos el nivel y las tomas preparadas y cerramos con la grifería de ducha. El alicatado y la fontanería van juntos, antes del remate final.',
    },
    {
      title: 'Cocina, estancias y galería acabadas',
      text: 'Montamos la cocina blanca sobre laminado gris, pintamos estancias y dormitorios y repasamos la galería. El comedor queda con mesa y sillas sobre el suelo nuevo, listo para el uso diario.',
    },
  ],
  resultado:
    'El piso de Horta-Guinardó quedó con cocina blanca, estancias pintadas y laminado gris, dormitorio y comedor renovados, y la galería con paredes claras y el mismo fregadero. El baño quedó alicatado, con ducha y grifería. El conjunto es una reforma integral económica: pintura, suelo, cocina y baño, no un cambio de tabiques.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Vas a actualizar un piso en Barcelona?',
    description:
      'Revisamos cocina, baño, pintura y suelo antes de cerrar alcance.',
    buttonText: 'Pedir presupuesto de reforma integral',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'En una reforma económica, separa lo que se pinta y lamina de lo que hay que alicatar. El precio cambia si el baño entra entero.',
    'Si la galería o el baño están más gastados que el salón, enséñalos primero. Ahí suele estar el trabajo que más mueve el presupuesto.',
    'Para presupuestar, envía fotos de cocina, baño, suelos y de lo que quieres conservar.',
  ],
  galleryIntro:
    'De la galería antes del repaso y el baño en alicatado a la cocina, las estancias y la galería acabadas en Horta-Guinardó.',
  gallery: [
    {
      src: `${IMG}/antes-01-galeria-lavadero.webp`,
      alt: 'Galería-lavadero antes de la reforma en Horta-Guinardó, con fregadero y suelo rojo',
      caption: 'Antes — galería-lavadero sin repasar',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-01-bano-alicatado.webp`,
      alt: 'Baño en alicatado en Horta-Guinardó, con crucetas y tomas todavía sin grifería final',
      caption: 'Proceso — baño en alicatado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-ducha-grifo.webp`,
      alt: 'Detalle de ducha acabada con grifería cromada en el baño de Horta-Guinardó',
      caption: 'Después — ducha con grifería',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-cocina-acabada.webp`,
      alt: 'Cocina acabada en Horta-Guinardó con muebles blancos, mesa redonda y laminado gris',
      caption: 'Después — cocina montada',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-cocina-puerta.webp`,
      alt: 'Cocina en Horta-Guinardó vista desde la puerta, con horno y muebles blancos',
      caption: 'Después — cocina desde la puerta',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-04-habitacion.webp`,
      alt: 'Estancia vacía acabada en Horta-Guinardó con paredes blancas y suelo laminado gris',
      caption: 'Después — estancia pintada y laminada',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-05-salon.webp`,
      alt: 'Comedor acabado en Horta-Guinardó con mesa, sillas y suelo laminado',
      caption: 'Después — comedor acabado',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-06-dormitorio.webp`,
      alt: 'Dormitorio acabado en Horta-Guinardó con paredes claras y suelo laminado gris',
      caption: 'Después — dormitorio acabado',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-07-galeria-pintada.webp`,
      alt: 'Galería repasada en Horta-Guinardó con fregadero, ventana y suelo rojo',
      caption: 'Después — galería pintada',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Reformas integrales de pisos', href: '/reformas-integrales-pisos' },
    { name: 'Reformas de baños', href: '/reformas-banos' },
    { name: 'Reformas de cocinas', href: '/reformas-cocinas' },
    { name: 'Montaje de muebles de cocina', href: '/montaje-muebles-cocinas' },
    { name: 'Alicatado', href: '/alicatado' },
    { name: 'Pintura interior', href: '/pintura-interior' },
    { name: 'Carpintería', href: '/carpinteria' },
    { name: 'Reformas de terrazas y balcones', href: '/reformas-terrazas-balcones' },
    { name: 'Fontanería', href: '/fontaneria' },
  ],
  faqs: [
    {
      question: '¿Esta reforma integral cambia la distribución del piso?',
      answer:
        'No. El alcance es económico: pintura, laminado, baño alicatado, cocina y galería. No se mueven tabiques ni se rehace la planta.',
    },
    {
      question: '¿El baño se alicata entero o solo se cambia la grifería?',
      answer:
        'Se alicata el baño y se cierra con ducha y grifería. En una reforma económica esa partida pesa más que pintar paredes, y por eso se mide aparte.',
    },
    {
      question: '¿Cuánto cuesta una reforma integral económica como esta en Horta-Guinardó?',
      answer:
        'Pesan la pintura, el laminado, el alicatado del baño, la cocina y si la terraza entra con pintura o cierre. Cerramos precio midiendo el piso, no con una tarifa por metro publicada.',
    },
    {
      question: '¿Puede cambiar el presupuesto al empezar a pintar o alicatar?',
      answer:
        'Lo pactado no cambia. Si aparece un soporte o una instalación en mal estado, te lo enseñamos y lo valoramos antes de seguir. Aquí el alcance se mantuvo en actualización de piso.',
    },
    {
      question: '¿Hacéis reformas integrales en Horta-Guinardó y el resto de Barcelona?',
      answer:
        'Sí. Trabajamos en Horta-Guinardó y en toda Barcelona. Unas fotos de cocina, baño y estancias bastan para orientarte antes de la visita.',
    },
    {
      question: '¿La terraza entra en esta reforma?',
      answer:
        'Sí. El alcance incluye pintura de terraza y cierre de policarbonato, además de cocina, baño, pintura, laminado y galería.',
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
    'Reforma integral económica en Horta-Guinardó: cocina, baño alicatado, pintura, laminado y galería repasada.',
};
