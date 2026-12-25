import Link from 'next/link';
import type { PlpCategoryView } from '@/lib/bff/catalogue/types';

type ProductBreadcrumbsProps = {
  items: PlpCategoryView[];
  productTitle: string;
};

/** Category trail with the product title as the current page. */
export function ProductBreadcrumbs({ items, productTitle }: ProductBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/categories" className="font-medium text-[var(--brand-link)] hover:underline">
            Categories
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-1.5">
            <span aria-hidden className="text-slate-300">
              /
            </span>
            <Link href={item.path} className="font-medium text-[var(--brand-link)] hover:underline">
              {item.name}
            </Link>
          </li>
        ))}
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="text-slate-300">
            /
          </span>
          <span className="line-clamp-1 font-semibold text-slate-900" aria-current="page">
            {productTitle}
          </span>
        </li>
      </ol>
    </nav>
  );
}
