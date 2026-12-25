'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { CategoryPlpControls } from '@/features/catalogue/components/CategoryPlpControls';
import { isSearchSponsoredZoneEnabled } from '@/config/search-features';
import { SearchDegradedBanner } from '@/features/search/SearchDegradedBanner';
import { SearchFilterAppliedChips } from '@/features/search/SearchFilterAppliedChips';
import { SearchFilterModule } from '@/features/search/SearchFilterModule';
import { SearchMobileFilters } from '@/features/search/SearchMobileFilters';
import { SearchSponsoredZone } from '@/features/search/SearchSponsoredZone';
import {
  CategoryAppliedFilters,
  CategoryFacetDrawer,
  CategoryFacetPanel,
  CategoryFacetToolbar,
} from './CategoryFacetControls';
import { CategoryDiscoveryEmptyWell } from './CategoryDiscoveryEmptyWell';
import { CategoryFallbackRails } from './CategoryFallbackRails';
import {
  categoryQueryToSearchFilterState,
  searchFilterStateToCategoryQuery,
} from './category-discovery-filter-state';
import {
  appliedFacetsToRecord,
  buildCategoryHref,
  type CategoryQueryState,
} from './category-url';
import { trackCategoryEvent } from './analytics';
import { categoryDiscoveryShowsFilters, filterModuleHasControls } from './category-discovery-layout';
import type { CategoryDiscoveryPageResponse } from '@/lib/bff/catalogue/types';

type CategoryDiscoveryShellProps = {
  page: CategoryDiscoveryPageResponse;
  queryState: CategoryQueryState;
  /** Breadcrumbs, child chips, guided rails — aligned with the product column. */
  topSlot?: ReactNode;
  /** Merchandising sections below the grid — full width above site footer. */
  footerSlot?: ReactNode;
};

export function CategoryDiscoveryShell({
  page,
  queryState,
  topSlot,
  footerSlot,
}: CategoryDiscoveryShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { context, organic, meta } = page;
  const path = context.category.path;
  const categoryCode = context.category.code;
  const filterSearchState = categoryQueryToSearchFilterState(categoryCode, queryState);

  const resolveFilterHref = (next: typeof filterSearchState) =>
    buildCategoryHref(path, searchFilterStateToCategoryQuery(next));
  const clearHref = buildCategoryHref(path, { sort: queryState.sort });

  const hasFilterModule = meta.features.filterModule && filterModuleHasControls(page);
  const legacyFacets = organic.legacyFacets ?? [];
  const legacyApplied = organic.legacyAppliedFacets ?? [];
  const showLegacyFacets = !hasFilterModule && legacyFacets.length > 0;
  const showFilters = categoryDiscoveryShowsFilters(page);

  const sponsoredEnabled =
    meta.features.sponsoredZone &&
    isSearchSponsoredZoneEnabled() &&
    page.sponsored != null;
  const sponsored = sponsoredEnabled ? page.sponsored : null;

  const facetState = appliedFacetsToRecord(legacyApplied);

  useEffect(() => {
    if (organic.total === 0) {
      trackCategoryEvent({
        name: 'category_zero_results',
        categoryPath: path,
        appliedFacetCount: legacyApplied.length,
        emptyReason: meta.emptyReason,
      });
    }
  }, [legacyApplied.length, meta.emptyReason, organic.total, path]);

  return (
    <>
      <div className="search-results">
        <div className="search-results__layout">
        {showFilters ? (
          <aside className="search-results__filters" aria-label="Filter category products">
            <h2 className="search-results__filters-title">Filter by</h2>
            {hasFilterModule && page.filters ? (
              <SearchFilterModule
                module={page.filters}
                state={filterSearchState}
                idPrefix="category-filter"
                resolveHref={resolveFilterHref}
              />
            ) : (
              <CategoryFacetPanel
                path={path}
                facets={legacyFacets}
                appliedFacets={legacyApplied}
                sort={organic.sort}
                page={organic.page}
              />
            )}
          </aside>
        ) : null}

        <div className="search-results__main">
          {topSlot ? <div className="search-results__intro space-y-4">{topSlot}</div> : null}

          {meta.degraded ? (
            <div className="search-results__intro">
              <SearchDegradedBanner reason={meta.degradedReason} />
            </div>
          ) : null}

          {sponsored ? (
            <div className="search-results__intro">
              <SearchSponsoredZone zone={sponsored} />
            </div>
          ) : null}

          {showFilters ? (
            <>
              <div className="search-results__intro mt-3 lg:hidden">
                {hasFilterModule ? (
                  <SearchMobileFilters
                    filterModule={page.filters}
                    facets={[]}
                    state={filterSearchState}
                    resolveHref={resolveFilterHref}
                    clearHref={clearHref}
                  />
                ) : showLegacyFacets ? (
                  <CategoryFacetToolbar
                    path={path}
                    facets={legacyFacets}
                    appliedFacets={legacyApplied}
                    sort={organic.sort}
                    page={organic.page}
                    onOpenDrawer={() => setDrawerOpen(true)}
                  />
                ) : null}
              </div>
              <div className="search-results__intro mt-4 hidden lg:block">
                {hasFilterModule && page.filters ? (
                  <SearchFilterAppliedChips
                    applied={page.filters.applied}
                    state={filterSearchState}
                    resolveHref={resolveFilterHref}
                    clearHref={clearHref}
                  />
                ) : (
                  <CategoryAppliedFilters
                    path={path}
                    facets={legacyFacets}
                    appliedFacets={legacyApplied}
                    sort={organic.sort}
                  />
                )}
              </div>
            </>
          ) : null}

          <div className="search-results__intro mt-5 space-y-4">
            <CategoryPlpControls
              path={path}
              page={organic.page}
              pageSize={organic.pageSize}
              total={organic.total}
              sort={organic.sort}
              sortOptions={organic.sortOptions}
              facets={facetState}
              hidePagination={organic.total === 0}
            />

            {organic.items.length > 0 ? (
              <ul className="search-results__product-grid grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                {organic.items.map((product) => (
                  <li key={product.id}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
            ) : (
              <CategoryDiscoveryEmptyWell
                page={page}
                clearHref={clearHref}
                filterSearchState={filterSearchState}
                resolveFilterHref={resolveFilterHref}
              />
            )}

            {organic.total === 0 && meta.features.fallbackRails ? (
              <CategoryFallbackRails rails={page.fallbackRails} />
            ) : null}
          </div>
        </div>
      </div>

      {footerSlot ? (
        <div className="category-merch-footer-band category-merch-footer-band--search-aligned">
          {footerSlot}
        </div>
      ) : null}
      </div>

      {showLegacyFacets ? (
        <CategoryFacetDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          path={path}
          facets={legacyFacets}
          appliedFacets={legacyApplied}
          sort={organic.sort}
          page={organic.page}
        />
      ) : null}
    </>
  );
}
