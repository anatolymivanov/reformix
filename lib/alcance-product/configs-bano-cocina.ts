import {
  onThisProduct,
  MATERIALES,
  NLS,
  list,
  pushIf,
  pushNoPhotos,
  str,
} from './helpers';
import type { AlcanceProductConfig } from './types';

const ENCIMERAS_ON = onThisProduct('solo-encimera');
const MAMPARAS_ON = onThisProduct('solo-mampara');
const APERTURA_ON = onThisProduct('abrir-el-hueco');

export const ENCIMERAS_CONFIG: AlcanceProductConfig = {
  slug: 'instalacion-encimeras',
  label: 'Cambiar la encimera de la cocina',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto de encimera. Te llevará unos minutos.',
  steps: ['La encimera', 'Muebles y piezas'],
  docsHint:
    'Fotos: encimera entera, fregadero y placa, bajos / apoyo y copete. Ficha si aportas el material. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué hay que cambiar en la cocina?',
      reviewLabel: 'Qué cambiar',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'solo-encimera', label: 'Solo la encimera' },
        { value: 'tambien-frentes', label: 'También los frentes' },
        { value: 'reforma-cocina', label: 'Reforma de cocina' },
        NLS,
      ],
    },
    {
      id: 'material',
      label: '¿Qué tipo de encimera buscas?',
      reviewLabel: 'Material',
      kind: 'single',
      step: 0,
      visibleWhenAny: ENCIMERAS_ON,
      required: true,
      options: [
        { value: 'laminada', label: 'Laminada' },
        { value: 'compacto', label: 'Compacto' },
        { value: 'piedra-o-cuarzo', label: 'Piedra o cuarzo' },
        NLS,
      ],
    },
    {
      id: 'huecos',
      label: '¿Qué pasa con fregadero y placa?',
      reviewLabel: 'Fregadero y placa',
      kind: 'single',
      step: 0,
      visibleWhenAny: ENCIMERAS_ON,
      required: true,
      options: [
        { value: 'se-quedan', label: 'Se quedan' },
        { value: 'cambiar-fregadero', label: 'Cambiar el fregadero' },
        { value: 'cambiar-placa', label: 'Cambiar la placa' },
        { value: 'cambiar-fregadero-y-placa', label: 'Cambiar fregadero y placa' },
        NLS,
      ],
    },
    {
      id: 'copete',
      label: '¿El copete o el frente de pared entra?',
      reviewLabel: 'Copete',
      kind: 'single',
      step: 0,
      visibleWhenAny: ENCIMERAS_ON,
      required: true,
      options: [
        { value: 'incluir', label: 'Incluir copete o frente' },
        { value: 'no-tocar', label: 'No tocar' },
        NLS,
      ],
    },
    {
      id: 'estadoBajos',
      label: '¿Los muebles bajos aguantan la encimera nueva?',
      reviewLabel: 'Muebles bajos',
      kind: 'single',
      step: 1,
      visibleWhenAny: ENCIMERAS_ON,
      required: true,
      options: [
        { value: 'sanos', label: 'Sanos' },
        { value: 'hinchados-o-podridos', label: 'Hinchados o podridos' },
        NLS,
      ],
    },
    {
      id: 'fregadero',
      label: '¿El fregadero se queda en el mismo sitio o hay que mover las tomas?',
      reviewLabel: 'Sitio del fregadero',
      kind: 'single',
      step: 1,
      visibleWhenAny: ENCIMERAS_ON,
      required: true,
      options: [
        { value: 'mismo-sitio', label: 'Se queda en el mismo sitio' },
        { value: 'mover-de-sitio', label: 'Hay que moverlo de sitio' },
        NLS,
      ],
    },
    {
      id: 'materiales',
      label: '¿Quién aporta la encimera?',
      reviewLabel: 'Quién aporta la encimera',
      kind: 'single',
      step: 1,
      visibleWhenAny: ENCIMERAS_ON,
      required: true,
      options: MATERIALES,
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces las medidas de la encimera?',
      reviewLabel: 'Medidas',
      kind: 'single',
      step: 1,
      visibleWhenAny: ENCIMERAS_ON,
      required: true,
      options: [
        { value: 'fotos', label: 'Con fotos' },
        { value: 'medir-visita', label: 'Medir en visita' },
      ],
    },
    {
      id: 'ascensor',
      label: '¿Ascensor para subir la encimera?',
      reviewLabel: 'Ascensor',
      kind: 'single',
      step: 1,
      visibleWhenAny: ENCIMERAS_ON,
      options: [
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No' },
        NLS,
      ],
    },
    {
      id: 'notas',
      label: '¿Algo crítico (humedad, gas, comunidad, obra empezada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'tambien-frentes', 'Derivar a renovar la cocina sin obra');
    pushIf(
      pending,
      str(data, 'frontera') === 'reforma-cocina' || str(data, 'fregadero') === 'mover-de-sitio',
      'Derivar a reforma de cocina / WA',
    );
    pushIf(pending, str(data, 'estadoBajos') === 'hinchados-o-podridos', 'Bajos: visita');
    pushIf(pending, str(data, 'material') === 'piedra-o-cuarzo', 'Piedra o cuarzo: plazo de proveedor');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const MAMPARAS_CONFIG: AlcanceProductConfig = {
  slug: 'instalacion-mamparas',
  label: 'Instalación de mamparas',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto de mampara. Te llevará unos minutos.',
  steps: ['El hueco', 'Paredes y piezas'],
  docsHint:
    'Fotos: hueco entero, plato o bañera, paredes laterales, mampara o cortina actual y junta / filtración si hay. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué entra en esta obra de baño?',
      reviewLabel: 'Qué entra',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'solo-mampara', label: 'Solo la mampara' },
        { value: 'cambiar-banera-por-ducha', label: 'Cambiar bañera por ducha' },
        { value: 'reforma-bano', label: 'Reforma de baño' },
        NLS,
      ],
    },
    {
      id: 'puntoPartida',
      label: '¿Qué hay ahora en la zona?',
      reviewLabel: 'Qué hay ahora',
      kind: 'single',
      step: 0,
      visibleWhenAny: MAMPARAS_ON,
      required: true,
      options: [
        { value: 'plato-instalado', label: 'Plato instalado' },
        { value: 'banera-instalada', label: 'Bañera instalada' },
        { value: 'hay-que-sacar-banera', label: 'Hay que sacar la bañera' },
        NLS,
      ],
    },
    {
      id: 'mamparaActual',
      label: '¿Qué hay ahora para cerrar el agua?',
      reviewLabel: 'Cierre actual',
      kind: 'single',
      step: 0,
      visibleWhenAny: MAMPARAS_ON,
      required: true,
      options: [
        { value: 'cortina', label: 'Cortina' },
        { value: 'mampara-vieja', label: 'Mampara vieja' },
        { value: 'nada', label: 'Nada' },
        NLS,
      ],
    },
    {
      id: 'tipoMampara',
      label: '¿Qué mampara necesitas?',
      reviewLabel: 'Tipo de mampara',
      kind: 'single',
      step: 0,
      visibleWhenAny: MAMPARAS_ON,
      required: true,
      hideOptionsWhen: { field: 'puntoPartida', equals: 'plato-instalado', hide: ['de-banera'] },
      options: [
        { value: 'fijo', label: 'Fijo' },
        { value: 'corredera', label: 'Corredera' },
        { value: 'abatible', label: 'Abatible' },
        { value: 'de-banera', label: 'De bañera' },
        NLS,
      ],
    },
    {
      id: 'paredes',
      label: '¿Las paredes del hueco están a plomo?',
      reviewLabel: 'Paredes',
      kind: 'single',
      step: 1,
      visibleWhenAny: MAMPARAS_ON,
      required: true,
      options: [
        { value: 'parecen-rectas', label: 'Parecen rectas' },
        { value: 'fuera-de-plomo', label: 'Fuera de plomo' },
        NLS,
      ],
    },
    {
      id: 'filtracion',
      label: '¿Hay filtración por el plato, la bañera o la junta del suelo?',
      reviewLabel: 'Filtración',
      kind: 'single',
      step: 1,
      visibleWhenAny: MAMPARAS_ON,
      required: true,
      options: [
        { value: 'sin-senales', label: 'Sin señales' },
        { value: 'filtracion', label: 'Hay filtración' },
        NLS,
      ],
    },
    {
      id: 'materiales',
      label: '¿Quién aporta la mampara?',
      reviewLabel: 'Quién aporta la mampara',
      kind: 'single',
      step: 1,
      visibleWhenAny: MAMPARAS_ON,
      required: true,
      options: MATERIALES,
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces el hueco?',
      reviewLabel: 'Hueco',
      kind: 'single',
      step: 1,
      visibleWhenAny: MAMPARAS_ON,
      required: true,
      options: [
        { value: 'fotos', label: 'Con fotos' },
        { value: 'medir-visita', label: 'Medir en visita' },
      ],
    },
    {
      id: 'notas',
      label: '¿Algo crítico (humedad, plato roto, comunidad, obra empezada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(
      pending,
      str(data, 'frontera') === 'cambiar-banera-por-ducha' ||
        str(data, 'puntoPartida') === 'hay-que-sacar-banera',
      'Derivar a cambio de bañera por ducha',
    );
    pushIf(pending, str(data, 'frontera') === 'reforma-bano', 'Derivar a reforma de baño');
    pushIf(pending, str(data, 'paredes') === 'fuera-de-plomo', 'Paredes fuera de plomo: visita');
    pushIf(pending, str(data, 'filtracion') === 'filtracion', 'Filtración: no cerrar solo el cristal');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const APERTURA_CONFIG: AlcanceProductConfig = {
  slug: 'apertura-cocinas-al-salon',
  label: 'Abrir la cocina al salón',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto de abrir la cocina al salón. Te llevará unos minutos.',
  steps: ['El muro', 'Remates y cocina'],
  docsHint:
    'Fotos: muro cocina-salón por los dos lados, techo del encuentro, muebles o alicatado y bajantes si se ven. Croquis del hueco. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué quieres hacer entre cocina y salón?',
      reviewLabel: 'Qué hacer',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'abrir-el-hueco', label: 'Abrir el hueco' },
        { value: 'solo-frentes', label: 'Solo frentes' },
        { value: 'reforma-cocina', label: 'Reforma de cocina' },
        { value: 'dividir-estancia', label: 'Dividir la estancia' },
        NLS,
      ],
    },
    {
      id: 'muro',
      label: '¿Qué sabes de ese muro?',
      reviewLabel: 'Muro',
      kind: 'single',
      step: 0,
      visibleWhenAny: APERTURA_ON,
      required: true,
      options: [
        { value: 'parece-tabique', label: 'Parece tabique' },
        { value: 'puede-ser-carga', label: 'Puede ser de carga' },
        { value: 'lleva-bajantes', label: 'Lleva bajantes' },
        NLS,
      ],
    },
    {
      id: 'contenidoMuro',
      label: '¿Qué hay ahora en ese muro?',
      reviewLabel: 'Qué hay en el muro',
      kind: 'multi',
      step: 0,
      visibleWhenAny: APERTURA_ON,
      required: true,
      maxSelect: 3,
      exclusiveValues: ['libre', 'no-lo-se'],
      options: [
        { value: 'libre', label: 'El muro está libre' },
        { value: 'muebles-o-alicatado', label: 'Muebles o alicatado' },
        { value: 'enchufes-o-instalaciones', label: 'Enchufes o instalaciones' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces el ancho del hueco?',
      reviewLabel: 'Ancho del hueco',
      kind: 'single',
      step: 0,
      visibleWhenAny: APERTURA_ON,
      required: true,
      options: [
        { value: 'fotos', label: 'Con fotos' },
        { value: 'medir-visita', label: 'Medir en visita' },
      ],
    },
    {
      id: 'remates',
      label: '¿Qué remates entran al abrir el hueco?',
      reviewLabel: 'Remates',
      kind: 'single',
      step: 1,
      visibleWhenAny: APERTURA_ON,
      required: true,
      options: [
        { value: 'solo-cerrar-el-hueco', label: 'Solo cerrar el hueco' },
        { value: 'rematar-suelo-y-paredes', label: 'Rematar suelo y paredes' },
        { value: 'tambien-luz-y-pintura', label: 'También luz y pintura de lo tocado' },
        NLS,
      ],
    },
    {
      id: 'cocinaNueva',
      label: '¿La cocina nueva entra en esta obra?',
      reviewLabel: 'Cocina nueva',
      kind: 'single',
      step: 1,
      visibleWhenAny: APERTURA_ON,
      required: true,
      options: [
        { value: 'no-solo-el-hueco', label: 'No: solo el hueco' },
        { value: 'si-como-opcion', label: 'Sí, como opción' },
        NLS,
      ],
    },
    {
      id: 'usoCocina',
      label: 'Durante la obra, ¿se puede dejar de usar cocina y salón?',
      reviewLabel: 'Uso durante la obra',
      kind: 'single',
      step: 1,
      visibleWhenAny: APERTURA_ON,
      required: true,
      options: [
        { value: 'se-puede-parar', label: 'Se puede dejar de usarlos' },
        { value: 'hay-que-usarlos', label: 'Hay que seguir usándolos' },
        NLS,
      ],
    },
    {
      id: 'comunidad',
      label: '¿Hay que avisar a la comunidad por el cambio de distribución?',
      reviewLabel: 'Comunidad',
      kind: 'single',
      step: 1,
      visibleWhenAny: APERTURA_ON,
      required: true,
      options: [
        { value: 'si-avisar', label: 'Hay que avisar' },
        { value: 'ya-avisado', label: 'Ya avisado' },
        NLS,
      ],
    },
    {
      id: 'notas',
      label: '¿Algo crítico (carga, bajantes, técnico ya contratado, obra empezada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    const frontera = str(data, 'frontera');
    pushIf(pending, frontera !== '' && frontera !== 'abrir-el-hueco' && frontera !== 'no-lo-se', 'Derivar: no es abrir el hueco');
    pushIf(
      pending,
      ['puede-ser-carga', 'lleva-bajantes', 'no-lo-se'].includes(str(data, 'muro')),
      'Muro: visita; técnico si hay carga',
    );
    pushIf(pending, list(data, 'contenidoMuro').includes('enchufes-o-instalaciones'), 'Electricidad en el muro');
    pushIf(pending, str(data, 'remates') === 'tambien-luz-y-pintura', 'Luz y pintura de lo tocado');
    pushIf(pending, str(data, 'cocinaNueva') === 'si-como-opcion', 'Valorar cocina nueva además del hueco');
    pushIf(pending, str(data, 'comunidad') === 'no-lo-se', 'Explicar comunicación a la comunidad');
    pushNoPhotos(pending, files);
    return pending;
  },
};
