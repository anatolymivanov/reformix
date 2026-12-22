import type { GeoPageContent } from './types';

/**
 * Unique geo-service copy — Lloret de Mar (Wave 4 pack ×2).
 * Spine: costa Selva / temporada / núcleo↔costa / Can Ribalaigua.
 * Baños diverge from Esparreguera (Baix Llobregat / portal). Alicatado ≠ Sant Cugat jardín.
 */
export const GEO_PAGE_CONTENT_LLORET: GeoPageContent[] = [
  {
    citySlug: 'lloret-de-mar',
    serviceSlug: 'reformas-banos',
    metaTitle: 'Reformas de baños en Lloret de Mar | Presupuesto cerrado',
    metaDescription:
      'Baño en Lloret de Mar: fontanería, sellado y alicatado tras visita. Acceso de núcleo o costa y calendario según ocupación.',
    intro: [
      'En Lloret de Mar el baño no se calendariza igual en agosto que en temporada baja, ni en un piso de núcleo que en una vivienda hacia la costa.',
      'Medimos agua, sellado y revestimiento en la estancia real. El escombro sale el día del picado; no lo dejamos en portal ni en la vía.',
    ],
    workAreasIntro:
      'Fijamos el agua, el sellado y el montaje; el ritmo lo marca también la ocupación de la vivienda.',
    workAreas: [
      {
        heading: 'Circuito de agua',
        body: 'Comprobamos bajante y pendientes. Si mueves inodoro o ducha, las rozas van al alcance antes de demoler.',
      },
      {
        heading: 'Estancia sellada',
        body: 'Impermeabilizamos, respetamos el secado y alicatamos con el formato acordado. Encuentros de ducha primero.',
      },
      {
        heading: 'Cierre usable',
        body: 'Sanitarios, mueble y mampara a cota de obra. Acotamos días sin aseo si es el único baño.',
      },
    ],
    sectionsIntro:
      'Lo que mueve el presupuesto aquí es la ocupación, el trazado de agua, la cerámica y cómo se llega a la vivienda.',
    sections: [
      {
        heading: 'Ducha en lugar de bañera',
        body: 'Ajustamos desagüe y reparamos el alicatado tocado. Menos semanas que un baño de picado completo.',
      },
      {
        heading: 'Obra en temporada alta',
        body: 'Si la vivienda está ocupada o alquilada, franjas y ventanas sin baño se cierran antes de abrir — no a mitad.',
      },
      {
        heading: 'Sanitarios reubicados',
        body: 'Rozas y pendiente nuevas cambian alcance y, a menudo, el régimen frente a reponer en el mismo sitio.',
      },
      {
        heading: 'Núcleo frente a costa',
        body: 'Portal y vecinos frente a acceso más abierto: la logística de material cambia aunque el baño se parezca.',
      },
    ],
    districts: {
      title: 'Baños que pedimos ver en Lloret',
      intro: 'Ocupación y acceso pesan tanto como el formato cerámico. Situaciones frecuentes:',
      items: [
        {
          name: 'Vivienda ocupada en verano',
          note: 'El calendario parte de cuándo se puede picar y cuántos días sin aseo admite quien vive o alquila.',
        },
        {
          name: 'Piso compacto de núcleo',
          note: 'Portal, bajante y franjas de ruido de la finca entran en el plan desde la primera visita.',
        },
        {
          name: 'Residencia fuera de temporada',
          note: 'Podemos concentrar jornadas; igual medimos agua y soporte antes de presupuestar a ojo.',
        },
      ],
    },
    faq: [
      {
        question: '¿Podéis trabajar fuera de temporada turística?',
        answer:
          'Sí, y a menudo conviene. En la visita fijamos franjas reales según ocupación — no un plazo genérico de catálogo.',
      },
      {
        question: '¿Hace falta desalojar toda la vivienda?',
        answer:
          'No siempre. Acotamos el baño y protegemos el resto. Con un único aseo habrá días sin uso; la fecha se acuerda antes.',
      },
      {
        question: '¿Solo cambiáis la bañera por ducha?',
        answer:
          'Sí. Limitamos plato, mampara y alicatado afectado. Un baño completo es otro alcance.',
      },
      {
        question: '¿Dónde va el escombro del baño?',
        answer:
          'Fuera el mismo día del picado. Can Ribalaigua, contenedor o gestor según volumen — no a la vía pública.',
      },
    ],
  },

  {
    citySlug: 'lloret-de-mar',
    serviceSlug: 'alicatado',
    metaTitle: 'Alicatado en Lloret de Mar | Presupuesto | Reformix',
    metaDescription:
      'Alicatado en Lloret: soporte, juntas y piezas para baño o cocina medidos en visita. Demolición y restos planificados desde el inicio.',
    intro: [
      'Colocamos alicatado en Lloret de Mar donde el soporte y la humedad lo permiten: baños, cocinas y solados de paso intenso.',
      'No presupuestamos «cambio de piezas» a ojo. Si hay que picar revestimiento viejo, nivelar o proteger una estancia ocupada, queda en el plan antes de pedir material.',
    ],
    workAreasIntro:
      'Dejamos claro qué soporte hay, qué formato entra y cómo salen los restos — antes de cortar la primera pieza.',
    workAreas: [
      {
        heading: 'Soporte revisado',
        body: 'Planeidad y humedad del soporte. Si hay que enrasar o picar, lo escribimos antes de colocar.',
      },
      {
        heading: 'Piezas y juntas',
        body: 'Cortes limpios en ducha, fregadero o rincones. El formato acordado manda sobre el ritmo de obra.',
      },
      {
        heading: 'Restos y remates',
        body: 'Recortes y escombro de demolición salen según volumen. Remates y silicio cierran la estancia.',
      },
    ],
    sectionsIntro:
      'El coste cambia con el estado del soporte, con demoler o no, con el formato y con si la vivienda está en uso.',
    sections: [
      {
        heading: 'Sobre base lista',
        body: 'Solo piezas y juntas. Sin demoliciones el alcance es más corto y más previsible.',
      },
      {
        heading: 'Picar y revestir',
        body: 'Retirar alicatado viejo y preparar base alarga jornadas frente a colocar sobre muro estable.',
      },
      {
        heading: 'Pieza gran formato',
        body: 'Más corte y más tiempo de asiento. Lo fijamos con muestras antes de encargar material.',
      },
      {
        heading: 'Estancia en uso',
        body: 'Protecciones y franjas de polvo pesan tanto como los m² cuando alguien vive o alquila la vivienda.',
      },
    ],
    districts: {
      title: 'Alicatados que pedimos medir en Lloret',
      intro: 'El desglose sale del soporte que vemos. Encargos típicos:',
      items: [
        {
          name: 'Baño con humedad previa',
          note: 'Sellado y encuentros de ducha entran en el mismo plan que las piezas; no solo «poner azulejo».',
        },
        {
          name: 'Cocina de uso diario',
          note: 'Soporte tras fregadero y placa; no mezclamos con un baño si no está pedido.',
        },
        {
          name: 'Paño puntual a reparar',
          note: 'Limitamos la zona afectada; el resto del revestimiento queda fuera.',
        },
      ],
    },
    faq: [
      {
        question: '¿Incluís demoler el alicatado viejo?',
        answer:
          'Si está en el alcance, sí. Si el soporte ya está listo, la demolición queda fuera del presupuesto.',
      },
      {
        question: '¿Aceptáis material que yo compre?',
        answer:
          'Sí, si formato y calibre encajan. Medimos antes de cortar y avisamos si el soporte no aguanta.',
      },
      {
        question: '¿Se puede alicatar con la casa ocupada?',
        answer:
          'A menudo sí, con protecciones y franjas. En temporada alta lo calendarizamos con más rigor.',
      },
      {
        question: '¿Cómo gestionáis los restos de colocación?',
        answer:
          'Recortes y escombro salen con punto limpio, contenedor o gestor según volumen — escritos desde el alcance.',
      },
    ],
  },
];
