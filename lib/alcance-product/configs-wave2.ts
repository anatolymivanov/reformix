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

const FRIO_ON = onThisProduct('tratar-frio-interior');
const HABITADA_ON = onThisProduct('obra-habitada');
const HERENCIA_ON = onThisProduct('inventario-herencia');
const SEGUNDA_ON = onThisProduct('segunda-residencia');

const FOTOS_VISITA = [
  { value: 'fotos', label: 'Con fotos' },
  { value: 'medir-visita', label: 'Medir en visita' },
] as const;

export const VIVIENDA_FRIA_CONFIG: AlcanceProductConfig = {
  slug: 'vivienda-fria-aislamiento',
  label: 'Vivienda fría',
  intro:
    'Responde estas preguntas para tratar el frío de pared o puente por el interior. Te llevará unos minutos.',
  steps: ['El frío', 'Obra interior'],
  docsHint:
    'Fotos: pared fría, esquinas, mocheta y ventana de la estancia. Una vista de la habitación. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué problema quieres resolver?',
      reviewLabel: 'Qué resolver',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'tratar-frio-interior', label: 'Frío de pared o puente por el interior' },
        { value: 'sate-o-fachada', label: 'SATE o fachada por el exterior' },
        { value: 'ruido-vecinos', label: 'Ruido de vecinos o calle' },
        { value: 'moho-condensacion', label: 'Moho en pared fría' },
        NLS,
      ],
    },
    {
      id: 'donde',
      label: '¿Dónde se nota el frío?',
      reviewLabel: 'Dónde se nota',
      kind: 'multi',
      step: 0,
      required: true,
      visibleWhenAny: FRIO_ON,
      maxSelect: 4,
      options: [
        { value: 'pared-fachada', label: 'Pared de fachada' },
        { value: 'esquinas-mochetas', label: 'Esquinas o mochetas' },
        { value: 'ventana', label: 'Ventana o hueco' },
        { value: 'varias-estancias', label: 'Varias estancias' },
      ],
    },
    {
      id: 'estancias',
      label: '¿En cuántas estancias hay que actuar?',
      reviewLabel: 'Estancias',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: FRIO_ON,
      options: [
        { value: 'una-estancia', label: 'Una estancia' },
        { value: 'varias-estancias', label: 'Varias estancias' },
        NLS,
      ],
    },
    {
      id: 'ventanas',
      label: '¿La ventana deja pasar frío o aire?',
      reviewLabel: 'Ventana',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: FRIO_ON,
      options: [
        { value: 'ventana-manda', label: 'Sí: la ventana manda' },
        { value: 'pared-manda', label: 'No: manda la pared' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo podemos ver la estancia?',
      reviewLabel: 'Cómo ver',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: FRIO_ON,
      options: FOTOS_VISITA,
    },
    {
      id: 'notas',
      label: '¿Algo crítico (calefacción, comunidad, estancia ocupada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'sate-o-fachada', 'Derivar a aislamiento térmico / SATE');
    pushIf(pending, str(data, 'frontera') === 'ruido-vecinos', 'Derivar a insonorización');
    pushIf(pending, str(data, 'frontera') === 'moho-condensacion', 'Derivar a moho y condensación');
    pushIf(pending, str(data, 'ventanas') === 'ventana-manda', 'Valorar carpintería');
    pushIf(pending, list(data, 'donde').includes('varias-estancias'), 'Visita; alcance amplio');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const OBRA_HABITADA_CONFIG: AlcanceProductConfig = {
  slug: 'obra-en-vivienda-habitada',
  label: 'Obra en vivienda habitada',
  intro:
    'Responde estas preguntas para planificar la reforma por fases mientras vivís en casa. Te llevará unos minutos.',
  steps: ['Convivencia', 'Fases'],
  docsHint:
    'Fotos: baños, cocina y zonas que no pueden parar. Plano o croquis si lo hay. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Cómo queréis hacer la obra?',
      reviewLabel: 'Cómo hacer la obra',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'obra-habitada', label: 'Vivir en casa durante la obra, por fases' },
        { value: 'puesta-a-punto', label: 'Solo desperfectos, sin fases de obra' },
        { value: 'piso-vacio', label: 'Podemos dejar el piso vacío' },
        NLS,
      ],
    },
    {
      id: 'habitantes',
      label: '¿Quién vive en la casa durante la obra?',
      reviewLabel: 'Quién vive',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: HABITADA_ON,
      options: [
        { value: 'una-dos-personas', label: 'Una o dos personas' },
        { value: 'familia', label: 'Familia con niños o mayores' },
        NLS,
      ],
    },
    {
      id: 'servicioCritico',
      label: '¿Qué no puede parar?',
      reviewLabel: 'Servicio crítico',
      kind: 'multi',
      step: 0,
      required: true,
      visibleWhenAny: HABITADA_ON,
      maxSelect: 3,
      options: [
        { value: 'bano', label: 'Un baño usable' },
        { value: 'cocina', label: 'Cocina o punto de agua/fuego' },
        { value: 'dormitorio', label: 'Dormitorio libre de polvo' },
      ],
    },
    {
      id: 'alcanceObra',
      label: '¿Qué tipo de obra pedís?',
      reviewLabel: 'Tipo de obra',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: HABITADA_ON,
      options: [
        { value: 'bano-o-cocina', label: 'Baño o cocina' },
        { value: 'varias-estancias', label: 'Varias estancias' },
        { value: 'parcial-integral', label: 'Parcial amplia o casi integral' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo podemos ver la vivienda?',
      reviewLabel: 'Cómo ver',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: HABITADA_ON,
      options: FOTOS_VISITA,
    },
    {
      id: 'notas',
      label: '¿Algo crítico (horarios, mascotas, acceso)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'puesta-a-punto', 'Derivar a puesta a punto');
    pushIf(pending, str(data, 'frontera') === 'piso-vacio', 'Derivar a reforma en vacío / integral');
    pushIf(pending, str(data, 'habitantes') === 'familia', 'Phasing estricto; visita');
    pushIf(pending, list(data, 'servicioCritico').includes('bano'), 'Plan de baño provisional');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const HERENCIA_CONFIG: AlcanceProductConfig = {
  slug: 'reformas-vivienda-heredada',
  label: 'Vivienda heredada',
  intro:
    'Responde estas preguntas para inventariar el piso heredado y priorizar la obra. Te llevará unos minutos.',
  steps: ['Objetivo', 'Estado'],
  docsHint:
    'Fotos: baño, cocina, instalaciones visibles y zonas con manchas. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué queréis hacer con el piso heredado?',
      reviewLabel: 'Objetivo',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'inventario-herencia', label: 'Inventariar y reformar según prioridad' },
        { value: 'solo-vender', label: 'Solo quitar objeciones para vender' },
        { value: 'puesta-a-punto', label: 'Desperfectos claros, sin inventario amplio' },
        { value: 'asesoria-legal', label: 'Asesoría de herencia o impuestos' },
        NLS,
      ],
    },
    {
      id: 'usoObjetivo',
      label: '¿Para qué debe quedar listo el piso?',
      reviewLabel: 'Uso objetivo',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: HERENCIA_ON,
      options: [
        { value: 'habitar', label: 'Habitar' },
        { value: 'alquilar', label: 'Alquilar' },
        { value: 'vender', label: 'Vender' },
        { value: 'aun-no', label: 'Aún no está decidido' },
        NLS,
      ],
    },
    {
      id: 'estado',
      label: '¿Cómo está el piso a grandes rasgos?',
      reviewLabel: 'Estado',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: HERENCIA_ON,
      options: [
        { value: 'cerrado-anos', label: 'Cerrado años / estado dudoso' },
        { value: 'habitable-desgastado', label: 'Habitable pero desgastado' },
        { value: 'averias-claras', label: 'Averías claras (agua, luz, humedad)' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo podemos ver el piso?',
      reviewLabel: 'Cómo ver',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: HERENCIA_ON,
      options: FOTOS_VISITA,
    },
    {
      id: 'notas',
      label: '¿Algo crítico (herederos, plazos, llaves)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'solo-vender', 'Derivar a reforma para vender');
    pushIf(pending, str(data, 'frontera') === 'puesta-a-punto', 'Derivar a puesta a punto');
    pushIf(pending, str(data, 'frontera') === 'asesoria-legal', 'Fuera de alcance: gestoría');
    pushIf(pending, str(data, 'estado') === 'cerrado-anos', 'Visita obligatoria; inventario amplio');
    pushIf(pending, str(data, 'usoObjetivo') === 'aun-no', 'Alinear prioridad entre herederos');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};

export const SEGUNDA_RESIDENCIA_CONFIG: AlcanceProductConfig = {
  slug: 'reformas-segunda-residencia',
  label: 'Segunda residencia',
  intro:
    'Responde estas preguntas para priorizar la obra según el uso por temporadas. Te llevará unos minutos.',
  steps: ['Uso', 'Prioridades'],
  docsHint:
    'Fotos al abrir: baño, cocina, manchas y cuadro si se ve. No es obligatorio.',
  fields: [
    {
      id: 'frontera',
      label: '¿Qué tipo de vivienda es?',
      reviewLabel: 'Tipo de vivienda',
      kind: 'single',
      step: 0,
      required: true,
      options: [
        { value: 'segunda-residencia', label: 'Segunda residencia / uso por temporadas' },
        { value: 'vivienda-habitual', label: 'Vivienda habitual todo el año' },
        { value: 'alquiler-turistico', label: 'Alquiler turístico o gestión de llaves' },
        NLS,
      ],
    },
    {
      id: 'patronUso',
      label: '¿Cómo la usáis?',
      reviewLabel: 'Patrón de uso',
      kind: 'single',
      step: 0,
      required: true,
      visibleWhenAny: SEGUNDA_ON,
      options: [
        { value: 'fines-de-semana', label: 'Fines de semana' },
        { value: 'temporada', label: 'Temporada (verano / periodos largos)' },
        { value: 'pocas-veces', label: 'Pocas veces al año' },
        NLS,
      ],
    },
    {
      id: 'prioridades',
      label: '¿Qué falla al abrir?',
      reviewLabel: 'Qué falla al abrir',
      kind: 'multi',
      step: 0,
      required: true,
      visibleWhenAny: SEGUNDA_ON,
      maxSelect: 4,
      options: [
        { value: 'humedad-olor', label: 'Humedad u olor a cerrado' },
        { value: 'bano-cocina', label: 'Baño o cocina' },
        { value: 'agua-luz', label: 'Agua o luz' },
        { value: 'clima', label: 'Calefacción o aire' },
      ],
    },
    {
      id: 'ventanaObra',
      label: '¿Cuándo puede hacerse la obra?',
      reviewLabel: 'Ventana de obra',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: SEGUNDA_ON,
      options: [
        { value: 'casa-libre', label: 'La casa puede quedar libre unas semanas' },
        { value: 'ventana-corta', label: 'Solo una ventana corta' },
        NLS,
      ],
    },
    {
      id: 'medidaModo',
      label: '¿Cómo podemos ver la vivienda?',
      reviewLabel: 'Cómo ver',
      kind: 'single',
      step: 1,
      required: true,
      visibleWhenAny: SEGUNDA_ON,
      options: FOTOS_VISITA,
    },
    {
      id: 'notas',
      label: '¿Algo crítico (acceso, vecinos, plazos de temporada)?',
      reviewLabel: 'Nota crítica',
      kind: 'text',
      step: 1,
      maxLength: 400,
    },
  ],
  pendiente: (data, files) => {
    const pending: string[] = [];
    pushIf(pending, str(data, 'frontera') === 'vivienda-habitual', 'Derivar a puesta a punto u obra habitada');
    pushIf(pending, str(data, 'frontera') === 'alquiler-turistico', 'Fuera de alcance: tourist rental');
    pushIf(pending, list(data, 'prioridades').includes('humedad-olor'), 'Valorar humedades');
    pushIf(pending, str(data, 'ventanaObra') === 'ventana-corta', 'Alcance muy acotado');
    pushNoSe(pending, data, 'frontera', 'Frontera');
    pushNoPhotos(pending, files);
    return pending;
  },
};
