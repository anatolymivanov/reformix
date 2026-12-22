import type { GeoPageContent } from './types';

/**
 * Unique geo-service copy — Premià de Mar (Wave 4 pack ×2).
 * Spine: Maresme / habitación acotada / hornacina / pintura habitada / La Suïssa.
 * Keep concrete (project-led); avoid Wave-template «Tres encargos» / «se mueve por».
 */
export const GEO_PAGE_CONTENT_PREMIA: GeoPageContent[] = [
  {
    citySlug: 'premia-de-mar',
    serviceSlug: 'reformas-habitaciones',
    metaTitle: 'Habitaciones en Premià de Mar | Presupuesto cerrado',
    metaDescription:
      'Habitación en Premià de Mar: cerrar hornacina, pintura y suelo sin abrir el resto del piso. Alcance cerrado tras visita.',
    intro: [
      'En Premià de Mar reformamos habitaciones como encargo acotado: hornacina o armario, paredes, techo y suelo si entran en el plan — sin convertir el piso entero en obra.',
      'Polvo y ruido se quedan en la estancia. Portal, vecinos y acceso de material del Maresme se fijan en la visita, por escrito.',
    ],
    workAreasIntro:
      'Priorizamos un alcance cerrado, paredes preparadas y un cierre usable sin hinchar partidas del pasillo.',
    workAreas: [
      {
        heading: 'Carpintería acotada',
        body: 'Cerrar hornacina, ajustar armario o puertas con cotas reales. Lo que no está pedido no se abre.',
      },
      {
        heading: 'Paredes y techo',
        body: 'Preparación y pintura según alcance. Protegemos el resto del piso mientras dura la fase de polvo.',
      },
      {
        heading: 'Suelo y remates',
        body: 'Laminado u otro solado acordado, con encuentros limpios. El pasillo queda fuera si no está en el encargo.',
      },
    ],
    sectionsIntro:
      'El presupuesto de una habitación cambia con la carpintería, con pintar o no, con el suelo y con si se vive en casa.',
    sections: [
      {
        heading: 'Solo paredes',
        body: 'Preparación y acabado de paredes y techo. Sin carpintería ni suelo el alcance es más corto.',
      },
      {
        heading: 'Cerrar hornacina',
        body: 'Tablero, yeso y remates del hueco. No es lo mismo que fabricar un armario a medida completo.',
      },
      {
        heading: 'Cambio de suelo',
        body: 'Retirar o cubrir el existente y colocar laminado. Los encuentros con el resto del piso se acuerdan en visita.',
      },
      {
        heading: 'Piso habitado',
        body: 'Protecciones, olores y franjas de ruido condicionan el ritmo más que los m² de la habitación.',
      },
    ],
    districts: {
      title: 'Habitaciones que pedimos ver en Premià',
      intro: 'El presupuesto sale de tu estancia. Encargos que vemos a menudo:',
      items: [
        {
          name: 'Hornacina o armario a cerrar',
          note: 'El hueco se cierra listo para pintar; el resto de la habitación queda fuera si no lo pides.',
        },
        {
          name: 'Habitación con suelo nuevo',
          note: 'Laminado con encuentros medidos; no abrimos el pasillo salvo que entre en el alcance.',
        },
        {
          name: 'Solo paredes y techo',
          note: 'Pintura con protecciones en esa estancia; carpintería y suelo quedan fuera salvo que los pidas.',
        },
      ],
    },
    faq: [
      {
        question: '¿Podéis reformar solo una habitación?',
        answer:
          'Sí. Acotamos esa estancia y protegemos el resto del piso. El alcance dice qué entra y qué no.',
      },
      {
        question: '¿Incluís un armario a medida completo?',
        answer:
          'Si está pedido, sí. Cerrar una hornacina no es fabricar un armario: lo separamos en el presupuesto.',
      },
      {
        question: '¿Se puede vivir en casa durante la obra?',
        answer:
          'Suele ser viable con protecciones y franjas acordadas. Olores de pintura y polvo se planifican en la visita.',
      },
      {
        question: '¿Qué trámite suele pedir Premià?',
        answer:
          'Acabados en una habitación no son lo mismo que tocar distribución. Identificamos el régimen con el alcance medido.',
      },
    ],
  },

  {
    citySlug: 'premia-de-mar',
    serviceSlug: 'pintura-interior',
    metaTitle: 'Pintura interior en Premià de Mar | Presupuesto cerrado',
    metaDescription:
      'Pintura en Premià de Mar: preparación de paredes y acabado uniforme. Habitado o vacío, con protecciones acordadas en visita.',
    intro: [
      'Pintamos interiores en Premià de Mar partiendo del estado real de las paredes: masilla, lijado e imprimación si hace falta — no solo «manos de color».',
      'Con el piso habitado acotamos olores y polvo; vacío, concentramos jornadas. Qué estancias entran queda escrito antes de abrir latas.',
    ],
    workAreasIntro:
      'Dejamos claro el soporte, el acabado y las protecciones antes de empezar.',
    workAreas: [
      {
        heading: 'Soporte listo',
        body: 'Rascado, masilla y lijado donde haga falta. Un soporte irregular no se tapa con una sola mano.',
      },
      {
        heading: 'Acabado uniforme',
        body: 'Manos y color fijados. Techos y paredes se separan en el alcance si el encargo no es el mismo.',
      },
      {
        heading: 'Piso protegido',
        body: 'Suelos y mobiliario fuera de alcance se protegen. La habitabilidad se acuerda en la visita.',
      },
    ],
    sectionsIntro:
      'Lo que pesa en el presupuesto es el estado del soporte, cuántas estancias entran y si se vive en casa.',
    sections: [
      {
        heading: 'Una habitación',
        body: 'Acotamos paredes y techo de esa estancia. El resto del piso queda fuera salvo que lo amplíes.',
      },
      {
        heading: 'Varias estancias',
        body: 'Pasillo, estar o dormitorios en el mismo plan: protecciones y ritmo cambian frente a un solo cuarto.',
      },
      {
        heading: 'Soporte irregular',
        body: 'Gotele, grietas o manchas piden más preparación. Lo vemos in situ antes de prometer un acabado liso.',
      },
      {
        heading: 'Piso habitado',
        body: 'Olores, franjas y orden de estancias condicionan el calendario más que los m² teóricos.',
      },
    ],
    districts: {
      title: 'Pinturas que pedimos ver en Premià',
      intro: 'El desglose sale de tus paredes. Situaciones habituales:',
      items: [
        {
          name: 'Una habitación puntual',
          note: 'Solo esa estancia: preparación y acabado sin abrir el resto del piso.',
        },
        {
          name: 'Piso habitado completo',
          note: 'Orden de habitaciones y protecciones; no es el mismo plan que un piso vacío.',
        },
        {
          name: 'Techos y paredes manchados',
          note: 'La preparación pesa tanto como el color; no presupuestamos solo «manos» a ciegas.',
        },
      ],
    },
    faq: [
      {
        question: '¿Pintáis con el piso habitado?',
        answer:
          'Sí. Acordamos protecciones, orden de estancias y franjas de olor. El ritmo no es el de un piso vacío.',
      },
      {
        question: '¿Incluís quitar gotele?',
        answer:
          'Si está en el alcance, sí. Alisar no se presupuesta como una mano sobre soporte irregular.',
      },
      {
        question: '¿Puedo encargar solo una habitación?',
        answer:
          'Sí. Acotamos esa estancia; el resto queda fuera salvo que lo pidas.',
      },
      {
        question: '¿Qué hacéis con envases y restos?',
        answer:
          'Protecciones y residuos de obra menor salen según el plan: La Suïssa o gestor — no al contenedor de barrio a ciegas.',
      },
    ],
  },
];
