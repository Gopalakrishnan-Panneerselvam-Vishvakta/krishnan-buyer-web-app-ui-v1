import type { CategoryIndexDepartmentView } from '@/lib/bff/catalogue/types';
import { DepartmentCard } from './DepartmentCard';

type DepartmentMosaicProps = {
  departments: CategoryIndexDepartmentView[];
};

export function DepartmentMosaic({ departments }: DepartmentMosaicProps) {
  if (departments.length === 0) return null;

  return (
    <section aria-labelledby="departments-heading" className="ce-mosaic space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="ce-section-lead">
          <h2
            id="departments-heading"
            className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
          >
            All departments
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-700">
            Every department, presented for discovery. Start with what you need most.
          </p>
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          {departments.length} shown
        </p>
      </div>
      <ul className="grid grid-cols-12 gap-3.5 sm:gap-4 lg:gap-5">
        {departments.map((department, index) => (
          <DepartmentCard
            key={department.id}
            department={department}
            index={index}
            displayIndex={index + 1}
          />
        ))}
      </ul>
    </section>
  );
}
