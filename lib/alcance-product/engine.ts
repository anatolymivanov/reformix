import {
  buildAlcanceMapsSearchUrl,
  formatAlcanceObraAddress,
  validateAlcanceContact,
  validateAlcanceObraCore,
  type AlcanceServiceMeta,
} from '../alcance-shared';
import {
  buildAlcanceOpsEmailHtml,
  buildAlcanceOpsTelegramHtml,
  buildAlcanceOpsVCard,
  type AlcanceReviewRow,
  type AlcanceReviewSection,
} from '../alcance-ops-summary';
import type {
  AlcanceProductConfig,
  AlcanceProductField,
  AlcanceProductPayload,
} from './types';

const SHARED_LABELS: Record<string, string> = {
  'no-lo-se': 'No lo sé',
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

export function productAlcanceMeta(config: AlcanceProductConfig): AlcanceServiceMeta {
  return {
    slug: config.slug,
    label: config.label,
    path: `/alcance-proyecto/${config.slug}`,
    kind: 'product',
    productId: config.slug,
    scopeId: config.slug,
  };
}

export function emptyProductAlcancePayload(
  config: AlcanceProductConfig,
): AlcanceProductPayload {
  const payload: AlcanceProductPayload = {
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
    notas: '',
  };
  for (const field of config.fields) {
    payload[field.id] = field.kind === 'multi' ? [] : '';
  }
  return payload;
}

function fieldMatchesAny(
  data: AlcanceProductPayload,
  condition: { field: string; values: readonly string[] },
): boolean {
  const raw = data[condition.field];
  if (Array.isArray(raw)) {
    return raw.some((value) => condition.values.includes(value));
  }
  return condition.values.includes(String(raw ?? ''));
}

function fieldIncludesValue(
  data: AlcanceProductPayload,
  field: string,
  value: string,
): boolean {
  const raw = data[field];
  if (Array.isArray(raw)) return raw.includes(value);
  return String(raw ?? '') === value;
}

export function isProductFieldVisible(
  field: AlcanceProductField,
  data: AlcanceProductPayload,
): boolean {
  if (
    field.visibleWhen &&
    String(data[field.visibleWhen.field] ?? '') !== field.visibleWhen.equals
  ) {
    return false;
  }
  if (field.visibleWhenAny && !fieldMatchesAny(data, field.visibleWhenAny)) {
    return false;
  }
  if (
    field.visibleWhenAll &&
    field.visibleWhenAll.some((condition) => !fieldMatchesAny(data, condition))
  ) {
    return false;
  }
  if (
    field.visibleWhenIncludes &&
    !fieldIncludesValue(
      data,
      field.visibleWhenIncludes.field,
      field.visibleWhenIncludes.value,
    )
  ) {
    return false;
  }
  if (
    field.visibleIfAny &&
    !field.visibleIfAny.some((condition) => fieldMatchesAny(data, condition))
  ) {
    return false;
  }
  return true;
}

export function productFieldOptions(
  field: AlcanceProductField,
  data: AlcanceProductPayload,
): readonly { value: string; label: string }[] {
  const options = field.options ?? [];
  const hide = field.hideOptionsWhen;
  if (!hide) return options;
  if (String(data[hide.field] ?? '') !== hide.equals) return options;
  return options.filter((opt) => !hide.hide.includes(opt.value));
}

function fieldValue(data: AlcanceProductPayload, field: AlcanceProductField) {
  return data[field.id];
}

function isEmptyValue(value: string | string[] | undefined): boolean {
  if (Array.isArray(value)) return value.length === 0;
  return !String(value ?? '').trim();
}

function isFieldRequired(
  field: AlcanceProductField,
  data: AlcanceProductPayload,
): boolean {
  if (!isProductFieldVisible(field, data)) return false;
  if (field.requiredWhen) {
    return String(data[field.requiredWhen.field] ?? '') === field.requiredWhen.equals;
  }
  return Boolean(field.required);
}

export function validateProductAlcanceStep(
  config: AlcanceProductConfig,
  data: AlcanceProductPayload,
  step: 0 | 1,
): string | null {
  for (const field of config.fields) {
    if (field.step !== step) continue;
    if (!isProductFieldVisible(field, data)) continue;
    if (isFieldRequired(field, data) && isEmptyValue(fieldValue(data, field) as string | string[])) {
      return `Completa: ${field.label}`;
    }
    const allowed = new Set(productFieldOptions(field, data).map((opt) => opt.value));
    if (field.kind === 'single') {
      const value = String(data[field.id] ?? '').trim();
      if (value && !allowed.has(value)) {
        return `Opción no válida en: ${field.label}`;
      }
    }
    if (field.kind === 'multi') {
      const values = Array.isArray(data[field.id]) ? (data[field.id] as string[]) : [];
      if (field.maxSelect && values.length > field.maxSelect) {
        return `Elige como máximo ${field.maxSelect} opciones en: ${field.label}`;
      }
      if (values.some((value) => !allowed.has(value))) {
        return `Opción no válida en: ${field.label}`;
      }
      const exclusive = field.exclusiveValues ?? [];
      if (
        values.some((value) => exclusive.includes(value)) &&
        values.length > 1
      ) {
        return `Elige una opción exclusiva en: ${field.label}`;
      }
    }
    if (field.kind === 'text' && field.maxLength) {
      const text = String(data[field.id] ?? '');
      if (text.length > field.maxLength) {
        return `${field.label}: máximo ${field.maxLength} caracteres.`;
      }
    }
  }
  return null;
}

export function validateProductAlcancePayload(
  config: AlcanceProductConfig,
  data: AlcanceProductPayload,
): string | null {
  const step0 = validateProductAlcanceStep(config, data, 0);
  if (step0) return step0;
  const step1 = validateProductAlcanceStep(config, data, 1);
  if (step1) return step1;
  const obraError = validateAlcanceObraCore(data);
  if (obraError) return obraError;
  return validateAlcanceContact(data);
}

function optionLabel(
  field: AlcanceProductField,
  value: string,
): string {
  return field.options?.find((opt) => opt.value === value)?.label ?? SHARED_LABELS[value] ?? value;
}

function displayValue(
  field: AlcanceProductField,
  data: AlcanceProductPayload,
): string {
  const raw = data[field.id];
  if (Array.isArray(raw)) {
    if (raw.length === 0) return '—';
    return raw.map((value) => optionLabel(field, value)).join(', ');
  }
  const text = String(raw ?? '').trim();
  if (!text) return '—';
  if (field.kind === 'text') return text;
  return optionLabel(field, text);
}

export function buildProductAlcanceReviewSections(
  config: AlcanceProductConfig,
  data: AlcanceProductPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const stepRows = (step: 0 | 1): AlcanceReviewRow[] =>
    config.fields
      .filter((field) => field.step === step && isProductFieldVisible(field, data))
      .map((field) => ({
        label: field.reviewLabel,
        value: displayValue(field, data),
      }));

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const obraRows: AlcanceReviewRow[] = [
    ...stepRows(1),
    { label: 'Dirección obra', value: obra || '—' },
  ];
  if (mapsUrl) {
    obraRows.push({ label: 'Google Maps', value: 'Abrir en Maps', href: mapsUrl });
  }
  obraRows.push(
    { label: 'Urgencia', value: SHARED_LABELS[data.urgencia] ?? '—' },
    { label: 'Horario', value: SHARED_LABELS[data.horario] ?? '—' },
    { label: '¿Se vive en la vivienda?', value: SHARED_LABELS[data.habitada] ?? '—' },
  );

  return [
    { id: 'paso-1', title: config.steps[0], step: 0, rows: stepRows(0) },
    { id: 'paso-2', title: config.steps[1], step: 1, rows: obraRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [
        {
          label: 'Documentación',
          value: fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo',
        },
      ],
    },
  ];
}

export function buildProductAlcanceSummaryHtml(
  config: AlcanceProductConfig,
  data: AlcanceProductPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = productAlcanceMeta(config),
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildProductAlcanceReviewSections(config, data, fileNames),
    pendiente: config.pendiente(data, fileNames),
    meta,
  });
}

export function buildProductAlcanceSummaryTelegramHtml(
  config: AlcanceProductConfig,
  data: AlcanceProductPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = productAlcanceMeta(config),
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildProductAlcanceReviewSections(config, data, fileNames),
    pendiente: config.pendiente(data, fileNames),
    meta,
  });
}

export function buildProductAlcanceVCard(
  config: AlcanceProductConfig,
  data: AlcanceProductPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = productAlcanceMeta(config),
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toProductAlcanceDraftAnswers(
  config: AlcanceProductConfig,
  data: AlcanceProductPayload,
): Record<string, string | string[]> {
  const answers: Record<string, string | string[]> = {
    direccion: data.direccion,
    codigoPostal: data.codigoPostal,
    municipio: data.municipio,
    urgencia: data.urgencia,
    horario: data.horario,
    habitada: data.habitada,
    notas: data.notas ?? '',
  };
  for (const field of config.fields) {
    answers[field.id] = (data[field.id] as string | string[]) ?? (field.kind === 'multi' ? [] : '');
  }
  return answers;
}

export function mergeProductAlcanceDraftAnswers(
  config: AlcanceProductConfig,
  answers: Partial<AlcanceProductPayload>,
): AlcanceProductPayload {
  return {
    ...emptyProductAlcancePayload(config),
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}

export function completeProductAlcancePayload(
  config: AlcanceProductConfig,
  data: Partial<AlcanceProductPayload>,
): AlcanceProductPayload {
  const next = emptyProductAlcancePayload(config);
  for (const [key, value] of Object.entries(data)) {
    if (value === undefined) continue;
    if (key === 'privacyConsent') {
      next.privacyConsent = Boolean(value);
      continue;
    }
    next[key] = value as string | string[];
  }
  return next;
}

export function sanitizeProductAlcancePayload(
  config: AlcanceProductConfig,
  data: Partial<AlcanceProductPayload> | AlcanceProductPayload,
): AlcanceProductPayload {
  const next = completeProductAlcancePayload(config, data);
  for (let pass = 0; pass < 2; pass += 1) {
    for (const field of config.fields) {
      if (!isProductFieldVisible(field, next)) {
        next[field.id] = field.kind === 'multi' ? [] : '';
        continue;
      }
      const allowed = new Set(
        productFieldOptions(field, next).map((opt) => opt.value),
      );
      if (field.kind === 'single') {
        const value = String(next[field.id] ?? '');
        if (value && !allowed.has(value)) next[field.id] = '';
      }
      if (field.kind === 'multi') {
        const values = Array.isArray(next[field.id])
          ? (next[field.id] as string[])
          : [];
        next[field.id] = values.filter((value) => allowed.has(value));
      }
    }
  }
  return next;
}

export function toggleProductMultiValue(
  field: AlcanceProductField,
  current: string[],
  value: string,
): string[] {
  const exclusive = field.exclusiveValues ?? [];
  if (exclusive.includes(value)) return current.includes(value) ? [] : [value];
  const withoutExclusive = current.filter((item) => !exclusive.includes(item));
  if (withoutExclusive.includes(value)) {
    return withoutExclusive.filter((item) => item !== value);
  }
  if (field.maxSelect && withoutExclusive.length >= field.maxSelect) {
    return withoutExclusive;
  }
  return [...withoutExclusive, value];
}
