import type { Project } from './types';

const IMG = '/images/proyectos/reforma-bano-barceloneta-barcelona';

export const project: Project = {
  slug: 'reforma-bano-barceloneta-barcelona',
  title: 'Reforma de baño — la Barceloneta, Barcelona',
  metaTitle: 'Reforma de baño en la Barceloneta | Reformix',
  metaDescription:
    'Reforma de baño en la Barceloneta, Barcelona: saneamiento, cierre del bajante, alicatado, bañera y sanitarios. Pide presupuesto.',
  h1: 'Reforma de baño en la Barceloneta',
  subtitle:
    'Baño rehecho de instalaciones a acabado: bajante cerrado, bañera ajustada a pared, alicatado gris y sanitarios.',
  heroImage: `${IMG}/despues-01-bano-completo.webp`,
  heroImageAlt:
    'Baño reformado en la Barceloneta con alicatado gris, bañera con cortina, mueble de lavabo y espejo',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de reforma de baño',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'barcelona',
  barrio: 'la Barceloneta',
  serviceSlugs: ['reformas-banos', 'fontaneria', 'alicatado'],
  keywords: [
    'reforma baño la Barceloneta',
    'reforma baño Barcelona',
    'cambio bajante baño Barcelona',
    'alicatado baño la Barceloneta',
    'bañera baño Barcelona',
    'fontanería baño la Barceloneta',
    'presupuesto reforma baño Barcelona',
  ],
  ficha: {
    tipo: 'Baño en vivienda',
    zona: 'Barcelona (la Barceloneta)',
    trabajos:
      'Demolición, cambio de saneamiento y agua, cierre del bajante, alicatado, bañera, sanitarios y mueble',
    sistema: 'Instalaciones + cierre de bajante + alicatado + sanitarios',
    remates: 'Mueble de lavabo, espejo con luz, cortina de bañera y radiador',
  },
  headings: {
    reto: 'Un baño estrecho donde el bajante obligaba a encajar la bañera',
    solucion: 'Rehacer agua y desagüe, cerrar el rincón y alicatar hasta el acabado',
    proceso: 'Cómo reformamos este baño en la Barceloneta',
    resultado: 'Baño gris, bañera con cortina y mueble, listo para el uso diario',
    takeaways: 'Qué cerrar antes de reformar un baño estrecho en Barcelona',
  },
  reto:
    'En esta vivienda de la Barceloneta, en Barcelona, el baño estrecho tenía un rincón ocupado por el bajante. La bañera tenía que quedar lo más cerca posible de la pared; si el ángulo del desagüe no se resolvía antes de alicatar, el faldón y el paso quedaban torcidos. Había que cambiar saneamiento y alimentación, cerrar ese rincón, alicatar paredes y suelo, y colocar bañera, inodoro, mueble y cortina. En un baño de este ancho, unos centímetros cambian el uso diario.',
  solucion:
    'Cubrimos demolición, nuevas tuberías de desagüe y agua, cierre del ángulo del bajante, alicatado, colocación de bañera, sanitarios, mueble de lavabo, espejo con luz y cortina. El presupuesto se cierra midiendo el baño real y el estado de las instalaciones al picar, no con un precio de baño tipo.',
  proceso: [
    {
      title: 'Paredes picadas y bajante abierto',
      text: 'Abrimos el baño hasta el soporte y dejamos a la vista la roza del bajante y el radiador. Con el rincón descubierto se ve por qué no admitía un alicatado directo.',
    },
    {
      title: 'Saneamiento, alicatado y cierre del ángulo',
      text: 'Colocamos el nuevo desagüe, alicatamos y cerramos el rincón del bajante con fábrica y placa. Esa pieza es la que permite acercar la bañera a la pared.',
    },
    {
      title: 'Bañera, sanitarios y remates',
      text: 'La bañera entra con las paredes ya alicatadas. Después llegan inodoro, mueble, espejo con luz y cortina, con el radiador de nuevo en servicio.',
    },
  ],
  resultado:
    'El baño de la Barceloneta quedó con alicatado gris, bañera con cortina, inodoro, mueble de lavabo, espejo con luz y radiador. El rincón del bajante queda cerrado detrás del acabado. Es un baño nuevo de uso diario, con el desagüe resuelto antes del azulejo.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Vas a reformar el baño en Barcelona?',
    description:
      'Revisamos bajante, medidas y encaje de la bañera antes de cerrar alcance.',
    buttonText: 'Pedir presupuesto de reforma de baño',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'Si el bajante ocupa un rincón, decide el cierre antes de alicatar. Un azulejo nuevo no resuelve un ángulo mal resuelto.',
    'Mide la bañera contra la pared real, no contra el plano. En un baño estrecho, unos centímetros cambian el paso y el faldón.',
    'Para presupuestar, envía fotos del baño actual, del desagüe y de lo que quieres conservar.',
  ],
  galleryIntro:
    'Del baño picado y el bajante abierto al alicatado gris y la bañera terminada en la Barceloneta.',
  gallery: [
    {
      src: `${IMG}/proceso-01-paredes-picadas.webp`,
      alt: 'Baño en demolición en la Barceloneta con paredes picadas y roza del bajante',
      caption: 'Proceso — paredes picadas y bajante abierto',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-02-saneamiento.webp`,
      alt: 'Nuevo tubo de saneamiento y suelo levantado durante la reforma de baño en la Barceloneta',
      caption: 'Proceso — saneamiento nuevo y suelo abierto',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-03-inicio-alicatado.webp`,
      alt: 'Inicio de alicatado en baño de la Barceloneta con bajante y ventana al fondo',
      caption: 'Proceso — arranque del alicatado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-04-alicatado-paredes.webp`,
      alt: 'Paredes de baño alicatadas con crucetas durante la reforma en la Barceloneta',
      caption: 'Proceso — alicatado de paredes',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-05-cierre-bajante.webp`,
      alt: 'Rincón del bajante cerrado con fábrica y placa antes de colocar la bañera en la Barceloneta',
      caption: 'Proceso — cierre del rincón del bajante',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-06-banera-colocada.webp`,
      alt: 'Bañera colocada en baño alicatado con el frente todavía abierto en la Barceloneta',
      caption: 'Proceso — bañera colocada, frente aún abierto',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-07-sanitarios.webp`,
      alt: 'Baño con inodoro y bañera colocados, todavía sin mueble ni cortina final en la Barceloneta',
      caption: 'Proceso — sanitarios colocados, remate pendiente',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-bano-completo.webp`,
      alt: 'Baño acabado en la Barceloneta con mueble de lavabo, espejo con luz, inodoro y cortina de bañera',
      caption: 'Después — baño completo',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-banera-cortina.webp`,
      alt: 'Bañera con cortina, radiador y alicatado gris en el baño reformado de la Barceloneta',
      caption: 'Después — bañera con cortina',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Reformas de baños', href: '/reformas-banos' },
    { name: 'Fontanería', href: '/fontaneria' },
    { name: 'Alicatado', href: '/alicatado' },
  ],
  faqs: [
    {
      question: '¿Qué pasó con el rincón del bajante?',
      answer:
        'Se cerró el ángulo para poder acercar la bañera a la pared. Sin ese cierre, el faldón y el paso del baño estrecho quedaban condicionados por el desagüe.',
    },
    {
      question: '¿El acabado incluye mueble y cortina?',
      answer:
        'Sí. El baño queda con mueble de lavabo, espejo con luz, inodoro, bañera con cortina y radiador.',
    },
    {
      question: '¿Cuánto cuesta una reforma de baño como esta en la Barceloneta?',
      answer:
        'Pesan el estado del saneamiento al picar, el cierre del bajante, el alicatado y si hay bañera, mueble y cortina. Cerramos precio midiendo el baño, no con una tarifa fija.',
    },
    {
      question: '¿Puede cambiar el presupuesto al abrir el suelo?',
      answer:
        'Lo pactado no cambia. Si aparece un desagüe o un soporte en mal estado, te lo enseñamos y lo valoramos antes de seguir.',
    },
    {
      question: '¿Hacéis reformas de baño en la Barceloneta y el resto de Barcelona?',
      answer:
        'Sí. Unas fotos del baño actual y del desagüe bastan para orientarte antes de la visita.',
    },
    {
      question: '¿Se puede poner bañera si el bajante ocupa un rincón?',
      answer:
        'Sí, si el ángulo se cierra antes de alicatar. En este baño esa pieza permitió acercar la bañera a la pared sin torcer el paso.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta reforma de baño'],
  closingCta: {
    title: '¿Quieres reformar tu baño con un alcance claro?',
    description:
      'Envíanos fotos del baño: te proponemos un alcance por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto de reforma de baño',
    buttonHref: '/contacto',
    features: ['Fotos del baño', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Reforma de baño en la Barceloneta: saneamiento, cierre del bajante, alicatado gris y bañera con cortina.',
};
