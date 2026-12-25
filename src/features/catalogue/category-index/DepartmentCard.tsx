import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import type { CategoryIndexDepartmentView } from '@/lib/bff/catalogue/types';
import { departmentAnchorId } from './filter-departments';
import {
  departmentAccentStyle,
  departmentIndexTheme,
  departmentThemedTileUrl,
} from './departmentTheming';
import {
  departmentFallbackGradient,
  departmentMediaUrl,
  departmentMonogram,
  mosaicHeightClass,
  mosaicSpanClass,
} from './media-fallback';

type DepartmentCardProps = {
  department: CategoryIndexDepartmentView;
  index: number;
  /** 1-based display index for eyebrow */
  displayIndex: number;
};

export function DepartmentCard({ department, index, displayIndex }: DepartmentCardProps) {
  const theme = departmentIndexTheme(department.code);
  const rawMedia =
    departmentMediaUrl(department.bannerUrl, department.thumbnailUrl) ||
    departmentThemedTileUrl(department.code) ||
    departmentMediaUrl('', '', department.code);
  const mediaSrc = rawMedia ? resolveMediaUrl(rawMedia) : '';
  const span = mosaicSpanClass(index, department.emphasis);
  const height = mosaicHeightClass(index, department.emphasis);
  const isSpotlight =
    department.emphasis === 'spotlight' || index % 5 === 0;
  const childLabel =
    department.childCount > 0
      ? `${department.childCount} collection${department.childCount === 1 ? '' : 's'}`
      : 'Browse products';
  const remainingCollections = Math.max(
    department.childCount - department.children.length,
    0,
  );

  return (
    <li
      className={`${span} scroll-mt-28`}
      id={departmentAnchorId(department.id)}
      style={departmentAccentStyle(department.code)}
      data-department-index-tile={department.code}
    >
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/90 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-[var(--index-accent,var(--brand-blue))]/40 focus-within:ring-2 focus-within:ring-[var(--index-accent,var(--brand-blue))] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${height}`}
      >
        <Link
          href={department.path}
          className="relative flex min-h-0 flex-1 flex-col outline-none"
          aria-labelledby={`dept-title-${department.id}`}
        >
          <div
            className={`relative overflow-hidden ${isSpotlight ? 'flex-[1.3]' : 'flex-1'} min-h-[8.5rem]`}
          >
            {mediaSrc ? (
              <>
                <MediaImage
                  src={mediaSrc}
                  alt=""
                  fill
                  className="object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  sizes={
                    isSpotlight
                      ? '(max-width: 1024px) 100vw, 58vw'
                      : '(max-width: 1024px) 50vw, 33vw'
                  }
                  priority={index < 2}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/25 to-transparent"
                  aria-hidden
                />
              </>
            ) : (
              <div
                className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${departmentFallbackGradient(department.code)}`}
                aria-hidden
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/75 text-xl font-bold tracking-wide text-slate-900 shadow-sm ring-1 ring-white/80 backdrop-blur-sm sm:h-20 sm:w-20 sm:text-2xl">
                  {departmentMonogram(department.name)}
                </span>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 z-[1] p-4 sm:p-5">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-white/75 sm:text-[0.6875rem]">
                Department {String(displayIndex).padStart(2, '0')}
              </p>
              <h3
                id={`dept-title-${department.id}`}
                className={`mt-1 font-bold tracking-tight text-white ${isSpotlight ? 'text-xl sm:text-2xl lg:text-3xl' : 'text-lg sm:text-xl'}`}
              >
                {department.name}
              </h3>
              <p className="mt-1 text-sm text-white/85">{childLabel}</p>
              {theme.themed ? (
                <p className="mt-0.5 text-xs font-medium text-white/70">{theme.tagline}</p>
              ) : null}
            </div>
          </div>
        </Link>

        {department.children.length > 0 ? (
          <div className="border-t border-slate-100 bg-white px-3.5 py-2.5 sm:px-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-slate-600">
                Popular collections
              </p>
              <Link
                href={department.path}
                className="inline-flex min-h-8 shrink-0 items-center gap-1 text-xs font-bold text-[var(--index-accent,var(--brand-blue))] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent,var(--brand-blue))]"
                aria-label={`Shop all in ${department.name}`}
              >
                Shop all
                <span aria-hidden>→</span>
              </Link>
            </div>
            <ul className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {department.children.map((child) => {
                const chipMedia = child.thumbnailUrl?.trim()
                  ? resolveMediaUrl(child.thumbnailUrl)
                  : '';
                return (
                  <li key={child.id}>
                    <Link
                      href={child.path}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1.5 pr-3 text-xs font-semibold text-slate-900 transition duration-150 hover:border-[var(--index-accent,var(--brand-blue))] hover:bg-white hover:text-[var(--index-accent,var(--brand-blue))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent,var(--brand-blue))]"
                    >
                      {chipMedia ? (
                        <MediaImage
                          src={chipMedia}
                          alt=""
                          width={22}
                          height={22}
                          className="h-[22px] w-[22px] shrink-0 rounded-full object-cover ring-1 ring-black/5"
                        />
                      ) : (
                        <span
                          aria-hidden
                          className={`h-[22px] w-[22px] shrink-0 rounded-full bg-gradient-to-br ${departmentFallbackGradient(child.code)}`}
                        />
                      )}
                      {child.name}
                    </Link>
                  </li>
                );
              })}
              {remainingCollections > 0 ? (
                <li>
                  <Link
                    href={department.path}
                    className="inline-flex min-h-10 items-center rounded-full border border-dashed border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition duration-150 hover:border-[var(--index-accent,var(--brand-blue))] hover:text-[var(--index-accent,var(--brand-blue))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent,var(--brand-blue))]"
                    aria-label={`View ${remainingCollections} more collections in ${department.name}`}
                  >
                    +{remainingCollections} more
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>
        ) : (
          <div className="border-t border-slate-100 bg-white px-4 py-2.5">
            <Link
              href={department.path}
              className="inline-flex min-h-10 items-center text-sm font-bold text-[var(--index-accent,var(--brand-blue))] hover:underline"
            >
              Browse department →
            </Link>
          </div>
        )}
      </article>
    </li>
  );
}
