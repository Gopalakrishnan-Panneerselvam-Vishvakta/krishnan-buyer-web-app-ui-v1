import type { SearchQuery, SearchQueryResponse, SearchSuggestResponse } from './types';

export type SearchSuggestOptions = {
  categoryId?: string;
  category?: string;
};

/**
 * Browser-side typeahead suggestions. Calls the same-origin `/bff/v1` route
 * (proxied to the BFF via Next rewrites) — see ADR 0002.
 */
export async function fetchSearchSuggestions(
  q: string,
  signalOrOptions?: AbortSignal | SearchSuggestOptions,
  maybeSignal?: AbortSignal,
): Promise<SearchSuggestResponse> {
  const options =
    signalOrOptions instanceof AbortSignal || signalOrOptions == null
      ? undefined
      : signalOrOptions;
  const signal =
    signalOrOptions instanceof AbortSignal ? signalOrOptions : maybeSignal;

  const params = new URLSearchParams({ q });
  if (options?.categoryId?.trim()) params.set('categoryId', options.categoryId.trim());
  if (options?.category?.trim()) params.set('category', options.category.trim());

  const response = await fetch(`/bff/v1/search/suggest?${params.toString()}`, {
    credentials: 'include',
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!response.ok) {
    throw new Error(`Search suggest failed with status ${response.status}`);
  }
  return (await response.json()) as SearchSuggestResponse;
}

/** Browser-side product search for cart discovery rails. */
export async function fetchSearchProducts(
  query: Pick<SearchQuery, 'q' | 'page' | 'pageSize' | 'brand'>,
  signal?: AbortSignal,
): Promise<SearchQueryResponse> {
  const params = new URLSearchParams();
  params.set('q', query.q ?? '');
  if (query.page != null) params.set('page', String(query.page));
  if (query.pageSize != null) params.set('pageSize', String(query.pageSize));
  if (query.brand) params.set('brand', query.brand);
  const response = await fetch(`/bff/v1/search?${params.toString()}`, {
    credentials: 'include',
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!response.ok) {
    throw new Error(`Search failed with status ${response.status}`);
  }
  return (await response.json()) as SearchQueryResponse;
}
