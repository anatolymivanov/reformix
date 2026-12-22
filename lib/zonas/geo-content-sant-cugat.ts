import type { GeoPageContent } from './types';

/**
 * Unique geo-service copy — Sant Cugat del Vallès
 * (Wave 3 pack ×2 + Wave 4 alicatado/albañilería).
 * Wave 4 alicatado spine = muro/jardín + núcleo↔urbanización (≠ Lloret costa/baño).
 * L3 angles live in entities — body must not restate them.
 */
export const GEO_PAGE_CONTENT_SANT_CUGAT: GeoPageContent[] = [
  {
    citySlug: 'sant-cugat-del-valles',
    serviceSlug: 'reformas-integrales-pisos',
    metaTitle: 'Reformas integrales en Sant Cugat del Vallès | Reformix',
    metaDescription:
      'Reforma integral de pisos en Sant Cugat: redistribución, instalaciones y acabados. Orden de gremios y habitabilidad fijados tras visita.',
    intro: [
      'En Sant Cugat del Vallès muchas integrales se hacen con la familia aún en casa o en viviendas de urbanización con acceso propio. El plan parte de cómo vas a vivir la obra, no solo de los m².',
      'Redistribución, cocina y baños, instalaciones y acabados se cierran sobre la planta medida. Antes de derribar queda escrito qué estancias se tocan y en qué orden.',
    ],
    workAreasIntro:
      'Encadenamos planta nueva, instalaciones al uso real y acabados acordados — con fases habitables si hace falta.',
    workAreas: [
      {
        heading: 'Planta redistribuida',
        body: 'Unimos cocina y estar o reordenamos dormitorios solo tras comprobar carga. El croquis sale de la vivienda medida.',
      },
      {
        heading: 'Instalaciones al uso real',
        body: 'Electricidad y fontanería al consumo diario. Revisamos bajantes y cuadro antes de cerrar tabiques.',
      },
      {
        heading: 'Acabados acordados',
        body: 'Suelos, alicatados, pintura y carpintería con lo fijado en el presupuesto.',
      },
    ],
    sectionsIntro:
      'En Sant Cugat el presupuesto de una integral depende de si convives con la obra, de núcleo o urbanización, de cuánto se abre la planta y de los acabados.',
    sections: [
      {
        heading: 'Obra por fases',
        body: 'Acotamos estancias, protegemos el resto y cerramos franjas de ruido y corte de agua. No es el mismo plan que un piso vacío.',
      },
      {
        heading: 'Núcleo o urbanización',
        body: 'Portal y vecinos frente a acceso de parcela: la logística de material cambia aunque el programa de reforma se parezca.',
      },
      {
        heading: 'Abrir la planta',
        body: 'Mover tabiques e instalaciones alarga semanas frente a renovar acabados. El croquis fija el alcance real.',
      },
      {
        heading: 'Nivel de acabados',
        body: 'Marcas y formatos ya elegidos evitan reabrir partidas. Lo cerramos en el presupuesto antes de fabricar o pedir material.',
      },
    ],
    districts: {
      title: 'Integrales que pedimos medir en Sant Cugat',
      intro:
        'Cómo se vive la obra y cómo se entra a la vivienda marcan el plan. Casos que pedimos medir:',
      items: [
        {
          name: 'Familia en casa durante la obra',
          note: 'Fases por estancias, protecciones y cortes anunciados; el calendario parte de esa convivencia.',
        },
        {
          name: 'Casa o adosado en urbanización',
          note: 'Descarga por parcela más holgada; igual medimos carga si se abre la planta.',
        },
        {
          name: 'Piso vacío en el núcleo',
          note: 'Sin convivir, derribos y oficios se concentran; pesan portal y franjas de la finca.',
        },
      ],
    },
    faq: [
      {
        question: '¿Se puede vivir en casa durante una integral?',
        answer:
          'A veces sí, por fases y con perímetros acotados. Con redistribución amplia suele compensar desalojar; te decimos qué cabe en tu planta tras la visita.',
      },
      {
        question: '¿Una casa en urbanización se planifica como un piso del núcleo?',
        answer:
          'No en logística. El programa puede parecerse; acceso, vecinos y descarga no. El desglose separa obra y movimiento de material.',
      },
      {
        question: '¿Podéis dejar dormitorios fuera del alcance?',
        answer:
          'Sí. Reformamos zona de día o las estancias que pidas; el resto queda protegido y fuera del presupuesto salvo que lo amplíes.',
      },
      {
        question: '¿Qué papeles pide una integral en Sant Cugat?',
        answer:
          'Cambiar la distribución no es lo mismo que renovar acabados. Identificamos el régimen con tu planta en la visita y lo dejamos en el alcance.',
      },
    ],
  },

  {
    citySlug: 'sant-cugat-del-valles',
    serviceSlug: 'reformas-banos',
    metaTitle: 'Reformas de baños en Sant Cugat del Vallès | Reformix',
    metaDescription:
      'Reforma de baños en Sant Cugat del Vallès: fontanería, impermeabilizado y alicatado. Días sin baño y alcance claros tras visita.',
    intro: [
      'En Sant Cugat el baño se resuelve con la finca o la urbanización en mente: franjas de picado, escombro fuera el mismo día y ventana sin aseo si es el único.',
      'Fontanería, sellado, alicatado y sanitarios se presupuestan sobre la estancia visitada. Qué entra — y qué no — queda escrito antes de abrir.',
    ],
    workAreasIntro:
      'Fijamos agua, sellado húmedo y montaje medido; el ritmo lo marca también la comunidad o el acceso de parcela.',
    workAreas: [
      {
        heading: 'Replanteo de agua',
        body: 'Comprobamos bajante y pendientes en el baño real. Si inodoro o ducha cambian de sitio, las rozas quedan anotadas antes de demoler.',
      },
      {
        heading: 'Zona húmeda sellada',
        body: 'Impermeabilizamos, respetamos el secado y revestimos con el formato acordado. Encuentros de ducha donde más agua llega.',
      },
      {
        heading: 'Montaje medido en obra',
        body: 'Sanitarios, grifería, mueble y mampara con cotas reales. El alcance evita alargar la fase ruidosa.',
      },
    ],
    sectionsIntro:
      'El precio del baño en Sant Cugat cambia con el alcance, con convivir o no con vecinos, con mover el agua y con el acceso de material.',
    sections: [
      {
        heading: 'Cambio a ducha',
        body: 'Retiramos la bañera, ajustamos el desagüe y reparamos el alicatado tocado. Más corto que un baño entero.',
      },
      {
        heading: 'Horario de finca',
        body: 'En el núcleo el reglamento marca franjas de picado. Lo acordamos antes de romper alicatado, no a mitad de obra.',
      },
      {
        heading: 'Agua reubicada',
        body: 'Rozas y pendiente nuevas: cambian alcance, calendario y a menudo el trámite frente a reponer en el mismo sitio.',
      },
      {
        heading: 'Parcela o portal',
        body: 'En urbanización la descarga suele ser más holgada; en piso del núcleo pesan escaleras y rellano. Ambos entran en el plan.',
      },
    ],
    districts: {
      title: 'Baños que pedimos ver en Sant Cugat',
      intro:
        'Convivencia y acceso pesan tanto como el alicatado. Tres situaciones:',
      items: [
        {
          name: 'Único baño con familia en casa',
          note: 'La ventana sin uso y, si hace falta, un provisional condicionan el calendario más que los m².',
        },
        {
          name: 'Baño en urbanización',
          note: 'Descarga por parcela; igual medimos rozas si se mueven sanitarios.',
        },
        {
          name: 'Encargo puntual de ducha',
          note: 'Limitamos plato, mampara y alicatado afectado; el resto de la estancia queda fuera.',
        },
      ],
    },
    faq: [
      {
        question: '¿Cómo evitáis molestar a la comunidad?',
        answer:
          'Picado en franjas laborables que admita la finca, escombro fuera del rellano el mismo día y aviso previo si el portal es compartido.',
      },
      {
        question: '¿Puedo encargar solo el cambio a ducha?',
        answer:
          'Sí. Acotamos plato, mampara y el alicatado afectado; el resto queda fuera salvo que lo pidas.',
      },
      {
        question: '¿Un baño en urbanización se organiza igual que en el núcleo?',
        answer:
          'Dentro de la estancia sí medimos lo mismo; la descarga y el ruido de vecinos no. El plan refleja ese acceso.',
      },
      {
        question: '¿Qué trámite suele aplicar?',
        answer:
          'Reponer en el mismo perímetro no es lo mismo que mover sanitarios o tocar tabiques. Lo identificamos con tu croquis en la visita.',
      },
    ],
  },

  {
    citySlug: 'sant-cugat-del-valles',
    serviceSlug: 'alicatado',
    metaTitle: 'Alicatado en Sant Cugat del Vallès | Presupuesto cerrado',
    metaDescription:
      'Alicatado en Sant Cugat: baño, cocina o muro de jardín con soporte y pendientes medidos. Núcleo o urbanización, restos planificados.',
    intro: [
      'En Sant Cugat el alicatado interior y el revestimiento de un muro de jardín no comparten el mismo plan: humedad, pendientes y acceso de parcela cambian el desglose.',
      'Medimos soporte y formato en visita. En el núcleo pesan portal y vecinos; en urbanización, la descarga de piezas. Los restos salen según el plan — no al rellano.',
    ],
    workAreasIntro:
      'Separamos interior húmedo, obra de parcela y retirada de restos antes de pedir material.',
    workAreas: [
      {
        heading: 'Interior húmedo',
        body: 'Baño o cocina: planeidad, sellado y encuentros de ducha o fregadero. No se presupuesta como un solado seco.',
      },
      {
        heading: 'Muro de parcela',
        body: 'Hormigón, bordillo o zócalo exterior: pendientes y drenaje se miran in situ antes de revestir.',
      },
      {
        heading: 'Runa y remates',
        body: 'Recortes y escombro salen con contenedor, gestor o Can Calopa según volumen. Remates cierran el encargo.',
      },
    ],
    sectionsIntro:
      'Lo que diferencia el presupuesto es si el trabajo es de baño, de jardín, si hay que picar y cómo se llega al inmueble.',
    sections: [
      {
        heading: 'Baño frente a cocina',
        body: 'Sellado y encuentros pesan tanto como la pieza. Zona húmeda ≠ revestir un muro al aire.',
      },
      {
        heading: 'Jardín y bordillo',
        body: 'Revestir exterior exige soporte y pendientes distintas. La visita fija tipología de parcela.',
      },
      {
        heading: 'Picar lo viejo',
        body: 'Demoler revestimiento alarga jornadas frente a colocar sobre base ya estable.',
      },
      {
        heading: 'Núcleo o parcela',
        body: 'Subida de cajas y salida de restos cambian con portal o acceso de parcela.',
      },
    ],
    districts: {
      title: 'Alicatados que pedimos medir en Sant Cugat',
      intro: 'El desglose sale del soporte y del acceso. Encargos que vemos:',
      items: [
        {
          name: 'Muro de jardín o zócalo',
          note: 'Pendientes y bordillo medidos; no es el mismo plan que un alicatado de piso.',
        },
        {
          name: 'Baño en urbanización',
          note: 'Descarga más holgada; igual sellamos encuentros de ducha como en cualquier zona húmeda.',
        },
        {
          name: 'Paño puntual en piso de núcleo',
          note: 'Limitamos la zona; franjas de polvo y escombro se acuerdan con la finca.',
        },
      ],
    },
    faq: [
      {
        question: '¿Alicatáis muros de jardín y bordillos?',
        answer:
          'Sí, si el soporte y el acceso lo permiten. Medimos pendientes; no es el mismo alcance que un baño.',
      },
      {
        question: '¿Incluís demoler el revestimiento viejo?',
        answer:
          'Si está en el alcance, sí. Sobre soporte listo, la demolición queda fuera.',
      },
      {
        question: '¿Núcleo y urbanización se organizan igual?',
        answer:
          'La pieza se mide igual; la descarga y el escombro no. El plan refleja portal o parcela.',
      },
      {
        question: '¿Comunicación previa para un muro exterior?',
        answer:
          'Revestir en el mismo perímetro no es lo mismo que demoler y rehacer soporte. Lo contrastamos en la visita.',
      },
    ],
  },

  {
    citySlug: 'sant-cugat-del-valles',
    serviceSlug: 'albanileria',
    metaTitle: 'Albañilería en Sant Cugat del Vallès | Presupuesto cerrado',
    metaDescription:
      'Albañilería en Sant Cugat: tabiques, derribos y bordillos de jardín con runa planificada. Alcance cerrado tras visita a la parcela o al piso.',
    intro: [
      'En Sant Cugat la albañilería de piso y la de jardín no se presupuestan igual: un tabique en núcleo no es un bordillo con acceso de parcela.',
      'Picamos solo lo pedido. Contenedor o gestor quedan escritos antes de abrir; Can Calopa entra si el volumen y la fracción encajan.',
    ],
    workAreasIntro:
      'Acotamos el derribo, el cerramiento y la obra de jardín con la tipología delante.',
    workAreas: [
      {
        heading: 'Derribo acotado',
        body: 'Abrimos solo el hueco o tabique pedido. Protegemos lo que queda y sacamos la runa el mismo día.',
      },
      {
        heading: 'Tabiques nuevos',
        body: 'Levantamos y rematamos listos para pintura o revestimiento. Cotas reales antes de levantar.',
      },
      {
        heading: 'Jardín y bordillo',
        body: 'Bordillos, soleras menores o encuentros con muro: pendientes y drenaje se miran in situ.',
      },
    ],
    sectionsIntro:
      'El presupuesto de albañilería en Sant Cugat cambia con el volumen de derribo, con si es interior o de parcela y con cómo se saca la runa.',
    sections: [
      {
        heading: 'Hueco o tabique',
        body: 'Encargo corto sin redistribución completa. El resto de la planta queda fuera.',
      },
      {
        heading: 'Tabiquería nueva',
        body: 'Remates para el siguiente oficio. Instalaciones que cruzan se coordinan en el plan.',
      },
      {
        heading: 'Obra de jardín',
        body: 'Bordillo, muro bajo o solera: no se presupuesta como un tabique de piso.',
      },
      {
        heading: 'Parcela o portal',
        body: 'La logística de escombro cambia el calendario aunque el m² se parezca.',
      },
    ],
    districts: {
      title: 'Albañilería que pedimos medir en Sant Cugat',
      intro: 'El presupuesto sale del encargo real. Casos frecuentes:',
      items: [
        {
          name: 'Bordillo o muro de jardín',
          note: 'Acceso de parcela y runa dimensionados; no es obra de portal de núcleo.',
        },
        {
          name: 'Tabique en piso habitado',
          note: 'Franjas de ruido de la finca acordadas antes de picar; el resto protegido.',
        },
        {
          name: 'Cierre menor acotado',
          note: 'Solo lo pedido: sin abrir partidas vecinas ni redistribuir la planta.',
        },
      ],
    },
    faq: [
      {
        question: '¿Hacéis bordillos y muros de jardín?',
        answer:
          'Sí, en encargos acotados. Medimos acceso, pendientes y runa; no es el mismo plan que un tabique interior.',
      },
      {
        question: '¿La retirada de escombro va incluida?',
        answer:
          'Sí, en el alcance. Contenedor, gestor o Can Calopa según volumen — no al portal.',
      },
      {
        question: '¿Podéis demoler solo un tabique?',
        answer:
          'Sí. Acotamos ese elemento y protegemos el resto. Redistribución completa es otro alcance.',
      },
      {
        question: '¿Hace falta licencia para un bordillo?',
        answer:
          'Un derribo menor no es tocar estructura o fachada. Identificamos el régimen con el alcance medido.',
      },
    ],
  },
];
