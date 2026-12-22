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

const VENDER_ON = onThisProduct('obra-para-vender');
const LOCAL_ON = onThisProduct('adecuar-para-nuevo-inquilino');
const LLAVES_ON = onThisProduct('lista-corta-entrega');

const FOTOS_VISITA = [
  { value: 'fotos', label: 'Con fotos' },
  { value: 'medir-visita', label: 'Medir en visita' },
] as const;

export const VENDER_CONFIG: AlcanceProductConfig = {
  slug: 'reformas-viviendas-para-vender',
  label: 'Reforma para vender',
  intro:
    'Responde estas preguntas para que podamos quitar las objeciones de obra antes de anunciar. Te llevará unos minutos.',
  steps: ['La visita', 'Lo que se ve'],
  docsHint:
    'Fotos: lo que verá el comprador — manchas, baño, cocina, suelos, puertas. Una vista de salón o pasillo si hay desgaste visible. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Para qué se hace la obra?',
      reviewLabel: 'Para qué se hace',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'obra-para-vender', label: 'Quitar lo que frena la visita' },
        { value: 'puesta-a-punto', label: 'Pintura y remates menores' },
        { value: 'para-alquilar', label: 'Para alquilar' },
        { value: 'para-vivir', label: 'Para vivir' },
        NLS,
      ],
    },
    {
      id: 'objeciones',
      label: '¿Qué frena más la visita del comprador?',
      reviewLabel: 'Qué frena la visita',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: VENDER_ON,
      options: [
        { value: 'manchas-o-humedad', label: 'Manchas o humedad' },
        { value: 'bano', label: 'Baño' },
        { value: 'cocina', label: 'Cocina' },
        { value: 'pintura-y-suelos', label: 'Pintura y suelos' },
        { value: 'varias-objeciones', label: 'Varias objeciones' },
        NLS,
      ],
    },
    {
      id: 'banoCocina',
      label: '¿Baño o cocina se pueden enseñar así al comprador?',
      reviewLabel: 'Baño o cocina para la visita',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: VENDER_ON,
      options: [
        { value: 'hay-que-arreglarlos-para-la-visita', label: 'Hay que arreglarlos para la visita' },
        { value: 'se-pueden-ensenar', label: 'Se pueden enseñar' },
        NLS,
      ],
    },
    {
      id: 'humedad',
      label: '¿Las manchas parecen superficiales o hay filtración?',
      reviewLabel: 'Manchas o filtración',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: VENDER_ON,
      options: [
        { value: 'sin-manchas', label: 'Sin manchas' },
        { value: 'mancha-superficial', label: 'Mancha superficial' },
        { value: 'posible-filtracion', label: 'Posible filtración' },
        NLS,
      ],
    },
    {
      id: 'suelosCarpinteria',
      label: '¿Suelos o puertas rotas se ven en la visita?',
      reviewLabel: 'Suelos o puertas',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: VENDER_ON,
      options: [
        { value: 'suelos-o-puertas-rotos', label: 'Suelos o puertas rotos' },
        { value: 'estan-bien', label: 'Están bien' },
        NLS,
      ],
    },
    {
      id: 'pintura',
      label: '¿Hace falta pintura neutra para la visita?',
      reviewLabel: 'Pintura neutra',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: VENDER_ON,
      options: [
        { value: 'pintura-neutra-entra', label: 'Pintura neutra entra' },
        { value: 'no-hace-falta-pintar', label: 'No hace falta pintar' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo podemos ver lo que verá el comprador?',
      reviewLabel: 'Cómo ver la visita',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: VENDER_ON,
      options: FOTOS_VISITA,
    },
    {
      id: 'notas',
      label: '¿Algo crítico (fecha para anunciar, comunidad, humedad que vuelve)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'puesta-a-punto', 'Derivar a puesta a punto o pintura');
    pushIf(pending, str(data, 'frontera') === 'para-alquilar', 'Derivar a reforma para alquilar');
    pushIf(pending, str(data, 'frontera') === 'para-vivir', 'No este criterio');
    pushIf(
      pending,
      str(data, 'objeciones') === 'manchas-o-humedad' || str(data, 'humedad') === 'posible-filtracion',
      'Visita; no tapar',
    );
    pushIf(pending, str(data, 'banoCocina') === 'hay-que-arreglarlos-para-la-visita', 'Oficios húmedos acotados');
    pushIf(pending, str(data, 'suelosCarpinteria') === 'suelos-o-puertas-rotos', 'Partidas visibles');
    pushIf(pending, str(data, 'pintura') === 'pintura-neutra-entra', 'Partida pintura');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const LOCAL_INQUILINO_CONFIG: AlcanceProductConfig = {
  slug: 'adecuacion-locales-nuevos-inquilinos',
  label: 'Adecuación de local para un nuevo inquilino',
  intro:
    'Responde estas preguntas para que podamos adecuar el local al nuevo inquilino. Te llevará unos minutos.',
  steps: ['El local', 'Obra y entrada'],
  docsHint:
    'Fotos: sala, escaparate si hay, aseo e instalaciones visibles. Plano si existe. Permiso del propietario si autoriza el inquilino. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿El local cambia de inquilino?',
      reviewLabel: 'Cambio de inquilino',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'adecuar-para-nuevo-inquilino', label: 'Adecuar para un nuevo inquilino' },
        { value: 'reforma-local-sin-cambio', label: 'El uso sigue y solo pide reforma' },
        { value: 'piso-vivienda', label: 'Es un piso o vivienda' },
        NLS,
      ],
    },
    {
      id: 'actividad',
      label: '¿Qué actividad va a tener el nuevo inquilino?',
      reviewLabel: 'Actividad',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: LOCAL_ON,
      options: [
        { value: 'tienda', label: 'Tienda' },
        { value: 'oficina', label: 'Oficina' },
        { value: 'hosteleria', label: 'Hostelería' },
        { value: 'clinica-gimnasio-u-otro', label: 'Clínica, gimnasio u otro uso' },
        NLS,
      ],
    },
    {
      id: 'autorizacion',
      label: '¿Quién autoriza la obra en el local?',
      reviewLabel: 'Quién autoriza',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: LOCAL_ON,
      options: [
        { value: 'propietario', label: 'El propietario' },
        { value: 'inquilino-con-permiso', label: 'El inquilino, con permiso' },
        { value: 'falta-el-permiso', label: 'Falta el permiso' },
        NLS,
      ],
    },
    {
      id: 'estadoLocal',
      label: '¿Cómo se entrega el local?',
      reviewLabel: 'Estado del local',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: LOCAL_ON,
      options: [
        { value: 'vacio-entregado', label: 'Vacío y entregado' },
        { value: 'hay-que-vaciar', label: 'Hay que vaciar' },
        NLS,
      ],
    },
    {
      id: 'alcance',
      label: '¿Qué obra pide la actividad?',
      reviewLabel: 'Obra que pide la actividad',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: LOCAL_ON,
      options: [
        { value: 'acabados-e-instalaciones-minimas', label: 'Acabados e instalaciones mínimas' },
        { value: 'redistribucion-ligera', label: 'Redistribución ligera' },
        { value: 'reforma-segun-actividad', label: 'Reforma según la actividad' },
        NLS,
      ],
    },
    {
      id: 'metros',
      label: 'm² aproximados del local',
      reviewLabel: 'm² del local',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: LOCAL_ON,
      options: [
        { value: 'hasta-50', label: 'Hasta 50 m²' },
        { value: '50-100', label: '50–100 m²' },
        { value: '100-200', label: '100–200 m²' },
        { value: 'mas-200', label: 'Más de 200 m²' },
        NLS,
      ],
    },
    {
      id: 'entrada',
      label: '¿Hay fecha de entrada del inquilino?',
      reviewLabel: 'Fecha de entrada',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: LOCAL_ON,
      options: [
        { value: 'ya-hay-fecha', label: 'Ya hay fecha' },
        { value: 'sin-fecha', label: 'Sin fecha' },
        NLS,
      ],
    },
    {
      id: 'fechaEntrada',
      label: 'Fecha de entrada, si la hay',
      reviewLabel: 'Día de entrada',
      kind: 'text',
      step: 1,
      visibleWhen: { field: 'entrada', equals: 'ya-hay-fecha' },
      visibleWhenAny: LOCAL_ON,
      placeholder: 'ej. 15 de marzo',
    },
    {
      id: 'medidaModo',
      label: '¿Cómo podemos ver el local?',
      reviewLabel: 'Cómo ver el local',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: LOCAL_ON,
      options: FOTOS_VISITA,
    },
    {
      id: 'notas',
      label: '¿Algo crítico (licencia, horario del edificio, contrato pendiente)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'reforma-local-sin-cambio', 'Derivar al leaf comercial de la actividad');
    pushIf(pending, str(data, 'frontera') === 'piso-vivienda', 'Derivar a reforma de piso para alquilar');
    pushIf(pending, str(data, 'autorizacion') === 'falta-el-permiso', 'No cerrar obra del inmueble');
    pushIf(
      pending,
      str(data, 'actividad') === 'hosteleria' || str(data, 'actividad') === 'clinica-gimnasio-u-otro',
      'Alcance según uso; no prometer licencia',
    );
    pushIf(
      pending,
      str(data, 'entrada') === 'ya-hay-fecha',
      str(data, 'fechaEntrada')
        ? `Calendario hasta ${str(data, 'fechaEntrada')}`
        : 'Calendario: la fecha no vino; visita',
    );
    pushIf(pending, str(data, 'estadoLocal') === 'hay-que-vaciar', 'Plazo');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const DESPERFECTOS_CONFIG: AlcanceProductConfig = {
  slug: 'reparacion-desperfectos-fin-alquiler',
  label: 'Reparación de desperfectos antes de entregar un piso de alquiler',
  intro:
    'Responde estas preguntas para que podamos cerrar la lista corta antes de entregar las llaves. Te llevará unos minutos.',
  steps: ['La lista', 'Entrega'],
  docsHint:
    'Fotos: cada punto de la lista — agujeros, pintura marcada, grifo, puerta. Lista si no cabe en la nota. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué hay que dejar listo?',
      reviewLabel: 'Qué dejar listo',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'lista-corta-entrega', label: 'Agujeros, pintura, grifería o puerta, antes de las llaves' },
        { value: 'puesta-a-punto', label: 'Varios desperfectos más allá de ese día' },
        { value: 'reforma-para-nuevo-alquiler', label: 'Reforma para un nuevo alquiler' },
        NLS,
      ],
    },
    {
      id: 'quien',
      label: '¿Quién encarga la reparación?',
      reviewLabel: 'Quién encarga',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: LLAVES_ON,
      options: [
        { value: 'inquilino', label: 'Inquilino' },
        { value: 'propietario', label: 'Propietario' },
        NLS,
      ],
    },
    {
      id: 'lista',
      label: '¿Qué hay en la lista?',
      reviewLabel: 'Lista',
      kind: 'multi',
      step: 0,
      required: true,
      visibleWhenAny: LLAVES_ON,
      maxSelect: 4,
      options: [
        { value: 'agujeros-y-golpes', label: 'Agujeros y golpes' },
        { value: 'pintura-marcada', label: 'Pintura marcada' },
        { value: 'griferia-que-gotea', label: 'Grifería que gotea' },
        { value: 'puerta-o-tapajuntas', label: 'Puerta o tapajuntas' },
      ],
    },
    {
      id: 'pinturaZonas',
      label: '¿La pintura es solo de las zonas marcadas?',
      reviewLabel: 'Zonas de pintura',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: LLAVES_ON,
      visibleWhenIncludes: { field: 'lista', value: 'pintura-marcada' },
      options: [
        { value: 'solo-zonas-marcadas', label: 'Solo las zonas marcadas' },
        { value: 'estancias-acordadas', label: 'Estancias acordadas' },
        NLS,
      ],
    },
    {
      id: 'humedad',
      label: '¿Algún agujero deja ver instalación o humedad?',
      reviewLabel: 'Agujero, instalación o humedad',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: LLAVES_ON,
      visibleWhenIncludes: { field: 'lista', value: 'agujeros-y-golpes' },
      options: [
        { value: 'sin-senales', label: 'Sin señales' },
        { value: 'agujero-deja-ver-instalacion-o-humedad', label: 'El agujero deja ver instalación o humedad' },
        NLS,
      ],
    },
    {
      id: 'fecha',
      label: '¿La fecha de entrega de llaves está cerrada?',
      reviewLabel: 'Fecha de llaves',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: LLAVES_ON,
      options: [
        { value: 'fecha-cerrada', label: 'Fecha cerrada' },
        { value: 'aproximada', label: 'Aproximada' },
        NLS,
      ],
    },
    {
      id: 'fechaLlaves',
      label: 'Día de entrega de llaves, si lo sabes',
      reviewLabel: 'Día de entrega',
      kind: 'text',
      step: 1,
      visibleWhenAny: LLAVES_ON,
      visibleWhenAll: [{ field: 'fecha', values: ['fecha-cerrada', 'aproximada'] }],
      placeholder: 'ej. 28 de febrero',
    },
    {
      id: 'acceso',
      label: '¿Se puede entrar al piso en las fechas de obra?',
      reviewLabel: 'Acceso',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: LLAVES_ON,
      options: [
        { value: 'se-puede-entrar', label: 'Se puede entrar' },
        { value: 'hay-que-coordinar-llaves', label: 'Hay que coordinar llaves' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo podemos ver la lista?',
      reviewLabel: 'Cómo ver la lista',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: LLAVES_ON,
      options: FOTOS_VISITA,
    },
    {
      id: 'notas',
      label: 'Detalle de la lista, si no cabe en las opciones',
      reviewLabel: 'Detalle de la lista',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    const lista = list(data, 'lista');
    pushIf(pending, str(data, 'frontera') === 'puesta-a-punto', 'Derivar a puesta a punto');
    pushIf(pending, str(data, 'frontera') === 'reforma-para-nuevo-alquiler', 'Derivar a reforma para alquilar');
    pushIf(pending, str(data, 'humedad') === 'agujero-deja-ver-instalacion-o-humedad', 'Visita');
    pushIf(
      pending,
      str(data, 'fecha') === 'fecha-cerrada',
      str(data, 'fechaLlaves')
        ? `Comprobar si se llega a ${str(data, 'fechaLlaves')}`
        : 'Comprobar fecha de llaves',
    );
    pushIf(pending, str(data, 'acceso') === 'hay-que-coordinar-llaves', 'Coordinar entrada');
    pushIf(pending, lista.length > 1, 'Oficios cortos, no reforma');
    pushIf(pending, str(data, 'pinturaZonas') === 'estancias-acordadas', 'Más metros de pintura');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};
