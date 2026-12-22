'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import SiteSearchDialog from '@/app/components/search/SiteSearchDialog';
import type { SiteSearchItem } from '@/lib/site-search/types';

const SearchIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z"
    />
  </svg>
);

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

export default function SiteSearchLauncher({
  items,
}: {
  items: readonly SiteSearchItem[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const metaK =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      const slash =
        event.key === '/' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !pathname.startsWith('/alcance-proyecto');

      if (!metaK && !slash) return;
      if (!metaK && isTypingTarget(event.target)) return;
      event.preventDefault();
      setOpen(true);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        className="inline-flex items-center justify-center rounded-md p-2 text-brand-text-heading hover:bg-brand-accent-neutral"
        onClick={() => setOpen(true)}
        title="Buscar en el sitio"
        aria-keyshortcuts="Control+K Meta+K"
      >
        <span className="sr-only">Buscar en el sitio</span>
        <SearchIcon className="h-6 w-6" />
      </button>
      <SiteSearchDialog
        open={open}
        items={items}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
