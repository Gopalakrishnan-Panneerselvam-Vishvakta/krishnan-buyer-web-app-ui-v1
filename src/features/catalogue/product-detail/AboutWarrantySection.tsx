import type { ProductWarrantySummaryView } from '@/lib/bff/catalogue/types';

type AboutWarrantySectionProps = {
  warranty: ProductWarrantySummaryView;
};

/**
 * PDP warranty / guarantee — soft beachy card, calm not clinical.
 */
export function AboutWarrantySection({ warranty }: AboutWarrantySectionProps) {
  const isManufacturer = warranty.kind === 'manufacturer';

  return (
    <section
      aria-labelledby="pdp-about-warranty-title"
      className="flex h-full flex-col rounded-xl bg-white/90 p-5 shadow-sm ring-1 ring-teal-100/70 backdrop-blur-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-700/70">
            {isManufacturer ? 'Manufacturer warranty' : 'Purchase guarantee'}
          </p>
          <h2 id="pdp-about-warranty-title" className="mt-1 text-base font-bold text-slate-900">
            {warranty.title}
          </h2>
          {warranty.durationLabel ? (
            <p className="mt-1 text-xs font-semibold text-teal-700">
              {warranty.durationLabel}
              {warranty.providerLabel ? ` · ${warranty.providerLabel}` : ''}
            </p>
          ) : null}
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
            isManufacturer
              ? 'bg-lime-50 text-lime-800 ring-1 ring-lime-200/80'
              : 'bg-sky-50 text-sky-800 ring-1 ring-sky-200/80'
          }`}
        >
          {isManufacturer ? 'Brand covered' : 'Eythal covered'}
        </span>
      </div>

      {warranty.coverage ? (
        <p className="mt-4 text-sm leading-relaxed text-slate-600">{warranty.coverage}</p>
      ) : null}

      {warranty.claimLabel ? (
        <p className="mt-auto border-t border-teal-50 pt-3 text-xs leading-5 text-slate-500">
          <span className="font-bold text-slate-700">How to claim: </span>
          {warranty.claimLabel}
        </p>
      ) : null}
    </section>
  );
}
