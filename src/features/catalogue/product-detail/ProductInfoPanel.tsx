import type { ProductSpecGroupView } from '@/lib/bff/catalogue/types';

type ProductInfoPanelProps = {
  specGroups: ProductSpecGroupView[];
  description: string;
};

/** "Product information" panel from the designer mock: grouped spec tables. */
export function ProductInfoPanel({ specGroups, description }: ProductInfoPanelProps) {
  if (specGroups.length === 0 && !description) return null;

  return (
    <section aria-labelledby="pdp-info-title" className="space-y-5">
      <h2 id="pdp-info-title" className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
        Product information
      </h2>

      {specGroups.map((group) => (
        <div
          key={group.id}
          className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200/70"
        >
          <h3 className="bg-gradient-to-r from-[var(--brand-blue)]/8 to-transparent px-5 py-3 text-sm font-bold text-slate-900">
            {group.title}
          </h3>
          <dl>
            {group.rows.map((row, index) => (
              <div
                key={`${row.label}-${index}`}
                className={`grid grid-cols-[minmax(7rem,1fr)_2fr] gap-4 px-5 py-2.5 text-sm ${
                  index % 2 === 0 ? 'bg-slate-50/60' : 'bg-white'
                }`}
              >
                <dt className="font-medium text-slate-500">{row.label}</dt>
                <dd className="text-slate-800">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}

      {description ? (
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">{description}</p>
      ) : null}
    </section>
  );
}
