'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import type { CategoryIndexCollectionView } from '@/lib/bff/catalogue/types';
import {
  browseCollections,
  buildDepartmentChips,
  COLLECTION_SORT_OPTIONS,
  type CollectionSort,
} from './collection-browser';
import { departmentFallbackGradient, departmentMonogram } from './media-fallback';

const PAGE_SIZE = 12;

type CollectionMarketplaceProps = {
  collections: CategoryIndexCollectionView[];
};

/**
 * Marketplace-style browser for every live collection: department filter
 * chips, sort control, result count, and load-more. Entirely data-driven.
 */
export function CollectionMarketplace({ collections }: CollectionMarketplaceProps) {
  const [departmentCode, setDepartmentCode] = useState('');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<CollectionSort>('featured');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const chipRowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateChipArrows = useCallback(() => {
    const row = chipRowRef.current;
    if (!row) return;
    setCanScrollLeft(row.scrollLeft > 4);
    setCanScrollRight(row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateChipArrows();
    const row = chipRowRef.current;
    if (!row) return;
    row.addEventListener('scroll', updateChipArrows, { passive: true });
    window.addEventListener('resize', updateChipArrows);
    return () => {
      row.removeEventListener('scroll', updateChipArrows);
      window.removeEventListener('resize', updateChipArrows);
    };
  }, [updateChipArrows]);

  function scrollChips(direction: -1 | 1) {
    const row = chipRowRef.current;
    if (!row) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollBy({
      left: direction * Math.max(row.clientWidth * 0.75, 200),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }

  const chips = useMemo(() => buildDepartmentChips(collections), [collections]);
  const results = useMemo(
    () => browseCollections(collections, { departmentCode, query, sort }),
    [collections, departmentCode, query, sort],
  );
  const visible = results.slice(0, visibleCount);

  if (collections.length === 0) return null;

  function resetPaging() {
    setVisibleCount(PAGE_SIZE);
  }

  const chipClass = (active: boolean) =>
    `inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent,var(--brand-blue))] ${
      active
        ? 'border-[var(--index-accent,var(--brand-blue))] bg-[var(--index-accent,var(--brand-blue))] text-white shadow-sm'
        : 'border-slate-200 bg-white text-slate-900 hover:border-[var(--index-accent,var(--brand-blue))]/40 hover:text-[var(--index-accent,var(--brand-blue))]'
    }`;

  return (
    <section id="collections" aria-labelledby="collections-heading" className="scroll-mt-24 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="ce-section-lead">
          <h2
            id="collections-heading"
            className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
          >
            Explore all {collections.length} collections
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-700">
            Filter by department, search, and sort to find your next find.
          </p>
        </div>

        <label className="flex items-center gap-2 text-sm text-slate-800">
          <span className="font-semibold">Sort by</span>
          <select
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as CollectionSort);
              resetPaging();
            }}
            className="min-h-11 rounded-full border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-950 shadow-sm focus:border-[var(--index-accent,var(--brand-blue))] focus:outline-none focus:ring-2 focus:ring-[var(--index-accent,var(--brand-blue))]/25"
          >
            {COLLECTION_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-0 flex-1">
          {canScrollLeft ? (
            <>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-12 bg-gradient-to-r from-[var(--page-bg,#f8fafc)] to-transparent"
              />
              <button
                type="button"
                onClick={() => scrollChips(-1)}
                aria-label="Scroll departments left"
                className="absolute left-0 top-1/2 z-[2] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-md transition hover:border-[var(--index-accent,var(--brand-blue))] hover:text-[var(--index-accent,var(--brand-blue))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent,var(--brand-blue))]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M14.5 6 9 12l5.5 6" />
                </svg>
              </button>
            </>
          ) : null}

          <div
            ref={chipRowRef}
            role="group"
            aria-label="Filter collections by department"
            className="flex snap-x gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <button
              type="button"
              aria-pressed={departmentCode === ''}
              onClick={() => {
                setDepartmentCode('');
                resetPaging();
              }}
              className={chipClass(departmentCode === '')}
            >
              All
              <span className={departmentCode === '' ? 'text-white/80' : 'text-slate-600'}>
                {collections.length}
              </span>
            </button>
            {chips.map((chip) => {
              const active = departmentCode === chip.code;
              return (
                <button
                  key={chip.code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setDepartmentCode(active ? '' : chip.code);
                    resetPaging();
                  }}
                  className={chipClass(active)}
                >
                  <span className="max-w-[11rem] truncate">{chip.name}</span>
                  <span className={active ? 'text-white/80' : 'text-slate-600'}>{chip.count}</span>
                </button>
              );
            })}
          </div>

          {canScrollRight ? (
            <>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-12 bg-gradient-to-l from-[var(--page-bg,#f8fafc)] to-transparent"
              />
              <button
                type="button"
                onClick={() => scrollChips(1)}
                aria-label="Scroll departments right"
                className="absolute right-0 top-1/2 z-[2] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-md transition hover:border-[var(--index-accent,var(--brand-blue))] hover:text-[var(--index-accent,var(--brand-blue))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent,var(--brand-blue))]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M9.5 6 15 12l-5.5 6" />
                </svg>
              </button>
            </>
          ) : null}
        </div>

        <label className="relative ml-auto w-full sm:w-64">
          <span className="sr-only">Search collections</span>
          <span
            aria-hidden
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.2-3.2" />
            </svg>
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              resetPaging();
            }}
            placeholder="Search collections…"
            className="min-h-11 w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-950 shadow-sm transition placeholder:text-slate-600 focus:border-[var(--index-accent,var(--brand-blue))] focus:outline-none focus:ring-2 focus:ring-[var(--index-accent,var(--brand-blue))]/25"
          />
        </label>
      </div>

      <p aria-live="polite" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
        {results.length} of {collections.length} collections
      </p>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-14 text-center">
          <p className="text-base font-semibold text-slate-950">No collections match</p>
          <p className="mt-2 text-sm text-slate-700">
            Try a different word, or clear the filters to browse everything again.
          </p>
          <button
            type="button"
            onClick={() => {
              setDepartmentCode('');
              setQuery('');
              resetPaging();
            }}
            className="mt-5 inline-flex min-h-11 items-center rounded-full border border-slate-200 px-5 text-sm font-semibold text-slate-900 transition hover:border-[var(--index-accent,var(--brand-blue))] hover:text-[var(--index-accent,var(--brand-blue))]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((collection) => {
              const raw = collection.thumbnailUrl || collection.bannerUrl;
              const mediaSrc = raw ? resolveMediaUrl(raw) : '';
              return (
                <li key={collection.id}>
                  <Link
                    href={collection.path}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 transition duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-[var(--index-accent,var(--brand-blue))]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent,var(--brand-blue))] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {mediaSrc ? (
                        <MediaImage
                          src={mediaSrc}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          className="object-cover transition duration-200 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      ) : (
                        <div
                          aria-hidden
                          className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${departmentFallbackGradient(collection.code)}`}
                        >
                          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/80 text-base font-bold text-slate-900 shadow-sm">
                            {departmentMonogram(collection.name)}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col px-4 py-3.5">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-700">
                        {collection.departmentName}
                      </p>
                      <p className="mt-1 line-clamp-2 text-base font-bold leading-snug text-slate-950 group-hover:text-[var(--index-accent,var(--brand-blue))]">
                        {collection.name}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <p className="text-sm font-medium text-slate-800">
                          {collection.childCount > 0
                            ? `${collection.childCount} sub-collection${collection.childCount === 1 ? '' : 's'}`
                            : 'Browse products'}
                        </p>
                        <span
                          aria-hidden
                          className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[var(--index-accent,var(--brand-blue))] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                        >
                          →
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          {results.length > visibleCount ? (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-6 text-sm font-bold text-slate-950 shadow-sm transition hover:border-[var(--index-accent,var(--brand-blue))] hover:text-[var(--index-accent,var(--brand-blue))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent,var(--brand-blue))]"
              >
                Show {Math.min(PAGE_SIZE, results.length - visibleCount)} more collections
              </button>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}
