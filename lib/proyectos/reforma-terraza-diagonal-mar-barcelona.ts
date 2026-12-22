import type { Project } from './types';

const IMG = '/images/proyectos/reforma-terraza-diagonal-mar-barcelona';

export const project: Project = {
  slug: 'reforma-terraza-diagonal-mar-barcelona',
  title: 'Reforma de terraza y baño — Diagonal Mar, Barcelona',
  metaTitle: 'Terraza y baño en Diagonal Mar | Reformix',
  metaDescription:
    'Reforma de terraza y baño en Diagonal Mar, Barcelona: rastreles, tarima y alicatado de baño con bañera y mampara. Pide presupuesto.',
  h1: 'Reforma de terraza y baño en Diagonal Mar',
  subtitle:
    'Terraza de unos 70 m² con tarima nueva y baño realicatado, con bañera y mampara de vidrio.',
  heroImage: `${IMG}/despues-01-terraza-acabada.webp`,
  heroImageAlt:
    'Terraza acabada en Diagonal Mar con tarima nueva, barandilla de vidrio y vistas al entorno urbano',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de reforma de terraza',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'barcelona',
  barrio: 'Diagonal Mar i el Front Marítim del Poblenou',
  serviceSlugs: ['reformas-terrazas-balcones', 'reformas-banos', 'alicatado'],
  keywords: [
    'reforma terraza Diagonal Mar',
    'reforma terraza Barcelona',
    'cambio tarima terraza Barcelona',
    'reforma baño Diagonal Mar',
    'alicatado baño Barcelona',
    'mampara bañera Diagonal Mar',
    'presupuesto reforma terraza Barcelona',
  ],
  ficha: {
    tipo: 'Terraza y baño en vivienda',
    zona: 'Barcelona (Diagonal Mar i el Front Marítim del Poblenou)',
    trabajos:
      'Cambio de tarima de terraza sobre rastreles y reforma de baño con alicatado, bañera y mampara',
    sistema: 'Estructura de terraza + tarima + alicatado de baño',
    remates: 'Barandilla de vidrio, mampara y mueble de lavabo',
  },
  headings: {
    reto: 'Una terraza amplia y un baño que había que realicatar',
    solucion: 'Renovar rastreles y tarima, y dejar el baño con bañera y mampara',
    proceso: 'Cómo reformamos esta terraza y este baño en Diagonal Mar',
    resultado: 'Tarima nueva en terraza y baño con alicatado de aspecto mármol',
    takeaways: 'Qué cerrar antes de renovar una terraza y un baño en Barcelona',
  },
  reto:
    'En esta vivienda de Diagonal Mar i el Front Marítim del Poblenou, en Barcelona, la terraza de unos 70 m² tenía la tarima cansada y los rastreles a la vista, junto a la barandilla de vidrio. El baño pedía alicatado nuevo, bañera y mampara. Mezclar ambos oficios en un solo precio suele dejar uno de los dos a medias: una tabla nueva sobre un rastrel malo no cierra la terraza, y un azulejo nuevo no resuelve una bañera mal encajada. Había que renovar la tabla de terraza y alicatar el baño, cada uno con su medición.',
  solucion:
    'Cubrimos la renovación de la terraza —rastreles y tarima nueva— y la reforma del baño: alicatado, bañera, mampara, lavabo y espejo. El presupuesto se cierra midiendo la terraza real y el baño, no con un precio de terraza tipo ni de baño tipo. Se pueden pedir en la misma visita; el alcance de cada oficio se separa.',
  proceso: [
    {
      title: 'Rastreles y soporte de terraza',
      text: 'Levantamos la tarima vieja y revisamos rastreles junto a la barandilla de vidrio. La tabla nueva solo aguanta si el soporte está firme y el remate contra el vidrio queda resuelto.',
    },
    {
      title: 'Baño: alicatado, lavabo y bañera',
      text: 'Alicatamos el baño en aspecto mármol, colocamos lavabo y espejo, y encajamos la bañera con las paredes todavía en obra. El orden evita picar un azulejo recién puesto.',
    },
    {
      title: 'Tarima nueva y baño rematado',
      text: 'Cerramos la terraza con tarima nueva y la barandilla de vidrio. El baño queda con bañera, mampara de vidrio, lavabo doble y espejo, listo para el uso diario.',
    },
  ],
  resultado:
    'La terraza de Diagonal Mar quedó con tarima nueva y la barandilla de vidrio sobre el entorno urbano. El baño quedó con alicatado de aspecto mármol, bañera, mampara, lavabo doble y espejo. Son dos trabajos de la misma vivienda: terraza por un lado, baño por otro.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Vas a renovar terraza o baño en Barcelona?',
    description:
      'Revisamos rastreles, tarima y el estado del baño antes de cerrar alcance.',
    buttonText: 'Pedir presupuesto',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'En una terraza, mira primero los rastreles. Una tabla nueva sobre un soporte cansado no cierra el problema.',
    'Separa el alcance de terraza y el de baño. Cada oficio tiene su medición y su precio.',
    'Para presupuestar, envía fotos de la terraza actual, de la barandilla y del baño que quieres realicatar.',
  ],
  galleryIntro:
    'De los rastreles de terraza y el baño en alicatado a la tarima nueva y la bañera con mampara en Diagonal Mar.',
  gallery: [
    {
      src: `${IMG}/proceso-01-estructura-terraza.webp`,
      alt: 'Rastreles y piezas de tarima descubiertos en la terraza de Diagonal Mar',
      caption: 'Proceso — estructura de terraza a la vista',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-terraza-acabada.webp`,
      alt: 'Terraza acabada en Diagonal Mar con tarima nueva y barandilla de vidrio',
      caption: 'Después — terraza con tarima nueva',
      phase: 'despues',
    },
    {
      src: `${IMG}/proceso-02-bano-en-obra.webp`,
      alt: 'Baño en obra en Diagonal Mar con alicatado iniciado y espejo colocado',
      caption: 'Proceso — baño en obra',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-03-alicatado-marmol.webp`,
      alt: 'Alicatado de aspecto mármol en crucetas durante la reforma de baño en Diagonal Mar',
      caption: 'Proceso — alicatado de aspecto mármol',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-04-lavabo-espejo.webp`,
      alt: 'Lavabo y espejo colocados con el baño todavía en alicatado en Diagonal Mar',
      caption: 'Proceso — lavabo y espejo, alicatado en curso',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-05-banera-colocada.webp`,
      alt: 'Bañera colocada en baño alicatado, todavía sin mampara final en Diagonal Mar',
      caption: 'Proceso — bañera colocada, remate pendiente',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-02-banera-mampara.webp`,
      alt: 'Bañera con mampara de vidrio y alicatado de aspecto mármol en Diagonal Mar',
      caption: 'Después — bañera con mampara',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-bano-completo.webp`,
      alt: 'Baño acabado en Diagonal Mar con lavabo doble, espejo y puerta clara',
      caption: 'Después — baño completo',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Reformas de terrazas y balcones', href: '/reformas-terrazas-balcones' },
    { name: 'Reformas de baños', href: '/reformas-banos' },
    { name: 'Alicatado', href: '/alicatado' },
  ],
  faqs: [
    {
      question: '¿La terraza y el baño se presupuestan juntos?',
      answer:
        'Se pueden pedir en la misma visita, pero el alcance se separa: rastreles y tarima por un lado, alicatado, bañera y mampara por otro. Así el precio no mezcla dos oficios.',
    },
    {
      question: '¿El baño queda con bañera y mampara?',
      answer:
        'Sí. El baño queda con bañera, mampara de vidrio, lavabo doble y espejo.',
    },
    {
      question: '¿Cuánto cuesta renovar una terraza como esta en Diagonal Mar?',
      answer:
        'Pesan los metros reales, el estado de los rastreles, la tarima y el remate contra la barandilla. Cerramos precio midiendo la terraza, no con una tarifa por metro.',
    },
    {
      question: '¿Puede cambiar el presupuesto al levantar la tarima?',
      answer:
        'Lo pactado no cambia. Si aparece un rastrel o un soporte en mal estado, te lo enseñamos y lo valoramos antes de seguir.',
    },
    {
      question: '¿Hacéis terrazas y baños en Diagonal Mar y el resto de Barcelona?',
      answer:
        'Sí. Unas fotos de la terraza y del baño bastan para orientarte antes de la visita.',
    },
    {
      question: '¿Hace falta cambiar los rastreles o basta con la tarima?',
      answer:
        'Depende del soporte. Una tabla nueva sobre rastreles cansados no cierra la terraza. Aquí se revisó la estructura antes de colocar la tarima.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta terraza y este baño'],
  closingCta: {
    title: '¿Quieres renovar terraza o baño con un alcance claro?',
    description:
      'Envíanos fotos: te proponemos un alcance por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto',
    buttonHref: '/contacto',
    features: ['Fotos de terraza y baño', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Terraza y baño en Diagonal Mar: rastreles, tarima nueva, alicatado de aspecto mármol y bañera con mampara.',
};
