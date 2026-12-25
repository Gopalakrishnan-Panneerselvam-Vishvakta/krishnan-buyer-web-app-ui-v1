import Link from 'next/link';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { CategoryChildChips } from '@/features/catalogue/components/CategoryChildChips';
import type { CategoryFallbackRailView } from '@/lib/bff/catalogue/types';

type CategoryFallbackRailsProps = {
  rails: CategoryFallbackRailView[];
};

export function CategoryFallbackRails({ rails }: CategoryFallbackRailsProps) {
  if (rails.length === 0) return null;

  return (
    <div className="mt-8 space-y-8">
      {rails.map((rail) => (
        <section key={rail.id} aria-labelledby={`fallback-rail-${rail.id}`} className="space-y-3">
          <div>
            <h2 id={`fallback-rail-${rail.id}`} className="text-lg font-bold text-slate-900">
              {rail.title}
            </h2>
            {rail.subtitle ? <p className="mt-1 text-sm text-slate-600">{rail.subtitle}</p> : null}
          </div>

          {rail.categories && rail.categories.length > 0 ? (
            <CategoryChildChips items={rail.categories} />
          ) : null}

          {rail.products && rail.products.length > 0 ? (
            <ul className="search-results__product-grid grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {rail.products.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          ) : null}

          {rail.searchHref ? (
            <Link
              href={rail.searchHref}
              className="inline-flex text-sm font-semibold text-[var(--brand-blue)] hover:underline"
            >
              Search this category
            </Link>
          ) : null}
        </section>
      ))}
    </div>
  );
}
