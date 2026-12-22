import AlcanceHubCatalog from '@/app/components/alcance/AlcanceHubCatalog';
import { buildAlcanceHubMetadata } from '@/lib/alcance-metadata';
import { listAlcanceHubItems } from '@/lib/alcance-hub-catalog';

export const metadata = buildAlcanceHubMetadata();

export default function AlcanceProyectoHubPage() {
  const items = listAlcanceHubItems();

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <header className="mb-6 max-w-2xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
            Reformix Barcelona
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-brand-primary sm:text-4xl">
            Cuestionarios de obra
          </h1>
          <p className="mt-3 text-base leading-relaxed text-brand-text-body">
            Busca el trabajo o elige la familia de obra. Con tus respuestas
            preparamos un presupuesto con el alcance bien definido.
          </p>
        </header>

        <AlcanceHubCatalog items={items} />
      </div>
    </main>
  );
}
