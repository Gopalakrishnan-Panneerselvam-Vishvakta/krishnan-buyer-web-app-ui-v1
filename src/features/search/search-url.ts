export type SearchQueryState = {
  q: string;
  page?: number;
  sort?: string;
  brands?: string[];
  category?: string;
  categoryId?: string;
  priceBand?: string;
  facetFilters?: Record<string, string[]>;
  ab?: string;
  shopper?: string;
};

export function buildSearchHref(state: SearchQueryState): string {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.sort && state.sort !== 'relevance') params.set('sort', state.sort);
  if (state.page && state.page > 1) params.set('page', String(state.page));
  if (state.brands && state.brands.length > 0) params.set('brand', state.brands.join(','));
  if (state.category) params.set('category', state.category);
  if (state.categoryId) params.set('categoryId', state.categoryId);
  if (state.ab) params.set('ab', state.ab);
  if (state.shopper) params.set('shopper', state.shopper);
  if (state.priceBand) params.set('price', state.priceBand);
  if (state.facetFilters) {
    for (const [facetId, values] of Object.entries(state.facetFilters)) {
      if (values.length > 0) params.set(`f.${facetId}`, values.join(','));
    }
  }
  const qs = params.toString();
  return qs ? `/search?${qs}` : '/search';
}

export function toggleValue(values: string[], value: string): string[] {
  return values.includes(value) ? values.filter((v) => v !== value) : [...values, value];
}
