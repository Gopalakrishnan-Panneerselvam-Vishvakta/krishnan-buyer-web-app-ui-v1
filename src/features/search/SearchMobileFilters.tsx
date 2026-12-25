'use client';

import { useEffect, useState } from 'react';
import type { SearchFilterModuleView } from '@/lib/bff/search/filter-types';
import type { SearchFacetView } from '@/lib/bff/search/types';
import { SearchAppliedFilters, SearchFacets } from './SearchFacets';
import { SearchFilterAppliedChips } from './SearchFilterAppliedChips';
import { SearchFilterModule } from './SearchFilterModule';
import { countActiveFilters } from './search-filter-param';
import type { SearchQueryState } from './search-url';

type SearchMobileFiltersProps = {
  filterModule?: SearchFilterModuleView | null;
  facets: SearchFacetView[];
  state: SearchQueryState;
  resolveHref?: (state: SearchQueryState) => string;
  clearHref?: string;
};

function activeFilterCount(
  state: SearchQueryState,
  filterModule?: SearchFilterModuleView | null,
): number {
  if (filterModule && filterModule.applied.length > 0) {
    return filterModule.applied.length;
  }
  return countActiveFilters(state);
}

export function SearchMobileFilters({
  filterModule,
  facets,
  state,
  resolveHref,
  clearHref,
}: SearchMobileFiltersProps) {
  const [open, setOpen] = useState(false);
  const hasModule =
    filterModule != null &&
    filterModule.sections.some((section) =>
      section.controls.some((control) => control.options.length > 0),
    );
  const hasLegacy = !hasModule && facets.length > 0;
  if (!hasModule && !hasLegacy) return null;

  const applied = activeFilterCount(state, filterModule);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <div className="lg:hidden">
        <button
          type="button"
          className="search-filter-drawer__trigger"
          onClick={() => setOpen(true)}
          aria-expanded={open}
        >
          Filters
          {applied > 0 ? (
            <span className="search-filter-drawer__badge" aria-label={`${applied} filters applied`}>
              {applied}
            </span>
          ) : null}
        </button>
      </div>

      {open ? (
        <div className="search-filter-drawer" role="dialog" aria-modal="true" aria-label="Search filters">
          <button
            type="button"
            className="search-filter-drawer__backdrop"
            aria-label="Close filters"
            onClick={() => setOpen(false)}
          />
          <div className="search-filter-drawer__panel">
            <div className="search-filter-drawer__header">
              <h2 className="search-filter-drawer__title">Filter results</h2>
              <button type="button" className="search-filter-drawer__close" onClick={() => setOpen(false)}>
                Done
              </button>
            </div>
            <div className="search-filter-drawer__chips">
              {hasModule && filterModule ? (
                <SearchFilterAppliedChips
                  applied={filterModule.applied}
                  state={state}
                  resolveHref={resolveHref}
                  clearHref={clearHref}
                />
              ) : (
                <SearchAppliedFilters facets={facets} state={state} />
              )}
            </div>
            <div className="search-filter-drawer__body">
              {hasModule && filterModule ? (
                <SearchFilterModule
                  module={filterModule}
                  state={state}
                  idPrefix="search-mobile-filter"
                  resolveHref={resolveHref}
                />
              ) : (
                <SearchFacets facets={facets} state={state} idPrefix="search-mobile-facet" />
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export { activeFilterCount as searchActiveFilterCount };
