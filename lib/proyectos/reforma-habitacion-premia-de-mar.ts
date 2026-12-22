import type { Project } from './types';

const IMG = '/images/proyectos/reforma-habitacion-premia-de-mar';

export const project: Project = {
  slug: 'reforma-habitacion-premia-de-mar',
  title: 'Reforma de habitación — Premià de Mar',
  metaTitle: 'Reforma de habitación en Premià de Mar | Reformix',
  metaDescription:
    'Habitación en Premià de Mar: cierre de hornacina de armario, pintura de paredes y techo, y laminado claro. Pide presupuesto.',
  h1: 'Reforma de habitación en Premià de Mar',
  subtitle:
    'Hornacina del armario cerrada y habitación pintada; el alcance incluye también el laminado claro.',
  heroImage: `${IMG}/despues-01-habitacion-laminado.webp`,
  heroImageAlt:
    'Habitación reformada en Premià de Mar con la hornacina cerrada, paredes blancas y techo pintado',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de reforma de habitación',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'premia-de-mar',
  serviceSlugs: ['reformas-habitaciones', 'pintura-interior', 'carpinteria'],
  keywords: [
    'reforma habitación Premià de Mar',
    'cerrar hornacina armario Premià de Mar',
    'pintura habitación Maresme',
    'suelo laminado habitación Premià de Mar',
    'quitar armario empotrado Premià de Mar',
    'presupuesto reforma habitación Premià de Mar',
  ],
  ficha: {
    tipo: 'Habitación en vivienda',
    zona: 'Premià de Mar',
    trabajos:
      'Cierre de la hornacina del armario, pintura de paredes y techo, y cambio de suelo a laminado claro',
    sistema: 'Cierre de hueco + pintura + laminado',
    remates: 'Rodapié y encuentro de la pared nueva con el techo',
  },
  headings: {
    reto: 'Tras quitar el armario, el hueco rompía el paño y el suelo pedía cambio',
    solucion: 'Cerrar la hornacina, pintar y colocar laminado claro con rodapié',
    proceso: 'Del hueco del armario a la habitación pintada y el laminado',
    resultado: 'Paño continuo, techo pintado y laminado claro con rodapié',
    takeaways: 'Orden útil al quitar un armario empotrado',
  },
  reto:
    'En Premià de Mar, al quitar el armario empotrado, la hornacina rompía el paño: paredes crudas, marcas de anclaje, un cajón de madera en el hueco y el suelo oscuro todavía puesto. El techo y el perímetro pedían un cierre continuo; el pavimento no acompañaba una habitación más clara. Había que cerrar la hornacina, pintar paredes y techo y cambiar el suelo a laminado claro con rodapié. El orden importa: primero el paño, después la pintura, y el suelo cuando el polvo de obra ya ha bajado.',
  solucion:
    'Cerramos el hueco del armario, pintamos paredes y techo y colocamos laminado claro con rodapié. El precio se fija midiendo el hueco, el estado de las paredes y los metros de suelo, no con una tarifa de habitación tipo. Un paño a medias se nota en cuanto entra la luz lateral, así que el cierre de la hornacina va antes de pintar. El laminado y el rodapié cierran la estancia cuando el soporte ya está listo.',
  proceso: [
    {
      title: 'Sacar el armario y dejar el hueco limpio',
      text: 'Partimos de la hornacina abierta, con paredes sin acabar, marcas de anclaje y el suelo oscuro todavía en su sitio. Antes de cerrar hay que ver el estado del paño y decidir el encuentro con el techo.',
    },
    {
      title: 'Cerrar la hornacina y pintar el paño',
      text: 'Cerramos el hueco para dejar la pared continua y pintamos paño y techo. El encuentro de la pared nueva con el techo se remata en la misma pasada, sin una junta que vuelva a marcar el antiguo armario.',
    },
    {
      title: 'Laminado claro y rodapié',
      text: 'Cuando el polvo de cierre y lijado ya ha bajado, colocamos el laminado claro y el rodapié. La habitación queda con paño continuo, techo pintado y un suelo más claro que el pavimento de partida.',
    },
  ],
  resultado:
    'La habitación de Premià de Mar quedó con la hornacina cerrada, paredes y techo pintados, y laminado claro con rodapié. El hueco del armario deja de romper el paño. No es un cambio de mueble: es cerrar un hueco y renovar la estancia.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Vas a quitar un armario y cerrar la hornacina en Premià de Mar?',
    description:
      'Miramos el hueco, las paredes y el suelo antes de fijar el alcance por escrito.',
    buttonText: 'Pedir presupuesto de reforma de habitación',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'Cierra la hornacina antes de pintar. Un paño a medias se nota en cuanto entra la luz lateral.',
    'Coloca el laminado cuando el polvo de obra ya ha bajado: primero cierre y lijado, después suelo.',
    'Para orientar precio, bastan fotos del hueco, de las paredes y del suelo actual.',
  ],
  galleryIntro:
    'De la hornacina abierta a la pared cerrada y la habitación pintada en Premià de Mar.',
  gallery: [
    {
      src: `${IMG}/antes-01-nicho-armario.webp`,
      alt: 'Hornacina de armario abierta en una habitación de Premià de Mar, con paredes crudas y suelo oscuro',
      caption: 'Antes — hornacina del armario abierta',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-01-pared-cerrada.webp`,
      alt: 'Pared blanca cerrada en el lugar de la hornacina, con techo pintado en Premià de Mar',
      caption: 'Proceso — pared cerrada y techo pintado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-habitacion-laminado.webp`,
      alt: 'Habitación reformada en Premià de Mar con pared continua y techo pintado',
      caption: 'Después — habitación pintada y hornacina cerrada',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Reformas de habitaciones', href: '/reformas-habitaciones' },
    { name: 'Pintura interior', href: '/pintura-interior' },
    { name: 'Carpintería', href: '/carpinteria' },
  ],
  faqs: [
    {
      question: '¿Hay que cerrar la hornacina antes de pintar?',
      answer:
        'Sí. Un paño a medias se nota con la luz lateral. Primero se cierra el hueco y se remata el encuentro con el techo; después se pinta y se coloca el laminado.',
    },
    {
      question: '¿El laminado entra en el presupuesto de esta habitación?',
      answer:
        'Sí. El alcance incluye cerrar la hornacina, pintar paredes y techo y colocar laminado claro con rodapié. El precio se mide con el hueco, las paredes y los metros de suelo.',
    },
    {
      question: '¿De qué depende el precio de una habitación así en Premià de Mar?',
      answer:
        'Del tamaño del hueco, del estado de las paredes y de los metros de laminado. Medimos la estancia; no usamos una tarifa fija por habitación.',
    },
    {
      question: '¿Qué pasa si al abrir el hueco o levantar el suelo aparece un soporte peor?',
      answer:
        'El precio pactado se mantiene. Si el soporte o el pavimento salen peores de lo previsto, lo enseñamos y lo valoramos antes de seguir.',
    },
    {
      question: '¿Reformáis habitaciones en Premià de Mar y el Maresme?',
      answer:
        'Sí. Con fotos del hueco, de las paredes y del suelo actual orientamos el alcance en Premià de Mar.',
    },
    {
      question: '¿Hay que cambiar también la puerta?',
      answer:
        'Aquí el trabajo se centró en la hornacina, la pintura y el suelo. Si la puerta pide cambio, se valora aparte y se deja por escrito.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta reforma de habitación'],
  closingCta: {
    title: '¿Quieres cerrar la hornacina y renovar la habitación?',
    description:
      'Envía fotos del hueco y del suelo: te devolvemos un alcance por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto de reforma de habitación',
    buttonHref: '/contacto',
    features: ['Fotos de la habitación', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Reforma de habitación en Premià de Mar: hornacina cerrada, pintura y laminado claro.',
};
