import Link from 'next/link';

type Crumb = { name: string; href?: string };

export default function ProductBreadcrumbs({ items }: { items: Crumb[] }) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumbs" className="product-breadcrumb mb-6">
      <ol>
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li key={`${item.href ?? item.name}-${item.name}`}>
              {item.href ? (
                <Link
                  href={item.href}
                  aria-current={current ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              ) : (
                <span>{item.name}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
