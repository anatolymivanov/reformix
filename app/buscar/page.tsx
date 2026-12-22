import { Metadata } from 'next';
import BuscarResults from '@/app/components/search/BuscarResults';
import { generateStandardMetadata } from '@/lib/metadata-utils';
import { getSiteUrl } from '@/lib/site-url';
import { listSiteSearchItems } from '@/lib/site-search/catalog';

const TITLE = 'Buscar | Reformix Barcelona';
const DESCRIPTION =
  'Busca servicios, trabajos concretos, zonas y proyectos de Reformix Barcelona.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...generateStandardMetadata({
    title: TITLE,
    description: DESCRIPTION,
    url: `${getSiteUrl()}/buscar`,
    pagePath: '/buscar',
    robots: { index: false, follow: true },
  }),
};

type BuscarPageProps = {
  searchParams: Promise<{ q?: string | string[] }>;
};

function firstQuery(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? '';
  return value?.trim() ?? '';
}

export default async function BuscarPage({ searchParams }: BuscarPageProps) {
  const params = await searchParams;
  const query = firstQuery(params.q);
  const items = listSiteSearchItems();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-semibold tracking-tight text-brand-primary">
        Buscar
      </h1>
      <p className="mt-3 text-base leading-relaxed text-brand-text-body">
        Encuentra el servicio, el trabajo concreto, la zona o un proyecto
        realizado.
      </p>
      <BuscarResults items={items} initialQuery={query} />
    </div>
  );
}
