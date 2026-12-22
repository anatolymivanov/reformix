import { notFound } from 'next/navigation';
import AlcanceCambioBaneraForm from '@/app/components/forms/AlcanceCambioBaneraForm';
import { buildAlcanceProductMetadata } from '@/lib/alcance-metadata';
import { canRenderProductPage, getProductBySlug } from '@/lib/product-landings/registry';

const SLUG = 'cambio-banera-por-ducha';

export function generateMetadata() {
  const product = getProductBySlug(SLUG);
  if (!product || !canRenderProductPage(product)) {
    return {
      title: 'Página no encontrada',
      robots: { index: false, follow: false },
    };
  }
  return buildAlcanceProductMetadata(SLUG);
}

export default function AlcanceCambioBaneraPage() {
  const product = getProductBySlug(SLUG);
  if (!product || !canRenderProductPage(product)) notFound();

  return (
    <main className="min-h-screen bg-gradient-to-b from-stone-100 via-white to-stone-50">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
        <header className="mb-8 space-y-3">
          <p className="text-sm font-medium uppercase tracking-wide text-brand-accent">
            Reformix Barcelona
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-brand-text-heading">
            Cuestionario · Cambio de bañera por ducha
          </h1>
          <p className="text-brand-text-body text-base sm:text-lg">
            Responde estas preguntas para que podamos preparar un presupuesto
            del cambio de bañera por ducha. Te llevará unos minutos.
          </p>
        </header>
        <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-8 shadow-sm">
          <AlcanceCambioBaneraForm />
        </div>
      </div>
    </main>
  );
}
