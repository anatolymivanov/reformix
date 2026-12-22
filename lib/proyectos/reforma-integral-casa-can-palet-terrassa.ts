import type { Project } from './types';

const IMG = '/images/proyectos/reforma-integral-casa-can-palet-terrassa';

export const project: Project = {
  slug: 'reforma-integral-casa-can-palet-terrassa',
  title: 'Reforma integral de casa — Can Palet, Terrassa',
  metaTitle: 'Reforma integral de casa en Terrassa | Reformix',
  metaDescription:
    'Reforma integral de casa de tres plantas en Can Palet, Terrassa: baños, cocina, calefacción, vinilo y escalera. Pide presupuesto.',
  h1: 'Reforma integral de casa en Can Palet, Terrassa',
  subtitle:
    'Casa de tres plantas en obra: baños, cocina con frente en espiga, radiadores nuevos, vinilo y escalera con peldaños claros.',
  heroImage: `${IMG}/despues-03-cocina-acabada.webp`,
  heroImageAlt:
    'Cocina blanca acabada con frente en espiga y suelo vinílico en una casa de Can Palet, Terrassa',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de rehabilitación',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'terrassa',
  barrio: 'Can Palet',
  serviceSlugs: [
    'rehabilitacion-casas',
    'reformas-banos',
    'reformas-cocinas',
    'montaje-muebles-cocinas',
    'calefaccion-climatizacion',
    'alicatado',
    'pladur',
    'carpinteria',
  ],
  keywords: [
    'reforma integral casa Terrassa',
    'reforma casa Can Palet',
    'reforma cocina Terrassa',
    'reforma baños casa Terrassa',
    'suelo vinílico Terrassa',
    'cambio radiadores Terrassa',
    'presupuesto reforma casa Terrassa',
  ],
  ficha: {
    tipo: 'Casa de tres plantas',
    zona: 'Terrassa (Can Palet)',
    trabajos:
      'Reforma de dos baños, cocina, cambio de radiadores, suelo vinílico, techos y remates de escalera',
    sistema: 'Rehabilitación de casa + baños + cocina + calefacción + vinilo',
    remates: 'Frente de cocina en espiga, peldaños claros y barandilla de madera conservada',
  },
  headings: {
    reto: 'Una casa de tres plantas abierta hasta techos, baños y cocina',
    solucion: 'Rehabilitar por plantas, con cocina, baños, calor y suelo en el mismo plan',
    proceso: 'Cómo reformamos esta casa en Can Palet',
    resultado: 'Cocina blanca, vinilo y escalera clara, con baños alicatados',
    takeaways: 'Qué cerrar antes de rehabilitar una casa en Terrassa',
  },
  reto:
    'En esta casa de tres plantas de Can Palet, en Terrassa, había que rehabilitar por plantas: techos abiertos, dos baños sin alicatar y una cocina que pedía frente, módulos y suelo nuevos. El arranque de obra dejaba sanitarios antiguos todavía en sitio. Había que cambiar radiadores, alicatar los baños, montar una cocina blanca con frente en espiga y llevar vinilo de tono madera por cocina y estancias. La escalera conservaba barandilla de madera; el acabado de paso es el peldaño claro y el vinilo en rellanos. En una casa así, techos, baños y calor se cierran antes que el suelo.',
  solucion:
    'Cubrimos demolición de acabados, preparación de paredes y techos, alicatado de baños, plato de ducha, cocina, montaje de módulos, cambio de radiadores y colocación de vinilo. El presupuesto se cierra midiendo plantas, huecos de baño y el estado de techos al abrir, no con un precio de casa tipo. Si se cambian radiadores, el paso de tuberías se deja resuelto antes de alicatar o pintar.',
  proceso: [
    {
      title: 'Abrir techos, baños y pasos',
      text: 'Empezamos con la casa abierta: baño estrecho sin alicatar, techos hasta la estructura y la puerta de madera todavía en obra junto a la escalera. Con la planta así se marcan instalaciones, calor y el orden de cierre.',
    },
    {
      title: 'Cocina, radiadores y vinilo',
      text: 'En cocina colocamos el frente en espiga, montamos los radiadores nuevos y nivelamos el suelo para el vinilo. Los módulos se montan con el frente ya hecho y el suelo protegido, para no estropear el pavimento recién puesto.',
    },
    {
      title: 'Alicatar baños y colocar el plato',
      text: 'En el baño largo alicatamos con el azulejo en crucetas y colocamos el plato de ducha. El sanitario suspendido y el nicho se rematan después del alicatado, cuando paredes y plato ya están en su sitio.',
    },
  ],
  resultado:
    'La casa de Can Palet quedó con cocina blanca, frente en espiga y vinilo, una estancia ya con el mismo suelo y una escalera de peldaños claros con la barandilla de madera. Los dos baños quedaron alicatados, con plato de ducha. El conjunto es una rehabilitación de casa, no un cambio puntual de una sola estancia.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Vas a rehabilitar una casa en Terrassa?',
    description:
      'Revisamos plantas, baños, cocina y calefacción antes de cerrar alcance.',
    buttonText: 'Pedir presupuesto de rehabilitación',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'En una casa de varias plantas, cierra primero techos, baños y calefacción: el vinilo y la cocina llegan después, cuando el soporte ya está estable.',
    'Si cambias radiadores, deja resuelto el paso de tuberías antes de alicatar o pintar. Un radiador nuevo sobre pared abierta se ve enseguida.',
    'Para presupuestar, envía fotos de cada planta, de los baños y de la cocina, y di qué quieres conservar: escalera, puertas o suelos.',
  ],
  galleryIntro:
    'De la casa abierta en Can Palet a la cocina blanca, el vinilo y la escalera clara.',
  gallery: [
    {
      src: `${IMG}/proceso-01-bano-estrecho.webp`,
      alt: 'Baño estrecho en obra con inodoro antiguo y techo abierto en una casa de Can Palet, Terrassa',
      caption: 'Proceso — baño estrecho antes de alicatar',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-02-casa-en-obra.webp`,
      alt: 'Casa en obra con techos abiertos, baño al fondo y cajas de puerta nuevas en Terrassa',
      caption: 'Proceso — casa abierta, techos y baño',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-03-puerta-escalera.webp`,
      alt: 'Puerta de madera antigua y escalera de mármol durante la reforma en Can Palet, Terrassa',
      caption: 'Proceso — puerta antigua y escalera en obra',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-04-frente-espiga.webp`,
      alt: 'Frente de cocina en espiga en colocación con crucetas en una casa de Terrassa',
      caption: 'Proceso — frente de cocina en espiga',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-05-cocina-radiadores.webp`,
      alt: 'Cocina alicatada con radiadores nuevos y techo de pladur todavía en obra en Terrassa',
      caption: 'Proceso — cocina alicatada y radiadores nuevos',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-06-suelo-vinilo.webp`,
      alt: 'Nivelación de suelo y primeras lamas de vinilo en la cocina de una casa en Terrassa',
      caption: 'Proceso — suelo nivelado y vinilo empezado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-07-vinilo-pared.webp`,
      alt: 'Colocación de vinilo junto a la pared de cocina en Can Palet, Terrassa',
      caption: 'Proceso — vinilo avanzando junto a la pared',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-08-modulos-cocina.webp`,
      alt: 'Módulos de cocina montados con frente en espiga y suelo protegido en Terrassa',
      caption: 'Proceso — módulos de cocina montados',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-09-bano-alicatado.webp`,
      alt: 'Baño largo en alicatado con crucetas y suelo antiguo en el umbral en Terrassa',
      caption: 'Proceso — baño largo en alicatado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-10-plato-ducha.webp`,
      alt: 'Plato de ducha colocado sobre el suelo antiguo de un baño en obra en Terrassa',
      caption: 'Proceso — plato de ducha colocado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-11-bano-casi.webp`,
      alt: 'Baño casi terminado con inodoro suspendido en film y nicho sin rematar en Terrassa',
      caption: 'Proceso — baño casi listo, nicho aún abierto',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-habitacion.webp`,
      alt: 'Habitación acabada con vinilo de tono madera y puerta corredera en Can Palet, Terrassa',
      caption: 'Después — estancia con vinilo',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-escalera.webp`,
      alt: 'Escalera con peldaños claros, vinilo en rellanos y barandilla de madera en Terrassa',
      caption: 'Después — escalera y barandilla de madera',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-cocina-acabada.webp`,
      alt: 'Cocina blanca acabada con frente en espiga, vinilo y electrodomésticos en Can Palet, Terrassa',
      caption: 'Después — cocina blanca acabada',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Rehabilitación de casas', href: '/rehabilitacion-casas' },
    { name: 'Reformas de baños', href: '/reformas-banos' },
    { name: 'Reformas de cocinas', href: '/reformas-cocinas' },
    { name: 'Montaje de muebles de cocina', href: '/montaje-muebles-cocinas' },
    { name: 'Calefacción y climatización', href: '/calefaccion-climatizacion' },
    { name: 'Alicatado', href: '/alicatado' },
    { name: 'Pladur', href: '/pladur' },
    { name: 'Carpintería', href: '/carpinteria' },
  ],
  faqs: [
    {
      question: '¿Esta reforma cubre los dos baños de la casa?',
      answer:
        'Sí. El alcance incluye alicatar los dos baños y colocar el plato de ducha, además de cocina, radiadores, vinilo y el remate de la escalera.',
    },
    {
      question: '¿Hay que cambiar los radiadores antes de alicatar?',
      answer:
        'Conviene dejar resuelto el paso de tuberías y el radiador nuevo antes de cerrar paredes. Un radiador nuevo sobre pared abierta se ve enseguida y evita reabrir el alicatado.',
    },
    {
      question: '¿Cuánto cuesta rehabilitar una casa como esta en Terrassa?',
      answer:
        'Pesan las plantas, el estado de techos al abrir, los baños, la cocina, el cambio de radiadores y los metros de vinilo. Cerramos precio midiendo la casa, no con un pack cerrado por metro.',
    },
    {
      question: '¿Puede cambiar el presupuesto al abrir techos?',
      answer:
        'Lo pactado no cambia. Si aparece un soporte o una instalación que no se veía, te lo enseñamos y lo valoramos antes de seguir. Aquí el alcance cubrió baños, cocina, calor, vinilo y escalera.',
    },
    {
      question: '¿Hacéis reformas de casa en Can Palet y el resto de Terrassa?',
      answer:
        'Sí. Trabajamos en Can Palet y en todo Terrassa. Unas fotos de cada planta, de los baños y de la cocina bastan para orientarte antes de la visita.',
    },
    {
      question: '¿La escalera se cambió por completo?',
      answer:
        'No. Los peldaños quedaron claros y los rellanos llevan vinilo. La barandilla de madera se conservó. El cambio visible es el acabado de paso, no una escalera nueva de catálogo.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta reforma de casa'],
  closingCta: {
    title: '¿Quieres rehabilitar tu casa con un alcance claro?',
    description:
      'Envíanos fotos de plantas, baños y cocina: te proponemos un alcance por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto de rehabilitación',
    buttonHref: '/contacto',
    features: ['Fotos de la casa', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Reforma integral de casa en Can Palet, Terrassa: baños, cocina, radiadores, vinilo y escalera.',
};
