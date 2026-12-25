'use client';

import { useRouter } from 'next/navigation';
import { PRICE_BAND_LABELS, type SearchFacetView } from '@/lib/bff/search/types';
import { buildSearchHref, toggleValue, type SearchQueryState } from './search-url';

type SearchFacetsProps = {
  facets: SearchFacetView[];
  state: SearchQueryState;
  idPrefix?: string;
};

function facetLabel(facet: SearchFacetView, value: string): string {
  if (facet.id === 'price') return PRICE_BAND_LABELS[value] ?? value;
  return value;
}

/** @deprecated Legacy facet panel — used only when BFF page response has no `filters` module (degraded). */
export function SearchFacets({ facets, state, idPrefix = 'search-facet' }: SearchFacetsProps) {
  const router = useRouter();
  const brands = state.brands ?? [];

  if (facets.length === 0) return null;

  function navigate(next: Partial<SearchQueryState>) {
    router.push(buildSearchHref({ ...state, page: 1, ...next }));
  }

  return (
    <div className="space-y-5">
      {facets.map((facet) => {
        if (facet.values.length === 0) return null;

        if (facet.id === 'brand') {
          return (
            <fieldset key={facet.id} className="space-y-2">
              <legend className="text-sm font-semibold text-slate-900">{facet.label}</legend>
              <ul className="space-y-1.5">
                {facet.values.map((value) => {
                  const checked = brands.includes(value.value);
                  const inputId = `${idPrefix}-brand-${value.value}`;
                  return (
                    <li key={value.value}>
                      <label htmlFor={inputId} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                        <input
                          id={inputId}
                          type="checkbox"
                          checked={checked}
                          onChange={() => navigate({ brands: toggleValue(brands, value.value) })}
                          className="h-4 w-4 rounded border-slate-300 text-[var(--brand-blue)]"
                        />
                        <span>{facetLabel(facet, value.value)}</span>
                        <span className="text-slate-400">({value.count})</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          );
        }

        if (facet.id === 'category') {
          return (
            <fieldset key={facet.id} className="space-y-2">
              <legend className="text-sm font-semibold text-slate-900">{facet.label}</legend>
              <ul className="space-y-1.5">
                {facet.values.map((value) => {
                  const checked = state.category === value.value;
                  const inputId = `${idPrefix}-category-${value.value}`;
                  return (
                    <li key={value.value}>
                      <label htmlFor={inputId} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                        <input
                          id={inputId}
                          type="checkbox"
                          checked={checked}
                          onChange={() => navigate({ category: checked ? undefined : value.value })}
                          className="h-4 w-4 rounded border-slate-300 text-[var(--brand-blue)]"
                        />
                        <span>{facetLabel(facet, value.value)}</span>
                        <span className="text-slate-400">({value.count})</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          );
        }

        if (facet.id === 'price') {
          return (
            <fieldset key={facet.id} className="space-y-2">
              <legend className="text-sm font-semibold text-slate-900">{facet.label}</legend>
              <ul className="space-y-1.5">
                {facet.values.map((value) => {
                  const checked = state.priceBand === value.value;
                  const inputId = `${idPrefix}-price-${value.value}`;
                  return (
                    <li key={value.value}>
                      <label htmlFor={inputId} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                        <input
                          id={inputId}
                          type="radio"
                          name={`${idPrefix}-price`}
                          checked={checked}
                          onChange={() => navigate({ priceBand: checked ? undefined : value.value })}
                          className="h-4 w-4 border-slate-300 text-[var(--brand-blue)]"
                        />
                        <span>{facetLabel(facet, value.value)}</span>
                        <span className="text-slate-400">({value.count})</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          );
        }

        const selected = state.facetFilters?.[facet.id] ?? [];
        return (
          <fieldset key={facet.id} className="space-y-2">
            <legend className="text-sm font-semibold text-slate-900">{facet.label}</legend>
            <ul className="space-y-1.5">
              {facet.values.map((value) => {
                const checked = selected.includes(value.value);
                const inputId = `${idPrefix}-${facet.id}-${value.value}`;
                return (
                  <li key={value.value}>
                    <label htmlFor={inputId} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                      <input
                        id={inputId}
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          const next = toggleValue(selected, value.value);
                          const nextFilters = { ...(state.facetFilters ?? {}) };
                          if (next.length === 0) delete nextFilters[facet.id];
                          else nextFilters[facet.id] = next;
                          navigate({
                            facetFilters:
                              Object.keys(nextFilters).length > 0 ? nextFilters : undefined,
                          });
                        }}
                        className="h-4 w-4 rounded border-slate-300 text-[var(--brand-blue)]"
                      />
                      <span>{facetLabel(facet, value.value)}</span>
                      <span className="text-slate-400">({value.count})</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        );
      })}
    </div>
  );
}

export function SearchAppliedFilters({ facets, state }: SearchFacetsProps) {
  const router = useRouter();
  const brands = state.brands ?? [];
  const chips: Array<{ key: string; label: string; onRemove: () => void }> = [];

  for (const value of brands) {
    chips.push({
      key: `brand-${value}`,
      label: value,
      onRemove: () => router.push(buildSearchHref({ ...state, page: 1, brands: toggleValue(brands, value) })),
    });
  }
  if (state.category) {
    const facet = facets.find((f) => f.id === 'category');
    const match = facet?.values.find((v) => v.value === state.category);
    chips.push({
      key: 'category',
      label: match?.value ?? state.category,
      onRemove: () => router.push(buildSearchHref({ ...state, page: 1, category: undefined })),
    });
  }
  if (state.categoryId) {
    chips.push({
      key: 'categoryId',
      label: state.categoryId.split('--').pop()?.replace(/-/g, ' ') ?? state.categoryId,
      onRemove: () => router.push(buildSearchHref({ ...state, page: 1, categoryId: undefined })),
    });
  }
  if (state.priceBand) {
    chips.push({
      key: 'price',
      label: PRICE_BAND_LABELS[state.priceBand] ?? state.priceBand,
      onRemove: () => router.push(buildSearchHref({ ...state, page: 1, priceBand: undefined })),
    });
  }
  if (state.facetFilters) {
    for (const [facetId, values] of Object.entries(state.facetFilters)) {
      for (const value of values) {
        chips.push({
          key: `${facetId}-${value}`,
          label: value,
          onRemove: () => {
            const nextValues = toggleValue(values, value);
            const nextFilters = { ...state.facetFilters };
            if (nextValues.length === 0) delete nextFilters[facetId];
            else nextFilters[facetId] = nextValues;
            router.push(
              buildSearchHref({
                ...state,
                page: 1,
                facetFilters: Object.keys(nextFilters).length > 0 ? nextFilters : undefined,
              }),
            );
          },
        });
      }
    }
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-700 transition hover:border-slate-300"
        >
          {chip.label}
          <span aria-hidden className="text-slate-400">
            ×
          </span>
        </button>
      ))}
      <button
        type="button"
        onClick={() => router.push(buildSearchHref({ q: state.q, sort: state.sort }))}
        className="text-sm font-semibold text-[var(--brand-link)] hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}
