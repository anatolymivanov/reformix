import {
  MATERIALES,
  NLS,
  onThisProduct,
  pushIf,
  pushNoPhotos,
  pushNoSe,
  str,
} from './helpers';
import type { AlcanceProductConfig } from './types';

const GOTELE_ON = onThisProduct('quitar-gotele-y-alisar');
const COCINA_ON = onThisProduct('sin-mover-tomas');

const MEDIDA_M2 = [
  { value: 'fotos', label: 'Con fotos' },
  { value: 'm2-aprox', label: 'Metros cuadrados aproximados' },
  { value: 'medir-visita', label: 'Medir en visita' },
  NLS,
] as const;

export const QUITAR_GOTELE_CONFIG: AlcanceProductConfig = {
  slug: 'quitar-gotele-alisar-paredes',
  label: 'Quitar gotelé y alisar paredes',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto de quitar el gotelé y alisar las paredes. Te llevará unos minutos.',
  steps: ['El alisado', 'Pintura y estado'],
  docsHint:
    'Fotos: pared con gotelé a contraluz, zona donde la pintura se suelta, manchas si hay y una vista de cada estancia. Croquis si no hay m². No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué quieres hacer con las paredes?',
      reviewLabel: 'Qué hacer con las paredes',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'quitar-gotele-y-alisar', label: 'Quitar gotelé y alisar' },
        { value: 'solo-pintar-lisas', label: 'Solo pintar: las paredes ya están lisas' },
        { value: 'obra-estancia', label: 'Obra de estancia: suelos, instalaciones u otra obra' },
        NLS,
      ],
    },
    {
      id: 'puntoPartida',
      label: '¿Qué hay ahora en las paredes?',
      reviewLabel: 'Qué hay ahora',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: GOTELE_ON,
      options: [
        { value: 'gotele-firme', label: 'Gotelé firme' },
        { value: 'gotele-sobre-pintura-suelta', label: 'Gotelé sobre pintura que se suelta' },
        { value: 'papel-o-alicatado', label: 'Papel o alicatado' },
        NLS,
      ],
    },
    {
      id: 'superficie',
      label: '¿Qué paredes hay que alisar?',
      reviewLabel: 'Paredes a alisar',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: GOTELE_ON,
      options: [
        { value: 'una-estancia', label: 'Una estancia' },
        { value: 'varias-estancias', label: 'Varias estancias' },
        { value: 'vivienda-completa', label: 'Vivienda completa' },
        NLS,
      ],
    },
    {
      id: 'techos',
      label: '¿Los techos también tienen gotelé?',
      reviewLabel: 'Techos',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: GOTELE_ON,
      options: [
        { value: 'no-tocar', label: 'No tocar los techos' },
        { value: 'alisar-si-tienen-gotele', label: 'Alisar los techos si tienen gotelé' },
        NLS,
      ],
    },
    {
      id: 'pinturaParedes',
      label: '¿La pintura de esas paredes entra en esta obra?',
      reviewLabel: 'Pintura de las paredes',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: GOTELE_ON,
      options: [
        { value: 'si-en-este-alcance', label: 'Sí, entra en esta obra' },
        { value: 'no-solo-alisar', label: 'No: solo alisar' },
        NLS,
      ],
    },
    {
      id: 'pinturaQuien',
      label: '¿Quién aporta la pintura?',
      reviewLabel: 'Quién aporta la pintura',
      kind: 'single',
      step: 1,
      visibleWhen: { field: 'pinturaParedes', equals: 'si-en-este-alcance' },
      visibleWhenAny: GOTELE_ON,
      options: [
        { value: 'reformix', label: 'Aporta Reformix' },
        { value: 'cliente', label: 'Aporta el cliente' },
        NLS,
      ],
    },
    {
      id: 'humedad',
      label: '¿Hay manchas, humedad o yeso que suena a hueco?',
      reviewLabel: 'Humedad o yeso hueco',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: GOTELE_ON,
      options: [
        { value: 'sin-senales', label: 'Sin señales' },
        { value: 'manchas-o-yeso-hueco', label: 'Manchas, humedad o yeso hueco' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces los metros de pared?',
      reviewLabel: 'Metros de pared',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: GOTELE_ON,
      options: MEDIDA_M2.filter((opt) => opt.value !== 'no-lo-se'),
    },
    {
      id: 'medidaValor',
      label: 'Metros cuadrados aproximados',
      reviewLabel: 'm² aproximados',
      kind: 'text',
      step: 1,
      visibleWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      visibleWhenAny: GOTELE_ON,
      requiredWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      placeholder: 'ej. 45',
    },
    {
      id: 'notas',
      label: '¿Algo crítico (humedad, papel, comunidad, obra empezada, estancias ocupadas)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'solo-pintar-lisas', 'Derivar a pintura interior');
    pushIf(pending, str(data, 'frontera') === 'obra-estancia', 'Derivar a obra de estancia / WA');
    pushIf(pending, str(data, 'puntoPartida') === 'papel-o-alicatado', 'No cerrar como alisado: papel o alicatado');
    pushIf(pending, str(data, 'puntoPartida') === 'gotele-sobre-pintura-suelta', 'Saneado en presupuesto');
    pushIf(pending, str(data, 'humedad') === 'manchas-o-yeso-hueco', 'Humedad o yeso hueco: visita');
    pushIf(pending, str(data, 'pinturaParedes') === 'si-en-este-alcance', 'Partida pintura');
    pushIf(pending, str(data, 'techos') === 'alisar-si-tienen-gotele', 'Partida techo');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(
      pending,
      files,
      str(data, 'humedad') === 'no-lo-se' || str(data, 'puntoPartida') === 'no-lo-se',
    );
    return pending;
  },
};

export const COCINA_SIN_OBRA_CONFIG: AlcanceProductConfig = {
  slug: 'renovacion-cocina-sin-obra',
  label: 'Renovar la cocina sin obra',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto de renovar la cocina sin picar. Te llevará unos minutos.',
  steps: ['La renovación', 'Piezas y uso'],
  docsHint:
    'Fotos: frente de la cocina, interiores de bajos, encimera y fregadero, electrodomésticos y bajos hinchados si hay. Croquis o ml si no hay medidas. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué entra en esta obra de cocina?',
      reviewLabel: 'Qué entra en esta obra',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        {
          value: 'sin-mover-tomas',
          label: 'Frentes, muebles o encimera; agua, luz y gas se quedan',
        },
        {
          value: 'mover-tomas',
          label: 'Hay que mover agua, luz o gas, o picar paredes',
        },
        { value: 'kit-ya-comprado', label: 'Solo montar un kit ya comprado' },
        { value: 'solo-encimera', label: 'Solo la encimera' },
        { value: 'abrir-al-salon', label: 'Abrir la cocina al salón' },
        NLS,
      ],
    },
    {
      id: 'queSeCambia',
      label: '¿Qué hay que cambiar?',
      reviewLabel: 'Qué se cambia',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: COCINA_ON,
      options: [
        { value: 'frentes-y-cajones', label: 'Frentes y cajones' },
        { value: 'frentes-y-modulos', label: 'Frentes y muebles: hay que cambiar módulos' },
        { value: 'frentes-muebles-y-encimera', label: 'Frentes, muebles y encimera' },
        NLS,
      ],
    },
    {
      id: 'estadoBajos',
      label: '¿Cómo están los muebles bajos?',
      reviewLabel: 'Muebles bajos',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: COCINA_ON,
      options: [
        { value: 'sanos', label: 'Sanos' },
        { value: 'hinchados-o-podridos', label: 'Hinchados o podridos' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces el frente de muebles?',
      reviewLabel: 'Medidas del frente',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: COCINA_ON,
      options: [
        { value: 'fotos', label: 'Con fotos' },
        { value: 'ml-aprox', label: 'Metros lineales aproximados' },
        { value: 'medir-visita', label: 'Medir en visita' },
      ],
    },
    {
      id: 'medidaValor',
      label: 'Metros lineales aproximados de muebles',
      reviewLabel: 'ml aproximados',
      kind: 'text',
      step: 0,
      visibleWhen: { field: 'medidaModo', equals: 'ml-aprox' },
      visibleWhenAny: COCINA_ON,
      requiredWhen: { field: 'medidaModo', equals: 'ml-aprox' },
      placeholder: 'ej. 3,5',
    },
    {
      id: 'encimeraFregadero',
      label: '¿La encimera y el fregadero se quedan o se cambian?',
      reviewLabel: 'Encimera y fregadero',
      kind: 'single',
      step: 1,
      visibleWhen: { field: 'queSeCambia', equals: 'frentes-muebles-y-encimera' },
      visibleWhenAny: COCINA_ON,
      options: [
        { value: 'se-quedan', label: 'Se quedan' },
        { value: 'cambiar-encimera', label: 'Cambiar la encimera' },
        { value: 'cambiar-encimera-y-fregadero', label: 'Cambiar encimera y fregadero' },
        NLS,
      ],
    },
    {
      id: 'materiales',
      label: '¿Quién aporta frentes, muebles y encimera?',
      reviewLabel: 'Quién aporta piezas',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: COCINA_ON,
      options: MATERIALES,
    },
    {
      id: 'electrodomesticos',
      label: '¿Los electrodomésticos se quedan o hay que encajar otros?',
      reviewLabel: 'Electrodomésticos',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: COCINA_ON,
      options: [
        { value: 'se-quedan', label: 'Se quedan' },
        { value: 'encajar-nuevos', label: 'Hay que encajar otros' },
        NLS,
      ],
    },
    {
      id: 'usoCocina',
      label: 'Durante el montaje, ¿se puede dejar de cocinar unos días?',
      reviewLabel: 'Uso de cocina',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: COCINA_ON,
      options: [
        { value: 'se-puede-parar', label: 'Se puede dejar de cocinar' },
        { value: 'hay-que-cocinar', label: 'Hay que poder cocinar' },
        NLS,
      ],
    },
    {
      id: 'ascensor',
      label: '¿Ascensor para subir muebles y encimera?',
      reviewLabel: 'Ascensor',
      kind: 'single',
      step: 1,
      visibleWhenAny: COCINA_ON,
      options: [
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No' },
        NLS,
      ],
    },
    {
      id: 'notas',
      label: '¿Algo crítico (humedad en el mueble, gas, comunidad, obra empezada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'mover-tomas', 'Derivar a reforma de cocina');
    pushIf(pending, str(data, 'frontera') === 'kit-ya-comprado', 'Derivar a montaje de muebles');
    pushIf(pending, str(data, 'frontera') === 'solo-encimera', 'Derivar a cambiar la encimera');
    pushIf(pending, str(data, 'frontera') === 'abrir-al-salon', 'Derivar a abrir la cocina al salón');
    pushIf(pending, str(data, 'estadoBajos') === 'hinchados-o-podridos', 'Bajos hinchados: visita / módulos');
    pushIf(
      pending,
      ['cambiar-encimera', 'cambiar-encimera-y-fregadero'].includes(str(data, 'encimeraFregadero')),
      'Partida encimera',
    );
    pushIf(pending, str(data, 'usoCocina') === 'hay-que-cocinar', 'Fases: hay que poder cocinar');
    pushNoPhotos(
      pending,
      files,
      str(data, 'estadoBajos') === 'no-lo-se' || str(data, 'frontera') === 'no-lo-se',
    );
    return pending;
  },
};
