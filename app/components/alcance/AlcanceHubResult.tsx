import Link from 'next/link';
import type { AlcanceHubItem } from '@/lib/alcance-hub-search';

export default function AlcanceHubResult({
  item,
  active,
  detailed = false,
}: {
  item: AlcanceHubItem;
  active?: boolean;
  detailed?: boolean;
}) {
  return (
    <Link
      href={item.path}
      id={`alcance-hub-${item.slug}`}
      className={`group flex items-start justify-between gap-3 rounded-xl px-4 py-3.5 text-brand-text-heading transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${
        active
          ? 'bg-brand-primary/10 text-brand-primary'
          : 'bg-brand-accent-neutral hover:bg-brand-primary/5 hover:text-brand-primary'
      }`}
    >
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-medium leading-snug">{item.label}</span>
          {detailed ? (
            <span className="text-xs font-medium text-brand-text-body">
              {item.kindLabel}
            </span>
          ) : null}
        </span>
        {detailed ? (
          <span className="mt-1 block text-sm leading-snug text-brand-text-body">
            {item.blurb}
          </span>
        ) : null}
      </span>
      <span
        className="mt-0.5 shrink-0 text-brand-primary/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand-primary"
        aria-hidden
      >
        →
      </span>
    </Link>
  );
}
