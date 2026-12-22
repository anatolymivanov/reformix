import type { AlcanceContactFields, AlcanceObraFields } from '../alcance-shared';

export type AlcanceProductOption = { value: string; label: string };

export type AlcanceProductVisibleWhen = {
  field: string;
  equals: string;
};

export type AlcanceProductVisibleWhenAny = {
  field: string;
  values: readonly string[];
};

export type AlcanceProductVisibleWhenIncludes = {
  field: string;
  value: string;
};

export type AlcanceProductHideOptionsWhen = {
  field: string;
  equals: string;
  hide: readonly string[];
};

export type AlcanceProductField = {
  id: string;
  label: string;
  reviewLabel: string;
  kind: 'single' | 'multi' | 'text';
  step: 0 | 1;
  required?: boolean;
  options?: readonly AlcanceProductOption[];
  visibleWhen?: AlcanceProductVisibleWhen;
  visibleWhenAny?: AlcanceProductVisibleWhenAny;
  visibleWhenAll?: readonly AlcanceProductVisibleWhenAny[];
  visibleWhenIncludes?: AlcanceProductVisibleWhenIncludes;
  visibleIfAny?: readonly AlcanceProductVisibleWhenAny[];
  requiredWhen?: AlcanceProductVisibleWhen;
  hideOptionsWhen?: AlcanceProductHideOptionsWhen;
  exclusiveValues?: readonly string[];
  maxSelect?: number;
  maxLength?: number;
  placeholder?: string;
};

export type AlcanceProductAnswers = Record<string, string | string[]>;

export type AlcanceProductPayload = AlcanceObraFields &
  AlcanceContactFields & {
    notas?: string;
  } & {
    [fieldId: string]: string | string[] | boolean | undefined;
  };

export type AlcanceProductConfig = {
  slug: string;
  label: string;
  intro: string;
  steps: readonly [string, string];
  docsHint: string;
  fields: readonly AlcanceProductField[];
  pendiente: (
    data: AlcanceProductPayload,
    fileNames: string[],
  ) => string[];
};
