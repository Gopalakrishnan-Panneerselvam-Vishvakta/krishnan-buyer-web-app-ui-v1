import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import type { CategoryIndexDepartmentView } from '@/lib/bff/catalogue/types';
import { departmentAccentStyle, departmentThemedTileUrl } from './departmentTheming';
import {
  departmentFallbackGradient,
  departmentMediaUrl,
  departmentMonogram,
} from './media-fallback';

/** Data-driven scent line: real collection names beat a bare count. */
function collectionsPreview(department: CategoryIndexDepartmentView): string {
  const names = department.children.map((child) => child.name).filter(Boolean);
  if (names.length === 0) {
    return department.childCount > 0
      ? `${department.childCount} collection${department.childCount === 1 ? '' : 's'}`
      : 'Browse products';
  }
  const shown = names.slice(0, 3).join(' · ');
  const remaining = department.childCount - Math.min(names.length, 3);
  return remaining > 0 ? `${shown} +${remaining}` : shown;
}

type DepartmentDirectoryProps = {
  departments: CategoryIndexDepartmentView[];
  /** Full unfiltered count — for empty-state copy when searching. */
  totalCount: number;
  className?: string;
  /** Tighter tiles and lead copy (categories index — sits below compact hero). */
  compact?: boolean;
};

/**
 * Compact premium directory of every live department.
 * Never truncates the list — renders whatever the API returns.
 * One action per tile: the whole card opens the department.
 */
export function DepartmentDirectory({
  departments,
  totalCount,
  className,
  compact = false,
}: DepartmentDirectoryProps) {
  if (totalCount === 0) return null;

  return (
    <section
      aria-labelledby="directory-heading"
      className={`ce-directory ${compact ? '' : 'mt-8 border-t border-slate-200/80 pt-7'} ${className ?? ''}`}
    >
      <div className={`flex flex-wrap items-end justify-between gap-2 ${compact ? 'mb-2.5' : 'mb-4'}`}>
        <div>
          <h2
            id="directory-heading"
            className={
              compact
                ? 'text-sm font-bold tracking-tight text-slate-950 sm:text-base'
                : 'text-base font-bold tracking-tight text-slate-950 sm:text-lg'
            }
          >
            Browse all departments
          </h2>
          <p
            className={
              compact
                ? 'mt-0.5 text-xs text-slate-800 sm:text-sm'
                : 'mt-0.5 text-sm text-slate-800 sm:text-base'
            }
          >
            {departments.length === totalCount
              ? `${totalCount} curated departments. Pick one to start shopping.`
              : `Showing ${departments.length} of ${totalCount} departments.`}
          </p>
        </div>
      </div>

      {departments.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-200 bg-white/60 px-4 py-8 text-center text-sm text-slate-700">
          No departments match your search.
        </p>
      ) : (
        <ul
          className={
            compact
              ? 'ce-directory-grid grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-2.5'
              : 'ce-directory-grid grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-3'
          }
        >
          {departments.map((department) => {
            const raw =
              departmentMediaUrl(department.thumbnailUrl, department.bannerUrl) ||
              departmentThemedTileUrl(department.code);
            const src = raw ? resolveMediaUrl(raw) : '';

            return (
              <li key={department.id} style={departmentAccentStyle(department.code)}>
                <Link
                  href={department.path}
                  aria-label={`Shop ${department.name}`}
                  className={`ce-directory-tile group flex h-full min-h-11 overflow-hidden rounded-xl border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm outline-none transition duration-200 hover:-translate-y-0.5 hover:border-[var(--index-accent)]/40 hover:shadow-md focus-visible:ring-2 focus-visible:ring-[var(--index-accent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                    compact ? 'gap-2 p-2 sm:p-2.5' : 'gap-3 p-3 sm:p-3.5'
                  }`}
                >
                  <div
                    className={`relative shrink-0 overflow-hidden rounded-lg ring-1 ring-black/5 ${
                      compact ? 'h-11 w-11 sm:h-12 sm:w-12' : 'h-16 w-16 sm:h-20 sm:w-20'
                    }`}
                  >
                    {src ? (
                      <MediaImage src={src} alt="" fill className="object-cover" sizes="80px" />
                    ) : (
                      <div
                        className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${departmentFallbackGradient(department.code)}`}
                        aria-hidden
                      >
                        <span className="text-xs font-bold text-slate-800">
                          {departmentMonogram(department.name)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1 self-center">
                    <p
                      className={`line-clamp-2 font-bold leading-snug text-slate-950 group-hover:text-[var(--index-accent)] ${
                        compact ? 'text-sm' : 'text-base'
                      }`}
                    >
                      {department.name}
                    </p>
                    <p
                      className={`line-clamp-2 text-slate-800 ${
                        compact
                          ? 'mt-0.5 text-[0.6875rem] leading-snug'
                          : 'mt-1 text-[0.8125rem] leading-relaxed'
                      }`}
                    >
                      {collectionsPreview(department)}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="self-center text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[var(--index-accent)] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  >
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
