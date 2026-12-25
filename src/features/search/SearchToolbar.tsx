'use client';

import { useRouter } from 'next/navigation';
import { SEARCH_SORT_OPTIONS } from '@/lib/bff/search/types';
import { buildSearchHref, type SearchQueryState } from './search-url';

type SearchToolbarProps = {
  state: SearchQueryState;
  total: number;
  pageSize: number;
};

export function SearchToolbar({ state, total, pageSize }: SearchToolbarProps) {
  const router = useRouter();
  const page = state.page ?? 1;
  const sort = state.sort ?? 'relevance';
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  function push(next: Partial<SearchQueryState>) {
    router.push(buildSearchHref({ ...state, ...next }));
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <label className="flex items-center gap-2 text-sm text-slate-600">
        <span className="font-medium">Sort</span>
        <select
          className="min-h-10 rounded-full border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
          value={sort}
          onChange={(event) => push({ sort: event.target.value, page: 1 })}
        >
          {SEARCH_SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      {totalPages > 1 ? (
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => push({ page: page - 1 })}
            className="min-h-10 rounded-full border border-slate-200 bg-white px-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-sm text-slate-600">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => push({ page: page + 1 })}
            className="min-h-10 rounded-full border border-slate-200 bg-white px-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      ) : null}
    </div>
  );
}
