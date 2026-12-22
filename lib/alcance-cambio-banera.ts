/**
 * Body + summary for product `cambio-banera-por-ducha`.
 * Spec: docs/alcance-proyecto/cambio-banera-por-ducha.md
 */

import {
  buildAlcanceMapsSearchUrl,
  formatAlcanceObraAddress,
  validateAlcanceContact,
  validateAlcanceObraCore,
  type AlcanceServiceMeta,
} from './alcance-shared';
import {
  buildAlcanceOpsEmailHtml,
  buildAlcanceOpsTelegramHtml,
  buildAlcanceOpsVCard,
  type AlcanceReviewRow,
  type AlcanceReviewSection,
} from './alcance-ops-summary';

export const CAMBIO_BANERA_SLUG = 'cambio-banera-por-ducha' as const;
export const CAMBIO_BANERA_SERVICE_LABEL = 'Cambio de bañera por ducha';

export const CAMBIO_BANERA_SERVICE_META: AlcanceServiceMeta = {
  slug: CAMBIO_BANERA_SLUG,
  label: CAMBIO_BANERA_SERVICE_LABEL,
  path: `/alcance-proyecto/${CAMBIO_BANERA_SLUG}`,
  kind: 'product',
  productId: CAMBIO_BANERA_SLUG,
  scopeId: CAMBIO_BANERA_SLUG,
};

export type CambioBaneraPuntoPartida =
  | 'banera-instalada'
  | 'ya-hay-plato'
  | 'no-lo-se'
  | '';

export type CambioBaneraAlcanceBano =
  | 'solo-zona-ducha'
  | 'tambien-resto-bano'
  | 'no-lo-se'
  | '';

export type CambioBaneraMampara =
  | 'incluir-en-esta-obra'
  | 'ya-esta-puesta'
  | 'sin-mampara'
  | 'solo-mampara'
  | 'no-lo-se'
  | '';

export type CambioBaneraMateriales =
  | 'reformix'
  | 'cliente'
  | 'mixto'
  | 'no-lo-se'
  | '';

export type CambioBaneraDesague =
  | 'misma-posicion'
  | 'mover-desague'
  | 'no-lo-se'
  | '';

export type CambioBaneraAlicatadoZona =
  | 'remate-minimo'
  | 'rehacer-paredes-ducha'
  | 'rehacer-paredes-y-suelo'
  | 'no-toca'
  | 'no-lo-se'
  | '';

export type CambioBaneraImpermeab =
  | 'sin-senales'
  | 'humedad-juntas'
  | 'plato-obra'
  | 'no-lo-se'
  | '';

export type CambioBaneraGriferia = 'misma' | 'nueva' | 'no-lo-se' | '';

export type CambioBaneraMedidaModo = 'fotos' | 'cm-aprox' | 'medir-visita' | '';

export type CambioBaneraHabitabilidad =
  | 'otro-bano-ok'
  | 'unico-bano'
  | 'provisional'
  | 'no-lo-se'
  | '';

export interface AlcanceCambioBaneraPayload {
  puntoPartida: CambioBaneraPuntoPartida;
  alcanceBano: CambioBaneraAlcanceBano;
  mampara: CambioBaneraMampara;
  materiales: CambioBaneraMateriales;
  desague: CambioBaneraDesague;
  alicatadoZona: CambioBaneraAlicatadoZona;
  impermeabilizacion: CambioBaneraImpermeab;
  griferia: CambioBaneraGriferia;
  medidaModo: CambioBaneraMedidaModo;
  medidaValor?: string;
  habitabilidad: CambioBaneraHabitabilidad;
  ascensor: 'si' | 'no' | 'no-lo-se' | '';
  descarga: 'si' | 'no' | 'no-lo-se' | '';
  notas?: string;
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: 'sin-prisa' | '2-4-semanas' | 'urgente' | '';
  horario: 'laboral' | 'tardes-fds' | 'a-convenir' | 'no-lo-se' | '';
  habitada: 'si' | 'no' | 'a-ratos' | '';
  nombre: string;
  apellidos: string;
  phone: string;
  email?: string;
  privacyConsent: boolean;
}

export const EMPTY_CAMBIO_BANERA_PAYLOAD: AlcanceCambioBaneraPayload = {
  puntoPartida: '',
  alcanceBano: '',
  mampara: '',
  materiales: '',
  desague: '',
  alicatadoZona: '',
  impermeabilizacion: '',
  griferia: '',
  medidaModo: '',
  habitabilidad: '',
  ascensor: '',
  descarga: '',
  direccion: '',
  codigoPostal: '',
  municipio: '',
  urgencia: '',
  horario: '',
  habitada: '',
  nombre: '',
  apellidos: '',
  phone: '',
  email: '',
  privacyConsent: false,
};

export type CambioBaneraDraftAnswers = Omit<
  AlcanceCambioBaneraPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  'banera-instalada': 'Bañera instalada',
  'ya-hay-plato': 'Ya hay plato de ducha',
  'no-lo-se': 'No lo sé',
  'solo-zona-ducha': 'Solo zona ducha (inodoro y lavabo se quedan)',
  'tambien-resto-bano': 'También resto del baño (inodoro, lavabo u otras paredes)',
  'incluir-en-esta-obra': 'Incluir mampara en esta obra',
  'ya-esta-puesta': 'La mampara ya está puesta',
  'sin-mampara': 'Sin mampara',
  'solo-mampara': 'Solo mampara (plato o bañera ya están)',
  reformix: 'Aporta Reformix',
  cliente: 'Aporta el cliente',
  mixto: 'Mixto',
  'misma-posicion': 'Se queda en el mismo sitio',
  'mover-desague': 'Hay que mover el desagüe',
  'remate-minimo': 'Remate de pared y hueco que deja la bañera',
  'rehacer-paredes-ducha': 'Rehacer paredes de la ducha',
  'rehacer-paredes-y-suelo': 'Rehacer paredes y suelo de la zona',
  'no-toca': 'No se toca',
  'sin-senales': 'Sin señales de humedad',
  'humedad-juntas': 'Humedad o juntas abiertas',
  'plato-obra': 'Plato de obra',
  misma: 'Se queda la misma',
  nueva: 'Grifería nueva',
  fotos: 'Con fotos',
  'cm-aprox': 'Medidas aproximadas en cm',
  'medir-visita': 'Medir en visita',
  'otro-bano-ok': 'Hay otro baño usable',
  'unico-bano': 'Único baño en la vivienda',
  provisional: 'Solución provisional',
  si: 'Sí',
  no: 'No',
  'a-ratos': 'A ratos',
  'sin-prisa': 'Sin prisa',
  '2-4-semanas': '2–4 semanas',
  urgente: 'Urgente',
  laboral: 'Horario laboral (L–V diurno)',
  'tardes-fds': 'Solo tardes / fines de semana',
  'a-convenir': 'A convenir',
};

function label(value: string | undefined | null): string {
  if (!value) return '—';
  return LABELS[value] ?? value;
}

function notasHintAdaptacion(notas?: string): boolean {
  const text = notas?.toLowerCase() ?? '';
  return /barras|recorridos|cocina/.test(text);
}

export function validateCambioBaneraAlcancePayload(
  data: AlcanceCambioBaneraPayload,
): string | null {
  if (!data.puntoPartida || !data.alcanceBano || !data.mampara || !data.materiales) {
    return 'Completa el cambio de bañera por ducha.';
  }
  if (!data.desague || !data.alicatadoZona || !data.impermeabilizacion) {
    return 'Completa la zona de ducha.';
  }
  if (!data.medidaModo || !data.habitabilidad) {
    return 'Completa medidas y habitabilidad durante la obra.';
  }
  if (data.medidaModo === 'cm-aprox' && !data.medidaValor?.trim()) {
    return 'Indica el largo × ancho aproximados (cm).';
  }

  const obraError = validateAlcanceObraCore(data);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildCambioBaneraPendiente(
  data: AlcanceCambioBaneraPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.puntoPartida, 'Punto de partida');
  pushIfNoSe(data.alcanceBano, 'Alcance del baño');
  pushIfNoSe(data.desague, 'Desagüe');
  pushIfNoSe(data.impermeabilizacion, 'Impermeabilización');

  if (data.alcanceBano === 'tambien-resto-bano') {
    pending.push('Derivar a reforma de baño: entra resto del baño');
  }
  if (data.puntoPartida === 'ya-hay-plato' || data.mampara === 'solo-mampara') {
    pending.push('Derivar a instalación de mamparas / WA');
  }
  if (notasHintAdaptacion(data.notas)) {
    pending.push('Notas con barras / recorridos / cocina: valorar baño adaptado');
  }
  if (data.desague === 'mover-desague') {
    pending.push('Mover desagüe: visita probable');
  }
  if (data.alicatadoZona === 'rehacer-paredes-y-suelo') {
    pending.push('Partida suelo de la zona de ducha en presupuesto');
  }
  if (
    data.impermeabilizacion === 'humedad-juntas' ||
    data.impermeabilizacion === 'plato-obra'
  ) {
    pending.push('Impermeabilización / humedad: visita o pendiente técnico');
  }
  if (data.habitabilidad === 'unico-bano') {
    pending.push('Único baño: plazos / fases en reply');
  }
  if (data.mampara === 'incluir-en-esta-obra') {
    pending.push('Partida mampara en presupuesto');
  }
  if (
    fileNames.length === 0 &&
    (data.impermeabilizacion === 'humedad-juntas' || data.desague === 'no-lo-se')
  ) {
    pending.push('Sin fotos: pedir fotos en WA');
  }

  return pending;
}

export function buildCambioBaneraReviewSections(
  data: AlcanceCambioBaneraPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const medida =
    data.medidaModo === 'cm-aprox' && data.medidaValor?.trim()
      ? `${label(data.medidaModo)}: ${data.medidaValor.trim()}`
      : label(data.medidaModo);

  const cambioRows: AlcanceReviewRow[] = [
    { label: 'Qué hay ahora', value: label(data.puntoPartida) },
    { label: 'Qué entra en esta obra', value: label(data.alcanceBano) },
    { label: 'Mampara', value: label(data.mampara) },
    { label: 'Quién aporta materiales', value: label(data.materiales) },
  ];

  const zonaRows: AlcanceReviewRow[] = [
    { label: 'Desagüe del plato', value: label(data.desague) },
    { label: 'Paredes y suelo de la ducha', value: label(data.alicatadoZona) },
    { label: 'Impermeabilización / humedad', value: label(data.impermeabilizacion) },
    { label: 'Grifería', value: label(data.griferia) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Hueco de la zona de ducha', value: medida },
    { label: 'Durante la obra', value: label(data.habitabilidad) },
    { label: 'Ascensor', value: label(data.ascensor) },
    { label: 'Descarga cerca', value: label(data.descarga) },
    { label: 'Dirección obra', value: obra || '—' },
  ];
  if (mapsUrl) {
    medidasRows.push({
      label: 'Google Maps',
      value: 'Abrir en Maps',
      href: mapsUrl,
    });
  }
  medidasRows.push(
    { label: 'Urgencia', value: label(data.urgencia) },
    { label: 'Horario', value: label(data.horario) },
    { label: '¿Se vive en la vivienda?', value: label(data.habitada) },
  );
  if (data.notas?.trim()) {
    medidasRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    { id: 'cambio', title: 'El cambio', step: 0, rows: cambioRows },
    { id: 'zona', title: 'Zona de ducha', step: 1, rows: zonaRows },
    { id: 'medidas', title: 'Medidas y obra', step: 2, rows: medidasRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 3,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildCambioBaneraSummaryHtml(
  data: AlcanceCambioBaneraPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = CAMBIO_BANERA_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildCambioBaneraReviewSections(data, fileNames),
    pendiente: buildCambioBaneraPendiente(data, fileNames),
    meta,
  });
}

export function buildCambioBaneraSummaryTelegramHtml(
  data: AlcanceCambioBaneraPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = CAMBIO_BANERA_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildCambioBaneraReviewSections(data, fileNames),
    pendiente: buildCambioBaneraPendiente(data, fileNames),
    meta,
  });
}

export function buildCambioBaneraVCard(
  data: AlcanceCambioBaneraPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = CAMBIO_BANERA_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toCambioBaneraDraftAnswers(
  data: AlcanceCambioBaneraPayload,
): CambioBaneraDraftAnswers {
  const {
    nombre: _n,
    apellidos: _a,
    phone: _p,
    email: _e,
    privacyConsent: _c,
    ...rest
  } = data;
  return rest;
}

export function mergeCambioBaneraDraftAnswers(
  answers: Partial<CambioBaneraDraftAnswers>,
): AlcanceCambioBaneraPayload {
  return {
    ...EMPTY_CAMBIO_BANERA_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}
