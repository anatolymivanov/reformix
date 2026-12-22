import Link from 'next/link';
import {
  leafForkHeading,
  listLeafProductForks,
} from '@/lib/product-landings/leaf-forks';

export default function ProductLeafForks({ leafSlug }: { leafSlug: string }) {
  const forks = listLeafProductForks(leafSlug);
  if (forks.length === 0) return null;

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="container mx-auto max-w-3xl px-4 text-center">
        <h2 className="mb-6 text-2xl font-semibold text-brand-text-heading">
          {leafForkHeading(leafSlug)}
        </h2>
        <ul className="space-y-3">
          {forks.map((fork) => (
            <li key={fork.productId}>
              <Link
                href={fork.href}
                className="inline-flex items-center justify-center rounded-lg border-2 border-brand-primary px-6 py-3 text-sm font-semibold text-brand-primary hover:bg-brand-primary hover:text-white transition-colors duration-200"
              >
                {fork.question}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
