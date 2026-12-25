import type { CategoryQueryState } from './category-url';
import type { SearchQueryState } from '@/features/search/search-url';

/** Map category PLP URL state to search filter module param state (same f.* / brand / price keys). */
export function categoryQueryToSearchFilterState(
  categoryCode: string,
  state: CategoryQueryState,
): SearchQueryState {
  const facets = state.facets ?? {};
  const facetFilters: Record<string, string[]> = {};
  for (const [id, values] of Object.entries(facets)) {
    if (id === 'brand' || id === 'price') continue;
    if (values.length > 0) facetFilters[id] = values;
  }

  return {
    q: '',
    page: state.page,
    sort: state.sort,
    categoryId: categoryCode,
    brands: facets.brand,
    priceBand: facets.price?.[0],
    facetFilters: Object.keys(facetFilters).length > 0 ? facetFilters : undefined,
  };
}

export function searchFilterStateToCategoryQuery(state: SearchQueryState): CategoryQueryState {
  const facets: Record<string, string[]> = { ...(state.facetFilters ?? {}) };
  if (state.brands && state.brands.length > 0) {
    facets.brand = state.brands;
  }
  if (state.priceBand) {
    facets.price = [state.priceBand];
  }
  return {
    page: state.page,
    sort: state.sort,
    facets: Object.keys(facets).length > 0 ? facets : undefined,
  };
}
