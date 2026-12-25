import Link from 'next/link';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import type { ProductInterestCategoryView } from '@/lib/bff/catalogue/types';

type InterestedCategoriesProps = {
  items: ProductInterestCategoryView[];
  title?: string;
  subtitle?: string;
};

/**
 * Related collections band: full product cards (rating, deal, price, delivery)
 * plus collection jump links.
 */
export function InterestedCategories({
  items,
  title = 'Browse these collections',
  subtitle,
}: InterestedCategoriesProps) {
  if (items.length === 0) return null;

  const products = (() => {
    const seen = new Set<string>();
    const list = [];
    for (const collection of items) {
      for (const product of collection.products ?? []) {
        if (seen.has(product.id)) continue;
        seen.add(product.id);
        list.push(product);
      }
    }
    return list;
  })();

  if (products.length === 0) return null;

  return (
    <section aria-labelledby="pdp-related-categories-title" className="space-y-4">
      <div>
        <h2
          id="pdp-related-categories-title"
          className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
        >
          {title}
        </h2>
        {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
      </div>

      <ScrollCarousel ariaLabel={title}>
        {products.map((product) => (
          <div key={product.id} className="w-48 shrink-0 sm:w-56" role="listitem">
            <ProductCard product={product} />
          </div>
        ))}
      </ScrollCarousel>

      <ul className="flex flex-wrap gap-2" aria-label="Related collections">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.path}
              className="inline-flex items-center rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/80 transition hover:text-[var(--brand-blue)] hover:ring-[var(--brand-blue)]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
            >
              {item.name}
              <span aria-hidden className="ml-1">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
