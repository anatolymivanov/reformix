import {
  NLS,
  onThisProduct,
  pushIf,
  pushNoPhotos,
  pushNoSe,
  str,
} from './helpers';
import type { AlcanceProductConfig } from './types';

const FINCAS_ON = onThisProduct('obra-para-la-finca');
const ALQUILAR_ON = onThisProduct('reformar-para-alquilar');

const MEDIDA_M2 = [
  { value: 'fotos', label: 'Con fotos' },
  { value: 'm2-aprox', label: 'Metros cuadrados aproximados' },
  { value: 'medir-visita', label: 'Medir en visita' },
] as const;

export const FINCAS_CONFIG: AlcanceProductConfig = {
  slug: 'servicios-para-administradores-fincas',
  label: 'Obra y reformas para administradores de fincas',
  intro:
    'Responde estas preguntas para que podamos preparar visita y presupuesto de la obra de la finca. Te llevará unos minutos.',
  steps: ['El encargo', 'Obra'],
  docsHint:
    'Parte o encargo de la administración, si lo hay. Fotos de la zona: cubierta, patio, fachada o interior común. Croquis si hay ocupación de vía o andamio. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué encargo trae la administración?',
      reviewLabel: 'Encargo',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'obra-para-la-finca', label: 'Reforma o reparación de la finca' },
        { value: 'mantenimiento-o-guardia', label: 'Mantenimiento o guardia' },
        { value: 'ite', label: 'Informe ITE' },
        { value: 'piso-particular', label: 'Piso particular' },
        NLS,
      ],
    },
    {
      id: 'zona',
      label: '¿Dónde es la obra?',
      reviewLabel: 'Zona de obra',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: FINCAS_ON,
      options: [
        { value: 'cubierta-o-patio', label: 'Cubierta o patio' },
        { value: 'fachada', label: 'Fachada' },
        { value: 'interior-comun', label: 'Interior común' },
        { value: 'vivienda-que-deriva-la-finca', label: 'Vivienda que deriva la finca' },
        { value: 'varios', label: 'Varias zonas' },
        NLS,
      ],
    },
    {
      id: 'interlocutor',
      label: '¿Quién habla por la finca?',
      reviewLabel: 'Interlocutor',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: FINCAS_ON,
      options: [
        { value: 'administrador', label: 'Administrador' },
        { value: 'presidente-o-junta', label: 'Presidente o junta' },
        NLS,
      ],
    },
    {
      id: 'acuerdo',
      label: '¿Hay encargo o acuerdo para hacer la obra?',
      reviewLabel: 'Acuerdo de obra',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: FINCAS_ON,
      options: [
        { value: 'hay-encargo-o-acuerdo', label: 'Hay encargo o acuerdo' },
        { value: 'falta-junta', label: 'Falta junta' },
        NLS,
      ],
    },
    {
      id: 'filtracion',
      label: '¿Ahora entra agua en la zona?',
      reviewLabel: 'Agua en la zona',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: FINCAS_ON,
      visibleWhenAll: [
        { field: 'zona', values: ['cubierta-o-patio', 'fachada', 'varios', 'no-lo-se'] },
      ],
      options: [
        { value: 'entra-agua-ahora', label: 'Entra agua ahora' },
        { value: 'ya-no-entra', label: 'Ya no entra' },
        { value: 'no-hay-agua', label: 'No hay agua' },
        NLS,
      ],
    },
    {
      id: 'acceso',
      label: '¿Cómo es el acceso a la zona?',
      reviewLabel: 'Acceso',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: FINCAS_ON,
      options: [
        { value: 'facil', label: 'Fácil' },
        { value: 'andamio-o-via-publica', label: 'Andamio o vía pública' },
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
      visibleWhenAny: FINCAS_ON,
      options: [
        { value: 'fotos-o-parte', label: 'Fotos o parte' },
        { value: 'medir-visita', label: 'Medir en visita' },
      ],
    },
    {
      id: 'notas',
      label: '¿Algo crítico (ocupación de vía, plazos de junta, vecinos, obra empezada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'mantenimiento-o-guardia', 'Fuera; no hay guardia 24h');
    pushIf(pending, str(data, 'frontera') === 'ite', 'Derivar: Reformix no hace el informe ITE');
    pushIf(pending, str(data, 'frontera') === 'piso-particular', 'No esta audiencia');
    pushIf(pending, str(data, 'acuerdo') === 'falta-junta', 'No cerrar fechas de picar');
    pushIf(pending, str(data, 'filtracion') === 'entra-agua-ahora', 'Visita; no cerrar acabado');
    pushIf(pending, str(data, 'acceso') === 'andamio-o-via-publica', 'Logística en presupuesto');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const ALQUILAR_CONFIG: AlcanceProductConfig = {
  slug: 'reformas-pisos-para-alquilar',
  label: 'Reforma de piso para alquilar',
  intro:
    'Responde estas preguntas para que podamos reformar el piso para el siguiente alquiler. Te llevará unos minutos.',
  steps: ['El piso', 'Habitable'],
  docsHint:
    'Fotos: suelos, baño, cocina, cuadro eléctrico y zonas húmedas. Croquis o m² si se conocen. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Para qué se reforma el piso?',
      reviewLabel: 'Para qué se reforma',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'reformar-para-alquilar', label: 'Desgaste y poder enseñarlo' },
        { value: 'puesta-a-punto', label: 'Desperfectos, sin criterio de alquiler' },
        { value: 'desperfectos-entrega', label: 'Lista corta antes de las llaves' },
        { value: 'reforma-para-vivir', label: 'Reforma para vivir' },
        NLS,
      ],
    },
    {
      id: 'alcance',
      label: '¿Hasta dónde llega la obra para alquilar?',
      reviewLabel: 'Alcance para alquilar',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: ALQUILAR_ON,
      options: [
        { value: 'suelos-pintura-y-remates', label: 'Suelos, pintura y remates' },
        { value: 'hay-que-dejar-bano-o-cocina-alquilables', label: 'Hay que dejar baño o cocina alquilables' },
        { value: 'instalaciones-no-aguantan', label: 'Las instalaciones no aguantan' },
        { value: 'el-piso-no-esta-habitable', label: 'El piso no está habitable' },
        NLS,
      ],
    },
    {
      id: 'humedas',
      label: '¿Entran baño o cocina?',
      reviewLabel: 'Baño o cocina',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: ALQUILAR_ON,
      options: [
        { value: 'bano', label: 'Baño' },
        { value: 'cocina', label: 'Cocina' },
        { value: 'bano-y-cocina', label: 'Baño y cocina' },
        { value: 'ninguna', label: 'Ninguna' },
        NLS,
      ],
    },
    {
      id: 'suelos',
      label: '¿Los suelos aguantan un uso de alquiler?',
      reviewLabel: 'Suelos',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: ALQUILAR_ON,
      options: [
        { value: 'hay-que-cambiar-suelos', label: 'Hay que cambiar suelos' },
        { value: 'los-suelos-se-quedan', label: 'Los suelos se quedan' },
        NLS,
      ],
    },
    {
      id: 'instalaciones',
      label: '¿Luz y agua aguantan el siguiente alquiler?',
      reviewLabel: 'Instalaciones',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: ALQUILAR_ON,
      options: [
        { value: 'aguantan-el-uso', label: 'Aguantan el uso' },
        { value: 'hay-que-tocar-luz-o-agua', label: 'Hay que tocar luz o agua' },
        NLS,
      ],
    },
    {
      id: 'ocupacion',
      label: '¿Queda algún inquilino en el piso?',
      reviewLabel: 'Inquilino en el piso',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: ALQUILAR_ON,
      options: [
        { value: 'piso-vacio', label: 'No, el piso está vacío' },
        { value: 'aun-hay-inquilino', label: 'Sí, aún hay inquilino' },
        NLS,
      ],
    },
    {
      id: 'humedad',
      label: '¿Hay humedad en el piso?',
      reviewLabel: 'Humedad',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: ALQUILAR_ON,
      options: [
        { value: 'sin-senales', label: 'Sin señales' },
        { value: 'hay-humedad', label: 'Hay humedad' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces el tamaño del piso?',
      reviewLabel: 'Tamaño del piso',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: ALQUILAR_ON,
      options: MEDIDA_M2,
    },
    {
      id: 'medidaValor',
      label: 'Metros cuadrados aproximados',
      reviewLabel: 'm² aproximados',
      kind: 'text',
      step: 1,
      visibleWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      visibleWhenAny: ALQUILAR_ON,
      requiredWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      placeholder: 'ej. 70',
    },
    {
      id: 'notas',
      label: '¿Algo crítico (fecha para enseñar el piso, cédula, comunidad, inquilino que sale)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'puesta-a-punto', 'Derivar a puesta a punto');
    pushIf(pending, str(data, 'frontera') === 'desperfectos-entrega', 'Derivar a desperfectos de fin de alquiler');
    pushIf(pending, str(data, 'frontera') === 'reforma-para-vivir', 'Derivar a reformas integrales');
    pushIf(pending, str(data, 'alcance') === 'el-piso-no-esta-habitable', 'Visita; calendario más largo');
    pushIf(pending, str(data, 'suelos') === 'hay-que-cambiar-suelos', 'Partida de suelo lavable');
    pushIf(pending, str(data, 'instalaciones') === 'hay-que-tocar-luz-o-agua', 'Oficios técnicos');
    pushIf(pending, str(data, 'ocupacion') === 'aun-hay-inquilino', 'Acceso / fechas');
    pushIf(pending, str(data, 'humedad') === 'hay-humedad', 'Visita');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(
      pending,
      files,
      str(data, 'instalaciones') === 'no-lo-se' || str(data, 'humedad') === 'no-lo-se',
    );
    return pending;
  },
};
