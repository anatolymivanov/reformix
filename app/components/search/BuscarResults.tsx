'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useId, useMemo, useState } from 'react';
import SiteSearchResult from '@/app/components/search/SiteSearchResult';
import { trackGaEvent } from '@/lib/ga4';
import { searchSiteItems } from '@/lib/site-search/search';
import {
  SITE_SEARCH_PAGE_LIMIT,
  type SiteSearchItem,
} from '@/lib/site-search/types';

export default function BuscarResults({
  items,
  initialQuery,
}: {
  items: readonly SiteSearchItem[];
  initialQuery: string;
}) {
  const router = useRouter();
  const inputId = useId();
  const [query, setQuery] = useState(initialQuery);
  const searching = query.trim().length > 0;
  const results = useMemo(
    () =>
      searching ? searchSiteItems(items, query, SITE_SEARCH_PAGE_LIMIT) : [],
    [items, query, searching],
  );

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const trimmed = initialQuery.trim();
    if (!trimmed) return;
    trackGaEvent('search', { search_term: trimmed });
  }, [initialQuery]);

  useEffect(() => {
    const trimmed = query.trim();
    const currentQuery =
      new URLSearchParams(window.location.search).get('q')?.trim() ?? '';
    if (window.location.pathname !== '/buscar' || currentQuery === trimmed) {
      return;
    }
    const next = trimmed ? `/buscar?q=${encodeURIComponent(trimmed)}` : '/buscar';
    const timer = window.setTimeout(() => {
      router.replace(next);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [query, router]);

  return (
    <div className="mt-6">
      <search>
        <label htmlFor={inputId} className="sr-only">
          Buscar en el sitio
        </label>
        <form
          action="/buscar"
          method="get"
          onSubmit={(event) => {
            event.preventDefault();
            const trimmed = query.trim();
            router.replace(
              trimmed ? `/buscar?q=${encodeURIComponent(trimmed)}` : '/buscar',
            );
          }}
        >
          <input
            id={inputId}
            name="q"
            type="search"
            value={query}
            autoComplete="off"
            placeholder="Busca un trabajo, una zona o un proyecto…"
            className="w-full rounded-xl border border-brand-primary/15 bg-white px-4 py-3 text-base text-brand-text-heading placeholder:text-brand-text-body/70 focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-inset focus:ring-brand-accent"
            onChange={(event) => setQuery(event.target.value)}
          />
        </form>
      </search>

      <div className="mt-6">
        {!searching ? (
          <p className="text-sm text-brand-text-body">
            Escribe al menos dos letras. Puedes buscar en castellano o catalán:
            baño o bany, Tarrasa o Terrassa, gotelé o IKEA.
          </p>
        ) : results.length === 0 ? (
          <div className="rounded-2xl border border-brand-primary/10 bg-white p-6">
            <p className="text-brand-text-body">
              No hay resultados para «{query.trim()}».
            </p>
            <a
              href="/contacto"
              className="mt-4 inline-flex font-semibold text-brand-primary hover:underline"
            >
              Pedir presupuesto
            </a>
          </div>
        ) : (
          <>
            <p className="mb-3 text-sm text-brand-text-body" aria-live="polite">
              {results.length} resultado{results.length === 1 ? '' : 's'}
            </p>
            <ul className="flex flex-col gap-2">
              {results.map((item) => (
                <li key={item.id}>
                  <SiteSearchResult item={item} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
