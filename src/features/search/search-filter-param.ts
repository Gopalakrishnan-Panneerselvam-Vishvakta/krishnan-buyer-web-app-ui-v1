import type { SearchAppliedFilterChipView, SearchFilterControlView } from '@/lib/bff/search/filter-types';
import type { SearchQueryState } from './search-url';

function readParamValues(state: SearchQueryState, paramKey: string): string[] {
  switch (paramKey) {
    case 'brand':
      return state.brands ?? [];
    case 'category':
      return state.category ? [state.category] : [];
    case 'categoryId':
      return state.categoryId ? [state.categoryId] : [];
    case 'price':
      return state.priceBand ? [state.priceBand] : [];
    default:
      if (paramKey.startsWith('f.')) {
        const facetId = paramKey.slice(2);
        return state.facetFilters?.[facetId] ?? [];
      }
      return [];
  }
}

function writeParamValues(state: SearchQueryState, paramKey: string, values: string[]): SearchQueryState {
  const next: SearchQueryState = { ...state, page: 1 };

  switch (paramKey) {
    case 'brand':
      next.brands = values.length > 0 ? values : undefined;
      return next;
    case 'category':
      next.category = values[0];
      if (!next.category) next.category = undefined;
      return next;
    case 'categoryId':
      next.categoryId = values[0];
      if (!next.categoryId) next.categoryId = undefined;
      return next;
    case 'price':
      next.priceBand = values[0];
      if (!next.priceBand) next.priceBand = undefined;
      return next;
    default:
      if (paramKey.startsWith('f.')) {
        const facetId = paramKey.slice(2);
        const facetFilters = { ...(state.facetFilters ?? {}) };
        if (values.length === 0) delete facetFilters[facetId];
        else facetFilters[facetId] = values;
        next.facetFilters = Object.keys(facetFilters).length > 0 ? facetFilters : undefined;
      }
      return next;
  }
}

function isSingleSelectControl(control: Pick<SearchFilterControlView, 'controlType' | 'multi'>): boolean {
  return (
    control.controlType === 'price_bands' ||
    control.controlType === 'category_single' ||
    control.controlType === 'category_id' ||
    !control.multi
  );
}

/** Toggle one option using server-provided `paramKey` (no facet-id switches in UI). */
export function toggleFilterOption(
  state: SearchQueryState,
  control: Pick<SearchFilterControlView, 'paramKey' | 'multi' | 'controlType'>,
  value: string,
): SearchQueryState {
  const current = readParamValues(state, control.paramKey);
  let nextValues: string[];

  if (isSingleSelectControl(control)) {
    nextValues = current[0] === value ? [] : [value];
  } else {
    nextValues = current.includes(value)
      ? current.filter((entry) => entry !== value)
      : [...current, value];
  }

  return writeParamValues(state, control.paramKey, nextValues);
}

/** Remove one applied chip (matches mock `removeSelectedValue` semantics). */
export function removeAppliedFilterChip(
  state: SearchQueryState,
  chip: Pick<SearchAppliedFilterChipView, 'paramKey' | 'value'>,
): SearchQueryState {
  const current = readParamValues(state, chip.paramKey);
  return writeParamValues(
    state,
    chip.paramKey,
    current.filter((entry) => entry !== chip.value),
  );
}

export function countActiveFilters(state: SearchQueryState): number {
  let count = state.brands?.length ?? 0;
  if (state.category) count += 1;
  if (state.categoryId) count += 1;
  if (state.priceBand) count += 1;
  if (state.facetFilters) {
    for (const values of Object.values(state.facetFilters)) {
      count += values.length;
    }
  }
  return count;
}
