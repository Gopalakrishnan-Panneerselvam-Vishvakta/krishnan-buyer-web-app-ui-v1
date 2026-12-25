import assert from 'node:assert/strict';
import test from 'node:test';
import type { SearchFilterControlView } from '../../lib/bff/search/filter-types.ts';
import { removeAppliedFilterChip, toggleFilterOption } from './search-filter-param.ts';
import type { SearchQueryState } from './search-url.ts';

const base: SearchQueryState = { q: 'sofa', sort: 'relevance' };

test('toggleFilterOption applies brand via paramKey brand', () => {
  const control: Pick<SearchFilterControlView, 'paramKey' | 'multi' | 'controlType'> = {
    paramKey: 'brand',
    multi: true,
    controlType: 'brand_multi',
  };
  const next = toggleFilterOption(base, control, 'ComfortCo');
  assert.deepEqual(next.brands, ['ComfortCo']);
});

test('toggleFilterOption toggles f.material attribute filter', () => {
  const control: Pick<SearchFilterControlView, 'paramKey' | 'multi' | 'controlType'> = {
    paramKey: 'f.material',
    multi: true,
    controlType: 'multi_select',
  };
  const withLeather = toggleFilterOption(base, control, 'Leather');
  assert.deepEqual(withLeather.facetFilters, { material: ['Leather'] });
  const cleared = toggleFilterOption(withLeather, control, 'Leather');
  assert.equal(cleared.facetFilters, undefined);
});

test('removeAppliedFilterChip clears price band', () => {
  const state: SearchQueryState = { ...base, priceBand: '5000-10000' };
  const next = removeAppliedFilterChip(state, { paramKey: 'price', value: '5000-10000' });
  assert.equal(next.priceBand, undefined);
});
