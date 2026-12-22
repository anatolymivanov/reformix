/** Path → product tracking. Live products emit a productId; draft only on local preview. */

import { canRenderProductPage, getProductBySlug } from './registry';

export function inferProductIdFromPath(pathname: string): string {
  const clean = pathname.split('?')[0]?.split('#')[0] ?? '';
  const slug = clean.replace(/\/+$/, '').replace(/^\//, '').split('/')[0] ?? '';
  if (!slug) return '';
  const entry = getProductBySlug(slug);
  if (!entry || !canRenderProductPage(entry)) return '';
  return entry.tracking.productId;
}

export function inferProductPrimaryServiceFromPath(pathname: string): string {
  const productId = inferProductIdFromPath(pathname);
  if (!productId) return '';
  const clean = pathname.split('?')[0]?.split('#')[0] ?? '';
  const slug = clean.replace(/\/+$/, '').replace(/^\//, '').split('/')[0] ?? '';
  return getProductBySlug(slug)?.delivery?.primaryService ?? '';
}
