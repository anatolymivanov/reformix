import {
  onThisProduct,
  MATERIALES,
  NLS,
  pushIf,
  pushNoPhotos,
  str,
} from './helpers';
import type { AlcanceProductConfig } from './types';

const PARQUET_ON = onThisProduct('parquet-o-laminado');
const VINILO_ON = onThisProduct('vinilo-o-spc');
const ACUCHILLADO_ON = onThisProduct('acuchillar-la-madera');

const MEDIDA_M2 = [
  { value: 'fotos', label: 'Con fotos' },
  { value: 'm2-aprox', label: 'Metros cuadrados aproximados' },
  { value: 'medir-visita', label: 'Medir en visita' },
] as const;

const PUERTAS = [
  { value: 'holgura-suficiente', label: 'Hay holgura suficiente' },
  { value: 'habra-que-recortar-o-ya-rozan', label: 'Habrá que recortarlas o ya rozan' },
  NLS,
] as const;

export const PARQUET_CONFIG: AlcanceProductConfig = {
  slug: 'instalacion-parquet-laminado',
  label: 'Instalación de parquet laminado',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto de parquet o laminado. Te llevará unos minutos.',
  steps: ['El suelo nuevo', 'Base y remates'],
  docsHint:
    'Fotos: suelo actual, encuentro con rodapié, puertas y zona con desnivel o humedad si hay. Croquis si no hay m². No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué suelo quieres poner?',
      reviewLabel: 'Suelo pedido',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'parquet-o-laminado', label: 'Parquet o laminado' },
        { value: 'vinilo', label: 'Suelo vinílico' },
        { value: 'acuchillar-el-actual', label: 'Acuchillar el suelo actual' },
        { value: 'gres', label: 'Gres o porcelánico' },
        NLS,
      ],
    },
    {
      id: 'tipoSuelo',
      label: '¿Parquet de madera o laminado?',
      reviewLabel: 'Tipo de suelo',
      kind: 'single',
      step: 0,
      visibleWhenAny: PARQUET_ON,
      required: true,
      options: [
        { value: 'laminado', label: 'Laminado' },
        { value: 'parquet-madera', label: 'Parquet de madera' },
        NLS,
      ],
    },
    {
      id: 'zona',
      label: '¿Dónde va el suelo nuevo?',
      reviewLabel: 'Zona',
      kind: 'single',
      step: 0,
      visibleWhenAny: PARQUET_ON,
      required: true,
      options: [
        { value: 'estancias-secas', label: 'Estancias secas' },
        { value: 'cocina-o-bano', label: 'Cocina o baño' },
        { value: 'varias-zonas-secas', label: 'Varias estancias secas' },
        { value: 'varias-zonas-con-cocina-o-bano', label: 'Varias zonas, incluida cocina o baño' },
        NLS,
      ],
    },
    {
      id: 'queHay',
      label: '¿Qué hay ahora en el suelo?',
      reviewLabel: 'Suelo actual',
      kind: 'single',
      step: 0,
      visibleWhenAny: PARQUET_ON,
      required: true,
      options: [
        { value: 'baldosa', label: 'Baldosa' },
        { value: 'parquet-o-laminado', label: 'Parquet o laminado' },
        { value: 'otro', label: 'Moqueta, vinilo u otro suelo' },
        NLS,
      ],
    },
    {
      id: 'colocacion',
      label: '¿Se puede colocar encima o hay que retirar el suelo actual?',
      reviewLabel: 'Colocación',
      kind: 'single',
      step: 0,
      visibleWhenAny: PARQUET_ON,
      required: true,
      options: [
        { value: 'encima-si-la-base-lo-permite', label: 'Encima, si la base lo permite' },
        { value: 'retirar-el-actual', label: 'Hay que retirar el suelo actual' },
        NLS,
      ],
    },
    {
      id: 'base',
      label: '¿Cómo está la base?',
      reviewLabel: 'Base',
      kind: 'single',
      step: 1,
      visibleWhenAny: PARQUET_ON,
      required: true,
      options: [
        { value: 'plana-y-seca', label: 'Plana y seca' },
        { value: 'desnivel-o-juntas-marcadas', label: 'Desnivel o juntas marcadas' },
        { value: 'humedad', label: 'Humedad' },
        NLS,
      ],
    },
    {
      id: 'rodapie',
      label: '¿El rodapié entra en esta obra?',
      reviewLabel: 'Rodapié',
      kind: 'single',
      step: 1,
      visibleWhenAny: PARQUET_ON,
      required: true,
      options: [
        { value: 'incluir', label: 'Incluir rodapié' },
        { value: 'se-queda-el-actual', label: 'Se queda el actual' },
        NLS,
      ],
    },
    {
      id: 'puertas',
      label: 'Si el suelo sube, ¿las puertas pueden rozar o hay que recortarlas?',
      reviewLabel: 'Puertas',
      kind: 'single',
      step: 1,
      visibleWhenAny: PARQUET_ON,
      required: true,
      options: PUERTAS,
    },
    {
      id: 'materiales',
      label: '¿Quién aporta las lamas?',
      reviewLabel: 'Quién aporta las lamas',
      kind: 'single',
      step: 1,
      visibleWhenAny: PARQUET_ON,
      required: true,
      options: MATERIALES,
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces los metros?',
      reviewLabel: 'Metros',
      kind: 'single',
      step: 1,
      visibleWhenAny: PARQUET_ON,
      required: true,
      options: MEDIDA_M2,
    },
    {
      id: 'medidaValor',
      label: 'Metros cuadrados aproximados',
      reviewLabel: 'm² aproximados',
      kind: 'text',
      step: 1,
      visibleWhenAny: PARQUET_ON,
      visibleWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      requiredWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      placeholder: 'ej. 28',
    },
    {
      id: 'ascensor',
      label: '¿Ascensor para subir lamas?',
      reviewLabel: 'Ascensor',
      kind: 'single',
      step: 1,
      visibleWhenAny: PARQUET_ON,
      options: [
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No' },
        NLS,
      ],
    },
    {
      id: 'notas',
      label: '¿Algo crítico (humedad, suelo hinchado, comunidad, obra empezada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    const frontera = str(data, 'frontera');
    pushIf(pending, frontera !== '' && frontera !== 'parquet-o-laminado' && frontera !== 'no-lo-se', 'Derivar: no es parquet ni laminado');
    pushIf(
      pending,
      ['cocina-o-bano', 'varias-zonas-con-cocina-o-bano'].includes(str(data, 'zona')),
      'Cocina o baño: no cerrar como salón; valorar vinilo / visita',
    );
    pushIf(
      pending,
      ['humedad', 'desnivel-o-juntas-marcadas'].includes(str(data, 'base')),
      'Base: visita',
    );
    pushIf(pending, str(data, 'colocacion') === 'retirar-el-actual', 'Partida retirada');
    pushIf(pending, str(data, 'puertas') === 'habra-que-recortar-o-ya-rozan', 'Ajuste de hojas');
    pushIf(pending, str(data, 'rodapie') === 'incluir', 'Partida rodapié');
    pushNoPhotos(pending, files, str(data, 'base') === 'no-lo-se');
    return pending;
  },
};

export const VINILO_CONFIG: AlcanceProductConfig = {
  slug: 'instalacion-suelo-vinilico',
  label: 'Instalación de suelo vinílico',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto de suelo vinílico. Te llevará unos minutos.',
  steps: ['El vinilo', 'Base y agua'],
  docsHint:
    'Fotos: suelo actual a ras, juntas de baldosa, zócalo / humedad, holgura de puertas y cocina o baño si entran. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué suelo quieres poner?',
      reviewLabel: 'Suelo pedido',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'vinilo-o-spc', label: 'Vinilo o SPC (vinilo rígido)' },
        { value: 'laminado', label: 'Laminado' },
        { value: 'gres', label: 'Gres o porcelánico' },
        { value: 'acuchillar-el-actual', label: 'Acuchillar el suelo actual' },
        NLS,
      ],
    },
    {
      id: 'tipoSuelo',
      label: '¿Vinilo en lama, loseta o SPC?',
      reviewLabel: 'Tipo de vinilo',
      kind: 'single',
      step: 0,
      visibleWhenAny: VINILO_ON,
      required: true,
      options: [
        { value: 'vinilo-lama', label: 'Vinilo en lama' },
        { value: 'vinilo-loseta', label: 'Vinilo en loseta' },
        { value: 'spc', label: 'SPC, vinilo rígido' },
        NLS,
      ],
    },
    {
      id: 'zona',
      label: '¿Dónde va el suelo?',
      reviewLabel: 'Zona',
      kind: 'single',
      step: 0,
      visibleWhenAny: VINILO_ON,
      required: true,
      options: [
        { value: 'estancias-secas', label: 'Estancias secas' },
        { value: 'cocina', label: 'Cocina' },
        { value: 'bano', label: 'Baño' },
        { value: 'varias-zonas-sin-bano', label: 'Varias zonas, sin baño' },
        { value: 'varias-zonas-con-bano', label: 'Varias zonas, incluido un baño' },
        NLS,
      ],
    },
    {
      id: 'colocacion',
      label: '¿Se puede colocar encima del suelo actual o hay que retirarlo?',
      reviewLabel: 'Colocación',
      kind: 'single',
      step: 0,
      visibleWhenAny: VINILO_ON,
      required: true,
      options: [
        { value: 'encima-si-la-base-lo-permite', label: 'Encima, si la base lo permite' },
        { value: 'retirar-el-actual', label: 'Hay que retirar el suelo actual' },
        NLS,
      ],
    },
    {
      id: 'juntas',
      label: '¿Las juntas de la baldosa se notan mucho?',
      reviewLabel: 'Juntas',
      kind: 'single',
      step: 1,
      visibleWhenAny: VINILO_ON,
      required: true,
      options: [
        { value: 'juntas-finas', label: 'Juntas finas' },
        { value: 'juntas-marcadas', label: 'Juntas marcadas' },
        { value: 'no-hay-baldosa', label: 'No hay baldosa' },
        NLS,
      ],
    },
    {
      id: 'humedad',
      label: '¿Hay humedad en el suelo o en el zócalo?',
      reviewLabel: 'Humedad',
      kind: 'single',
      step: 1,
      visibleWhenAny: VINILO_ON,
      required: true,
      options: [
        { value: 'sin-senales', label: 'Sin señales' },
        { value: 'humedad', label: 'Hay humedad' },
        NLS,
      ],
    },
    {
      id: 'rodapie',
      label: '¿El rodapié entra en esta obra?',
      reviewLabel: 'Rodapié',
      kind: 'single',
      step: 1,
      visibleWhenAny: VINILO_ON,
      required: true,
      options: [
        { value: 'incluir', label: 'Incluir rodapié' },
        { value: 'se-queda-el-actual', label: 'Se queda el actual' },
        NLS,
      ],
    },
    {
      id: 'puertas',
      label: 'Si el suelo sube, ¿las puertas pueden rozar o hay que recortarlas?',
      reviewLabel: 'Puertas',
      kind: 'single',
      step: 1,
      visibleWhenAny: VINILO_ON,
      required: true,
      options: PUERTAS,
    },
    {
      id: 'materiales',
      label: '¿Quién aporta el vinilo o SPC?',
      reviewLabel: 'Quién aporta el material',
      kind: 'single',
      step: 1,
      visibleWhenAny: VINILO_ON,
      required: true,
      options: MATERIALES,
    },
    {
      id: 'medidaModo',
      label: '¿Cómo conoces los metros?',
      reviewLabel: 'Metros',
      kind: 'single',
      step: 1,
      visibleWhenAny: VINILO_ON,
      required: true,
      options: MEDIDA_M2,
    },
    {
      id: 'medidaValor',
      label: 'Metros cuadrados aproximados',
      reviewLabel: 'm² aproximados',
      kind: 'text',
      step: 1,
      visibleWhenAny: VINILO_ON,
      visibleWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      requiredWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      placeholder: 'ej. 18',
    },
    {
      id: 'notas',
      label: '¿Algo crítico (baño, filtración, comunidad, obra empezada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    const frontera = str(data, 'frontera');
    pushIf(pending, frontera !== '' && frontera !== 'vinilo-o-spc' && frontera !== 'no-lo-se', 'Derivar: no es vinilo ni SPC');
    pushIf(pending, str(data, 'juntas') === 'juntas-marcadas', 'Juntas marcadas: nivelar / no overlay');
    pushIf(pending, str(data, 'humedad') === 'humedad', 'Humedad: visita');
    pushIf(
      pending,
      ['bano', 'varias-zonas-con-bano'].includes(str(data, 'zona')),
      'Baño: revisar frontera reforma de baño',
    );
    pushIf(pending, str(data, 'colocacion') === 'retirar-el-actual', 'Partida retirada');
    pushIf(pending, str(data, 'puertas') === 'habra-que-recortar-o-ya-rozan', 'Ajuste de hojas');
    pushNoPhotos(
      pending,
      files,
      str(data, 'juntas') === 'no-lo-se' || str(data, 'humedad') === 'no-lo-se',
    );
    return pending;
  },
};

export const ACUCHILLADO_CONFIG: AlcanceProductConfig = {
  slug: 'acuchillado-barnizado-parquet',
  label: 'Acuchillado y barnizado de parquet',
  intro:
    'Responde estas preguntas para que podamos preparar un presupuesto de acuchillado. Te llevará unos minutos.',
  steps: ['La madera', 'Remates y metros'],
  docsHint:
    'Fotos: suelo a ras, junta entre lamas, rodapié y zona hinchada o gastada. Croquis si no hay m². No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué quieres hacer con el suelo?',
      reviewLabel: 'Qué hacer con el suelo',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'acuchillar-la-madera', label: 'Acuchillar la madera' },
        { value: 'poner-suelo-nuevo', label: 'Poner suelo nuevo' },
        { value: 'vinilo', label: 'Suelo vinílico' },
        NLS,
      ],
    },
    {
      id: 'tipoSuelo',
      label: '¿Qué suelo hay ahora?',
      reviewLabel: 'Suelo actual',
      kind: 'single',
      step: 0,
      visibleWhenAny: ACUCHILLADO_ON,
      required: true,
      options: [
        { value: 'madera-maciza', label: 'Madera maciza' },
        { value: 'multicapa-lijable', label: 'Multicapa lijable' },
        { value: 'laminado', label: 'Laminado' },
        NLS,
      ],
    },
    {
      id: 'estadoLamas',
      label: '¿Cómo están las lamas?',
      reviewLabel: 'Estado de las lamas',
      kind: 'single',
      step: 0,
      visibleWhenAny: ACUCHILLADO_ON,
      required: true,
      options: [
        { value: 'barniz-gastado', label: 'Barniz gastado' },
        { value: 'lamas-sueltas', label: 'Lamas sueltas' },
        { value: 'podridas-o-muy-finas', label: 'Podridas o muy finas' },
        NLS,
      ],
    },
    {
      id: 'humedad',
      label: '¿Hay hinchazón, manchas de agua o lamas levantadas?',
      reviewLabel: 'Humedad',
      kind: 'single',
      step: 0,
      visibleWhenAny: ACUCHILLADO_ON,
      required: true,
      options: [
        { value: 'sin-senales', label: 'Sin señales' },
        { value: 'hinchazon-o-agua', label: 'Hinchazón, agua o lamas levantadas' },
        NLS,
      ],
    },
    {
      id: 'rodapie',
      label: '¿Hay que desmontar el rodapié para lijar?',
      reviewLabel: 'Rodapié',
      kind: 'single',
      step: 1,
      visibleWhenAny: ACUCHILLADO_ON,
      required: true,
      options: [
        { value: 'desmontar-y-volver-a-poner', label: 'Desmontar y volver a poner' },
        { value: 'se-queda', label: 'Se queda' },
        NLS,
      ],
    },
    {
      id: 'acabado',
      label: '¿Qué acabado buscas después del lijado?',
      reviewLabel: 'Acabado',
      kind: 'single',
      step: 1,
      visibleWhenAny: ACUCHILLADO_ON,
      required: true,
      options: [
        { value: 'barniz', label: 'Barniz' },
        { value: 'aceite', label: 'Aceite' },
        NLS,
      ],
    },
    {
      id: 'estancias',
      label: '¿En cuántas estancias hay que acuchillar?',
      reviewLabel: 'Estancias',
      kind: 'single',
      step: 1,
      visibleWhenAny: ACUCHILLADO_ON,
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
      label: '¿Cómo conoces los metros?',
      reviewLabel: 'Metros',
      kind: 'single',
      step: 1,
      visibleWhenAny: ACUCHILLADO_ON,
      required: true,
      options: MEDIDA_M2,
    },
    {
      id: 'medidaValor',
      label: 'Metros cuadrados aproximados',
      reviewLabel: 'm² aproximados',
      kind: 'text',
      step: 1,
      visibleWhenAny: ACUCHILLADO_ON,
      visibleWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      requiredWhen: { field: 'medidaModo', equals: 'm2-aprox' },
      placeholder: 'ej. 40',
    },
    {
      id: 'notas',
      label: '¿Algo crítico (humedad, comunidad, muebles que no se pueden mover)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'tipoSuelo') === 'laminado', 'Laminado: no se acuchilla; valorar suelo nuevo');
    const frontera = str(data, 'frontera');
    pushIf(pending, frontera !== '' && frontera !== 'acuchillar-la-madera' && frontera !== 'no-lo-se', 'Derivar: no es acuchillado');
    pushIf(pending, str(data, 'estadoLamas') === 'podridas-o-muy-finas', 'Lamas podridas o muy finas: visita');
    pushIf(pending, str(data, 'humedad') === 'hinchazon-o-agua', 'Humedad: visita');
    pushIf(pending, str(data, 'rodapie') === 'desmontar-y-volver-a-poner', 'Partida rodapié');
    pushIf(pending, str(data, 'estancias') === 'vivienda-completa', 'Vivienda completa: fases / polvo');
    pushIf(pending, str(data, 'acabado') === 'aceite', 'Aceite: plazo de secado distinto al barniz');
    pushNoPhotos(pending, files);
    return pending;
  },
};
