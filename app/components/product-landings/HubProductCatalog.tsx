'use client';

import { useId, useMemo, useState } from 'react';
import { ArrowRightIcon } from '@heroicons/react/24/solid';
import CtaLink from '@/app/components/analytics/CtaLink';
import type {
  HubProductCard,
  HubProductSection,
} from '@/lib/product-landings';

function ProductLinkCard({ product }: { product: HubProductCard }) {
  return (
    <CtaLink
      href={product.href}
      className="group flex h-full items-center justify-between gap-3 rounded-lg border border-brand-accent-neutral bg-white px-4 py-4 text-left transition-colors duration-200 hover:border-brand-secondary hover:shadow-md"
    >
      <span className="min-w-0">
        <span className="block font-semibold text-brand-text-heading group-hover:text-brand-secondary">
          {product.label}
        </span>
        <span className="mt-1 block text-sm text-brand-text-body/80">
          {product.intent}
        </span>
      </span>
      <ArrowRightIcon className="h-5 w-5 shrink-0 text-brand-primary/50 group-hover:text-brand-secondary" />
    </CtaLink>
  );
}

export default function HubProductCatalog({
  sections,
  title = 'Qué encaja con tu caso',
  subtitle = 'Elige el grupo y abre la ficha cuyo criterio se acerque más —cada una acota un caso distinto.',
}: {
  sections: readonly HubProductSection[];
  title?: string;
  subtitle?: string;
}) {
  const navId = useId();
  const panelId = useId();
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  const active = useMemo(
    () => sections.find((section) => section.id === activeId) ?? sections[0],
    [activeId, sections],
  );

  if (!active || sections.length === 0) return null;

  const singleGroup = sections.length === 1;

  return (
    <section
      id="opciones"
      className="bg-brand-accent-neutral/30 py-12 md:py-16"
      aria-labelledby={navId}
    >
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <h2
            id={navId}
            className="text-3xl font-bold text-brand-text-heading md:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-3 text-lg text-brand-text-body">{subtitle}</p>
        </div>

        <div
          className={
            singleGroup
              ? ''
              : 'lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-10'
          }
        >
          {singleGroup ? null : (
            <aside
              className="mb-8 lg:sticky lg:top-24 lg:mb-0"
              aria-label="Grupos"
            >
              <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
                {sections.map((section) => {
                  const selected = section.id === active.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      id={`${navId}-${section.id}`}
                      aria-controls={panelId}
                      aria-pressed={selected}
                      onClick={() => setActiveId(section.id)}
                      className={`shrink-0 rounded-lg border px-4 py-3 text-left text-sm font-semibold transition-colors lg:w-full ${
                        selected
                          ? 'border-brand-primary bg-brand-primary text-white'
                          : 'border-brand-accent-neutral bg-white text-brand-text-heading hover:border-brand-primary/40'
                      }`}
                    >
                      <span className="block">{section.title}</span>
                      <span
                        className={`mt-0.5 block text-xs font-normal ${
                          selected ? 'text-white/80' : 'text-brand-text-body/70'
                        }`}
                      >
                        {section.products.length}{' '}
                        {section.products.length === 1 ? 'opción' : 'opciones'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>
          )}

          <div
            id={panelId}
            role="region"
            aria-labelledby={
              singleGroup ? navId : `${navId}-${active.id}`
            }
            className="min-w-0"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-brand-text-heading md:text-3xl">
                {active.title}
              </h3>
              {active.note ? (
                <p className="mt-3 max-w-2xl text-brand-text-body">
                  {active.note}
                </p>
              ) : null}
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
              {active.products.map((product) => (
                <li key={product.productId}>
                  <ProductLinkCard product={product} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
