/**
 * Leaf-specific entity blurbs — Wave 4 proof cities
 * (Esparreguera ×2, Lloret ×2, Premià ×2).
 * Sant Cugat alicatado/albañilería angles live in entities-angles-sant-cugat.ts
 * (must not replace Wave 3 keys via shallow merge).
 * Keys must be ⊆ entity.relatedServices. Merged in entities-data.ts.
 */

export const WAVE4_ENTITY_ANGLES: Record<string, Record<string, string>> = {
  'epr-comunicacio-previa-obres': {
    'reformas-banos':
      'Reponer sanitarios en el mismo perímetro suele ir por comunicación previa; mover inodoro o ducha, o tocar tabiques, puede pedir otro régimen. Lo contrastamos con tu croquis antes de picar.',
    'reformas-cocinas':
      'Renovar mueble o alicatado en el mismo sitio ≠ abrir al salón o mover desagües. Identificamos comunicación previa u otro trámite antes del derribo.',
  },

  'epr-housing-mixto': {
    'reformas-banos':
      'En piso del núcleo pesan portal, bajante y vecinos; en vivienda del entorno del Baix Llobregat, la descarga cambia el día de sanitarios y escombro. El replanteo parte de esa tipología.',
    'reformas-cocinas':
      'Piso de núcleo: bajante y portal marcan si se mueve fregadero o placa. En vivienda más abierta la carga de módulos se organiza distinto — lo medimos en la visita.',
  },

  'epr-deixalleria-can-comelles': {
    'reformas-banos':
      'Alicatado roto y escombro de baño no van al contenedor de barrio. Si el volumen cabe, planificamos viaje a Can Comelles; si no, contenedor o gestor desde el alcance.',
    'reformas-cocinas':
      'Cerámica, mueble viejo y embalaje: acordamos qué cabe en Can Comelles y qué sale con gestor — sin acumular runa en el rellano.',
  },

  'llo-comunicacio-previa-obres': {
    'reformas-banos':
      'Acabados en el mismo perímetro no son lo mismo que mover sanitarios o tabiques. En Lloret el régimen (comunicación previa o licencia) se encaja con tu croquis antes de demoler.',
    alicatado:
      'Revestir en el mismo soporte suele ser de menor entidad; demoler alicatado y rehacer soporte o pendientes puede pedir otro papel. Lo aclaramos en la visita.',
  },

  'llo-housing-costa': {
    'reformas-banos':
      'Piso de núcleo y vivienda hacia la costa no comparten logística: acceso, temporada y tipo de finca marcan franjas de ruido y retirada. El baño visitado fija el plan.',
    alicatado:
      'En trama densa pesan portal y vecinos; en vivienda más abierta, la descarga de material y el escombro. El soporte real manda sobre el catálogo de piezas.',
  },

  'llo-deixalleria-can-ribalaigua': {
    'reformas-banos':
      'Escombro de baño y alicatado roto no van a la vía pública. Si el volumen es admisible, planificamos Can Ribalaigua; si no, contenedor o gestor desde el alcance.',
    alicatado:
      'Recortes y restos de colocación se planifican con el punto limpio o gestor — no al contenedor de barrio ni al final «como se pueda».',
  },

  'pre-comunicacio-previa-obres': {
    'reformas-habitaciones':
      'Cerrar una hornacina, pintar y cambiar suelo en una habitación se encaja en el trámite de obras menores o comunicación previa que corresponda. Lo fijamos antes de empezar.',
    'pintura-interior':
      'Pintura de paredes y techo en el mismo perímetro suele ser de menor entidad; si hay obra de carpintería o cambio de tipología, contrastamos el régimen en la visita.',
  },

  'pre-housing-maresme': {
    'reformas-habitaciones':
      'En piso de trama del Maresme pesan portal, vecinos y acceso de material; el alcance de una habitación se acota para no abrir el resto del piso.',
    'pintura-interior':
      'Piso habitado o vacío cambia olores, protecciones y ritmo. La tipología del bloque fija cómo se trabaja la habitación o el conjunto.',
  },

  'pre-deixalleria-la-suissa': {
    'reformas-habitaciones':
      'Restos de tablero, laminado y embalaje: acordamos qué cabe en La Suïssa (Premià de Dalt) y qué sale con gestor — sin acumular runa en el portal.',
    'pintura-interior':
      'Envases, plásticos de protección y restos de obra menor se planifican con el punto limpio mancomunado o gestor desde el alcance.',
  },
};
