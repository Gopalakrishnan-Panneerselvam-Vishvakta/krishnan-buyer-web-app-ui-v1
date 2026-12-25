'use client';

import { useRouter } from 'next/navigation';
import type { SearchAppliedFilterChipView } from '@/lib/bff/search/filter-types';
import { removeAppliedFilterChip } from './search-filter-param';
import { buildSearchHref, type SearchQueryState } from './search-url';

type SearchFilterAppliedChipsProps = {
  applied: SearchAppliedFilterChipView[];
  state: SearchQueryState;
  resolveHref?: (state: SearchQueryState) => string;
  clearHref?: string;
};

export function SearchFilterAppliedChips({
  applied,
  state,
  resolveHref = buildSearchHref,
  clearHref,
}: SearchFilterAppliedChipsProps) {
  const router = useRouter();

  if (applied.length === 0) return null;

  const clearTarget =
    clearHref ?? resolveHref({ q: state.q, sort: state.sort, categoryId: state.categoryId });

  return (
    <div className="flex flex-wrap items-center gap-2">
      {applied.map((chip) => (
        <button
          key={`${chip.paramKey}-${chip.value}`}
          type="button"
          onClick={() => router.push(resolveHref(removeAppliedFilterChip(state, chip)))}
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
        onClick={() => router.push(clearTarget)}
        className="text-sm font-semibold text-[var(--brand-link)] hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}
