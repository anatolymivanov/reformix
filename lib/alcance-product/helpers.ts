import type { AlcanceProductOption, AlcanceProductPayload } from './types';

export const NLS: AlcanceProductOption = { value: 'no-lo-se', label: 'No lo sé' };

export const MATERIALES: readonly AlcanceProductOption[] = [
  { value: 'reformix', label: 'Aporta Reformix' },
  { value: 'cliente', label: 'Aporta el cliente' },
  { value: 'mixto', label: 'Mixto' },
  NLS,
];

export function onThisProduct(productValue: string) {
  return { field: 'frontera', values: [productValue, 'no-lo-se'] } as const;
}

export const SI_NO_SE: readonly AlcanceProductOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
  NLS,
];

export function str(data: AlcanceProductPayload, key: string): string {
  const value = data[key];
  return Array.isArray(value) ? value.join(',') : String(value ?? '');
}

export function list(data: AlcanceProductPayload, key: string): string[] {
  const value = data[key];
  return Array.isArray(value) ? value : [];
}

export function pushIf(
  pending: string[],
  condition: boolean,
  text: string,
): void {
  if (condition) pending.push(text);
}

export function pushNoSe(
  pending: string[],
  data: AlcanceProductPayload,
  key: string,
  label: string,
): void {
  if (str(data, key) === 'no-lo-se') pending.push(`${label}: no lo sé`);
}

export function pushNoPhotos(
  pending: string[],
  fileNames: string[],
  when = true,
): void {
  if (fileNames.length === 0 && when) pending.push('Sin fotos: pedir fotos en WA');
}
