import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/solid';
import { listFeaturedProductsForCity } from '@/lib/product-landings/geo';
import { getProductPageCopy } from '@/lib/product-landings/product-copy';
import type { ProductLandingEntry } from '@/lib/product-landings';

function normalizeTeaser(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\b(la|el|los|las|de|del)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function featuredTeaser(product: ProductLandingEntry): string {
  if (normalizeTeaser(product.intent.primary) !== normalizeTeaser(product.label)) {
    return product.intent.primary;
  }
  const subtitle = getProductPageCopy(product.productId)?.heroSubtitle;
  if (!subtitle) return product.intent.primary;
  return subtitle.split('.')[0]?.trim() || product.intent.primary;
}

export default function CityFeaturedProducts({
  citySlug,
  cityName,
}: {
  citySlug: string;
  cityName: string;
}) {
  const products = listFeaturedProductsForCity(citySlug);
  if (products.length === 0) return null;

  return (
    <section className="bg-brand-accent-neutral/30 py-20 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-brand-text-heading md:text-4xl">
            Encargos habituales en {cityName}
          </h2>
          <p className="text-lg leading-relaxed text-brand-text-body">
            Si el trabajo es acotado, entra por aquí. El resto de reformas
            sigue en el listado de servicios de {cityName}.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 md:gap-4">
          {products.map((product) => {
            return (
              <li key={product.productId}>
                <Link
                  href={`/${product.slug}`}
                  className="group flex h-full items-center justify-between gap-3 rounded-lg border border-brand-accent-neutral bg-white px-4 py-4 text-left transition-colors duration-200 hover:border-brand-secondary hover:shadow-md"
                >
                  <span className="min-w-0">
                    <span className="block font-semibold text-brand-text-heading group-hover:text-brand-secondary">
                      {product.label}
                    </span>
                    <span className="mt-1 block text-sm text-brand-text-body/80">
                      {featuredTeaser(product)}
                    </span>
                  </span>
                  <ArrowRightIcon className="h-5 w-5 shrink-0 text-brand-primary/50 group-hover:text-brand-secondary" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
