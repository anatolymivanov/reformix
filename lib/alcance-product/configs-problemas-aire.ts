import {
  NLS,
  list,
  onThisProduct,
  pushIf,
  pushNoPhotos,
  pushNoSe,
  str,
} from './helpers';
import type { AlcanceProductConfig } from './types';

const MOHO_ON = onThisProduct('tratar-moho-condensacion');
const RUIDO_ON = onThisProduct('bajar-ruido-vivienda');

const ESTANCIAS = [
  { value: 'una-estancia', label: 'Una estancia' },
  { value: 'varias-estancias', label: 'Varias estancias' },
  NLS,
] as const;

const FOTOS_VISITA = [
  { value: 'fotos', label: 'Con fotos' },
  { value: 'medir-visita', label: 'Medir en visita' },
] as const;

export const MOHO_CONFIG: AlcanceProductConfig = {
  slug: 'moho-y-condensacion',
  label: 'Moho y condensación',
  intro:
    'Responde estas preguntas para que podamos tratar el moho de la pared fría. Te llevará unos minutos.',
  steps: ['El moho', 'Pared y remate'],
  docsHint:
    'Fotos: esquinas, marco de ventana y detrás del armario o mueble. Una vista de la estancia y, si se ve, condensación en el cristal. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué hay que hacer con el moho?',
      reviewLabel: 'Qué hacer con el moho',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'tratar-moho-condensacion', label: 'Tratar moho de pared fría, sin goteo' },
        { value: 'duda-filtracion', label: 'No sé si es filtración' },
        { value: 'gotea-o-mancha-agua', label: 'Gotea o hay mancha de agua' },
        { value: 'solo-pintar-o-lavar', label: 'Solo pintar o lavar' },
        NLS,
      ],
    },
    {
      id: 'donde',
      label: '¿Dónde sale el moho?',
      reviewLabel: 'Dónde sale',
      kind: 'multi',
      step: 0,
      required: true,
      visibleWhenAny: MOHO_ON,
      maxSelect: 4,
      options: [
        { value: 'esquinas', label: 'Esquinas' },
        { value: 'detras-del-armario', label: 'Detrás del armario' },
        { value: 'marco-ventana', label: 'Marco de ventana' },
        { value: 'techo', label: 'Techo' },
      ],
    },
    {
      id: 'cuando',
      label: '¿Cuándo sale o empeora el moho?',
      reviewLabel: 'Cuándo sale',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: MOHO_ON,
      options: [
        { value: 'sobre-todo-con-frio-o-en-invierno', label: 'Sobre todo con frío o en invierno' },
        { value: 'crece-con-la-lluvia', label: 'Crece con la lluvia' },
        { value: 'todo-el-ano', label: 'Todo el año' },
        NLS,
      ],
    },
    {
      id: 'ventanas',
      label: '¿El marco de la ventana suda o tiene moho?',
      reviewLabel: 'Marco de ventana',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: MOHO_ON,
      options: [
        { value: 'el-marco-suda', label: 'El marco suda o tiene moho' },
        { value: 'la-ventana-esta-bien', label: 'La ventana está bien' },
        NLS,
      ],
    },
    {
      id: 'armario',
      label: '¿Hay un armario o mueble pegado a esa pared?',
      reviewLabel: 'Armario contra la pared',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: MOHO_ON,
      options: [
        { value: 'armario-contra-esa-pared', label: 'Hay armario contra esa pared' },
        { value: 'sin-armario-en-esa-pared', label: 'Sin armario en esa pared' },
        NLS,
      ],
    },
    {
      id: 'estancias',
      label: '¿En cuántas estancias hay moho?',
      reviewLabel: 'Estancias',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: MOHO_ON,
      options: ESTANCIAS,
    },
    {
      id: 'remate',
      label: '¿La pintura de esas zonas entra en esta obra?',
      reviewLabel: 'Pintura de las zonas',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: MOHO_ON,
      options: [
        { value: 'tratar-pared-y-pintar', label: 'Tratar la pared y pintar' },
        { value: 'dejar-listo-sin-pintar', label: 'Dejar listo, sin pintar' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo podemos ver la zona?',
      reviewLabel: 'Cómo ver la zona',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: MOHO_ON,
      options: FOTOS_VISITA,
    },
    {
      id: 'notas',
      label: '¿Algo crítico (invierno, ropa secándose en esa pared, humedad que crece con la lluvia)?',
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
      str(data, 'frontera') === 'duda-filtracion' || str(data, 'frontera') === 'gotea-o-mancha-agua',
      'Derivar a reparación de humedades',
    );
    pushIf(pending, str(data, 'frontera') === 'solo-pintar-o-lavar', 'No cerrar como obra de condensación');
    pushIf(pending, list(data, 'donde').includes('techo'), 'Visita; puede no ser condensación');
    pushIf(pending, str(data, 'ventanas') === 'el-marco-suda', 'Valorar ventana en el alcance');
    pushIf(pending, str(data, 'armario') === 'armario-contra-esa-pared', 'Tratar el rincón detrás del mueble');
    pushIf(pending, str(data, 'cuando') === 'crece-con-la-lluvia', 'Derivar a reparación de humedades');
    pushIf(
      pending,
      str(data, 'cuando') === 'todo-el-ano' || str(data, 'cuando') === 'no-lo-se',
      'Visita; puede no ser condensación',
    );
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const INSONORIZACION_CONFIG: AlcanceProductConfig = {
  slug: 'insonorizacion-viviendas',
  label: 'Insonorización de viviendas',
  intro:
    'Responde estas preguntas para que podamos ver por dónde entra el ruido y preparar un presupuesto. Te llevará unos minutos.',
  steps: ['El ruido', 'Obra posible'],
  docsHint:
    'Fotos: pared que molesta, techo si hay pisadas, ventana y cajón de persiana. Una vista de la estancia. Si hay, criterio de fachada de la comunidad. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué ruido quieres bajar?',
      reviewLabel: 'Qué ruido bajar',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'bajar-ruido-vivienda', label: 'Ruido de vecinos, pisadas o calle' },
        { value: 'vivienda-fria', label: 'Frío de pared o puente (interior)' },
        { value: 'aislamiento-termico-o-sate', label: 'SATE o fachada por el exterior' },
        { value: 'local-u-oficina', label: 'Local u oficina' },
        NLS,
      ],
    },
    {
      id: 'camino',
      label: '¿Por dónde entra el ruido que más molesta?',
      reviewLabel: 'Camino del ruido',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: RUIDO_ON,
      options: [
        { value: 'medianera-vecinos', label: 'Medianera o vecinos' },
        { value: 'pisadas-de-arriba', label: 'Pisadas de arriba' },
        { value: 'calle', label: 'Calle' },
        { value: 'varios-caminos', label: 'Varios caminos' },
        NLS,
      ],
    },
    {
      id: 'estancias',
      label: '¿Dónde molesta el ruido?',
      reviewLabel: 'Dónde molesta',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: RUIDO_ON,
      options: [
        { value: 'dormitorio', label: 'Dormitorio' },
        { value: 'varias-estancias', label: 'Varias estancias' },
        { value: 'vivienda-completa', label: 'Vivienda completa' },
        NLS,
      ],
    },
    {
      id: 'ventanas',
      label: '¿La ventana o el cajón de persiana dejan pasar el ruido?',
      reviewLabel: 'Ventana o cajón',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: RUIDO_ON,
      visibleWhenAll: [{ field: 'camino', values: ['calle', 'varios-caminos', 'no-lo-se'] }],
      options: [
        { value: 'si-ventana-o-cajon', label: 'Sí: ventana o cajón de persiana' },
        { value: 'no-es-la-ventana', label: 'No es la ventana' },
        NLS,
      ],
    },
    {
      id: 'espacio',
      label: '¿Se pueden perder unos centímetros al interior?',
      reviewLabel: 'Margen de centímetros',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: RUIDO_ON,
      options: [
        { value: 'se-pueden-perder-cm', label: 'Se pueden perder unos centímetros' },
        { value: 'poco-margen', label: 'Poco margen' },
        NLS,
      ],
    },
    {
      id: 'obraVentanas',
      label: '¿Qué entra en esta obra respecto a las ventanas?',
      reviewLabel: 'Obra de ventanas',
      kind: 'single',
      step: 1,
      visibleWhenAny: RUIDO_ON,
      visibleWhenAll: [{ field: 'camino', values: ['calle', 'varios-caminos', 'no-lo-se'] }],
      visibleIfAny: [
        { field: 'camino', values: ['calle'] },
        { field: 'ventanas', values: ['si-ventana-o-cajon'] },
      ],
      options: [
        { value: 'cambiar-ventanas-en-esta-obra', label: 'Cambiar ventanas en esta obra' },
        { value: 'solo-pared-o-techo', label: 'Solo pared o techo' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo podemos ver la estancia?',
      reviewLabel: 'Cómo ver la estancia',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: RUIDO_ON,
      options: FOTOS_VISITA,
    },
    {
      id: 'notas',
      label: '¿Algo crítico (vecino de arriba, persiana, comunidad, estancia ocupada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'vivienda-fria', 'Derivar a vivienda fría / aislamiento interior');
    pushIf(pending, str(data, 'frontera') === 'aislamiento-termico-o-sate', 'Derivar a aislamiento térmico y acústico');
    pushIf(pending, str(data, 'frontera') === 'local-u-oficina', 'Fuera de este product');
    pushIf(pending, str(data, 'camino') === 'pisadas-de-arriba', 'Explicar límite del techo de este piso');
    pushIf(
      pending,
      str(data, 'ventanas') === 'si-ventana-o-cajon' ||
        str(data, 'obraVentanas') === 'cambiar-ventanas-en-esta-obra',
      'Valorar carpintería',
    );
    pushIf(pending, str(data, 'espacio') === 'poco-margen', 'Alinear expectativa de trasdosado');
    pushIf(pending, str(data, 'obraVentanas') === 'cambiar-ventanas-en-esta-obra', 'Comunidad');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};
