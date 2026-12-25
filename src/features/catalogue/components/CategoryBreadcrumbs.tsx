import Link from 'next/link';
import type { PlpCategoryView } from '@/lib/bff/catalogue/types';

type CategoryBreadcrumbsProps = {
  items: PlpCategoryView[];
};

export function CategoryBreadcrumbs({ items }: CategoryBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/categories" className="font-medium text-[var(--brand-link)] hover:underline">
            Categories
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.id} className="flex items-center gap-1.5">
              <span aria-hidden className="text-slate-300">
                /
              </span>
              {isLast ? (
                <span className="font-semibold text-slate-900" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="font-medium text-[var(--brand-link)] hover:underline">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
