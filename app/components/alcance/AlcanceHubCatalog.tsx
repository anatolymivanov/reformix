'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import AlcanceHubResult from '@/app/components/alcance/AlcanceHubResult';
import {
  listAlcanceHubFamilySections,
  searchAlcanceHubItems,
  type AlcanceHubItem,
} from '@/lib/alcance-hub-search';
import type { AlcanceHubFamilyId } from '@/lib/alcance-hub-meta';

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

export default function AlcanceHubCatalog({
  items,
}: {
  items: readonly AlcanceHubItem[];
}) {
  const router = useRouter();
  const inputId = useId();
  const familySelectId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState<AlcanceHubFamilyId | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const families = useMemo(() => listAlcanceHubFamilySections(items), [items]);
  const results = useMemo(
    () => searchAlcanceHubItems(items, query, family),
    [items, query, family],
  );
  const searching = query.trim().length > 0;
  const showFlat = searching || family !== null;

  useEffect(() => {
    setActiveIndex(0);
  }, [query, family]);

  useEffect(() => {
    if (!showFlat) return;
    const pane = resultsRef.current;
    if (!pane) return;
    const top = pane.getBoundingClientRect().top;
    if (top < 96) {
      window.scrollTo(0, window.scrollY + top - 96);
    }
  }, [query, family, showFlat]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (isTypingTarget(event.target)) return;
      event.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function openResult(index: number) {
    const item = results[index];
    if (item) router.push(item.path);
  }

  function selectFamily(id: AlcanceHubFamilyId | null) {
    setFamily((current) => (id !== null && current === id ? null : id));
  }

  return (
    <div className="lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:items-start lg:gap-8">
      <aside
        className="mb-6 lg:sticky lg:top-24 lg:mb-0 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto"
        aria-label="Buscar cuestionarios"
      >
        <search>
          <label htmlFor={inputId} className="sr-only">
            Buscar cuestionario
          </label>
          <form
            className="relative"
            onSubmit={(event) => {
              event.preventDefault();
              if (results.length > 0 && showFlat) openResult(activeIndex);
            }}
          >
            <input
              ref={inputRef}
              id={inputId}
              type="search"
              value={query}
              autoComplete="off"
              placeholder="Busca el trabajo…"
              className="w-full rounded-xl border border-brand-primary/15 bg-white px-4 py-3 pr-12 text-base text-brand-text-heading shadow-sm placeholder:text-brand-text-body/70 focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-inset focus:ring-brand-accent"
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  event.preventDefault();
                  if (query) setQuery('');
                  else setFamily(null);
                  return;
                }
                if (event.key === 'ArrowDown' && showFlat && results.length > 0) {
                  event.preventDefault();
                  setActiveIndex(0);
                  document
                    .getElementById(`alcance-hub-${results[0].slug}`)
                    ?.focus();
                }
              }}
            />
            <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-brand-primary/15 bg-brand-accent-neutral px-2 py-0.5 text-xs font-medium text-brand-text-body sm:inline">
              /
            </kbd>
          </form>
        </search>

        <nav
          className="mt-4 hidden lg:block"
          aria-label="Familias de obra"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <FamilyNavButton
                label="Todas"
                pressed={family === null}
                onClick={() => setFamily(null)}
              />
            </li>
            {families.map((section) => (
              <li key={section.id}>
                <FamilyNavButton
                  label={section.title}
                  pressed={family === section.id}
                  onClick={() => selectFamily(section.id)}
                />
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-3 lg:hidden">
          <label
            htmlFor={familySelectId}
            className="mb-1.5 block text-sm font-medium text-brand-text-heading"
          >
            Familia de obra
          </label>
          <select
            id={familySelectId}
            value={family ?? ''}
            onChange={(event) => {
              const value = event.target.value;
              setFamily(value === '' ? null : (value as AlcanceHubFamilyId));
            }}
            className="w-full rounded-xl border border-brand-primary/15 bg-white px-4 py-3 text-base text-brand-text-heading shadow-sm focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-inset focus:ring-brand-accent"
          >
            <option value="">Todas</option>
            {families.map((section) => (
              <option key={section.id} value={section.id}>
                {section.title}
              </option>
            ))}
          </select>
        </div>
      </aside>

      <div ref={resultsRef} className="min-w-0 scroll-mt-24">
        {showFlat ? (
          results.length === 0 ? (
            <p className="rounded-2xl border border-brand-primary/10 bg-white p-6 text-brand-text-body">
              No hay cuestionarios para esa búsqueda.
            </p>
          ) : (
            <>
              <p className="mb-3 text-sm text-brand-text-body" aria-live="polite">
                {results.length} cuestionario{results.length === 1 ? '' : 's'}
              </p>
              <ul
                className="flex flex-col gap-2"
                onKeyDown={(event) => {
                  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
                    return;
                  }
                  event.preventDefault();
                  const next =
                    event.key === 'ArrowDown'
                      ? Math.min(activeIndex + 1, results.length - 1)
                      : Math.max(activeIndex - 1, 0);
                  setActiveIndex(next);
                  document
                    .getElementById(`alcance-hub-${results[next].slug}`)
                    ?.focus();
                }}
              >
                {results.map((item, index) => (
                  <li key={item.slug}>
                    <AlcanceHubResult
                      item={item}
                      detailed={searching}
                      active={searching && index === activeIndex}
                    />
                  </li>
                ))}
              </ul>
            </>
          )
        ) : (
          <div className="grid gap-6 xl:grid-cols-2">
            {families.map((section) => (
              <section
                key={section.id}
                className="flex flex-col rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-sm sm:p-6"
              >
                <h2 className="mb-4 text-lg font-semibold text-brand-primary">
                  {section.title}
                </h2>
                <ul className="flex flex-1 flex-col gap-2">
                  {section.items.map((item) => (
                    <li key={item.slug}>
                      <AlcanceHubResult item={item} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FamilyNavButton({
  label,
  pressed,
  onClick,
}: {
  label: string;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${
        pressed
          ? 'bg-brand-primary text-white'
          : 'text-brand-text-heading hover:bg-brand-accent-neutral'
      }`}
    >
      {label}
    </button>
  );
}
