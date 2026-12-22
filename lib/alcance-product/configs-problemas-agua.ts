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

const HUMEDADES_ON = onThisProduct('clasificar-origen');
const DANOS_ON = onThisProduct('reponer-danos-agua-cortada');
const TECHOS_ON = onThisProduct('reparar-techo-filtracion-cerrada');

const ESTANCIAS = [
  { value: 'una-estancia', label: 'Una estancia' },
  { value: 'varias-estancias', label: 'Varias estancias' },
  NLS,
] as const;

const FOTOS_VISITA = [
  { value: 'fotos', label: 'Con fotos' },
  { value: 'medir-visita', label: 'Medir en visita' },
] as const;

const MEDIDA_M2 = [
  { value: 'fotos', label: 'Con fotos' },
  { value: 'm2-aprox', label: 'Metros cuadrados aproximados' },
  { value: 'medir-visita', label: 'Medir en visita' },
] as const;

export const HUMEDADES_CONFIG: AlcanceProductConfig = {
  slug: 'reparacion-humedades',
  label: 'Reparación de humedades',
  intro:
    'Responde estas preguntas para que podamos ver de dónde sale la humedad y preparar la visita. Te llevará unos minutos.',
  steps: ['El origen', 'Escala y visita'],
  docsHint:
    'Fotos: mancha de cerca y de lejos; si hay, zócalo descascarillado, junta o plato, techo con gota. Terraza, patio o fachada si sospechas el exterior. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué hay que resolver con la humedad?',
      reviewLabel: 'Qué resolver con la humedad',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'clasificar-origen', label: 'Ver de dónde sale y reparar la causa' },
        { value: 'terraza-o-cubierta-clara', label: 'Ya sé que viene de terraza o cubierta' },
        { value: 'agua-ya-cortada', label: 'El agua ya no entra y hay que reponer' },
        { value: 'moho-pared-fria', label: 'Moho en pared fría, sin goteo' },
        { value: 'techo-seco-filtracion-cerrada', label: 'Solo el techo, filtración ya cerrada' },
        NLS,
      ],
    },
    {
      id: 'aguaAhora',
      label: '¿El agua sigue entrando?',
      reviewLabel: 'Agua ahora',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: HUMEDADES_ON,
      options: [
        { value: 'sigue-entrando', label: 'Sigue entrando' },
        { value: 'ya-no-entra', label: 'Ya no entra' },
        NLS,
      ],
    },
    {
      id: 'donde',
      label: '¿Dónde se ve la humedad?',
      reviewLabel: 'Dónde se ve',
      kind: 'multi',
      step: 0,
      required: true,
      visibleWhenAny: HUMEDADES_ON,
      maxSelect: 4,
      options: [
        { value: 'techo', label: 'Techo' },
        { value: 'pared', label: 'Pared' },
        { value: 'zocalo', label: 'Zócalo' },
        { value: 'bano-o-cocina', label: 'Baño o cocina' },
      ],
    },
    {
      id: 'sospecha',
      label: '¿Qué crees que causa la humedad?',
      reviewLabel: 'Sospecha',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: HUMEDADES_ON,
      options: [
        { value: 'fuga-o-bano', label: 'Fuga o baño' },
        { value: 'terraza-vecino-o-cubierta', label: 'Terraza, vecino o cubierta' },
        { value: 'pared-fria-o-moho', label: 'Pared fría o moho' },
        { value: 'zocalo-que-sube-humedad', label: 'Zócalo que sube humedad' },
        { value: 'no-se-de-donde', label: 'No sé de dónde' },
      ],
    },
    {
      id: 'vuelve',
      label: '¿La mancha ya se pintó o tapó y ha vuelto?',
      reviewLabel: 'Mancha que vuelve',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: HUMEDADES_ON,
      options: [
        { value: 'es-la-primera-vez', label: 'Es la primera vez' },
        { value: 'vuelve-despues-de-pintar-o-tapar', label: 'Vuelve después de pintar o tapar' },
        NLS,
      ],
    },
    {
      id: 'estancias',
      label: '¿En cuántas estancias se ve?',
      reviewLabel: 'Estancias',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: HUMEDADES_ON,
      options: ESTANCIAS,
    },
    {
      id: 'origenFinca',
      label: '¿El agua puede venir de la finca o de un vecino?',
      reviewLabel: 'Origen en la finca',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: HUMEDADES_ON,
      options: [
        { value: 'parece-de-este-piso', label: 'Parece de este piso' },
        { value: 'puede-ser-de-la-finca-o-del-vecino', label: 'Puede ser de la finca o del vecino' },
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
      visibleWhenAny: HUMEDADES_ON,
      options: FOTOS_VISITA,
    },
    {
      id: 'notas',
      label: '¿Algo crítico (lluvia, baño, zócalo, comunidad, pintura reciente)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'terraza-o-cubierta-clara', 'Derivar a impermeabilizaciones');
    pushIf(pending, str(data, 'frontera') === 'agua-ya-cortada', 'Derivar a reparación de daños por agua');
    pushIf(pending, str(data, 'frontera') === 'moho-pared-fria', 'Derivar a moho y condensación');
    pushIf(pending, str(data, 'frontera') === 'techo-seco-filtracion-cerrada', 'Derivar a reparar el techo tras filtraciones');
    pushIf(pending, str(data, 'aguaAhora') === 'sigue-entrando', 'Visita; no pintar encima');
    pushIf(pending, str(data, 'sospecha') === 'no-se-de-donde', 'Visita: origen desconocido');
    pushIf(pending, str(data, 'vuelve') === 'vuelve-despues-de-pintar-o-tapar', 'Visita; no pintar otra vez encima');
    pushIf(pending, str(data, 'origenFinca') === 'puede-ser-de-la-finca-o-del-vecino', 'No cerrar como obra solo del piso');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const DANOS_AGUA_CONFIG: AlcanceProductConfig = {
  slug: 'reparacion-danos-por-agua',
  label: 'Reparación de daños por agua',
  intro:
    'Responde estas preguntas para que podamos reponer lo dañado cuando el agua ya está cortada. Te llevará unos minutos.',
  steps: ['El daño', 'Reposición'],
  docsHint:
    'Fotos: cada superficie dañada (pared hinchada, techo manchado, suelo o alicatado levantado). Foto de donde se cortó el escape, si se ve. Croquis o lista de estancias si no hay m². No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué hay que hacer ahora con los daños?',
      reviewLabel: 'Qué hacer con los daños',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'reponer-danos-agua-cortada', label: 'El agua ya no entra y hay que reponer lo dañado' },
        { value: 'sigue-goteando', label: 'Sigue goteando' },
        { value: 'origen-desconocido', label: 'No sé de dónde vino' },
        { value: 'solo-el-techo', label: 'Filtración cerrada y el resto está bien' },
        NLS,
      ],
    },
    {
      id: 'origen',
      label: '¿De dónde vino el agua, si lo sabes?',
      reviewLabel: 'Origen del agua',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: DANOS_ON,
      options: [
        { value: 'se-corto-en-este-piso', label: 'Se cortó en este piso' },
        { value: 'vino-del-vecino-o-de-la-finca', label: 'Vino del vecino o de la finca' },
        { value: 'no-se-de-donde', label: 'No sé de dónde' },
      ],
    },
    {
      id: 'superficies',
      label: '¿Qué quedó dañado?',
      reviewLabel: 'Superficies dañadas',
      kind: 'multi',
      step: 0,
      required: true,
      visibleWhenAny: DANOS_ON,
      maxSelect: 3,
      options: [
        { value: 'paredes', label: 'Paredes' },
        { value: 'techo', label: 'Techo' },
        { value: 'suelo-o-alicatado', label: 'Suelo o alicatado' },
      ],
    },
    {
      id: 'estadoSoporte',
      label: '¿Cómo están ahora las superficies dañadas?',
      reviewLabel: 'Estado de las superficies',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: DANOS_ON,
      options: [
        { value: 'hinchado-o-levantado', label: 'Hinchado o levantado' },
        { value: 'mancha-seca', label: 'Mancha seca' },
        { value: 'aun-humedo', label: 'Aún húmedo' },
        NLS,
      ],
    },
    {
      id: 'reposicion',
      label: '¿Qué hay que reponer, si lo sabes?',
      reviewLabel: 'Qué reponer',
      kind: 'single',
      step: 1,
      visibleWhenAny: DANOS_ON,
      options: [
        { value: 'sanear-y-pintar', label: 'Sanear y pintar' },
        { value: 'rehacer-pladur-o-yeso', label: 'Rehacer pladur o yeso' },
        { value: 'alicatado-de-la-zona', label: 'Alicatado de la zona' },
        { value: 'varios-de-esos', label: 'Varios de esos' },
        NLS,
      ],
    },
    {
      id: 'estancias',
      label: '¿El daño está en una estancia o en varias?',
      reviewLabel: 'Estancias',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: DANOS_ON,
      options: ESTANCIAS,
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces los metros tocados?',
      reviewLabel: 'Metros tocados',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: DANOS_ON,
      options: MEDIDA_M2,
    },
    {
      id: 'medidaValor',
      label: 'Metros cuadrados aproximados',
      reviewLabel: 'm² aproximados',
      kind: 'text',
      step: 1,
      visibleWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      visibleWhenAny: DANOS_ON,
      requiredWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      placeholder: 'ej. 12',
    },
    {
      id: 'notas',
      label: '¿Algo crítico (vecino, comunidad, humedad que vuelve, obra empezada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    const superficies = list(data, 'superficies');
    pushIf(pending, str(data, 'frontera') === 'sigue-goteando', 'Derivar a fontanería o impermeabilización; no cerrar acabado');
    pushIf(
      pending,
      str(data, 'frontera') === 'origen-desconocido' || str(data, 'origen') === 'no-se-de-donde',
      'Derivar a reparación de humedades',
    );
    pushIf(
      pending,
      str(data, 'frontera') === 'solo-el-techo' ||
        (superficies.length === 1 && superficies[0] === 'techo' && str(data, 'estancias') === 'una-estancia'),
      'Valorar techo tras filtraciones',
    );
    pushIf(pending, str(data, 'estadoSoporte') === 'aun-humedo', 'No cerrar acabado; esperar o sanear');
    pushIf(pending, superficies.includes('suelo-o-alicatado'), 'Partida de suelo / alicatado');
    pushIf(
      pending,
      str(data, 'reposicion') === 'no-lo-se',
      'Reposición no lo sabe; fotos o visita',
    );
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const TECHOS_FILTRACIONES_CONFIG: AlcanceProductConfig = {
  slug: 'reparacion-techos-tras-filtraciones',
  label: 'Reparar el techo tras filtraciones',
  intro:
    'Responde estas preguntas para que podamos reparar el techo cuando la filtración ya está cerrada. Te llevará unos minutos.',
  steps: ['El techo', 'Remate'],
  docsHint:
    'Fotos: techo de cerca (yeso blando, placa vencida, mancha) y una vista de la estancia. Si el agua bajó por la pared, foto de esa pared. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué hay que hacer con el techo?',
      reviewLabel: 'Qué hacer con el techo',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'reparar-techo-filtracion-cerrada', label: 'Ya no entra agua; hay que dejar el techo usable' },
        { value: 'todavia-gotea', label: 'Todavía gotea' },
        { value: 'origen-desconocido', label: 'Origen desconocido' },
        { value: 'danos-en-paredes-y-suelos', label: 'Daños en paredes y suelos' },
        NLS,
      ],
    },
    {
      id: 'humedadTecho',
      label: '¿El techo está seco ahora?',
      reviewLabel: 'Humedad del techo',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: TECHOS_ON,
      options: [
        { value: 'seco', label: 'Seco' },
        { value: 'aun-humedo', label: 'Aún húmedo' },
        NLS,
      ],
    },
    {
      id: 'queHay',
      label: '¿Qué hay ahora en el techo?',
      reviewLabel: 'Qué hay en el techo',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: TECHOS_ON,
      options: [
        { value: 'yeso-de-obra', label: 'Yeso de obra' },
        { value: 'falso-techo', label: 'Falso techo' },
        { value: 'solo-pintura-manchada', label: 'Solo pintura manchada' },
        NLS,
      ],
    },
    {
      id: 'paredes',
      label: '¿El daño se queda en el techo?',
      reviewLabel: 'Daño en paredes',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: TECHOS_ON,
      options: [
        { value: 'el-dano-se-queda-en-el-techo', label: 'El daño se queda en el techo' },
        { value: 'bajo-por-las-paredes', label: 'Bajó por las paredes' },
        NLS,
      ],
    },
    {
      id: 'estancias',
      label: '¿Cuántos techos hay que reparar?',
      reviewLabel: 'Techos a reparar',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: TECHOS_ON,
      options: [
        { value: 'un-techo', label: 'Un techo' },
        { value: 'varios-techos', label: 'Varios techos' },
        NLS,
      ],
    },
    {
      id: 'pintura',
      label: '¿La pintura del techo entra en esta obra?',
      reviewLabel: 'Pintura del techo',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: TECHOS_ON,
      options: [
        { value: 'pintar-el-techo-en-esta-obra', label: 'Pintar el techo en esta obra' },
        { value: 'dejar-listo-para-pintar', label: 'Dejar listo para pintar' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces los metros de techo?',
      reviewLabel: 'Metros de techo',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: TECHOS_ON,
      options: MEDIDA_M2,
    },
    {
      id: 'medidaValor',
      label: 'Metros cuadrados aproximados',
      reviewLabel: 'm² aproximados',
      kind: 'text',
      step: 1,
      visibleWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      visibleWhenAny: TECHOS_ON,
      requiredWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      placeholder: 'ej. 14',
    },
    {
      id: 'notas',
      label: '¿Algo crítico (terraza o cubierta común, mancha que vuelve con la lluvia, falso techo hundido)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'todavia-gotea', 'Derivar a humedades o impermeabilizaciones; no pintar');
    pushIf(pending, str(data, 'frontera') === 'origen-desconocido', 'Derivar a reparación de humedades');
    pushIf(pending, str(data, 'frontera') === 'danos-en-paredes-y-suelos', 'Derivar a daños por agua');
    pushIf(pending, str(data, 'paredes') === 'bajo-por-las-paredes', 'Valorar daños por agua en visita; no handoff automático');
    pushIf(
      pending,
      str(data, 'queHay') === 'solo-pintura-manchada' && str(data, 'humedadTecho') === 'seco',
      'Valorar si basta pintura o hay que sanear',
    );
    pushIf(pending, str(data, 'humedadTecho') === 'aun-humedo', 'No cerrar acabado');
    pushIf(pending, str(data, 'queHay') === 'falso-techo', 'Partida pladur');
    pushIf(pending, str(data, 'queHay') === 'yeso-de-obra', 'Partida albañilería');
    pushIf(pending, str(data, 'pintura') === 'pintar-el-techo-en-esta-obra', 'Partida pintura');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};
