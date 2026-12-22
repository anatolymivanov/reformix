import {
  NLS,
  onThisProduct,
  pushIf,
  pushNoPhotos,
  pushNoSe,
  str,
} from './helpers';
import type { AlcanceProductConfig } from './types';

const PUESTA_ON = onThisProduct('puesta-a-punto');
const ADAPTA_ON = onThisProduct('adaptar-bano-y-recorridos');

const FOTOS_VISITA = [
  { value: 'fotos', label: 'Con fotos' },
  { value: 'medir-visita', label: 'Medir en visita' },
] as const;

export const PUESTA_A_PUNTO_CONFIG: AlcanceProductConfig = {
  slug: 'puesta-a-punto-viviendas',
  label: 'Puesta a punto de viviendas',
  intro:
    'Responde estas preguntas para que podamos poner a punto la vivienda sin una reforma integral. Te llevará unos minutos.',
  steps: ['Los arreglos', 'Listado'],
  docsHint:
    'Fotos: cada desperfecto y una vista de las estancias. Lista si la tienes (puede ir en la nota o en PDF). No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué quieres hacer con el piso?',
      reviewLabel: 'Qué hacer con el piso',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'puesta-a-punto', label: 'Arreglar desperfectos acumulados, sin tumbar tabiques' },
        { value: 'reforma-integral', label: 'Redistribuir o renovar instalaciones enteras' },
        { value: 'un-solo-oficio', label: 'Solo pintar, solo una puerta, etc.' },
        { value: 'alquiler-venta-o-llaves', label: 'Alquiler, venta o entrega de llaves' },
        NLS,
      ],
    },
    {
      id: 'oficios',
      label: '¿Qué tipo de arreglos hay?',
      reviewLabel: 'Tipo de arreglos',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: PUESTA_ON,
      options: [
        { value: 'pintura-y-remates', label: 'Pintura y remates' },
        { value: 'carpinteria', label: 'Carpintería' },
        { value: 'fontaneria-o-electricidad', label: 'Fontanería o electricidad' },
        { value: 'varios-oficios', label: 'Varios arreglos juntos' },
        NLS,
      ],
    },
    {
      id: 'estancias',
      label: '¿En cuántas estancias hay que actuar?',
      reviewLabel: 'Estancias',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: PUESTA_ON,
      options: [
        { value: 'unas-estancias', label: 'Unas estancias' },
        { value: 'vivienda-completa', label: 'Vivienda completa' },
        NLS,
      ],
    },
    {
      id: 'humedad',
      label: '¿Hay manchas, juntas abiertas o duda de impermeabilización?',
      reviewLabel: 'Humedad o juntas',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: PUESTA_ON,
      options: [
        { value: 'sin-senales', label: 'Sin señales' },
        { value: 'manchas-o-juntas', label: 'Manchas o juntas' },
        NLS,
      ],
    },
    {
      id: 'carpinteria',
      label: '¿Entran puertas o armarios en esta obra?',
      reviewLabel: 'Puertas o armarios',
      kind: 'single',
      step: 1,
      visibleWhen: { field: 'oficios', equals: 'varios-oficios' },
      visibleWhenAny: PUESTA_ON,
      options: [
        { value: 'puertas-o-armarios-entran', label: 'Entran puertas o armarios' },
        { value: 'no-entra-carpinteria', label: 'No entra carpintería' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo cerramos el listado del piso?',
      reviewLabel: 'Cómo cerrar el listado',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: PUESTA_ON,
      options: [
        { value: 'lista-y-fotos', label: 'Lista y fotos' },
        { value: 'solo-fotos', label: 'Solo fotos' },
        { value: 'medir-visita', label: 'Medir en visita' },
      ],
    },
    {
      id: 'notas',
      label: 'Lista corta de desperfectos, si la tienes',
      reviewLabel: 'Lista corta',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'reforma-integral', 'Derivar a reformas integrales de pisos');
    pushIf(pending, str(data, 'frontera') === 'un-solo-oficio', 'Derivar al leaf del oficio');
    pushIf(pending, str(data, 'frontera') === 'alquiler-venta-o-llaves', 'Aclarar alquiler, venta o llaves en WA');
    pushIf(
      pending,
      str(data, 'oficios') === 'pintura-y-remates',
      'Valorar si basta pintura interior',
    );
    pushIf(pending, str(data, 'humedad') === 'manchas-o-juntas', 'Visita');
    pushIf(pending, str(data, 'carpinteria') === 'puertas-o-armarios-entran', 'Partida carpintería');
    pushIf(pending, str(data, 'medidaModo') === 'medir-visita' || files.length === 0, 'Visita');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files, str(data, 'medidaModo') === 'lista-y-fotos' && !str(data, 'notas'));
    return pending;
  },
};

export const ADAPTACION_CONFIG: AlcanceProductConfig = {
  slug: 'adaptacion-viviendas-accesibilidad',
  label: 'Adaptar la vivienda: baño, ducha y recorridos seguros',
  intro:
    'Responde estas preguntas para que podamos adaptar el baño, la ducha y los recorridos. Te llevará unos minutos.',
  steps: ['El uso', 'Casa'],
  docsHint:
    'Fotos: baño, zona de ducha, puertas y pasos. Si hay, barras actuales y cocina si entra en el encargo. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué hay que adaptar en casa?',
      reviewLabel: 'Qué adaptar',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'adaptar-bano-y-recorridos', label: 'Ducha, apoyos y paso' },
        { value: 'solo-banera-por-ducha', label: 'Solo cambiar la bañera por ducha' },
        { value: 'bano-por-acabados', label: 'Reformar el baño por estética' },
        NLS,
      ],
    },
    {
      id: 'puntoPartida',
      label: '¿Qué hay ahora en la zona de ducha?',
      reviewLabel: 'Zona de ducha',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: ADAPTA_ON,
      options: [
        { value: 'banera', label: 'Bañera' },
        { value: 'plato', label: 'Plato de ducha' },
        NLS,
      ],
    },
    {
      id: 'barras',
      label: '¿Hacen falta barras o asideros?',
      reviewLabel: 'Barras o asideros',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: ADAPTA_ON,
      options: [
        { value: 'hay-que-poner-barras', label: 'Hay que poner barras' },
        { value: 'ya-hay-barras', label: 'Ya hay barras' },
        { value: 'solo-ducha-sin-barras', label: 'Solo ducha, sin barras' },
        NLS,
      ],
    },
    {
      id: 'recorrido',
      label: '¿Qué pasa con las puertas y los pasos?',
      reviewLabel: 'Puertas y pasos',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: ADAPTA_ON,
      options: [
        { value: 'hay-que-ensanchar-o-cambiar-puertas', label: 'Hay que ensanchar o cambiar puertas' },
        { value: 'hay-que-abrir-el-paso', label: 'Hay que abrir el paso o quitar un escalón' },
        { value: 'el-paso-esta-bien', label: 'El paso está bien' },
        NLS,
      ],
    },
    {
      id: 'cocina',
      label: '¿La cocina también tiene que quedar usable?',
      reviewLabel: 'Cocina usable',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: ADAPTA_ON,
      options: [
        { value: 'entra-cocina-usable', label: 'Entra cocina usable' },
        { value: 'solo-bano-y-paso', label: 'Solo baño y paso' },
        NLS,
      ],
    },
    {
      id: 'usoBano',
      label: '¿Hay otro aseo en casa?',
      reviewLabel: 'Otro aseo',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: ADAPTA_ON,
      options: [
        { value: 'hay-otro-aseo', label: 'Hay otro aseo' },
        { value: 'es-el-unico-bano', label: 'Es el único baño' },
        NLS,
      ],
    },
    {
      id: 'humedad',
      label: '¿Hay humedad en el baño o en el paso?',
      reviewLabel: 'Humedad',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: ADAPTA_ON,
      options: [
        { value: 'sin-senales', label: 'Sin señales' },
        { value: 'hay-humedad', label: 'Hay humedad' },
        NLS,
      ],
    },
    {
      id: 'anclaje',
      label: '¿El muro para las barras parece firme?',
      reviewLabel: 'Muro para las barras',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhen: { field: 'barras', equals: 'hay-que-poner-barras' },
      visibleWhenAny: ADAPTA_ON,
      options: [
        { value: 'muro-que-aguanta', label: 'Muro que aguanta' },
        { value: 'tabique-debil', label: 'Tabique débil' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo podemos ver el baño y los pasos?',
      reviewLabel: 'Cómo ver baño y pasos',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: ADAPTA_ON,
      options: FOTOS_VISITA,
    },
    {
      id: 'notas',
      label: '¿Algo crítico (silla, ayuda en trámite, comunidad, baño ocupado)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'solo-banera-por-ducha', 'Derivar a cambio de bañera por ducha');
    pushIf(pending, str(data, 'frontera') === 'bano-por-acabados', 'Derivar a reformas de baños');
    pushIf(
      pending,
      str(data, 'barras') === 'hay-que-poner-barras' || str(data, 'anclaje') === 'tabique-debil',
      'Visita de anclaje',
    );
    pushIf(pending, str(data, 'humedad') === 'hay-humedad', 'Visita; no anclar ni cerrar encima');
    pushIf(
      pending,
      str(data, 'recorrido') === 'hay-que-ensanchar-o-cambiar-puertas' ||
        str(data, 'recorrido') === 'hay-que-abrir-el-paso',
      'Partida de carpintería / anchos',
    );
    pushIf(pending, str(data, 'cocina') === 'entra-cocina-usable', 'Valorar cocina usable, no reforma estética');
    pushIf(pending, str(data, 'usoBano') === 'es-el-unico-bano', 'Calendario');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};
