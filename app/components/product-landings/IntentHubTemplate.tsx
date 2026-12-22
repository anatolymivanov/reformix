import AboutSection from '@/app/components/blocks/AboutSection';
import CTA from '@/app/components/blocks/CTA';
import Hero from '@/app/components/blocks/Hero';
import ServicesSection from '@/app/components/blocks/ServicesSection';
import JsonLd, {
  generateBreadcrumbSchema,
} from '@/app/components/common/JsonLd';
import HubProductCatalog from './HubProductCatalog';
import {
  COLUMN_CATALOG_HEADING,
  COLUMN_PATH_BLURB,
  INTENT_HUB_COPY,
  intentHubBreadcrumbs,
  canPublishIntentHub,
  hubSections,
  listLiveProducts,
  listNavColumnHubs,
  listPublishableProducts,
  type IntentHubSlug,
  type ProductColumn,
} from '@/lib/product-landings';

const CONTACT_HREF = '/contacto';

function pathServices(columns: ReturnType<typeof listNavColumnHubs>) {
  return columns.map((column) => {
    const copy = INTENT_HUB_COPY[column.slug];
    return {
      title: column.label,
      subtitle: '',
      description: COLUMN_PATH_BLURB[column.column],
      services: [],
      image: copy.image,
      imageAlt: copy.imageAlt,
      ctaText: 'Ver opciones',
      ctaHref: column.href ?? `/${column.slug}`,
    };
  });
}

export default function IntentHubTemplate({ slug }: { slug: IntentHubSlug }) {
  const copy = INTENT_HUB_COPY[slug];
  const crumbs = intentHubBreadcrumbs(slug, copy.h1);
  const columns = slug === 'soluciones' ? listNavColumnHubs() : [];
  const sections = slug === 'soluciones' ? [] : hubSections(slug);
  const catalogCount =
    slug === 'soluciones'
      ? canPublishIntentHub('soluciones')
        ? listLiveProducts().length
        : listPublishableProducts().length
      : 0;

  return (
    <main>
      <JsonLd
        data={generateBreadcrumbSchema(
          crumbs.map((crumb) => ({ name: crumb.name, url: crumb.href })),
        )}
      />
      <Hero
        title={copy.h1}
        description={copy.heroLead}
        primaryCTA={{ text: 'Pedir presupuesto', href: CONTACT_HREF }}
        secondaryCTA={
          slug === 'soluciones' && columns.length > 0
            ? { text: 'Elegir camino', href: '#caminos' }
            : sections.length > 0
              ? { text: 'Ver opciones', href: '#opciones' }
              : undefined
        }
        backgroundImage={copy.image}
        imageAlt={copy.imageAlt}
        dividerFill="primary"
      />
      <AboutSection
        logoPath="/images/reformix-logo-vertical-white.webp"
        text={copy.intro}
        points={copy.notes}
        hideTopDivider
      />
      {columns.length > 0 ? (
        <div id="caminos">
          <ServicesSection
            title="Tres caminos"
            subtitle={
              catalogCount > 0
                ? `${catalogCount} fichas en el catálogo. Empieza por cómo describes el encargo.`
                : 'Empieza por cómo describes el encargo: trabajo, síntoma o momento.'
            }
            services={pathServices(columns)}
            columns={3}
          />
        </div>
      ) : null}
      {sections.length > 0 && slug !== 'soluciones' ? (
        <HubProductCatalog
          sections={sections}
          title={COLUMN_CATALOG_HEADING[slug as ProductColumn].title}
          subtitle={COLUMN_CATALOG_HEADING[slug as ProductColumn].subtitle}
        />
      ) : null}
      <CTA
        title="Cuéntanos el caso"
        description="Tras la visita te dejamos alcance por escrito y presupuesto cerrado."
        buttonText="Pedir presupuesto"
        buttonHref={CONTACT_HREF}
      />
    </main>
  );
}
