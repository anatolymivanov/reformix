export type {
  AlcanceProductConfig,
  AlcanceProductField,
  AlcanceProductPayload,
} from './types';
export {
  buildProductAlcanceReviewSections,
  buildProductAlcanceSummaryHtml,
  buildProductAlcanceSummaryTelegramHtml,
  buildProductAlcanceVCard,
  emptyProductAlcancePayload,
  isProductFieldVisible,
  mergeProductAlcanceDraftAnswers,
  productAlcanceMeta,
  productFieldOptions,
  sanitizeProductAlcancePayload,
  toProductAlcanceDraftAnswers,
  toggleProductMultiValue,
  validateProductAlcancePayload,
  validateProductAlcanceStep,
} from './engine';
export { QUITAR_GOTELE_CONFIG, COCINA_SIN_OBRA_CONFIG } from './configs-a';
export {
  ACUCHILLADO_CONFIG,
  PARQUET_CONFIG,
  VINILO_CONFIG,
} from './configs-suelos';
export { ARMARIOS_CONFIG, PUERTAS_CONFIG } from './configs-carpinteria';
export {
  APERTURA_CONFIG,
  ENCIMERAS_CONFIG,
  MAMPARAS_CONFIG,
} from './configs-bano-cocina';
export {
  DIVISION_CONFIG,
  FACHADAS_CONFIG,
  FALSOS_TECHOS_CONFIG,
} from './configs-obra';
export {
  DANOS_AGUA_CONFIG,
  HUMEDADES_CONFIG,
  TECHOS_FILTRACIONES_CONFIG,
} from './configs-problemas-agua';
export { INSONORIZACION_CONFIG, MOHO_CONFIG } from './configs-problemas-aire';
export { ADAPTACION_CONFIG, PUESTA_A_PUNTO_CONFIG } from './configs-situaciones-a';
export { ALQUILAR_CONFIG, FINCAS_CONFIG } from './configs-situaciones-b';
export {
  DESPERFECTOS_CONFIG,
  LOCAL_INQUILINO_CONFIG,
  VENDER_CONFIG,
} from './configs-situaciones-c';
export {
  HERENCIA_CONFIG,
  OBRA_HABITADA_CONFIG,
  SEGUNDA_RESIDENCIA_CONFIG,
  VIVIENDA_FRIA_CONFIG,
} from './configs-wave2';

import type { AlcanceProductConfig } from './types';
import { COCINA_SIN_OBRA_CONFIG, QUITAR_GOTELE_CONFIG } from './configs-a';
import {
  ACUCHILLADO_CONFIG,
  PARQUET_CONFIG,
  VINILO_CONFIG,
} from './configs-suelos';
import { ARMARIOS_CONFIG, PUERTAS_CONFIG } from './configs-carpinteria';
import {
  APERTURA_CONFIG,
  ENCIMERAS_CONFIG,
  MAMPARAS_CONFIG,
} from './configs-bano-cocina';
import {
  DIVISION_CONFIG,
  FACHADAS_CONFIG,
  FALSOS_TECHOS_CONFIG,
} from './configs-obra';
import {
  DANOS_AGUA_CONFIG,
  HUMEDADES_CONFIG,
  TECHOS_FILTRACIONES_CONFIG,
} from './configs-problemas-agua';
import { INSONORIZACION_CONFIG, MOHO_CONFIG } from './configs-problemas-aire';
import { ADAPTACION_CONFIG, PUESTA_A_PUNTO_CONFIG } from './configs-situaciones-a';
import { ALQUILAR_CONFIG, FINCAS_CONFIG } from './configs-situaciones-b';
import {
  DESPERFECTOS_CONFIG,
  LOCAL_INQUILINO_CONFIG,
  VENDER_CONFIG,
} from './configs-situaciones-c';
import {
  HERENCIA_CONFIG,
  OBRA_HABITADA_CONFIG,
  SEGUNDA_RESIDENCIA_CONFIG,
  VIVIENDA_FRIA_CONFIG,
} from './configs-wave2';

export const PRODUCT_ALCANCE_CONFIGS: readonly AlcanceProductConfig[] = [
  QUITAR_GOTELE_CONFIG,
  COCINA_SIN_OBRA_CONFIG,
  PARQUET_CONFIG,
  VINILO_CONFIG,
  PUERTAS_CONFIG,
  FACHADAS_CONFIG,
  ARMARIOS_CONFIG,
  ACUCHILLADO_CONFIG,
  ENCIMERAS_CONFIG,
  MAMPARAS_CONFIG,
  FALSOS_TECHOS_CONFIG,
  DIVISION_CONFIG,
  APERTURA_CONFIG,
  HUMEDADES_CONFIG,
  DANOS_AGUA_CONFIG,
  MOHO_CONFIG,
  INSONORIZACION_CONFIG,
  TECHOS_FILTRACIONES_CONFIG,
  VIVIENDA_FRIA_CONFIG,
  PUESTA_A_PUNTO_CONFIG,
  ADAPTACION_CONFIG,
  FINCAS_CONFIG,
  ALQUILAR_CONFIG,
  VENDER_CONFIG,
  LOCAL_INQUILINO_CONFIG,
  DESPERFECTOS_CONFIG,
  OBRA_HABITADA_CONFIG,
  HERENCIA_CONFIG,
  SEGUNDA_RESIDENCIA_CONFIG,
];

const BY_SLUG = new Map(
  PRODUCT_ALCANCE_CONFIGS.map((config) => [config.slug, config]),
);

export function getProductAlcanceConfig(
  slug?: string | null,
): AlcanceProductConfig | null {
  if (!slug) return null;
  return BY_SLUG.get(slug) ?? null;
}

export function listProductAlcanceSlugs(): string[] {
  return PRODUCT_ALCANCE_CONFIGS.map((config) => config.slug);
}
