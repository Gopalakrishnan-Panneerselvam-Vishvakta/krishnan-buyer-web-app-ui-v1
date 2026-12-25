'use client';

import Link from 'next/link';
import { SearchFilterAppliedChips } from '@/features/search/SearchFilterAppliedChips';
import type { SearchQueryState } from '@/features/search/search-url';
import type {
  CategoryDiscoveryPageResponse,
  CategoryEmptyReason,
} from '@/lib/bff/catalogue/types';
import { categorySearchHref } from './category-url';

type CategoryDiscoveryEmptyWellProps = {
  page: CategoryDiscoveryPageResponse;
  clearHref: string;
  filterSearchState: SearchQueryState;
  resolveFilterHref: (state: SearchQueryState) => string;
};

function defaultEmptyCopy(reason: CategoryEmptyReason, categoryName: string) {
  switch (reason) {
    case 'filters_too_narrow':
      return {
        title: 'No products match your filters',
        message: 'Clear filters, search this category, or open a related collection.',
      };
    case 'no_inventory':
      return {
        title: 'No products here yet',
        message: 'Try the parent collection, related categories, or search the wider catalogue.',
      };
    case 'category_unpublished':
      return {
        title: 'This category is not available',
        message: 'Explore other collections from the categories index.',
      };
    default:
      return {
        title: 'No products to show',
        message: `Try adjusting filters or searching ${categoryName}.`,
      };
  }
}

export function CategoryDiscoveryEmptyWell({
  page,
  clearHref,
  filterSearchState,
  resolveFilterHref,
}: CategoryDiscoveryEmptyWellProps) {
  const { context, meta, emptyState, filters } = page;
  const reason = meta.emptyReason;
  const fallback = defaultEmptyCopy(reason, context.category.name);
  const title = emptyState?.title ?? fallback.title;
  const message = emptyState?.message ?? fallback.message;

  const parent = context.breadcrumbs[context.breadcrumbs.length - 1];
  const searchHref = categorySearchHref(context.category.code);
  const showSearchCta = reason !== 'category_unpublished';
  const showClearFilters = reason === 'filters_too_narrow';
  const relatedCollections = context.children.slice(0, 8);

  const primary = emptyState?.primaryCta;
  const secondary = emptyState?.secondaryCta;

  return (
    <div
      className="category-discovery-empty mt-4 rounded-2xl bg-white px-6 py-10 text-center shadow-sm ring-1 ring-slate-200 sm:px-8 sm:py-12"
      data-empty-reason={reason}
      role="status"
    >
      <p className="text-base font-semibold text-slate-900">{title}</p>
      <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">{message}</p>

      {reason === 'filters_too_narrow' && filters?.applied?.length ? (
        <div className="mx-auto mt-5 max-w-xl text-left">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Active filters
          </p>
          <SearchFilterAppliedChips
            applied={filters.applied}
            state={filterSearchState}
            resolveHref={resolveFilterHref}
            clearHref={clearHref}
          />
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {showClearFilters ? (
          <Link
            href={clearHref}
            className="inline-flex rounded-lg bg-[var(--brand-blue)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
          >
            {primary?.label ?? 'Clear filters'}
          </Link>
        ) : primary ? (
          <Link
            href={primary.href}
            className="inline-flex rounded-lg bg-[var(--brand-blue)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
          >
            {primary.label}
          </Link>
        ) : null}

        {showSearchCta ? (
          <Link
            href={secondary?.href ?? searchHref}
            className="inline-flex rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            {secondary?.label ?? `Search ${context.category.name}`}
          </Link>
        ) : secondary ? (
          <Link
            href={secondary.href}
            className="inline-flex rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            {secondary.label}
          </Link>
        ) : null}

        {parent && reason !== 'category_unpublished' && reason !== 'filters_too_narrow' ? (
          <Link
            href={parent.path}
            className="inline-flex rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            Browse {parent.name}
          </Link>
        ) : null}

        {parent && reason === 'filters_too_narrow' ? (
          <Link
            href={parent.path}
            className="inline-flex text-sm font-semibold text-[var(--brand-link)] hover:underline"
          >
            {parent.name}
          </Link>
        ) : null}
      </div>

      {relatedCollections.length > 0 && reason !== 'category_unpublished' ? (
        <div className="mx-auto mt-8 max-w-2xl text-left">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Related categories
          </p>
          <ul className="flex flex-wrap gap-2">
            {relatedCollections.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.path}
                  className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-800 transition hover:border-slate-300 hover:bg-white"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
