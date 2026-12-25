import type { AppliedFacetView } from '@/lib/bff/catalogue/types';

export type CategoryQueryState = {
  page?: number;
  sort?: string;
  facets?: Record<string, string[]>;
};

export function parseFacetSearchParams(
  searchParams: Record<string, string | string[] | undefined>,
): Record<string, string[]> {
  const facets: Record<string, string[]> = {};
  for (const [key, raw] of Object.entries(searchParams)) {
    if (!key.startsWith('f.') || raw == null) continue;
    const text = Array.isArray(raw) ? raw.join(',') : raw;
    const values = text
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean);
    if (values.length > 0) {
      facets[key.slice(2)] = values;
    }
  }
  return facets;
}

export function appliedFacetsToRecord(applied: AppliedFacetView[]): Record<string, string[]> {
  const facets: Record<string, string[]> = {};
  for (const item of applied) {
    if (!facets[item.id]) facets[item.id] = [];
    facets[item.id].push(item.value);
  }
  return facets;
}

export function buildCategoryQueryString(state: CategoryQueryState): string {
  const params = new URLSearchParams();
  if (state.page != null && state.page > 1) {
    params.set('page', String(state.page));
  }
  if (state.sort) {
    params.set('sort', state.sort);
  }
  if (state.facets) {
    for (const [id, values] of Object.entries(state.facets)) {
      if (values.length > 0) {
        params.set(`f.${id}`, values.join(','));
      }
    }
  }
  return params.toString();
}

export function buildCategoryHref(path: string, state: CategoryQueryState): string {
  const qs = buildCategoryQueryString(state);
  return qs ? `${path}?${qs}` : path;
}

export function toggleFacetValue(
  facets: Record<string, string[]>,
  facetId: string,
  value: string,
): Record<string, string[]> {
  const next = { ...facets };
  const current = next[facetId] ?? [];
  if (current.includes(value)) {
    const filtered = current.filter((v) => v !== value);
    if (filtered.length === 0) {
      delete next[facetId];
    } else {
      next[facetId] = filtered;
    }
  } else {
    next[facetId] = [...current, value];
  }
  return next;
}

export function removeFacetValue(
  facets: Record<string, string[]>,
  facetId: string,
  value: string,
): Record<string, string[]> {
  const next = { ...facets };
  const filtered = (next[facetId] ?? []).filter((v) => v !== value);
  if (filtered.length === 0) {
    delete next[facetId];
  } else {
    next[facetId] = filtered;
  }
  return next;
}

export function categorySearchHref(categoryCode: string): string {
  return `/search?categoryId=${encodeURIComponent(categoryCode)}`;
}
