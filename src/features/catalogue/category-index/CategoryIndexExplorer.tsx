'use client';

import { useMemo, useState } from 'react';
import type { CategoryIndexResponse } from '@/lib/bff/catalogue/types';
import { CategoryIndexHeader } from './CategoryIndexHeader';
import { DepartmentDirectory } from './DepartmentDirectory';
import { DepartmentMosaic } from './DepartmentMosaic';
import { filterDepartments } from './filter-departments';
import { MobileDepartmentChips } from './MobileDepartmentChips';
import { RecentlyViewedCategories } from './RecentlyViewedCategories';

type CategoryIndexExplorerProps = {
  index: CategoryIndexResponse;
};

/**
 * Client shell that owns the "find a category" query and live-filters
 * both the hero directory and the department mosaic together.
 */
export function CategoryIndexExplorer({ index }: CategoryIndexExplorerProps) {
  const { intro, stats, theme, departments, collections } = index;
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => filterDepartments(departments, query),
    [departments, query],
  );

  const isFiltering = query.trim().length > 0;

  return (
    <>
      <CategoryIndexHeader
        intro={intro}
        stats={stats}
        departments={departments}
        theme={theme}
        query={query}
        onQueryChange={setQuery}
        hasCollections={collections.length > 0}
      />

      <DepartmentDirectory
        departments={filtered}
        totalCount={departments.length}
        compact
        className="mt-4 sm:mt-5"
      />

      {!isFiltering ? (
        <>
          <MobileDepartmentChips departments={departments} />
          <RecentlyViewedCategories />
        </>
      ) : null}

      <div aria-live="polite" className={isFiltering ? undefined : 'sr-only'}>
        {isFiltering ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-sm text-slate-800">
              Showing <span className="font-bold text-slate-950">{filtered.length}</span> of{' '}
              {departments.length} departments for{' '}
              <span className="font-semibold text-slate-950">“{query.trim()}”</span>
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="inline-flex min-h-11 items-center rounded-full border border-slate-200 px-4 text-xs font-semibold text-slate-900 transition hover:border-[var(--index-accent,var(--brand-blue))] hover:text-[var(--index-accent,var(--brand-blue))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent,var(--brand-blue))]"
            >
              Clear search
            </button>
          </div>
        ) : null}
      </div>

      {departments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
          <p className="text-base font-semibold text-slate-950">Categories unavailable</p>
          <p className="mt-2 text-sm text-slate-700">Please try again in a moment.</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
          <p className="text-base font-semibold text-slate-950">No departments match your search</p>
          <p className="mt-2 text-sm text-slate-700">
            Try a different word, or clear the search to see everything again.
          </p>
        </div>
      ) : (
        <DepartmentMosaic departments={filtered} />
      )}
    </>
  );
}
