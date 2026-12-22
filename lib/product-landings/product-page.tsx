import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ProductLandingTemplate from '@/app/components/product-landings/ProductLandingTemplate';
import { generateStandardMetadata } from '@/lib/metadata-utils';
import { getSiteUrl } from '@/lib/site-url';
import { getProductPageCopy } from './product-copy';
import {
  canRenderProductPage,
  getProductById,
  isLiveProduct,
} from './registry';

export function productPageMetadata(productId: string): Metadata {
  const entry = getProductById(productId);
  const copy = getProductPageCopy(productId);
  if (!entry || !copy || !canRenderProductPage(entry)) {
    return {
      title: 'Página no encontrada',
      robots: { index: false, follow: false },
    };
  }
  const url = `${getSiteUrl()}/${entry.slug}`;
  const live = isLiveProduct(entry);
  return {
    title: copy.title,
    description: copy.meta,
    ...generateStandardMetadata({
      title: copy.title,
      description: copy.meta,
      url,
      pagePath: `/${entry.slug}`,
      image: copy.heroImage,
      keywords: [...copy.keywords],
      robots: live
        ? { index: true, follow: true }
        : { index: false, follow: false },
    }),
  };
}

export function ProductPage({ productId }: { productId: string }) {
  const entry = getProductById(productId);
  const copy = getProductPageCopy(productId);
  if (!entry || !copy || !canRenderProductPage(entry)) notFound();
  return <ProductLandingTemplate product={entry} copy={copy} />;
}
