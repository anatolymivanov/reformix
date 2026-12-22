'use client';

import { Dialog } from '@headlessui/react';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import SiteSearchResult from '@/app/components/search/SiteSearchResult';
import { trackGaEvent } from '@/lib/ga4';
import {
  listSiteSearchSuggestions,
  searchSiteItems,
} from '@/lib/site-search/search';
import {
  SITE_SEARCH_OVERLAY_LIMIT,
  SITE_SEARCH_SUGGESTION_PATHS,
  type SiteSearchItem,
} from '@/lib/site-search/types';

export default function SiteSearchDialog({
  open,
  items,
  onClose,
}: {
  open: boolean;
  items: readonly SiteSearchItem[];
  onClose: () => void;
}) {
  const router = useRouter();
  const inputId = useId();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const searching = query.trim().length > 0;
  const results = useMemo(
    () =>
      searching
        ? searchSiteItems(items, query, SITE_SEARCH_OVERLAY_LIMIT)
        : listSiteSearchSuggestions(items, SITE_SEARCH_SUGGESTION_PATHS),
    [items, query, searching],
  );
  const activeOptionId =
    results[activeIndex] != null
      ? `${listId}-${results[activeIndex].id}`
      : undefined;

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function go(path: string, trackSearch = false) {
    const trimmed = query.trim();
    if (trackSearch && trimmed) {
      trackGaEvent('search', { search_term: trimmed });
    }
    onClose();
    router.push(path);
  }

  function submit() {
    const trimmed = query.trim();
    if (!trimmed) return;
    trackGaEvent('search', { search_term: trimmed });
    if (results[activeIndex]) {
      go(results[activeIndex].path);
      return;
    }
    go(`/buscar?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <Dialog open={open} onClose={onClose} className="relative z-[60]">
      <div className="fixed inset-0 bg-black/40" aria-hidden />
      <div className="fixed inset-0 overflow-y-auto p-4 sm:p-8">
        <Dialog.Panel className="mx-auto mt-12 w-full max-w-2xl rounded-2xl bg-white p-4 shadow-xl sm:p-5">
          <Dialog.Title className="sr-only">Buscar en Reformix</Dialog.Title>
          <search>
            <label htmlFor={inputId} className="sr-only">
              Buscar servicios, zonas y proyectos
            </label>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                submit();
              }}
            >
              <input
                ref={inputRef}
                id={inputId}
                type="search"
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={activeOptionId}
                value={query}
                autoComplete="off"
                placeholder="Busca un trabajo, una zona o un proyecto…"
                className="w-full rounded-xl border border-brand-primary/15 bg-white px-4 py-3 text-base text-brand-text-heading placeholder:text-brand-text-body/70 focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-inset focus:ring-brand-accent"
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown' && results.length > 0) {
                    event.preventDefault();
                    setActiveIndex((index) =>
                      Math.min(index + 1, results.length - 1),
                    );
                  }
                  if (event.key === 'ArrowUp' && results.length > 0) {
                    event.preventDefault();
                    setActiveIndex((index) => Math.max(index - 1, 0));
                  }
                }}
              />
            </form>
          </search>

          <div className="mt-3 max-h-[min(28rem,60vh)] overflow-y-auto">
            {searching && results.length === 0 ? (
              <div className="rounded-xl bg-brand-accent-neutral px-4 py-5 text-sm text-brand-text-body">
                <p>No hay resultados para esa búsqueda.</p>
                <a
                  href="/contacto"
                  className="mt-3 inline-flex font-semibold text-brand-primary hover:underline"
                  onClick={(event) => {
                    event.preventDefault();
                    go('/contacto', true);
                  }}
                >
                  Pedir presupuesto
                </a>
              </div>
            ) : (
              <ul
                id={listId}
                role="listbox"
                aria-label="Resultados de búsqueda"
                className="flex flex-col gap-1"
              >
                {results.map((item, index) => (
                  <li
                    key={item.id}
                    id={`${listId}-${item.id}`}
                    role="option"
                    aria-selected={index === activeIndex}
                  >
                    <SiteSearchResult
                      item={item}
                      active={index === activeIndex}
                      onNavigate={() => go(item.path, true)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {searching ? (
            <p className="mt-3 text-sm">
              <a
                href={`/buscar?q=${encodeURIComponent(query.trim())}`}
                className="font-medium text-brand-primary hover:underline"
                onClick={(event) => {
                  event.preventDefault();
                  go(`/buscar?q=${encodeURIComponent(query.trim())}`, true);
                }}
              >
                Ver todos los resultados
              </a>
            </p>
          ) : (
            <p className="mt-3 text-xs text-brand-text-body">
              Escribe un trabajo o un municipio, en castellano o catalán.
            </p>
          )}
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
