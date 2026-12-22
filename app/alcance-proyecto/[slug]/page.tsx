import { notFound } from 'next/navigation';
import AlcanceProductForm from '@/app/components/forms/AlcanceProductForm';
import { buildAlcanceProductMetadata } from '@/lib/alcance-metadata';
import { getProductAlcanceConfig, listProductAlcanceSlugs } from '@/lib/alcance-product';
import {
  canRenderProductPage,
  getProductBySlug,
} from '@/lib/product-landings/registry';

export function generateStaticParams() {
  return listProductAlcanceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  const config = getProductAlcanceConfig(slug);
  if (!product || !config || !canRenderProductPage(product)) {
    return {
      title: 'Página no encontrada',
      robots: { index: false, follow: false },
    };
  }
  return buildAlcanceProductMetadata(slug);
}

export default async function AlcanceProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  const config = getProductAlcanceConfig(slug);
  if (!product || !config || !canRenderProductPage(product)) notFound();

  return (
    <main className="min-h-screen bg-gradient-to-b from-stone-100 via-white to-stone-50">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
        <header className="mb-8 space-y-3">
          <p className="text-sm font-medium uppercase tracking-wide text-brand-accent">
            Reformix Barcelona
          </p>
          <h1
            id="alcance-product-heading"
            className="text-3xl sm:text-4xl font-semibold text-brand-text-heading"
          >
            Cuestionario · {config.label}
          </h1>
          <p className="text-brand-text-body text-base sm:text-lg">
            {config.intro}
          </p>
        </header>
        <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-8 shadow-sm">
          <AlcanceProductForm slug={slug} />
        </div>
      </div>
    </main>
  );
}
