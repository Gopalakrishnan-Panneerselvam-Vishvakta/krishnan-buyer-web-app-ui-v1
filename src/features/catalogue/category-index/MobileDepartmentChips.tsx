import Link from 'next/link';
import type { CategoryIndexDepartmentView } from '@/lib/bff/catalogue/types';
import { departmentAccentStyle } from './departmentTheming';

type MobileDepartmentChipsProps = {
  departments: CategoryIndexDepartmentView[];
};

/** Thumb-friendly, horizontally scrollable department shortcuts for small screens. */
export function MobileDepartmentChips({ departments }: MobileDepartmentChipsProps) {
  if (departments.length === 0) return null;

  return (
    <nav aria-label="Quick department links" className="sm:hidden">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">
        Quick shop
      </p>
      <ul className="-mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {departments.map((department) => (
          <li
            key={department.id}
            className="shrink-0 snap-start"
            style={departmentAccentStyle(department.code)}
          >
            <Link
              href={department.path}
              className="inline-flex min-h-11 max-w-[12rem] items-center rounded-full border border-slate-200/80 bg-white px-4 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-[var(--index-accent,var(--brand-blue))]/40 hover:text-[var(--index-accent,var(--brand-blue))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent,var(--brand-blue))]"
            >
              <span className="truncate">{department.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
