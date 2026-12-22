import type { Project } from './types';

const IMG = '/images/proyectos/armario-caldera-sarria-barcelona';

export const project: Project = {
  slug: 'armario-caldera-sarria-barcelona',
  title: 'Armario a medida para caldera — Sarrià, Barcelona',
  metaTitle: 'Armario de caldera en Sarrià | Reformix',
  metaDescription:
    'Armario a medida para caldera en Sarrià: cierra el equipo, suma almacenaje y deja acceso a la lavadora. Carpintería en Barcelona. Pide presupuesto.',
  h1: 'Armario a medida para caldera en Sarrià',
  subtitle:
    'Mueble de galería que oculta la caldera, añade columna de almacenaje y deja la lavadora accesible por debajo.',
  heroImage: `${IMG}/despues-01-armario-cerrado.webp`,
  heroImageAlt:
    'Armario a medida cerrado sobre la caldera y la lavadora en una galería de Sarrià Barcelona',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de carpintería',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'barcelona',
  barrio: 'Sarrià',
  serviceSlugs: ['carpinteria'],
  keywords: [
    'armario para caldera Barcelona',
    'ocultar caldera Sarrià',
    'mueble caldera lavadora Barcelona',
    'armario a medida galería Barcelona',
    'carpintería caldera Sarrià',
    'cerrar caldera con armario',
    'mueble lavadora y caldera',
    'presupuesto armario caldera Barcelona',
  ],
  ficha: {
    tipo: 'Galería de piso',
    zona: 'Barcelona (Sarrià)',
    trabajos:
      'Estructura de armario alrededor de la caldera, frentes superiores e inferiores y acceso abierto a la lavadora',
    sistema: 'Medición + estructura a medida + frentes y herrajes',
    remates: 'Columna lateral de almacenaje y hueco inferior para la lavadora',
  },
  headings: {
    reto: 'Una caldera vista en la galería pide un cierre que no bloquee el servicio',
    solucion: 'Armario a medida: caldera oculta y lavadora usable',
    proceso: 'Cómo montamos este armario de caldera en Sarrià',
    resultado: 'Galería ordenada, con la caldera cerrada y la lavadora a mano',
    takeaways: 'Qué decidir antes de encargar un armario para la caldera',
  },
  reto:
    'En esta galería de un piso de Sarrià —Barcelona— la caldera quedaba a la vista sobre la lavadora, con tubos, llaves y el frente técnico sin ningún cierre. El espacio pedía orden, pero un armario mal pensado habría tapado registros, ventilación o la carga de la lavadora. El encargo era carpintería a medida: ocultar el equipo, ganar almacenaje en columna y dejar el electrodoméstico accesible por debajo. No se trataba de cambiar la caldera ni de una reforma de instalaciones; el punto de partida era el hueco tal como estaba, con la máquina debajo y la ventana de galería al lado.',
  solucion:
    'Medimos el hueco real, montamos la estructura alrededor de la caldera y cerramos con frentes. El cuerpo superior cubre el equipo; la columna lateral suma almacenaje; el bajo queda abierto para usar la lavadora. Los herrajes y las puertas se ajustaron al ancho de galería, no a un módulo de catálogo que no cabe por el portal o choca con la ventana. El alcance se deja por escrito: qué se oculta, qué queda registrable y qué no entra, como la sustitución de la caldera.',
  proceso: [
    {
      title: 'Medición del hueco y del equipo',
      text: 'Tomamos ancho, alto y fondo reales, la posición de tubos y llaves, y el espacio que necesita la lavadora para abrir. En una galería estrecha, un centímetro de más en el costado impide el montaje o el servicio posterior.',
    },
    {
      title: 'Estructura alrededor de la caldera',
      text: 'Montamos el cuerpo superior envolviendo la caldera y dejamos el módulo bajo sin frente todavía. En esa fase se ve el equipo dentro del cajón y la columna lateral en estructura, antes de colgar puertas.',
    },
    {
      title: 'Frentes, herrajes y acceso inferior',
      text: 'Colocamos puertas y tiradores, ajustamos holguras y dejamos el hueco de la lavadora libre. El cierre superior oculta la caldera en el uso diario y se puede abrir cuando haga falta revisar el equipo.',
    },
  ],
  resultado:
    'La galería de Sarrià quedó con un armario a medida: la caldera cerrada, columna de almacenaje al lado y la lavadora accesible por debajo. El frente deja de ser un equipo técnico a la vista y pasa a ser un mueble usable, sin perder el acceso que pide el mantenimiento.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Quieres ocultar la caldera con un armario a medida?',
    description:
      'Medimos el hueco, la lavadora y los registros antes de cerrar alcance y material.',
    buttonText: 'Pedir presupuesto de carpintería',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'Deja hueco de servicio: la caldera necesita poder abrirse y ventilar. Un frente ciego sin registro complica cualquier revisión.',
    'Si debajo hay lavadora, el bajo no puede ser un cajón cerrado. Mide la apertura de la puerta de la máquina antes de fabricar.',
    'Para presupuestar, envía fotos de frente y de lado, y di si hay ventana, tendedero o tubo que el mueble deba respetar.',
  ],
  galleryIntro:
    'De la caldera vista al armario cerrado: estructura a medida y acceso a la lavadora en Sarrià.',
  gallery: [
    {
      src: `${IMG}/antes-01-caldera-lavadora.webp`,
      alt: 'Caldera a la vista en la galería de un piso de Sarrià antes del armario a medida',
      caption: 'Antes — caldera vista en la galería',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-01-estructura-armario.webp`,
      alt: 'Estructura de armario alrededor de la caldera con la lavadora debajo en Sarrià Barcelona',
      caption: 'Proceso — estructura alrededor de la caldera',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-armario-cerrado.webp`,
      alt: 'Armario a medida cerrado sobre la caldera, con la lavadora accesible en Sarrià Barcelona',
      caption: 'Después — armario cerrado y lavadora accesible',
      phase: 'despues',
    },
  ],
  relatedServices: [{ name: 'Carpintería', href: '/carpinteria' }],
  faqs: [
    {
      question: '¿El armario de esta galería permite seguir usando la lavadora?',
      answer:
        'Sí. El bajo se dejó abierto para cargar y descargar la máquina. El cierre cubre la caldera y la columna lateral; no convierte el hueco de la lavadora en un armario ciego.',
    },
    {
      question: '¿Se puede abrir el mueble para revisar la caldera?',
      answer:
        'Sí. El cuerpo superior cierra el equipo en el día a día y se abre para el servicio. Un armario de caldera que no se puede registrar no es un buen cierre, aunque se vea limpio.',
    },
    {
      question: '¿Cuánto cuesta un armario a medida para caldera en Barcelona?',
      answer:
        'Pesan las medidas reales del hueco, si hay columna lateral, el tipo de frente y si hay que respetar ventana, tubos o lavadora. Cerramos precio midiendo el caso, no con un módulo estándar de tienda.',
    },
    {
      question: '¿El presupuesto puede cambiar cuando se monta la estructura?',
      answer:
        'Lo pactado no cambia. Si al abrir el hueco aparece un tubo o un registro que obliga a variar el mueble, te lo enseñamos y lo valoramos antes de seguir. Aquí el alcance se mantuvo en estructura, frentes y acceso a la lavadora.',
    },
    {
      question: '¿Hacéis armarios de caldera en Sarrià y el resto de Barcelona?',
      answer:
        'Sí. Trabajamos en Sarrià y en toda Barcelona. Unas fotos de la galería, de la caldera y de la lavadora bastan para orientarte antes de la visita.',
    },
    {
      question: '¿Este trabajo incluye cambiar la caldera?',
      answer:
        'No. El encargo fue carpintería: medir, fabricar y montar el armario. La sustitución o revisión del equipo es otro alcance y, si hace falta, se coordina aparte con el instalador correspondiente.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'este armario de caldera'],
  closingCta: {
    title: '¿Tu caldera sigue a la vista en la galería?',
    description:
      'Envíanos fotos del hueco y de la lavadora: te proponemos un armario a medida por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto de carpintería',
    buttonHref: '/contacto',
    features: ['Fotos del hueco', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Armario a medida para caldera en Sarrià: cierra el equipo y deja acceso a la lavadora.',
};
