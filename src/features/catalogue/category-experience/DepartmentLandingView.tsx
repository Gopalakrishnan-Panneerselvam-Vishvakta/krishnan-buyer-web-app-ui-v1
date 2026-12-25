import { CategoryChildChips } from '@/features/catalogue/components/CategoryChildChips';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { CategoryPageHeader } from './CategoryPageHeader';
import { CategorySectionRenderer } from './CategorySectionRenderer';
import type { CategoryPageResponse } from '@/lib/bff/catalogue/types';

type DepartmentLandingViewProps = {
  page: CategoryPageResponse;
};

export function DepartmentLandingView({ page }: DepartmentLandingViewProps) {
  const { breadcrumbs, category, sections, children, products } = page;
  const previewProducts = products.items.slice(0, 8);

  return (
    <div className="space-y-[var(--ce-section-gap)]">
      <CategoryPageHeader breadcrumbs={breadcrumbs} />
      <CategoryChildChips items={children} />
      <CategorySectionRenderer sections={sections} />
      {previewProducts.length > 0 ? (
        <section aria-labelledby="department-product-preview-heading" className="space-y-4">
          <div className="flex items-end justify-between gap-3">
            <h2
              id="department-product-preview-heading"
              className="text-xl font-bold tracking-tight text-slate-900"
            >
              Popular in {category.name}
            </h2>
            <a
              href={category.path}
              className="text-sm font-semibold text-[var(--brand-blue)] hover:underline"
            >
              View all
            </a>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {previewProducts.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
