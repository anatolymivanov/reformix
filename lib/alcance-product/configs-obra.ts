import {
  onThisProduct,
  NLS,
  pushIf,
  pushNoPhotos,
  str,
} from './helpers';
import type { AlcanceProductConfig } from './types';

const FACHADAS_ON = onThisProduct('fachada-o-patio-de-casa');
const TECHOS_ON = onThisProduct('falso-techo');
const DIVISION_ON = onThisProduct('dividir-con-tabique');

const MEDIDA_M2 = [
  { value: 'fotos', label: 'Con fotos' },
  { value: 'm2-aprox', label: 'Metros cuadrados aproximados' },
  { value: 'medir-visita', label: 'Medir en visita' },
] as const;

export const FACHADAS_CONFIG: AlcanceProductConfig = {
  slug: 'rehabilitacion-fachadas',
  label: 'Rehabilitación de fachada de vivienda o casa',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto de la fachada o el patio. Te llevará unos minutos.',
  steps: ['La fachada', 'Acceso y acabado'],
  docsHint:
    'Fotos: fachada o patio entero, desconchados / grietas, zócalo y manchas interiores junto a la fachada si hay. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué hay que rehabilitar?',
      reviewLabel: 'Qué rehabilitar',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'fachada-o-patio-de-casa', label: 'Fachada o patio de casa' },
        { value: 'casa-entera', label: 'La casa entera' },
        { value: 'edificio-comunidad', label: 'Edificio o comunidad' },
        { value: 'terraza', label: 'Terraza' },
        NLS,
      ],
    },
    {
      id: 'escala',
      label: '¿Qué fachada o patio de la casa hay que tratar?',
      reviewLabel: 'Fachada o patio',
      kind: 'single',
      step: 0,
      visibleWhenAny: FACHADAS_ON,
      required: true,
      options: [
        { value: 'patio', label: 'Patio' },
        { value: 'fachada-baja', label: 'Fachada baja' },
        { value: 'fachada-alta-de-casa', label: 'Fachada alta de casa, no el bloque de la comunidad' },
        NLS,
      ],
    },
    {
      id: 'estado',
      label: '¿Cómo está esa fachada o patio?',
      reviewLabel: 'Estado',
      kind: 'single',
      step: 0,
      visibleWhenAny: FACHADAS_ON,
      required: true,
      options: [
        { value: 'pintura-cansada', label: 'Pintura cansada' },
        { value: 'desconchados', label: 'Desconchados' },
        { value: 'grietas', label: 'Grietas' },
        NLS,
      ],
    },
    {
      id: 'humedad',
      label: '¿Hay humedad en esa fachada o patio?',
      reviewLabel: 'Humedad',
      kind: 'single',
      step: 0,
      visibleWhenAny: FACHADAS_ON,
      required: true,
      options: [
        { value: 'sin-senales', label: 'Sin señales' },
        { value: 'humedad-del-paramento', label: 'Humedad de la fachada o el patio' },
        { value: 'puede-venir-de-cubierta-o-comunidad', label: 'Puede venir de cubierta o comunidad' },
        NLS,
      ],
    },
    {
      id: 'acceso',
      label: '¿Cómo se llega a esa fachada o patio?',
      reviewLabel: 'Acceso',
      kind: 'single',
      step: 1,
      visibleWhenAny: FACHADAS_ON,
      required: true,
      options: [
        { value: 'desde-patio-o-calle', label: 'Desde patio o calle' },
        { value: 'hace-falta-andamio-o-elevador', label: 'Hace falta andamio o elevador' },
        NLS,
      ],
    },
    {
      id: 'acabado',
      label: '¿Qué acabado buscas?',
      reviewLabel: 'Acabado',
      kind: 'single',
      step: 1,
      visibleWhenAny: FACHADAS_ON,
      required: true,
      options: [
        { value: 'pintura', label: 'Pintura' },
        { value: 'revestimiento', label: 'Revestimiento' },
        NLS,
      ],
    },
    {
      id: 'zocalo',
      label: '¿El zócalo entra en esta obra?',
      reviewLabel: 'Zócalo',
      kind: 'single',
      step: 1,
      visibleWhenAny: FACHADAS_ON,
      required: true,
      options: [
        { value: 'incluir', label: 'Incluir zócalo' },
        { value: 'no-tocar', label: 'No tocar' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces los metros de fachada?',
      reviewLabel: 'Metros',
      kind: 'single',
      step: 1,
      visibleWhenAny: FACHADAS_ON,
      required: true,
      options: MEDIDA_M2,
    },
    {
      id: 'medidaValor',
      label: 'Metros cuadrados aproximados',
      reviewLabel: 'm² aproximados',
      kind: 'text',
      step: 1,
      visibleWhenAny: FACHADAS_ON,
      visibleWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      requiredWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      placeholder: 'ej. 60',
    },
    {
      id: 'notas',
      label: '¿Algo crítico (comunidad, humedad interior, obra empezada, acceso de camión)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    const frontera = str(data, 'frontera');
    pushIf(pending, frontera !== '' && frontera !== 'fachada-o-patio-de-casa' && frontera !== 'no-lo-se', 'Derivar: no es fachada o patio de casa');
    pushIf(pending, str(data, 'humedad') === 'puede-venir-de-cubierta-o-comunidad', 'Humedad de cubierta o comunidad: no cerrar como pintura');
    pushIf(pending, ['desconchados', 'grietas'].includes(str(data, 'estado')), 'Saneado');
    pushIf(pending, str(data, 'acceso') === 'hace-falta-andamio-o-elevador', 'Medios de acceso en presupuesto');
    pushIf(pending, str(data, 'zocalo') === 'incluir', 'Partida zócalo');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const FALSOS_TECHOS_CONFIG: AlcanceProductConfig = {
  slug: 'instalacion-falsos-techos',
  label: 'Instalación de falsos techos',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto de falso techo. Te llevará unos minutos.',
  steps: ['El techo', 'Registro, luz y metros'],
  docsHint:
    'Fotos: techo actual, tubos o grietas, manchas si hay y una vista de la estancia con la altura. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué obra de techo o pladur necesitas?',
      reviewLabel: 'Obra pedida',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'falso-techo', label: 'Falso techo' },
        { value: 'tabique', label: 'Tabique' },
        { value: 'trasdosado', label: 'Trasdosado' },
        { value: 'insonorizar', label: 'Insonorizar' },
        { value: 'techo-tras-filtracion', label: 'Techo tras filtración' },
        NLS,
      ],
    },
    {
      id: 'motivo',
      label: '¿Para qué quieres el falso techo?',
      reviewLabel: 'Motivo',
      kind: 'single',
      step: 0,
      visibleWhenAny: TECHOS_ON,
      required: true,
      options: [
        { value: 'tapar-instalaciones', label: 'Tapar instalaciones' },
        { value: 'plano-liso', label: 'Dejar un plano liso' },
        { value: 'preparar-luz', label: 'Preparar luz' },
        { value: 'varios', label: 'Varios de estos' },
        NLS,
      ],
    },
    {
      id: 'altura',
      label: '¿Hay margen para bajar el techo?',
      reviewLabel: 'Altura',
      kind: 'single',
      step: 0,
      visibleWhenAny: TECHOS_ON,
      required: true,
      options: [
        { value: 'hay-margen', label: 'Hay margen' },
        { value: 'el-piso-ya-es-bajo', label: 'El piso ya es bajo' },
        NLS,
      ],
    },
    {
      id: 'humedad',
      label: '¿El techo tiene humedad o gotera ahora?',
      reviewLabel: 'Humedad',
      kind: 'single',
      step: 0,
      visibleWhenAny: TECHOS_ON,
      required: true,
      options: [
        { value: 'seco', label: 'Seco' },
        { value: 'filtracion-activa', label: 'Filtración activa' },
        { value: 'mancha-ya-seca', label: 'Mancha ya seca' },
        NLS,
      ],
    },
    {
      id: 'registro',
      label: '¿El falso techo lleva trampilla de registro?',
      reviewLabel: 'Registro',
      kind: 'single',
      step: 1,
      visibleWhenAny: TECHOS_ON,
      required: true,
      options: [
        { value: 'con-trampilla', label: 'Con trampilla' },
        { value: 'sin-registro', label: 'Sin registro' },
        NLS,
      ],
    },
    {
      id: 'luz',
      label: '¿Los puntos de luz cambian con el techo nuevo?',
      reviewLabel: 'Luz',
      kind: 'single',
      step: 1,
      visibleWhenAny: TECHOS_ON,
      required: true,
      options: [
        { value: 'se-quedan', label: 'Se quedan' },
        { value: 'reubicar-o-anadir', label: 'Reubicar o añadir' },
        NLS,
      ],
    },
    {
      id: 'acabado',
      label: '¿El techo queda listo para pintar?',
      reviewLabel: 'Acabado',
      kind: 'single',
      step: 1,
      visibleWhenAny: TECHOS_ON,
      required: true,
      options: [
        { value: 'juntas-y-listo-para-pintar', label: 'Juntas y listo para pintar' },
        { value: 'tambien-pintar-el-techo', label: 'También pintar el techo' },
        NLS,
      ],
    },
    {
      id: 'estancias',
      label: '¿En cuántas estancias va el falso techo?',
      reviewLabel: 'Estancias',
      kind: 'single',
      step: 1,
      visibleWhenAny: TECHOS_ON,
      required: true,
      options: [
        { value: 'una', label: 'Una estancia' },
        { value: 'varias', label: 'Varias estancias' },
        { value: 'vivienda-completa', label: 'Vivienda completa' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces los metros de techo?',
      reviewLabel: 'Metros',
      kind: 'single',
      step: 1,
      visibleWhenAny: TECHOS_ON,
      required: true,
      options: MEDIDA_M2,
    },
    {
      id: 'medidaValor',
      label: 'Metros cuadrados aproximados',
      reviewLabel: 'm² aproximados',
      kind: 'text',
      step: 1,
      visibleWhenAny: TECHOS_ON,
      visibleWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      requiredWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      placeholder: 'ej. 22',
    },
    {
      id: 'notas',
      label: '¿Algo crítico (filtración, conductos, comunidad, obra empezada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    const frontera = str(data, 'frontera');
    pushIf(pending, frontera !== '' && frontera !== 'falso-techo' && frontera !== 'no-lo-se', 'Derivar: no es solo falso techo');
    pushIf(pending, str(data, 'altura') === 'el-piso-ya-es-bajo', 'Piso bajo: visita');
    pushIf(pending, str(data, 'humedad') === 'filtracion-activa', 'Filtración activa: no cerrar el techo');
    pushIf(pending, str(data, 'luz') === 'reubicar-o-anadir', 'Electricidad coordinada');
    pushIf(pending, str(data, 'acabado') === 'tambien-pintar-el-techo', 'Partida pintura del techo');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const DIVISION_CONFIG: AlcanceProductConfig = {
  slug: 'division-espacios-pladur',
  label: 'Dividir espacios con pladur',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto del tabique. Te llevará unos minutos.',
  steps: ['El tabique', 'Composición y metros'],
  docsHint:
    'Fotos: estancia entera, techo y suelo donde iría el tabique, croquis del reparto y cualquier muro a derribar. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué obra de pladur necesitas?',
      reviewLabel: 'Obra pedida',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'dividir-con-tabique', label: 'Dividir con tabique' },
        { value: 'falso-techo', label: 'Falso techo' },
        { value: 'abrir-cocina-al-salon', label: 'Abrir la cocina al salón' },
        NLS,
      ],
    },
    {
      id: 'uso',
      label: '¿Para qué es el espacio que cierra el tabique?',
      reviewLabel: 'Uso del espacio',
      kind: 'single',
      step: 0,
      visibleWhenAny: DIVISION_ON,
      required: true,
      options: [
        { value: 'dormitorio', label: 'Dormitorio' },
        { value: 'despacho', label: 'Despacho' },
        { value: 'paso-o-distribuidor', label: 'Paso o distribuidor' },
        { value: 'bano', label: 'Baño' },
        NLS,
      ],
    },
    {
      id: 'carga',
      label: '¿Hay que derribar un muro o hay duda de carga?',
      reviewLabel: 'Carga o derribo',
      kind: 'single',
      step: 0,
      visibleWhenAny: DIVISION_ON,
      required: true,
      options: [
        { value: 'solo-tabique-nuevo', label: 'Solo tabique nuevo' },
        { value: 'hay-que-derribar', label: 'Hay que derribar un muro' },
        { value: 'puede-ser-carga', label: 'Puede ser muro de carga' },
        NLS,
      ],
    },
    {
      id: 'puerta',
      label: '¿El tabique lleva puerta de paso?',
      reviewLabel: 'Puerta',
      kind: 'single',
      step: 0,
      visibleWhenAny: DIVISION_ON,
      required: true,
      options: [
        { value: 'con-puerta', label: 'Con puerta de paso' },
        { value: 'sin-puerta', label: 'Sin puerta' },
        NLS,
      ],
    },
    {
      id: 'aislamiento',
      label: '¿El tabique lleva lana de aislamiento?',
      reviewLabel: 'Aislamiento',
      kind: 'single',
      step: 1,
      visibleWhenAny: DIVISION_ON,
      required: true,
      options: [
        { value: 'con-lana', label: 'Sí, con lana de aislamiento' },
        { value: 'sin-lana', label: 'No hace falta lana' },
        NLS,
      ],
    },
    {
      id: 'zonaHumeda',
      label: '¿El tabique toca un baño o una cocina húmeda?',
      reviewLabel: 'Zona húmeda',
      kind: 'single',
      step: 1,
      visibleWhenAny: DIVISION_ON,
      required: true,
      options: [
        { value: 'zona-seca', label: 'Zona seca' },
        { value: 'toca-bano-o-cocina', label: 'Toca baño o cocina' },
        NLS,
      ],
    },
    {
      id: 'instalaciones',
      label: '¿El tabique nuevo lleva enchufes o luz?',
      reviewLabel: 'Instalaciones',
      kind: 'single',
      step: 1,
      visibleWhenAny: DIVISION_ON,
      required: true,
      options: [
        { value: 'tabique-ciego', label: 'Sin enchufes ni luz' },
        { value: 'enchufes-o-luz', label: 'Con enchufes o luz' },
        NLS,
      ],
    },
    {
      id: 'acabado',
      label: '¿Hasta dónde llega el acabado del tabique?',
      reviewLabel: 'Acabado',
      kind: 'single',
      step: 1,
      visibleWhenAny: DIVISION_ON,
      required: true,
      options: [
        { value: 'juntas-y-listo-para-pintar', label: 'Juntas y listo para pintar' },
        { value: 'tambien-pintar', label: 'También pintar' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces el largo del tabique?',
      reviewLabel: 'Largo',
      kind: 'single',
      step: 1,
      visibleWhenAny: DIVISION_ON,
      required: true,
      options: [
        { value: 'fotos-o-croquis', label: 'Fotos o croquis' },
        { value: 'ml-aprox', label: 'Metros lineales aproximados' },
        { value: 'medir-visita', label: 'Medir en visita' },
      ],
    },
    {
      id: 'medidaValor',
      label: 'Metros lineales aproximados',
      reviewLabel: 'ml aproximados',
      kind: 'text',
      step: 1,
      visibleWhenAny: DIVISION_ON,
      visibleWhen: { field: 'medidaModo', equals: 'ml-aprox' },
      requiredWhen: { field: 'medidaModo', equals: 'ml-aprox' },
      placeholder: 'ej. 3,2',
    },
    {
      id: 'notas',
      label: '¿Algo crítico (carga, bajantes, comunidad, obra empezada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    const frontera = str(data, 'frontera');
    pushIf(pending, frontera !== '' && frontera !== 'dividir-con-tabique' && frontera !== 'no-lo-se', 'Derivar: no es dividir con tabique');
    pushIf(
      pending,
      ['hay-que-derribar', 'puede-ser-carga'].includes(str(data, 'carga')),
      'Carga o derribo: visita; no cerrar derribo',
    );
    pushIf(
      pending,
      str(data, 'uso') === 'bano' || str(data, 'zonaHumeda') === 'toca-bano-o-cocina',
      'Placa hidrófuga',
    );
    pushIf(pending, str(data, 'puerta') === 'con-puerta', 'Partida puerta');
    pushIf(pending, str(data, 'aislamiento') === 'con-lana', 'Partida lana');
    pushIf(pending, str(data, 'instalaciones') === 'enchufes-o-luz', 'Aviso electricista');
    pushNoPhotos(pending, files);
    return pending;
  },
};
