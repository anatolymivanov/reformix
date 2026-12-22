/**
 * Contact contract for product leads. PLAN §5.9
 * `service` is always a scalar leaf slug or omitted — never an array.
 */

import { canAcceptProductLead, getProductById } from './registry';
import type { ProductLandingEntry } from './types';

export type ProductContactFields = {
  productId: string;
  service?: string;
  relatedServices?: string[];
};

export type ResolvedContactLead =
  | { ok: true; product: ProductContactFields | null; service?: string }
  | { ok: false; error: string };

function asScalarService(value: unknown): string | undefined | 'invalid' {
  if (value == null || value === '') return undefined;
  if (typeof value !== 'string') return 'invalid';
  const trimmed = value.trim();
  return trimmed || undefined;
}

export function productContactFields(
  entry: ProductLandingEntry,
): ProductContactFields | null {
  if (entry.type === 'hub' || entry.status === 'merge') return null;
  const related = entry.delivery?.relatedServices ?? [];
  const service = entry.delivery?.primaryService;
  return {
    productId: entry.tracking.productId,
    ...(service ? { service } : {}),
    ...(related.length > 0 ? { relatedServices: [...related] } : {}),
  };
}

/** Public lead: `live` products. Draft ids only on local preview. */
export function resolveContactLead(input: {
  productId?: unknown;
  service?: unknown;
}): ResolvedContactLead {
  const service = asScalarService(input.service);
  if (service === 'invalid') {
    return {
      ok: false,
      error: 'El servicio debe ser un único valor.',
    };
  }

  if (input.productId == null || input.productId === '') {
    return { ok: true, product: null, service };
  }
  if (typeof input.productId !== 'string') {
    return { ok: false, error: 'Producto no reconocido.' };
  }

  const entry = getProductById(input.productId.trim());
  if (!entry || !canAcceptProductLead(entry)) {
    return { ok: false, error: 'Producto no reconocido.' };
  }

  const fields = productContactFields(entry);
  if (!fields) {
    return { ok: false, error: 'Producto no reconocido.' };
  }

  return {
    ok: true,
    product: fields,
    service: fields.service ?? service,
  };
}
