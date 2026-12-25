import 'server-only';

import { BFF_API_PREFIX } from '../contract';
import { bffFetch } from '../http';
import type {
  HelpArticleDetailResponse,
  HelpArticlesResponse,
  HelpCategoriesResponse,
  HelpCategoryDetailResponse,
  PolicyResponse,
} from './types';

export async function getHelpCategories(): Promise<HelpCategoriesResponse> {
  return bffFetch<HelpCategoriesResponse>(`${BFF_API_PREFIX}/help/categories`);
}

export async function getFeaturedHelpArticles(): Promise<HelpArticlesResponse> {
  return bffFetch<HelpArticlesResponse>(`${BFF_API_PREFIX}/help/featured`);
}

export async function searchHelpArticles(q: string): Promise<HelpArticlesResponse> {
  const query = q.trim() ? `?q=${encodeURIComponent(q.trim())}` : '';
  return bffFetch<HelpArticlesResponse>(`${BFF_API_PREFIX}/help/articles${query}`);
}

export async function getHelpCategory(slug: string): Promise<HelpCategoryDetailResponse> {
  return bffFetch<HelpCategoryDetailResponse>(
    `${BFF_API_PREFIX}/help/categories/${encodeURIComponent(slug)}`,
  );
}

export async function getHelpArticle(slug: string): Promise<HelpArticleDetailResponse> {
  return bffFetch<HelpArticleDetailResponse>(
    `${BFF_API_PREFIX}/help/articles/${encodeURIComponent(slug)}`,
  );
}

export async function getPolicy(slug: string): Promise<PolicyResponse> {
  return bffFetch<PolicyResponse>(`${BFF_API_PREFIX}/content/policies/${encodeURIComponent(slug)}`);
}
