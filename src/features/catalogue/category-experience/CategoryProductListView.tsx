'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { CategoryChildChips } from '@/features/catalogue/components/CategoryChildChips';
import { CategoryPlpControls } from '@/features/catalogue/components/CategoryPlpControls';
import { trackCategoryEvent } from './analytics';
import {
  CategoryAppliedFilters,
  CategoryFacetDrawer,
  CategoryFacetPanel,
  CategoryFacetToolbar,
} from './CategoryFacetControls';
import type { CategoryPageResponse } from '@/lib/bff/catalogue/types';
import { appliedFacetsToRecord } from './category-url';

type CategoryProductListViewProps = {
  page: CategoryPageResponse;
  /** Breadcrumbs — rendered in the product column (matches grid width). */
  headerSlot?: ReactNode;
  /** Merchandising footer — spans filter + product columns. */
  footerSlot?: ReactNode;
};

export function CategoryProductListView({ page, headerSlot, footerSlot }: CategoryProductListViewProps) {
  const { category, children, products, facets, appliedFacets, sortOptions } = page;
  const [drawerOpen, setDrawerOpen] = useState(false);
  const facetState = appliedFacetsToRecord(appliedFacets);

  useEffect(() => {
    if (products.total === 0) {
      trackCategoryEvent({
        name: 'category_zero_results',
        categoryPath: category.path,
        appliedFacetCount: appliedFacets.length,
      });
    }
  }, [appliedFacets.length, category.path, products.total]);

  return (
    <div className="space-y-5">
      <CategoryChildChips items={children} />

      <div className="search-results">
        <div className="search-results__layout">
          <aside className="search-results__filters" aria-label="Filter category products">
            <h2 className="search-results__filters-title">Filter by</h2>
            <CategoryFacetPanel
              path={category.path}
              facets={facets}
              appliedFacets={appliedFacets}
              sort={products.sort}
              page={products.page}
            />
          </aside>

          <div className="search-results__main space-y-4">
            {headerSlot}

            <CategoryAppliedFilters
              path={category.path}
              facets={facets}
              appliedFacets={appliedFacets}
              sort={products.sort}
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <CategoryFacetToolbar
                path={category.path}
                facets={facets}
                appliedFacets={appliedFacets}
                sort={products.sort}
                page={products.page}
                onOpenDrawer={() => setDrawerOpen(true)}
              />
              <CategoryPlpControls
                path={category.path}
                page={products.page}
                pageSize={products.pageSize}
                total={products.total}
                sort={products.sort}
                sortOptions={sortOptions}
                facets={facetState}
              />
            </div>

            {products.items.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
                <p className="text-base font-semibold text-slate-900">No products match your filters</p>
                <p className="mt-2 text-sm text-slate-500">Try clearing filters or browsing subcategories.</p>
              </div>
            ) : (
              <ul className="search-results__product-grid grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                {products.items.map((product) => (
                  <li key={product.id}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {footerSlot ? (
          <div className="category-merch-footer-band category-merch-footer-band--search-aligned">
            {footerSlot}
          </div>
        ) : null}
      </div>

      <CategoryFacetDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        path={category.path}
        facets={facets}
        appliedFacets={appliedFacets}
        sort={products.sort}
        page={products.page}
      />
    </div>
  );
}
