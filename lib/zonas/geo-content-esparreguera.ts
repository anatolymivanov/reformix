import type { GeoPageContent } from './types';

/**
 * Unique geo-service copy — Esparreguera (Wave 4 pack ×2).
 * Spine: Baix Llobregat / comunicación previa / núcleo↔entorno / Can Comelles.
 * Diverge from Lloret baños (costa/temporada) and from Wave-template FAQ clones.
 */
export const GEO_PAGE_CONTENT_ESPARREGUERA: GeoPageContent[] = [
  {
    citySlug: 'esparreguera',
    serviceSlug: 'reformas-banos',
    metaTitle: 'Reformas de baños en Esparreguera | Presupuesto cerrado',
    metaDescription:
      'Baño en Esparreguera: agua, sellado y alicatado sobre la estancia visitada. Portal del núcleo o acceso del entorno, con escombro planificado.',
    intro: [
      'En Esparreguera el baño se planifica con el tipo de finca delante: piso de núcleo con portal y vecinos, o vivienda del entorno del Baix Llobregat con otra descarga.',
      'Fontanería, impermeabilizado, alicatado y sanitarios se cierran tras ver la estancia. El picado va en franjas laborables; la runa no se acumula en el rellano.',
    ],
    workAreasIntro:
      'Antes de picar dejamos escrito el agua, el sellado húmedo y qué sanitarios entran en el alcance.',
    workAreas: [
      {
        heading: 'Bajante y pendientes',
        body: 'Revisamos evacuación en el baño real. Si inodoro o ducha cambian de sitio, las rozas quedan anotadas antes de abrir.',
      },
      {
        heading: 'Sellado húmedo',
        body: 'Impermeabilizamos, respetamos el secado y revestimos con el formato acordado. Encuentros de ducha donde más agua llega.',
      },
      {
        heading: 'Sanitarios a cota',
        body: 'Grifería, mueble y mampara con medidas de obra. El alcance dice qué queda fuera para no alargar la fase ruidosa.',
      },
    ],
    sectionsIntro:
      'El presupuesto de un baño en Esparreguera cambia con el agua, la cerámica y cómo se sube el material.',
    sections: [
      {
        heading: 'Bañera por ducha',
        body: 'Retiramos la bañera, ajustamos el desagüe y reparamos solo el alicatado tocado. Más corto que un baño completo.',
      },
      {
        heading: 'Trazado nuevo',
        body: 'Mover sanitarios no es un cambio de pieza: hay rozas, pendiente y, a menudo, otro papel municipal.',
      },
      {
        heading: 'Pieza y juntas',
        body: 'Formato grande o dibujo alargan la colocación. Lo fijamos con muestras antes de pedir material.',
      },
      {
        heading: 'Núcleo o entorno',
        body: 'Escaleras y vecinos frente a descarga más abierta: la logística cambia aunque el programa del baño se parezca.',
      },
    ],
    districts: {
      title: 'Baños que pedimos ver en Esparreguera',
      intro: 'La finca marca el calendario tanto como el alicatado. Encargos que vemos a menudo:',
      items: [
        {
          name: 'Único baño en piso de núcleo',
          note: 'Acordamos la ventana sin aseo y el picado con la comunidad antes de romper revestimiento.',
        },
        {
          name: 'Vivienda del entorno Baix',
          note: 'La descarga de sanitarios y escombro suele ser más holgada; igual medimos bajante y rozas in situ.',
        },
        {
          name: 'Encargo de plato y mampara',
          note: 'Limitamos desagüe y alicatado afectado; el resto de la estancia queda fuera del presupuesto.',
        },
      ],
    },
    faq: [
      {
        question: '¿Cuántos días sin baño usable?',
        answer:
          'Depende del alcance. En la visita te dejamos la ventana prevista; con un único aseo esa fecha pesa más que los m².',
      },
      {
        question: '¿Hacéis solo el cambio de bañera a ducha?',
        answer:
          'Sí. Acotamos plato, mampara y el alicatado tocado. Un baño entero es otro desglose.',
      },
      {
        question: '¿Cómo sacáis el escombro en un piso de núcleo?',
        answer:
          'Fuera del rellano el mismo día del picado. Contenedor, gestor o Can Comelles según volumen — escrito en el alcance.',
      },
      {
        question: '¿Comunicación previa o licencia?',
        answer:
          'Reponer en el mismo sitio no es lo mismo que mover agua o tabiques. Contrastamos el régimen con tu croquis antes de demoler.',
      },
    ],
  },

  {
    citySlug: 'esparreguera',
    serviceSlug: 'reformas-cocinas',
    metaTitle: 'Reformas de cocinas en Esparreguera | Presupuesto cerrado',
    metaDescription:
      'Cocina en Esparreguera: instalaciones, revestimientos y montaje medidos en visita. Módulos propios o de tienda, con huecos reales.',
    intro: [
      'Reformamos cocinas en Esparreguera partiendo del hueco y del bajante reales, no del croquis del catálogo. Derribo, agua, luz y mobiliario van en el mismo plan.',
      'Si traes los módulos o los montamos nosotros, medimos antes de cortar. Ruido y salida de escombro se calendarizan con el tipo de finca.',
    ],
    workAreasIntro:
      'Priorizamos instalaciones, soporte de revestimientos y un montaje que encaje en el hueco visitado.',
    workAreas: [
      {
        heading: 'Agua y electricidad',
        body: 'Comprobamos puntos existentes. Si fregadero o placa cambian de sitio, las rozas se anotan antes de demoler.',
      },
      {
        heading: 'Revestimiento base',
        body: 'Alicatado o solado con el formato acordado. El soporte se prepara donde más se usa: cocción y fregadero.',
      },
      {
        heading: 'Módulos a medida',
        body: 'Anclaje y remates de pack propio o de tienda. Electrodomésticos entran solo si están en el alcance.',
      },
    ],
    sectionsIntro:
      'El presupuesto de una cocina aquí cambia si abres instalaciones, si montas un pack de tienda y cómo subes el material.',
    sections: [
      {
        heading: 'Frentes y encimera',
        body: 'Sin mover agua ni luz el alcance es más corto. Igual medimos huecos para no forzar módulos.',
      },
      {
        heading: 'Layout nuevo',
        body: 'Mover fregadero, placa o puntos eléctricos alarga semanas frente a renovar acabados.',
      },
      {
        heading: 'Pack de tienda',
        body: 'Anclaje y remates tras comprobar el hueco — no sobre la medida del folleto.',
      },
      {
        heading: 'Subida de material',
        body: 'Portal estrecho o descarga abierta cambian el día de módulos y escombro. La visita fija esa logística.',
      },
    ],
    districts: {
      title: 'Cocinas que pedimos medir en Esparreguera',
      intro: 'El presupuesto sale de tu cocina. Casos habituales:',
      items: [
        {
          name: 'Familia cocinando en casa',
          note: 'Fases acotadas y días sin cocina usable anunciados en el plan, no improvisados a mitad.',
        },
        {
          name: 'Abrir al salón o mover desagües',
          note: 'No es un cambio de mueble: instalaciones y trámite pesan más que los frentes.',
        },
        {
          name: 'Montaje tras compra en tienda',
          note: 'Hueco medido antes de abrir el pack; remates y nivelación en el alcance escrito.',
        },
      ],
    },
    faq: [
      {
        question: '¿Montáis cocinas compradas en tienda?',
        answer:
          'Sí, si el hueco y las instalaciones lo permiten. Medimos antes de abrir el pack y dejamos remates en el desglose.',
      },
      {
        question: '¿Puedo renovar solo alicatado y encimera?',
        answer:
          'Sí. Acotamos esas partidas; agua, luz y mobiliario quedan fuera salvo que los amplíes.',
      },
      {
        question: '¿Cuánto tiempo sin cocina usable?',
        answer:
          'Depende del alcance. En la visita te dejamos la ventana; si hace falta, un plan por fases.',
      },
      {
        question: '¿Qué papeles pide abrir la cocina al salón?',
        answer:
          'Renovar en el mismo sitio no es lo mismo que mover instalaciones o tabiques. Lo identificamos en la visita.',
      },
    ],
  },
];
