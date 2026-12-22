import {
  onThisProduct,
  MATERIALES,
  NLS,
  pushIf,
  pushNoPhotos,
  str,
} from './helpers';
import type { AlcanceProductConfig } from './types';

const PUERTAS_ON = onThisProduct('solo-puertas-de-paso');
const ARMARIOS_ON = onThisProduct('a-medida-del-hueco');

export const PUERTAS_CONFIG: AlcanceProductConfig = {
  slug: 'instalacion-puertas-interiores',
  label: 'Instalación de puertas interiores',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto de puertas de paso. Te llevará unos minutos.',
  steps: ['Las puertas', 'Huecos y piezas'],
  docsHint:
    'Fotos: cada puerta de frente, marco / jamba, holgura al suelo y corredera si hay. Ficha si aportas las hojas. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué carpintería entra en este pedido?',
      reviewLabel: 'Carpintería del pedido',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'solo-puertas-de-paso', label: 'Solo puertas de paso' },
        { value: 'carpinteria-completa', label: 'Carpintería completa: armarios, rodapiés u otro' },
        { value: 'armarios', label: 'Armarios' },
        { value: 'puerta-entrada', label: 'Puerta de entrada' },
        NLS,
      ],
    },
    {
      id: 'numeroHuecos',
      label: '¿Cuántas puertas de paso hay que cambiar?',
      reviewLabel: 'Número de puertas',
      kind: 'single',
      step: 0,
      visibleWhenAny: PUERTAS_ON,
      required: true,
      options: [
        { value: '1-2', label: '1–2' },
        { value: '3-5', label: '3–5' },
        { value: '6-o-mas', label: '6 o más' },
        NLS,
      ],
    },
    {
      id: 'estadoHueco',
      label: '¿Qué hay que cambiar en cada hueco?',
      reviewLabel: 'Qué cambiar en el hueco',
      kind: 'single',
      step: 0,
      visibleWhenAny: PUERTAS_ON,
      required: true,
      options: [
        { value: 'solo-hoja', label: 'Solo la hoja: el marco se queda' },
        { value: 'hoja-y-marco', label: 'Hoja y marco' },
        { value: 'jamba-irregular-o-podrida', label: 'Jamba irregular o podrida' },
        { value: 'hueco-sin-puerta', label: 'Hueco sin puerta' },
        { value: 'no-todos-igual', label: 'No todos los huecos están igual' },
        NLS,
      ],
    },
    {
      id: 'apertura',
      label: '¿Qué apertura necesitas?',
      reviewLabel: 'Apertura',
      kind: 'single',
      step: 0,
      visibleWhenAny: PUERTAS_ON,
      required: true,
      options: [
        { value: 'abatible', label: 'Abatible' },
        { value: 'corredera-vista', label: 'Corredera vista' },
        { value: 'corredera-empotrada', label: 'Corredera empotrada' },
        { value: 'mixto', label: 'Mixto' },
        NLS,
      ],
    },
    {
      id: 'cotaSuelo',
      label: '¿El suelo ha subido o va a subir?',
      reviewLabel: 'Cota del suelo',
      kind: 'single',
      step: 1,
      visibleWhenAny: PUERTAS_ON,
      required: true,
      options: [
        { value: 'cota-igual', label: 'La cota se queda igual' },
        { value: 'suelo-nuevo-o-mas-alto', label: 'Suelo nuevo o más alto' },
        NLS,
      ],
    },
    {
      id: 'materiales',
      label: '¿Quién aporta hojas y herrajes?',
      reviewLabel: 'Quién aporta hojas',
      kind: 'single',
      step: 1,
      visibleWhenAny: PUERTAS_ON,
      required: true,
      options: MATERIALES,
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces las medidas de los huecos?',
      reviewLabel: 'Medidas de los huecos',
      kind: 'single',
      step: 1,
      visibleWhenAny: PUERTAS_ON,
      required: true,
      options: [
        { value: 'fotos', label: 'Con fotos' },
        { value: 'medir-visita', label: 'Medir en visita' },
      ],
    },
    {
      id: 'notas',
      label: '¿Algo crítico (suelo nuevo, tabique, comunidad, obra empezada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    const frontera = str(data, 'frontera');
    pushIf(pending, frontera !== '' && frontera !== 'solo-puertas-de-paso' && frontera !== 'no-lo-se', 'Derivar: no es solo puertas de paso');
    pushIf(pending, str(data, 'estadoHueco') === 'jamba-irregular-o-podrida', 'Jamba irregular: visita');
    pushIf(pending, str(data, 'estadoHueco') === 'no-todos-igual', 'Huecos distintos: visita');
    pushIf(pending, str(data, 'estadoHueco') === 'hoja-y-marco', 'Partida marco');
    pushIf(pending, str(data, 'estadoHueco') === 'hueco-sin-puerta', 'Premarco / posible pladur');
    pushIf(pending, str(data, 'apertura') === 'corredera-empotrada', 'Corredera empotrada: valorar pladur');
    pushIf(pending, str(data, 'cotaSuelo') === 'suelo-nuevo-o-mas-alto', 'Ajuste de hojas por cota');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const ARMARIOS_CONFIG: AlcanceProductConfig = {
  slug: 'instalacion-armarios-empotrados',
  label: 'Armarios empotrados a medida',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto del armario a medida. Te llevará unos minutos.',
  steps: ['El armario', 'Pared y piezas'],
  docsHint:
    'Fotos: hueco entero, techo y laterales, pared de fondo, armario actual si hay, rodapié / suelo. Croquis si no hay cm. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué armario necesitas?',
      reviewLabel: 'Tipo de armario',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'a-medida-del-hueco', label: 'A medida del hueco' },
        { value: 'kit-ya-comprado', label: 'Kit ya comprado' },
        { value: 'carpinteria-completa', label: 'Carpintería completa' },
        { value: 'reforma-habitacion', label: 'Reforma de habitación: tabiques o distribución' },
        NLS,
      ],
    },
    {
      id: 'cuantos',
      label: '¿Cuántos huecos de armario hay que hacer?',
      reviewLabel: 'Huecos de armario',
      kind: 'single',
      step: 0,
      visibleWhenAny: ARMARIOS_ON,
      required: true,
      options: [
        { value: '1', label: '1' },
        { value: '2-3', label: '2–3' },
        { value: '4-o-mas', label: '4 o más' },
        NLS,
      ],
    },
    {
      id: 'puntoPartida',
      label: '¿Qué hay ahora en ese sitio?',
      reviewLabel: 'Qué hay ahora',
      kind: 'single',
      step: 0,
      visibleWhenAny: ARMARIOS_ON,
      required: true,
      options: [
        { value: 'armario-actual', label: 'Armario actual' },
        { value: 'hueco-libre', label: 'Hueco libre' },
        { value: 'rincon-sin-armario', label: 'Rincón sin armario' },
        NLS,
      ],
    },
    {
      id: 'frentes',
      label: '¿Qué frentes quieres?',
      reviewLabel: 'Frentes',
      kind: 'single',
      step: 0,
      visibleWhenAny: ARMARIOS_ON,
      required: true,
      options: [
        { value: 'abatibles', label: 'Abatibles' },
        { value: 'correderos', label: 'Correderos' },
        NLS,
      ],
    },
    {
      id: 'interiores',
      label: '¿Qué interiores hacen falta?',
      reviewLabel: 'Interiores',
      kind: 'single',
      step: 0,
      visibleWhenAny: ARMARIOS_ON,
      required: true,
      options: [
        { value: 'baldas-y-barras', label: 'Baldas y barras' },
        { value: 'baldas-barras-y-cajones', label: 'Baldas, barras y cajones' },
        NLS,
      ],
    },
    {
      id: 'obraHueco',
      label: '¿El hueco está listo o hay que mover puerta o tabique?',
      reviewLabel: 'Hueco',
      kind: 'single',
      step: 1,
      visibleWhenAny: ARMARIOS_ON,
      required: true,
      options: [
        { value: 'hueco-listo', label: 'El hueco está listo' },
        { value: 'hay-que-mover-puerta-o-tabique', label: 'Hay que mover puerta o tabique' },
        NLS,
      ],
    },
    {
      id: 'paredFondo',
      label: '¿Cómo está la pared de fondo?',
      reviewLabel: 'Pared de fondo',
      kind: 'single',
      step: 1,
      visibleWhenAny: ARMARIOS_ON,
      required: true,
      options: [
        { value: 'seca-y-firme', label: 'Seca y firme' },
        { value: 'humedad-o-desplome', label: 'Humedad o desplome' },
        NLS,
      ],
    },
    {
      id: 'materiales',
      label: '¿Quién pide las piezas a medida?',
      reviewLabel: 'Quién pide las piezas',
      kind: 'single',
      step: 1,
      visibleWhenAny: ARMARIOS_ON,
      required: true,
      options: [
        { value: 'reformix', label: 'Reformix pide las piezas' },
        { value: 'cliente-aporta-piezas', label: 'El cliente aporta las piezas' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces alto, ancho y fondo del hueco?',
      reviewLabel: 'Medidas del hueco',
      kind: 'single',
      step: 1,
      visibleWhenAny: ARMARIOS_ON,
      required: true,
      options: [
        { value: 'fotos', label: 'Con fotos' },
        { value: 'cm-aprox', label: 'Medidas aproximadas en cm' },
        { value: 'medir-visita', label: 'Medir en visita' },
      ],
    },
    {
      id: 'medidaValor',
      label: 'Alto × ancho × fondo aproximados (cm)',
      reviewLabel: 'cm aproximados',
      kind: 'text',
      step: 1,
      visibleWhenAny: ARMARIOS_ON,
      visibleWhen: { field: 'medidaModo', equals: 'cm-aprox' },
      requiredWhen: { field: 'medidaModo', equals: 'cm-aprox' },
      placeholder: 'ej. 250 × 180 × 60',
    },
    {
      id: 'ascensor',
      label: '¿Ascensor para subir frentes?',
      reviewLabel: 'Ascensor',
      kind: 'single',
      step: 1,
      visibleWhenAny: ARMARIOS_ON,
      options: [
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No' },
        NLS,
      ],
    },
    {
      id: 'notas',
      label: '¿Algo crítico (humedad, comunidad, obra empezada, rincón irregular)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    const frontera = str(data, 'frontera');
    pushIf(pending, frontera !== '' && frontera !== 'a-medida-del-hueco' && frontera !== 'no-lo-se', 'Derivar: no es armario a medida');
    pushIf(pending, str(data, 'obraHueco') === 'hay-que-mover-puerta-o-tabique', 'Mover puerta o tabique: visita');
    pushIf(pending, str(data, 'paredFondo') === 'humedad-o-desplome', 'Pared de fondo: visita');
    pushIf(pending, str(data, 'puntoPartida') === 'armario-actual', 'Desmontaje del armario actual');
    pushIf(pending, str(data, 'frentes') === 'correderos', 'Frentes correderos: fondo útil / herraje');
    pushNoPhotos(pending, files);
    return pending;
  },
};
