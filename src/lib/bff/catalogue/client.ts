import 'server-only';

import { bffFetch } from '../http';
import { BFF_API_PREFIX } from '../contract';
import type {
  BrandPageQuery,
  BrandPageResponse,
  CategoryIndexResponse,
  CategoryPageQuery,
  CategoryPageResponse,
  CategoryDiscoveryPageQuery,
  CategoryDiscoveryPageResponse,
  CategoryPlpQuery,
  CategoryPlpResponse,
  CategoryTreeResponse,
  MomentTreeResponse,
  MomentPageResponse,
  OfferPageResponse,
  CategoryExperiencePageResponse,
  HomeResponse,
  NavigationCategoriesResponse,
  ProductPageResponse,
} from './types';

export async function getNavigationCategories(): Promise<NavigationCategoriesResponse> {
  return bffFetch<NavigationCategoriesResponse>(`${BFF_API_PREFIX}/navigation/categories`);
}

export async function getCategoryTree(): Promise<CategoryTreeResponse> {
  return bffFetch<CategoryTreeResponse>(`${BFF_API_PREFIX}/categories/tree`);
}

export async function getCategoryIndex(options?: {
  preview?: boolean;
}): Promise<CategoryIndexResponse> {
  const params = new URLSearchParams();
  if (options?.preview) params.set('preview', 'true');
  const query = params.toString();
  return bffFetch<CategoryIndexResponse>(
    `${BFF_API_PREFIX}/categories/index${query ? `?${query}` : ''}`,
  );
}

export async function getOfferTree(): Promise<CategoryTreeResponse> {
  return bffFetch<CategoryTreeResponse>(`${BFF_API_PREFIX}/offers/tree`);
}

export async function getMomentTree(): Promise<MomentTreeResponse> {
  return bffFetch<MomentTreeResponse>(`${BFF_API_PREFIX}/moments/tree`);
}

export async function getMomentPage(
  l1Code: string,
  l2Slug?: string,
): Promise<MomentPageResponse> {
  const base = `${BFF_API_PREFIX}/moments/pages/${encodeURIComponent(l1Code)}`;
  const path = l2Slug ? `${base}/${encodeURIComponent(l2Slug)}` : base;
  return bffFetch<MomentPageResponse>(path);
}

export async function getOfferPage(
  l1Code: string,
  l2Slug?: string,
): Promise<OfferPageResponse> {
  const base = `${BFF_API_PREFIX}/offers/pages/${encodeURIComponent(l1Code)}`;
  const path = l2Slug ? `${base}/${encodeURIComponent(l2Slug)}` : base;
  return bffFetch<OfferPageResponse>(path);
}

export async function getCategoryExperiencePage(
  l1Code: string,
  l2Slug?: string,
): Promise<CategoryExperiencePageResponse> {
  const base = `${BFF_API_PREFIX}/categories/experience/pages/${encodeURIComponent(l1Code)}`;
  const path = l2Slug ? `${base}/${encodeURIComponent(l2Slug)}` : base;
  return bffFetch<CategoryExperiencePageResponse>(path);
}

export async function getHomeFeed(): Promise<HomeResponse> {
  return bffFetch<HomeResponse>(`${BFF_API_PREFIX}/home`);
}

export async function getProductPage(slug: string): Promise<ProductPageResponse> {
  return bffFetch<ProductPageResponse>(
    `${BFF_API_PREFIX}/products/${encodeURIComponent(slug)}`,
  );
}

export async function getBrandPage(query: BrandPageQuery): Promise<BrandPageResponse> {
  const params = new URLSearchParams();
  if (query.page != null) params.set('page', String(query.page));
  if (query.pageSize != null) params.set('pageSize', String(query.pageSize));
  if (query.sort) params.set('sort', query.sort);
  const qs = params.toString();
  return bffFetch<BrandPageResponse>(
    `${BFF_API_PREFIX}/brands/${encodeURIComponent(query.slug)}${qs ? `?${qs}` : ''}`,
  );
}

export async function getCategoryPlp(query: CategoryPlpQuery): Promise<CategoryPlpResponse> {
  const params = new URLSearchParams();
  params.set('path', query.path);
  if (query.page != null) params.set('page', String(query.page));
  if (query.pageSize != null) params.set('pageSize', String(query.pageSize));
  if (query.sort) params.set('sort', query.sort);
  return bffFetch<CategoryPlpResponse>(`${BFF_API_PREFIX}/categories/plp?${params.toString()}`);
}

export async function getCategoryPage(query: CategoryPageQuery): Promise<CategoryPageResponse> {
  const params = new URLSearchParams();
  params.set('path', query.path);
  if (query.page != null) params.set('page', String(query.page));
  if (query.pageSize != null) params.set('pageSize', String(query.pageSize));
  if (query.sort) params.set('sort', query.sort);
  if (query.preview) params.set('preview', 'true');
  if (query.facets) {
    for (const [id, values] of Object.entries(query.facets)) {
      if (values.length > 0) {
        params.set(`f.${id}`, values.join(','));
      }
    }
  }
  return bffFetch<CategoryPageResponse>(`${BFF_API_PREFIX}/categories/page?${params.toString()}`);
}

/**
 * Composed category discovery page (filters + sponsored + organic + fallback rails).
 *
 * @see CATEGORY-PLP-DISCOVERY-PLAN.md
 */
export async function getCategoryDiscoveryPage(
  query: CategoryDiscoveryPageQuery,
): Promise<CategoryDiscoveryPageResponse> {
  const params = new URLSearchParams();
  params.set('path', query.path);
  if (query.page != null) params.set('page', String(query.page));
  if (query.pageSize != null) params.set('pageSize', String(query.pageSize));
  if (query.sort) params.set('sort', query.sort);
  if (query.preview) params.set('preview', 'true');
  if (query.facets) {
    for (const [id, values] of Object.entries(query.facets)) {
      if (values.length > 0) {
        params.set(`f.${id}`, values.join(','));
      }
    }
  }
  return bffFetch<CategoryDiscoveryPageResponse>(
    `${BFF_API_PREFIX}/categories/discovery-page?${params.toString()}`,
  );
}
