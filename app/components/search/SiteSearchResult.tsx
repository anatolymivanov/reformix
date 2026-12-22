import Link from 'next/link';
import type { SiteSearchItem } from '@/lib/site-search/types';

export default function SiteSearchResult({
  item,
  active,
  id,
  onNavigate,
}: {
  item: SiteSearchItem;
  active?: boolean;
  id?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={item.path}
      id={id}
      onClick={(event) => {
        if (!onNavigate) return;
        event.preventDefault();
        onNavigate();
      }}
      className={`flex items-start justify-between gap-3 rounded-xl px-4 py-3 text-brand-text-heading transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${
        active
          ? 'bg-brand-primary/10 text-brand-primary'
          : 'hover:bg-brand-accent-neutral hover:text-brand-primary'
      }`}
    >
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-medium leading-snug">{item.label}</span>
          <span className="text-xs font-medium text-brand-text-body">
            {item.kindLabel}
          </span>
        </span>
        <span className="mt-1 block text-sm leading-snug text-brand-text-body">
          {item.blurb}
        </span>
      </span>
      <span className="mt-0.5 shrink-0 text-brand-primary/40" aria-hidden>
        →
      </span>
    </Link>
  );
}
