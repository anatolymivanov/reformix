import type { Project } from './types';

const IMG = '/images/proyectos/reforma-bano-cocina-esparreguera';

export const project: Project = {
  slug: 'reforma-bano-cocina-esparreguera',
  title: 'Reforma de baño y montaje de cocina — Esparreguera',
  metaTitle: 'Reforma de baño y cocina en Esparreguera | Reformix',
  metaDescription:
    'Baño y cocina en Esparreguera: alicatado, ducha, mueble de lavabo y cocina gris con encimera, fregadero y placa. Pide presupuesto.',
  h1: 'Reforma de baño y montaje de cocina en Esparreguera',
  subtitle:
    'Dos alcances en la misma vivienda: baño de picado a acabado y cocina montada con módulos grises.',
  heroImage: `${IMG}/despues-03-bano-acabado.webp`,
  heroImageAlt:
    'Baño reformado en Esparreguera con espejo iluminado, lavabo de sobreponer, grifo negro y mueble blanco',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de baño y cocina',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'esparreguera',
  serviceSlugs: [
    'reformas-banos',
    'reformas-cocinas',
    'montaje-muebles-cocinas',
    'alicatado',
    'fontaneria',
  ],
  keywords: [
    'reforma baño Esparreguera',
    'montaje cocina Esparreguera',
    'reforma baño y cocina Esparreguera',
    'alicatado baño Esparreguera',
    'ducha con mampara Esparreguera',
    'cocina gris Esparreguera',
    'presupuesto baño y cocina Esparreguera',
  ],
  ficha: {
    tipo: 'Vivienda: baño y cocina',
    zona: 'Esparreguera',
    trabajos:
      'Reforma de baño con alicatado, ducha, mueble y espejo, y montaje de cocina con módulos, encimera, fregadero y placa',
    sistema: 'Baño integral + montaje de cocina',
    remates: 'Espejo con luz, mampara de ducha y frente de cocina',
  },
  headings: {
    reto: 'Baño picado y cocina antigua, en la misma casa y con ritmos distintos',
    solucion: 'Baño de picado a acabado y cocina montada, cada estancia medida aparte',
    proceso: 'Cómo hicimos el baño y el montaje de cocina en Esparreguera',
    resultado: 'Baño terminado y cocina gris lista para el uso diario',
    takeaways: 'Cómo no mezclar plazos de baño y cocina',
  },
  reto:
    'En esta vivienda de Esparreguera había que cerrar dos obras a la vez. El baño llegaba ya picado: paredes desnudas, tomas a la vista y el desagüe en el suelo. En la cocina seguían el alicatado gris, el calentador y el hueco del fregadero. El riesgo era habitual: acabar una estancia y dejar la otra a medias, o mezclar ambos presupuestos en un pack que no mide ni las paredes ni las tomas. Había que rehacer el baño hasta ducha, mueble y espejo, y montar una cocina nueva con módulos, encimera, fregadero y placa.',
  solucion:
    'En el baño cubrimos enfoscado, alicatado claro con franja geométrica, plato, mampara, mueble, lavabo de sobreponer y espejo con luz. En la cocina: techo, módulos colgados, encimera, fregadero y placa. Cada estancia tiene su medición, su acopio y su cierre. No aplicamos un pack «baño más cocina» de catálogo: el precio depende de las paredes, las tomas y lo que se puede conservar en cada lado.',
  proceso: [
    {
      title: 'Baño: enfoscado, alicatado y plato',
      text: 'Partimos de paredes picadas y desagüe visto. Enfoscamos, dejamos el inodoro antiguo mientras cerrábamos la base y alicatamos el formato claro. El plato de ducha entra antes del frente de lavabo, para que las pendientes queden resueltas.',
    },
    {
      title: 'Mueble, mampara y espejo',
      text: 'Montamos el mueble blanco, el lavabo de sobreponer, la ducha con mampara y columna negra, y el espejo iluminado. Esos remates cierran el baño: si se deciden tarde, hay que reabrir tomas y alicatado.',
    },
    {
      title: 'Cocina: techo, módulos y encimera',
      text: 'En la cocina reparamos el techo, colgamos los módulos grises y montamos encimera, fregadero y placa. El orden importa: sin techo y tomas en su sitio, el mueble no cierra el frente.',
    },
  ],
  resultado:
    'El baño de Esparreguera quedó con alicatado claro, ducha con mampara, mueble, lavabo de sobreponer y espejo con luz. La cocina quedó montada con frentes grises, encimera, fregadero y placa. Son dos alcances en la misma casa, no una reforma integral de toda la vivienda.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Vas a hacer baño y cocina a la vez en Esparreguera?',
    description:
      'Separaremos plazos y mediciones de cada estancia antes de fijar el alcance.',
    buttonText: 'Pedir presupuesto de baño y cocina',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'Si haces baño y cocina juntos, separa picado, alicatado y montaje. Cada estancia tiene su ritmo y su acopio.',
    'En el baño, decide pronto ducha, mueble y espejo: cierran el frente y mueven las tomas.',
    'Para orientar precio, envía fotos del baño (actual o picado), de la cocina y de las tomas de agua y luz.',
  ],
  galleryIntro:
    'Del baño picado al acabado, y de la cocina antigua al montaje de módulos, en esta vivienda de Esparreguera.',
  gallery: [
    {
      src: `${IMG}/antes-01-bano-picado.webp`,
      alt: 'Baño picado en Esparreguera con paredes desnudas, desagüe y herramientas de obra',
      caption: 'Antes — baño picado',
      phase: 'antes',
    },
    {
      src: `${IMG}/antes-02-paredes-picadas.webp`,
      alt: 'Paredes picadas del baño en Esparreguera, con tomas de agua y el inodoro antiguo',
      caption: 'Antes — paredes picadas del baño',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-01-bano-enlucido.webp`,
      alt: 'Baño de Esparreguera con paredes enfoscadas, techo en obra e inodoro antiguo',
      caption: 'Proceso — baño enfoscado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-02-alicatado-bano.webp`,
      alt: 'Alicatado de formato claro en el baño de Esparreguera, con plato de ducha e inodoro',
      caption: 'Proceso — alicatado del baño',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-mueble-lavabo.webp`,
      alt: 'Mueble blanco, lavabo de sobreponer y alicatado geométrico en el baño reformado de Esparreguera',
      caption: 'Después — mueble y lavabo',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-ducha.webp`,
      alt: 'Ducha reformada en Esparreguera con columna negra, mampara de vidrio y alicatado claro',
      caption: 'Después — ducha con mampara',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-bano-acabado.webp`,
      alt: 'Baño acabado en Esparreguera con espejo iluminado, lavabo de sobreponer y mueble blanco',
      caption: 'Después — baño acabado',
      phase: 'despues',
    },
    {
      src: `${IMG}/antes-03-cocina-antes.webp`,
      alt: 'Cocina de Esparreguera antes del montaje, con alicatado gris, calentador y hueco de instalaciones',
      caption: 'Antes — cocina antes del montaje',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-03-cocina-techo.webp`,
      alt: 'Cocina de Esparreguera con el alicatado antiguo todavía en paredes y el techo en obra',
      caption: 'Proceso — techo de cocina en obra',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-04-modulos-cocina.webp`,
      alt: 'Módulos de cocina colgados en Esparreguera, con película protectora en los frentes y hueco de encimera',
      caption: 'Proceso — módulos de cocina',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-04-cocina-montaje.webp`,
      alt: 'Cocina de Esparreguera en montaje, con frentes grises, fregadero, placa y material sobre la encimera',
      caption: 'Después — cocina en montaje',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-05-cocina-acabada.webp`,
      alt: 'Cocina montada en Esparreguera con frentes grises, fregadero y placa',
      caption: 'Después — cocina montada',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Reformas de baños', href: '/reformas-banos' },
    { name: 'Reformas de cocinas', href: '/reformas-cocinas' },
    { name: 'Montaje de muebles y cocinas', href: '/montaje-muebles-cocinas' },
    { name: 'Alicatado', href: '/alicatado' },
    { name: 'Fontanería', href: '/fontaneria' },
  ],
  faqs: [
    {
      question: '¿Hace falta reformar baño y cocina a la vez?',
      answer:
        'No es obligatorio, pero en esta vivienda se pidieron las dos estancias. Separar mediciones evita que un retraso del baño arrastre el montaje de la cocina, o al revés.',
    },
    {
      question: '¿Qué entra en el baño y qué en la cocina?',
      answer:
        'El baño cubre alicatado, ducha con mampara, mueble, lavabo de sobreponer y espejo con luz. La cocina es montaje: módulos, encimera, fregadero y placa.',
    },
    {
      question: '¿Cuánto cuesta un baño y una cocina como estos en Esparreguera?',
      answer:
        'Pesan el picado del baño, el alicatado, la ducha y el mueble; en cocina, los módulos, la encimera y los electrodomésticos. Medimos las dos estancias por separado.',
    },
    {
      question: '¿Si al picar sale un soporte peor, se cambia el precio solo?',
      answer:
        'No. Si aparecen tomas o un soporte en mal estado, lo enseñamos y lo valoramos antes de seguir.',
    },
    {
      question: '¿Hacéis baño y montaje de cocina en Esparreguera?',
      answer:
        'Sí. Fotos del baño, de la cocina y de las tomas bastan para orientar el alcance antes de la visita.',
    },
    {
      question: '¿El baño cambia también la ducha y el mueble de lavabo?',
      answer:
        'Sí. El baño queda con ducha, mampara, mueble blanco, lavabo de sobreponer y espejo con luz.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'este baño y esta cocina'],
  closingCta: {
    title: '¿Quieres baño y cocina con dos alcances claros?',
    description:
      'Envía fotos de las dos estancias: te devolvemos un alcance por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto de baño y cocina',
    buttonHref: '/contacto',
    features: ['Fotos del baño y la cocina', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Baño y montaje de cocina en Esparreguera: ducha, mueble de lavabo y cocina gris.',
};
