import 'server-only';

import { bffFetch } from '../http';
import { BFF_API_PREFIX } from '../contract';
import type { SearchPageResponse, SearchQuery, SearchQueryResponse } from './types';

export async function searchProducts(query: SearchQuery): Promise<SearchQueryResponse> {
  const params = new URLSearchParams();
  params.set('q', query.q ?? '');
  if (query.page != null) params.set('page', String(query.page));
  if (query.pageSize != null) params.set('pageSize', String(query.pageSize));
  if (query.categoryId) params.set('categoryId', query.categoryId);
  if (query.category) params.set('category', query.category);
  if (query.brand) params.set('brand', query.brand);
  if (query.brands && query.brands.length > 0) {
    for (const brand of query.brands) params.append('brands', brand);
  }
  if (query.sellerSlug) params.set('sellerSlug', query.sellerSlug);
  if (query.dealId) params.set('dealId', query.dealId);
  if (query.sort) params.set('sort', query.sort);
  if (query.minPrice != null) params.set('minPrice', String(query.minPrice));
  if (query.maxPrice != null) params.set('maxPrice', String(query.maxPrice));
  return bffFetch<SearchQueryResponse>(`${BFF_API_PREFIX}/search?${params.toString()}`);
}

/** Composed search experience: intent, sponsored zone, profile-driven facets, organic hits. */
export async function searchPage(
  rawParams: Record<string, string | string[] | undefined>,
): Promise<SearchPageResponse> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(rawParams)) {
    if (value == null) continue;
    if (Array.isArray(value)) {
      for (const entry of value) {
        if (entry) params.append(key, entry);
      }
    } else if (value) {
      params.set(key, value);
    }
  }
  return bffFetch<SearchPageResponse>(`${BFF_API_PREFIX}/search/page?${params.toString()}`);
}
