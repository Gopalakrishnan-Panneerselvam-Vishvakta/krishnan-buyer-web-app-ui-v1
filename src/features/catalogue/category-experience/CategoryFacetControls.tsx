'use client';

import { useRouter } from 'next/navigation';
import type { AppliedFacetView, FacetGroupView } from '@/lib/bff/catalogue/types';
import {
  buildCategoryHref,
  removeFacetValue,
  toggleFacetValue,
  type CategoryQueryState,
} from './category-url';

type CategoryFacetPanelProps = {
  path: string;
  facets: FacetGroupView[];
  appliedFacets: AppliedFacetView[];
  sort: string;
  page: number;
  idPrefix?: string;
};

function appliedToRecord(applied: AppliedFacetView[]): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const item of applied) {
    if (!map[item.id]) map[item.id] = [];
    map[item.id].push(item.value);
  }
  return map;
}

function facetLabel(facets: FacetGroupView[], id: string, value: string): string {
  const group = facets.find((f) => f.id === id);
  const match = group?.values.find((v) => v.value === value);
  return match?.label ?? value;
}

export function CategoryFacetPanel({
  path,
  facets,
  appliedFacets,
  sort,
  page,
  idPrefix = 'facet',
}: CategoryFacetPanelProps) {
  const router = useRouter();
  const activeFacets = appliedToRecord(appliedFacets);

  function navigate(nextFacets: Record<string, string[]>) {
    const state: CategoryQueryState = { page: 1, sort, facets: nextFacets };
    router.push(buildCategoryHref(path, state));
  }

  function onToggle(facetId: string, value: string) {
    navigate(toggleFacetValue(activeFacets, facetId, value));
  }

  if (facets.length === 0) return null;

  return (
    <div className="space-y-5">
      {facets.map((group) => (
        <fieldset key={group.id} className="space-y-2">
          <legend className="text-sm font-semibold text-slate-900">{group.label}</legend>
          <ul className="space-y-1.5">
            {group.values.map((option) => {
              const checked = (activeFacets[group.id] ?? []).includes(option.value);
              const inputId = `${idPrefix}-${group.id}-${option.value}`;
              return (
                <li key={option.value}>
                  <label htmlFor={inputId} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                    <input
                      id={inputId}
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggle(group.id, option.value)}
                      className="h-4 w-4 rounded border-slate-300 text-[var(--brand-blue)]"
                    />
                    <span>{option.label}</span>
                    <span className="text-slate-400">({option.count})</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      ))}
    </div>
  );
}

type CategoryAppliedFiltersProps = {
  path: string;
  facets: FacetGroupView[];
  appliedFacets: AppliedFacetView[];
  sort: string;
};

export function CategoryAppliedFilters({
  path,
  facets,
  appliedFacets,
  sort,
}: CategoryAppliedFiltersProps) {
  const router = useRouter();
  const activeFacets = appliedToRecord(appliedFacets);

  if (appliedFacets.length === 0) return null;

  function navigate(nextFacets: Record<string, string[]>) {
    const state: CategoryQueryState = { page: 1, sort, facets: nextFacets };
    router.push(buildCategoryHref(path, state));
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {appliedFacets.map((item) => (
        <button
          key={`${item.id}-${item.value}`}
          type="button"
          onClick={() => navigate(removeFacetValue(activeFacets, item.id, item.value))}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-700 transition hover:border-slate-300"
        >
          {facetLabel(facets, item.id, item.value)}
          <span aria-hidden className="text-slate-400">
            ×
          </span>
        </button>
      ))}
      <button
        type="button"
        onClick={() => navigate({})}
        className="text-sm font-semibold text-[var(--brand-link)] hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}

type CategoryFacetDrawerProps = CategoryFacetPanelProps & {
  open: boolean;
  onClose: () => void;
};

export function CategoryFacetDrawer({
  open,
  onClose,
  ...panelProps
}: CategoryFacetDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Close filters"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />
      <div className="absolute inset-y-0 left-0 flex w-full max-w-sm flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <h2 className="text-base font-bold text-slate-900">Filters</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            Done
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <CategoryFacetPanel {...panelProps} idPrefix="drawer-facet" />
        </div>
      </div>
    </div>
  );
}

type CategoryFacetToolbarProps = CategoryFacetPanelProps & {
  onOpenDrawer: () => void;
};

export function CategoryFacetToolbar({ onOpenDrawer, appliedFacets, ...rest }: CategoryFacetToolbarProps) {
  const count = appliedFacets.length;

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={onOpenDrawer}
        className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800"
      >
        Filters
        {count > 0 ? (
          <span className="rounded-full bg-[var(--brand-blue)] px-1.5 py-0.5 text-xs font-bold text-white">
            {count}
          </span>
        ) : null}
      </button>
    </div>
  );
}
