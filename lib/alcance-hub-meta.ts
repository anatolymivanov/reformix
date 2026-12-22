/**
 * Hub catalog metadata: family, one-line blurb, search aliases.
 * Keys = leaf slug or product slug. Hub listing still gates on a real page.
 */

export type AlcanceHubFamilyId =
  | 'integrales'
  | 'bano'
  | 'cocina'
  | 'suelos'
  | 'pladur'
  | 'agua'
  | 'acustica'
  | 'acabados'
  | 'instalaciones'
  | 'estancias'
  | 'vivienda'
  | 'comerciales';

export type AlcanceHubMeta = {
  family: AlcanceHubFamilyId;
  blurb: string;
  aliases: readonly string[];
};

export const ALCANCE_HUB_FAMILY_ORDER: readonly AlcanceHubFamilyId[] = [
  'integrales',
  'bano',
  'cocina',
  'suelos',
  'pladur',
  'agua',
  'acustica',
  'acabados',
  'instalaciones',
  'estancias',
  'vivienda',
  'comerciales',
];

export const ALCANCE_HUB_FAMILY_LABELS: Record<AlcanceHubFamilyId, string> = {
  integrales: 'Reformas integrales',
  bano: 'Baño',
  cocina: 'Cocina',
  suelos: 'Suelos',
  pladur: 'Pladur y techos',
  agua: 'Agua y humedades',
  acustica: 'Acústica',
  acabados: 'Acabados',
  instalaciones: 'Instalaciones y oficios',
  estancias: 'Otras estancias',
  vivienda: 'Vivienda y situaciones',
  comerciales: 'Locales y empresas',
};

function meta(
  family: AlcanceHubFamilyId,
  blurb: string,
  aliases: readonly string[],
): AlcanceHubMeta {
  return { family, blurb, aliases };
}

export const ALCANCE_HUB_META: Record<string, AlcanceHubMeta> = {
  'reformas-integrales-pisos': meta('integrales', 'Piso entero: varias estancias y oficios en una obra', ['integral', 'piso entero', 'reforma completa']),
  'rehabilitacion-casas': meta('integrales', 'Casa unifamiliar: estructura, envolvente y interiores', ['casa', 'chalet', 'unifamiliar']),
  'interiorismo-colaboracion': meta('integrales', 'Ejecución de obra con estudio o interiorista', ['interiorista', 'estudio', 'arquitecto']),
  'rehabilitacion-fachadas': meta('integrales', 'Fachada de vivienda o casa, no comunidad ni ITE', ['fachada', 'patio', 'rehabilitar fachada']),
  'reformas-banos': meta('bano', 'Baño entero: sanitarios, alicatado y distribución', ['baño', 'aseo', 'sanitarios', 'reforma baño', 'wc', 'vater', 'váter', 'inodoro']),
  'cambio-banera-por-ducha': meta('bano', 'Solo la zona de ducha, sin reformar el baño entero', ['bañera', 'banera', 'ducha', 'plato de ducha', 'cambiar bañera']),
  'instalacion-mamparas': meta('bano', 'Cristal cuando el plato o la bañera ya están', ['mampara', 'mamparas', 'cristal ducha']),
  'adaptacion-viviendas-accesibilidad': meta('bano', 'Baño, ducha y recorridos seguros por movilidad', ['accesibilidad', 'movilidad', 'barras', 'baño adaptado']),
  'reformas-cocinas': meta('cocina', 'Reforma de cocina con instalaciones y acabados', ['cocina', 'reforma cocina']),
  'renovacion-cocina-sin-obra': meta('cocina', 'Frentes, muebles y encimera sin tocar instalaciones', ['cocina sin obra', 'frentes', 'muebles cocina']),
  'instalacion-encimeras': meta('cocina', 'Medir, retirar e instalar encimera de cocina', ['encimera', 'encimeras', 'silestone']),
  'montaje-muebles-cocinas': meta('cocina', 'Montaje de muebles de cocina o kit, sin reforma', ['ikea', 'montaje', 'muebles', 'kit cocina']),
  'apertura-cocinas-al-salon': meta('cocina', 'Abrir cocina al salón: tabique, carga y trámite', ['cocina abierta', 'abrir cocina', 'tabique cocina']),
  alicatado: meta('suelos', 'Alicatado de paredes y solado cerámico', ['azulejos', 'solado', 'gres', 'baldosas']),
  'instalacion-parquet-laminado': meta('suelos', 'Instalar parquet o suelo laminado nuevo', ['parquet', 'laminado', 'suelo laminado']),
  'instalacion-suelo-vinilico': meta('suelos', 'Instalar suelo vinílico o SPC', ['vinilo', 'vinilico', 'spc', 'suelo vinilico']),
  'acuchillado-barnizado-parquet': meta('suelos', 'Acuchillar y barnizar parquet existente', ['acuchillado', 'barnizado', 'pulir parquet']),
  pladur: meta('pladur', 'Oficio pladur: tabiques, techos y trasdosados', ['pladur', 'cartón yeso', 'yeso laminado']),
  'instalacion-falsos-techos': meta('pladur', 'Falso techo, no el oficio pladur completo', ['falso techo', 'techos', 'pladur techo']),
  'division-espacios-pladur': meta('pladur', 'Dividir estancias con tabique de pladur', ['tabique', 'dividir', 'separar espacios']),
  fontaneria: meta('agua', 'Tuberías, desagües y aparatos de agua', ['fontanero', 'tuberias', 'grifo', 'fuga']),
  impermeabilizaciones: meta('agua', 'Cerrar filtraciones de terraza, cubierta o muro', ['filtracion', 'goteras', 'impermeabilizar']),
  'reformas-terrazas-balcones': meta('agua', 'Terraza o balcón: suelo, impermeabilización y remates', ['terraza', 'balcon', 'balcón']),
  'reparacion-humedades': meta('agua', 'Humedades: primero el origen, luego la obra', ['humedad', 'humedades', 'pared mojada']),
  'reparacion-danos-por-agua': meta('agua', 'Reparar daños cuando el agua ya no entra', ['daños agua', 'inundacion', 'seguro agua']),
  'moho-y-condensacion': meta('agua', 'Moho por pared fría y poca ventilación', ['moho', 'condensacion', 'condensación']),
  'reparacion-techos-tras-filtraciones': meta('agua', 'Reparar el techo cuando la filtración ya está cerrada', ['techo filtracion', 'techo mojado']),
  'aislamiento-termico-acustico': meta('acustica', 'Aislamiento térmico o acústico de la vivienda', ['aislamiento', 'sate', 'ruido', 'frio']),
  'insonorizacion-viviendas': meta('acustica', 'Insonorizar: vecinos, pisadas y calle', ['insonorizar', 'insonorizacion', 'ruido vecinos']),
  'vivienda-fria-aislamiento': meta('acustica', 'Vivienda fría: puentes y aislamiento interior', ['vivienda fria', 'puentes termicos', 'pared fria']),
  'obra-en-vivienda-habitada': meta('vivienda', 'Reforma viviendo en casa, por fases', ['obra habitada', 'viviendo en casa', 'reforma por fases']),
  'reformas-vivienda-heredada': meta('vivienda', 'Inventario y reforma de vivienda heredada', ['piso herencia', 'vivienda heredada']),
  'reformas-segunda-residencia': meta('vivienda', 'Reforma de segunda residencia por temporadas', ['segunda residencia', 'segunda vivienda']),
  'pintura-interior': meta('acabados', 'Pintura interior como acabado principal', ['pintura', 'pintar', 'pintor']),
  'instalacion-papel-pintado': meta('acabados', 'Papel pintado o revestimiento mural', ['papel pintado', 'papel', 'mural']),
  'quitar-gotele-alisar-paredes': meta('acabados', 'Quitar gotelé y alisar, antes de pintar', ['gotele', 'gotelé', 'alisar', 'enlucido']),
  electricidad: meta('instalaciones', 'Instalación eléctrica, puntos de luz y cuadro', ['electricista', 'luz', 'enchufes', 'cuadro']),
  'calefaccion-climatizacion': meta('instalaciones', 'Calefacción, radiadores y climatización', ['calefaccion', 'aire', 'aire acondicionado', 'radiadores', 'clima']),
  ventanas: meta('instalaciones', 'Ventanas, aluminio y carpintería exterior', ['ventanas', 'aluminio', 'cerramientos']),
  carpinteria: meta('instalaciones', 'Oficio carpintería: madera, puertas y ajustes', ['carpintero', 'madera']),
  albanileria: meta('instalaciones', 'Albañilería: tabiques, rozas y remates de obra', ['albanil', 'obra', 'rozas']),
  'instalacion-puertas-interiores': meta('instalaciones', 'Cambiar o instalar puertas interiores', ['puertas', 'puerta interior']),
  'instalacion-armarios-empotrados': meta('estancias', 'Armarios empotrados a medida, no kit IKEA', ['armario', 'empotrado', 'vestidor']),
  'reformas-salones': meta('estancias', 'Reforma de salón o comedor', ['salon', 'comedor']),
  'reformas-habitaciones': meta('estancias', 'Reforma de dormitorio o habitación', ['dormitorio', 'habitacion', 'cuarto']),
  'reformas-recibidores': meta('estancias', 'Reforma de recibidor o entrada', ['recibidor', 'entrada', 'hall']),
  'puesta-a-punto-viviendas': meta('vivienda', 'Poner a punto sin reforma integral', ['puesta a punto', 'lavado de cara']),
  'reformas-pisos-para-alquilar': meta('vivienda', 'Reformar piso para alquilar: resistente y alquilable', ['alquilar', 'alquiler', 'inversor']),
  'reformas-viviendas-para-vender': meta('vivienda', 'Reformar para vender, sin disparar presupuesto', ['vender', 'venta piso']),
  'reparacion-desperfectos-fin-alquiler': meta('vivienda', 'Desperfectos antes de entregar un piso de alquiler', ['fianza', 'entrega piso', 'desperfectos']),
  'reformas-oficinas': meta('comerciales', 'Reforma de oficina', ['oficina', 'despacho']),
  'locales-comerciales-retail': meta('comerciales', 'Local comercial o retail', ['local', 'tienda', 'retail']),
  'restaurantes-bares': meta('comerciales', 'Restaurante, bar o local de hostelería', ['restaurante', 'bar', 'hosteleria']),
  'clinicas-centros-sanitarios': meta('comerciales', 'Clínica o centro sanitario', ['clinica', 'consulta', 'sanitario']),
  'gimnasios-centros-deportivos': meta('comerciales', 'Gimnasio o centro deportivo', ['gimnasio', 'gym']),
  'hoteles-alojamientos': meta('comerciales', 'Hotel u otro alojamiento', ['hotel', 'hostal', 'alojamiento']),
  'adecuacion-locales-nuevos-inquilinos': meta('comerciales', 'Adecuar local para un nuevo inquilino', ['nuevo inquilino', 'adecuacion local']),
  'servicios-para-administradores-fincas': meta('comerciales', 'Obra para administradores de fincas', ['administrador', 'fincas', 'comunidad']),
};
