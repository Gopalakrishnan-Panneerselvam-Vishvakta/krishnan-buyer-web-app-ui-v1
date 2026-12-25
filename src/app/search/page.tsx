import type { Metadata } from 'next';
import { SearchResultsView } from '@/features/search/SearchResultsView';
import { searchPage } from '@/lib/bff/search/client';
import type { SearchPageResponse } from '@/lib/bff/search/types';
import type { SearchQueryState } from '@/features/search/search-url';
import { buildPageMetadata } from '@/lib/seo/metadata';

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstString(value: string | string[] | undefined): string | undefined {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value[0];
  return undefined;
}

function parsePage(value: string | undefined): number {
  const n = Number.parseInt(value ?? '1', 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function parseBrands(value: string | undefined): string[] {
  if (!value?.trim()) return [];
  return value
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);
}

function parseFacetFilters(
  searchParams: Record<string, string | string[] | undefined>,
): Record<string, string[]> | undefined {
  const filters: Record<string, string[]> = {};
  for (const [key, raw] of Object.entries(searchParams)) {
    if (!key.startsWith('f.')) continue;
    const facetId = key.slice(2);
    const value = firstString(raw);
    if (!facetId || !value) continue;
    const values = value
      .split(',')
      .map((entry) => entry.trim())
      .filter(Boolean);
    if (values.length > 0) filters[facetId] = values;
  }
  return Object.keys(filters).length > 0 ? filters : undefined;
}

function buildQueryState(searchParams: Record<string, string | string[] | undefined>): SearchQueryState {
  return {
    q: (firstString(searchParams.q) ?? '').trim(),
    page: parsePage(firstString(searchParams.page)),
    sort: firstString(searchParams.sort) ?? 'relevance',
    brands: parseBrands(firstString(searchParams.brand)),
    category: firstString(searchParams.category)?.trim() || undefined,
    categoryId: firstString(searchParams.categoryId)?.trim() || undefined,
    priceBand: firstString(searchParams.price)?.trim() || undefined,
    ab: firstString(searchParams.ab)?.trim() || undefined,
    shopper: firstString(searchParams.shopper)?.trim() || undefined,
    facetFilters: parseFacetFilters(searchParams),
  };
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const q = (firstString(params.q) ?? '').trim();
  return buildPageMetadata({
    title: q ? `Search results for “${q}”` : 'Search',
    description: q
      ? `Browse Eythal products matching “${q}”.`
      : 'Search products across Eythal.',
    path: q ? `/search?q=${encodeURIComponent(q)}` : '/search',
    noIndex: true,
  });
}

export default async function SearchPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const state = buildQueryState(params);

  let pageResult: SearchPageResponse | null = null;
  let error = false;
  try {
    pageResult = await searchPage(params);
  } catch {
    error = true;
  }

  return <SearchResultsView pageResult={pageResult} state={state} error={error} />;
}
