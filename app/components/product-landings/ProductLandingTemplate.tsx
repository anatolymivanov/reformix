import Image from 'next/image';
import type { ComponentType, ReactNode } from 'react';
import {
  ArrowTrendingUpIcon,
  CalendarDaysIcon,
  DocumentCheckIcon,
  ExclamationTriangleIcon,
  HomeIcon,
  ShieldCheckIcon,
  SparklesIcon,
  Squares2X2Icon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/solid';
import AboutSection from '@/app/components/blocks/AboutSection';
import CTA from '@/app/components/blocks/CTA';
import FAQTwoColumn from '@/app/components/blocks/FAQTwoColumn';
import FeatureGrid from '@/app/components/blocks/FeatureGrid';
import Hero from '@/app/components/blocks/Hero';
import JsonLd, {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateServiceSchema,
} from '@/app/components/common/JsonLd';
import CtaLink from '@/app/components/analytics/CtaLink';
import type {
  ProductCopyCard,
  ProductCopyIcon,
  ProductLandingCopy,
} from '@/lib/product-landings/product-copy';
import {
  canPublishIntentHub,
  productBreadcrumbs,
  relatedServiceLabels,
  resolveRelatedProductLinks,
  type ProductLandingEntry,
} from '@/lib/product-landings';

export type { ProductLandingCopy };

const PROCESS_STEP_IMAGES = [
  '/images/proceso-paso-01.webp',
  '/images/proceso-paso-02.webp',
  '/images/proceso-paso-03.webp',
  '/images/proceso-paso-04.webp',
  '/images/proceso-paso-05.webp',
  '/images/proceso-paso-06.webp',
] as const;

const ICONS: Record<ProductCopyIcon, ComponentType<{ className?: string }>> = {
  shield: ShieldCheckIcon,
  calendar: CalendarDaysIcon,
  document: DocumentCheckIcon,
  home: HomeIcon,
  wrench: WrenchScrewdriverIcon,
  sparkles: SparklesIcon,
  warning: ExclamationTriangleIcon,
  squares: Squares2X2Icon,
  arrow: ArrowTrendingUpIcon,
};

function cardIcon(name: ProductCopyIcon): ReactNode {
  const Icon = ICONS[name];
  return (
    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary">
      <Icon className="w-8 h-8" />
    </div>
  );
}

function cards(items: readonly ProductCopyCard[]) {
  return items.map((item) => ({
    title: item.title,
    description: item.description,
    icon: cardIcon(item.icon),
  }));
}

/** One cell of a 2-col grid with gap-2 — keeps chip width equal across plaques. */
const CHIP_CELL = 'w-[calc(50%-0.25rem)] min-w-0';

function RelatedLinkPills({
  items,
}: {
  items: readonly { key: string; href: string; label: string }[];
}) {
  // 1–2 chips: stack in one column but keep half-card width (same as 2-col cells).
  // 3+: two equal columns; odd last chip stays half-width and centered.
  const stackNarrow = items.length <= 2;

  return (
    <ul
      className={`grid w-full gap-2 ${
        stackNarrow ? 'grid-cols-1 justify-items-center' : 'grid-cols-2'
      }`}
    >
      {items.map((item, index) => {
        const isLoneLast =
          !stackNarrow &&
          items.length % 2 === 1 &&
          index === items.length - 1;

        return (
          <li
            key={item.key}
            className={
              isLoneLast
                ? `col-span-2 mx-auto ${CHIP_CELL}`
                : stackNarrow
                  ? CHIP_CELL
                  : 'min-w-0'
            }
          >
            <CtaLink
              href={item.href}
              className="flex h-full min-h-10 w-full items-center justify-center rounded-xl border border-brand-primary/20 px-3 py-2 text-center text-sm leading-snug text-brand-primary hover:border-brand-primary/40 sm:px-4"
            >
              {item.label}
            </CtaLink>
          </li>
        );
      })}
    </ul>
  );
}

function RelatedLinkCard({
  title,
  items,
}: {
  title: string;
  items: readonly { key: string; href: string; label: string }[];
}) {
  return (
    <div className="flex h-full flex-col items-center justify-start rounded-2xl border border-brand-primary/15 bg-white p-6 text-center shadow-sm">
      <h2 className="mb-4 text-xl font-semibold text-brand-text-heading">
        {title}
      </h2>
      <RelatedLinkPills items={items} />
    </div>
  );
}

export default function ProductLandingTemplate({
  product,
  copy,
}: {
  product: ProductLandingEntry;
  copy: ProductLandingCopy;
}) {
  const schemaCrumbs = productBreadcrumbs(product, copy.h1).flatMap((crumb) => {
    const slug = crumb.href.replace(/^\//, '');
    const unpublishedHub =
      slug === 'soluciones' ||
      slug === 'actuaciones' ||
      slug === 'problemas' ||
      slug === 'situaciones';
    if (unpublishedHub && !canPublishIntentHub(slug)) return [];
    return [{ name: crumb.name, url: crumb.href }];
  });
  const services = relatedServiceLabels(product.delivery?.relatedServices ?? []);
  const relatedProducts = resolveRelatedProductLinks(
    product.relations.relatedProducts,
  );
  const contactParams = new URLSearchParams({ productId: product.productId });
  const primaryService = product.delivery?.primaryService;
  if (primaryService) contactParams.set('service', primaryService);
  const contactHref = `/contacto?${contactParams.toString()}`;
  const faqSchema = generateFAQSchema([...copy.faqs]);
  const serviceSchema = generateServiceSchema({
    name: copy.title,
    description: copy.meta,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Reformix Barcelona',
    },
    serviceType: copy.h1,
    url: `/${product.slug}`,
  });
  const processFeatures = copy.process.steps.map((step, index) => ({
    title: step.title,
    description: step.description,
    icon: (
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary">
        <Image
          src={PROCESS_STEP_IMAGES[index] ?? PROCESS_STEP_IMAGES[0]}
          alt={step.title}
          width={64}
          height={64}
          className="w-16 h-16 object-contain"
        />
      </div>
    ),
  }));

  return (
    <>
      <JsonLd data={generateBreadcrumbSchema(schemaCrumbs)} />
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
      <JsonLd data={serviceSchema} />
      <Hero
        title={copy.h1}
        titleLines={[...copy.heroTitleLines]}
        subtitle={copy.heroSubtitle}
        primaryCTA={{ text: copy.primaryCta, href: contactHref }}
        secondaryCTA={copy.secondaryCta}
        backgroundImage={copy.heroImage}
        imageAlt={copy.heroImageAlt}
      />
      <FeatureGrid
        title={copy.trust.title}
        subtitle={copy.trust.subtitle}
        features={cards(copy.trust.items)}
        columns={4}
      />
      <AboutSection
        logoPath="/images/reformix-logo-vertical-white.webp"
        text={copy.about}
      />
      <FeatureGrid
        title={copy.pains.title}
        subtitle={copy.pains.subtitle}
        features={cards(copy.pains.items)}
        columns={4}
      />
      <FeatureGrid
        title={copy.offer.title}
        subtitle={copy.offer.subtitle}
        features={cards(copy.offer.items)}
        columns={3}
        backgroundClassName="bg-gray-50"
        paddingClassName="py-20"
      />
      <FeatureGrid
        title={copy.fit.title}
        subtitle={copy.fit.subtitle}
        features={cards(copy.fit.items)}
        columns={3}
        footerCta={copy.fit.footerCta}
      />
      <FeatureGrid
        title={copy.benefits.title}
        subtitle={copy.benefits.subtitle}
        features={cards(copy.benefits.items)}
        columns={3}
      />
      <FeatureGrid
        title={copy.process.title}
        subtitle={copy.process.subtitle}
        features={processFeatures}
        columns={3}
        backgroundClassName="bg-gray-50"
        paddingClassName="py-20"
      />
      {services.length > 0 || relatedProducts.length > 0 ? (
        <section className="bg-gray-50 py-12">
          <div
            className={`container mx-auto grid gap-4 px-4 ${
              services.length > 0 && relatedProducts.length > 0
                ? 'max-w-7xl md:grid-cols-2'
                : 'max-w-2xl'
            }`}
          >
            {services.length > 0 ? (
              <RelatedLinkCard
                title={copy.oficiosTitle}
                items={services.map((service) => ({
                  key: service.slug,
                  href: `/${service.slug}`,
                  label: service.label,
                }))}
              />
            ) : null}
            {relatedProducts.length > 0 ? (
              <RelatedLinkCard
                title="Si buscas otro alcance"
                items={relatedProducts.map((related) => ({
                  key: related.productId,
                  href: related.href,
                  label: related.label,
                }))}
              />
            ) : null}
          </div>
        </section>
      ) : null}
      {copy.faqs.length > 0 ? (
        <FAQTwoColumn
          titleLines={[...copy.faqTitleLines]}
          items={[...copy.faqs]}
        />
      ) : null}
      <CTA
        title={copy.cta.title}
        description={copy.cta.description}
        buttonText={copy.cta.buttonText}
        buttonHref={contactHref}
        features={[...copy.cta.features]}
      />
    </>
  );
}
