import Link from 'next/link';
import { DependencyErrorState } from '@/components/common/DependencyErrorState';
import { ProductHitGrid } from '@/features/marketplace/ProductHitGrid';
import type { SearchPageResponse } from '@/lib/bff/search/types';
import { isSearchSponsoredZoneEnabled } from '@/config/search-features';
import { SearchFacets, SearchAppliedFilters } from './SearchFacets';
import { SearchFilterAppliedChips } from './SearchFilterAppliedChips';
import { SearchFilterModule } from './SearchFilterModule';
import { SearchDegradedBanner } from './SearchDegradedBanner';
import { SearchMobileFilters } from './SearchMobileFilters';
import { SearchSponsoredZone } from './SearchSponsoredZone';
import { SearchToolbar } from './SearchToolbar';
import { buildSearchHref, type SearchQueryState } from './search-url';

type SearchResultsViewProps = {
  pageResult: SearchPageResponse | null;
  state: SearchQueryState;
  error?: boolean;
};

export function SearchResultsView({ pageResult, state, error = false }: SearchResultsViewProps) {
  const hasQuery = state.q.trim().length > 0;
  const result = pageResult?.organic ?? null;
  const sponsoredEnabled =
    isSearchSponsoredZoneEnabled() && (pageResult?.meta?.features?.sponsoredZone ?? true);
  const sponsored = sponsoredEnabled ? (pageResult?.sponsored ?? null) : null;
  const intent = pageResult?.intent;
  const degraded = pageResult?.meta?.degraded === true;
  const filterModule = pageResult?.filters ?? null;
  const hasFilterModule =
    filterModule != null &&
    filterModule.sections.some((section) =>
      section.controls.some((control) => control.options.length > 0),
    );
  const hasFacets = (result?.facets.length ?? 0) > 0;
  const showLegacyFacets = !hasFilterModule && hasFacets;
  const showFilters = hasFilterModule || showLegacyFacets;

  if (error || !result) {
    return (
      <div className="search-results search-results--error">
        <DependencyErrorState
          title="Search isn't responding right now"
          detail="Our search service is temporarily unavailable. Please try again in a moment."
          retryHref={buildSearchHref(state)}
        />
      </div>
    );
  }

  return (
    <div className="search-results">
      <div className="search-results__layout">
        {showFilters ? (
          <aside className="search-results__filters" aria-label="Filter search results">
            <h2 className="search-results__filters-title">Filter by</h2>
            {hasFilterModule && filterModule ? (
              <SearchFilterModule module={filterModule} state={state} />
            ) : (
              <SearchFacets facets={result.facets} state={state} />
            )}
          </aside>
        ) : null}

        <div className="search-results__main">
          <div className="search-results__intro">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <h1 className="text-sm text-slate-600">
                {hasQuery ? (
                  <>
                    Results for{' '}
                    <span className="font-semibold text-slate-900">&ldquo;{result.query}&rdquo;</span>
                  </>
                ) : (
                  'Browse products'
                )}
              </h1>
              {intent?.displayCategory ? (
                <>
                  <span className="text-xs text-slate-400" aria-hidden>
                    ·
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                    {intent.displayCategory}
                  </span>
                </>
              ) : null}
              <span className="text-xs text-slate-400" aria-hidden>
                ·
              </span>
              <p className="text-xs text-slate-500" aria-live="polite" aria-atomic="true">
                {result.total === 0
                  ? hasQuery
                    ? 'No matches — try a broader word, a brand, or a room.'
                    : 'Type a product, brand, or room above to start exploring.'
                  : `${result.total} product${result.total === 1 ? '' : 's'}`}
              </p>
            </div>

            {showFilters ? (
              <div className="mt-3 lg:hidden">
                <SearchMobileFilters
                  filterModule={filterModule}
                  facets={result.facets}
                  state={state}
                />
              </div>
            ) : null}
          </div>

          {degraded ? (
            <div className="search-results__intro mt-4">
              <SearchDegradedBanner reason={pageResult?.meta?.degradedReason} />
            </div>
          ) : null}

          {sponsored ? (
            <div className="search-results__intro mt-4">
              <SearchSponsoredZone zone={sponsored} experiment={pageResult?.experiments} />
            </div>
          ) : null}

          {showFilters ? (
            <div className="search-results__intro mt-4 hidden lg:block">
              {hasFilterModule && filterModule ? (
                <SearchFilterAppliedChips applied={filterModule.applied} state={state} />
              ) : (
                <SearchAppliedFilters facets={result.facets} state={state} />
              )}
            </div>
          ) : null}

          <div className="search-results__intro mt-5 space-y-4">
            <SearchToolbar state={state} total={result.total} pageSize={result.pageSize} />

            {result.items.length > 0 ? (
              <ProductHitGrid
                items={result.items}
                gridClassName="search-results__product-grid"
                emptyTitle="Nothing to show yet"
                emptyDetail={`Try "sofa", "lamp", or a brand name from the catalogue.`}
              />
            ) : (
              <div className="mt-4 rounded-2xl bg-white px-6 py-12 text-center shadow-sm ring-1 ring-slate-200">
                <p className="text-base font-semibold text-slate-900">Nothing to show yet</p>
                <p className="mt-2 text-sm text-slate-600">
                  Try &ldquo;sofa&rdquo;, &ldquo;lamp&rdquo;, or a brand name from the catalogue, or clear
                  a filter above.
                </p>
                <Link
                  href="/categories"
                  className="mt-5 inline-flex rounded-lg bg-[var(--brand-blue)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
                >
                  Browse categories
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
