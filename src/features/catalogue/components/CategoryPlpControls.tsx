'use client';

import { useRouter } from 'next/navigation';
import type { PlpSort, SortOptionView } from '@/lib/bff/catalogue/types';
import { buildCategoryHref } from '@/features/catalogue/category-experience/category-url';

type CategoryPlpControlsProps = {
  path: string;
  page: number;
  pageSize: number;
  total: number;
  sort: string;
  sortOptions?: SortOptionView[];
  facets?: Record<string, string[]>;
  /** When true, hide prev/next pagination (zero-hit discovery). */
  hidePagination?: boolean;
};

const DEFAULT_SORT_OPTIONS: SortOptionView[] = [
  { value: 'relevance', label: 'Featured' },
  { value: 'title_asc', label: 'Name A–Z' },
  { value: 'title_desc', label: 'Name Z–A' },
];

export function CategoryPlpControls({
  path,
  page,
  pageSize,
  total,
  sort,
  sortOptions = DEFAULT_SORT_OPTIONS,
  facets = {},
  hidePagination = false,
}: CategoryPlpControlsProps) {
  const router = useRouter();
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const options =
    sortOptions.length > 0
      ? sortOptions
      : DEFAULT_SORT_OPTIONS;

  function push(next: { page?: number; sort?: string }) {
    const href = buildCategoryHref(path, {
      page: next.page ?? page,
      sort: next.sort ?? sort,
      facets,
    });
    router.push(href);
  }

  const resolvedSort = options.some((o) => o.value === sort)
    ? sort
    : (options[0]?.value ?? 'relevance');

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-600" aria-live="polite" aria-atomic="true">
        {total === 0 ? 'No products' : `${total} product${total === 1 ? '' : 's'}`}
        {total > 0 ? (
          <span className="text-slate-400">
            {' '}
            · Page {page} of {totalPages}
          </span>
        ) : null}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <span className="font-medium">Sort</span>
          <select
            className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-800"
            value={resolvedSort}
            onChange={(event) => push({ page: 1, sort: event.target.value as PlpSort })}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        {!hidePagination && total > 0 ? (
          <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => push({ page: page - 1 })}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Prev
          </button>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => push({ page: page + 1 })}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
