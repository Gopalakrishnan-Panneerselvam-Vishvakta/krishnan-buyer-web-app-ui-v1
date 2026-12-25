'use client';

import Link from 'next/link';
import { getAssetUrl, resolveMediaUrl } from '@/lib/assets';
import type {
  CategoryIndexDepartmentView,
  CategoryIndexStatsView,
  CategoryIndexThemeView,
  CategoryIntroView,
} from '@/lib/bff/catalogue/types';
import { AnimatedCounter } from './AnimatedCounter';
import { CategorySearchBox } from './CategorySearchBox';

type CategoryIndexHeaderProps = {
  intro: CategoryIntroView;
  stats: CategoryIndexStatsView;
  /** Full live departments — used for search suggestions (unfiltered). */
  departments: CategoryIndexDepartmentView[];
  /** Optional campaign skin from merchandising. */
  theme: CategoryIndexThemeView;
  /** Controlled "find a category" query. */
  query: string;
  onQueryChange: (value: string) => void;
  /** Whether the page has a collections section to link to. */
  hasCollections: boolean;
};

export function CategoryIndexHeader({
  intro,
  stats,
  departments,
  theme,
  query,
  onQueryChange,
  hasCollections,
}: CategoryIndexHeaderProps) {
  const accentStyle = theme.accentColor
    ? ({ '--index-accent': theme.accentColor } as React.CSSProperties)
    : undefined;
  const authoredBackgroundSrc = theme.backgroundImageUrl
    ? resolveMediaUrl(theme.backgroundImageUrl)
    : '';
  const defaultBackgroundSrc = getAssetUrl('/assets/categories/index/header-bg.svg');

  return (
    <header
      style={accentStyle}
      className="category-index-header relative overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-br from-white via-[#f7fafd] to-[#e8f1fa] shadow-sm"
    >
      {authoredBackgroundSrc ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${authoredBackgroundSrc})` }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/55"
          />
        </>
      ) : (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${defaultBackgroundSrc})` }}
        />
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[var(--index-accent)]/10 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 left-1/3 h-24 w-24 rounded-full bg-teal-400/10 blur-2xl"
      />
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[var(--index-accent)] via-[var(--index-accent)]/65 to-teal-500"
      />

      <div className="relative px-4 pt-2.5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-2 text-[0.6875rem]">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 font-medium text-slate-700">
              <li>
                <Link
                  href="/"
                  className="transition hover:text-[var(--index-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent)]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-slate-400">
                /
              </li>
              <li aria-current="page" className="font-semibold text-slate-900">
                Categories
              </li>
            </ol>
          </nav>
          {hasCollections ? (
            <a
              href="#collections"
              className="inline-flex items-center gap-1 font-semibold text-[var(--index-accent)] transition hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent)]"
            >
              View all collections
              <span aria-hidden>↓</span>
            </a>
          ) : null}
        </div>
      </div>

      <div className="relative px-4 pb-3.5 pt-2.5 sm:px-6 sm:pb-4 sm:pt-3 lg:px-8">
        <div className="max-w-2xl">
          {intro.eyebrow ? (
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-[var(--index-accent)]">
              {intro.eyebrow}
            </p>
          ) : null}

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem] lg:text-[2rem] lg:leading-tight">
            {intro.heading}
          </h1>

          {intro.shortDescription ? (
            <p className="mt-1.5 max-w-xl text-xs leading-snug text-slate-800 sm:text-sm">
              {intro.shortDescription}
            </p>
          ) : null}
        </div>

        <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="w-full max-w-md flex-1">
            <CategorySearchBox departments={departments} query={query} onQueryChange={onQueryChange} />
          </div>

          <dl className="inline-flex shrink-0 items-center gap-3 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-1.5 shadow-sm backdrop-blur-sm sm:gap-4">
            <div className="flex items-baseline gap-1">
              <dd className="text-lg font-bold tabular-nums text-slate-950 sm:text-xl">
                <AnimatedCounter value={stats.departmentCount} />
              </dd>
              <dt className="text-[0.5625rem] font-semibold uppercase tracking-wider text-slate-700">
                Depts
              </dt>
            </div>
            <div aria-hidden className="h-5 w-px bg-slate-200" />
            <div className="flex items-baseline gap-1">
              <dd className="text-lg font-bold tabular-nums text-slate-950 sm:text-xl">
                <AnimatedCounter value={stats.collectionCount} />
              </dd>
              <dt className="text-[0.5625rem] font-semibold uppercase tracking-wider text-slate-700">
                Collections
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </header>
  );
}
