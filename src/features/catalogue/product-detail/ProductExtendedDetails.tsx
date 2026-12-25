import type {
  ProductAssemblySupportView,
  ProductDetailSectionView,
} from '@/lib/bff/catalogue/types';

type ProductExtendedDetailsProps = {
  sections: ProductDetailSectionView[];
};

/** Full product-detail bands linked from "See more product details". */
export function ProductExtendedDetails({ sections }: ProductExtendedDetailsProps) {
  if (!sections.length) return null;

  return (
    <section id="pdp-extended-details" aria-labelledby="pdp-extended-details-title" className="space-y-4">
      <div>
        <h2
          id="pdp-extended-details-title"
          className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
        >
          More product details
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Measurements, styles, features, materials, and how to get started.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {sections.map((section) => (
          <article
            key={section.id}
            id={`pdp-detail-${section.id}`}
            className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70 sm:p-5"
          >
            <h3 className="text-sm font-bold text-slate-950">{section.title}</h3>
            {section.body ? (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{section.body}</p>
            ) : null}
            {section.rows.length > 0 ? (
              <dl className="mt-3 space-y-1.5 text-sm">
                {section.rows.map((row) => (
                  <div
                    key={`${section.id}-${row.label}`}
                    className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 border-b border-slate-100 py-1.5 last:border-b-0"
                  >
                    <dt className="font-semibold text-slate-500">{row.label}</dt>
                    <dd className="text-slate-900">{row.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {section.items.length > 0 ? (
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

export function AssemblySupportFlag({
  support,
}: {
  support: ProductAssemblySupportView | null | undefined;
}) {
  if (!support?.label) return null;
  const isDiy = support.kind === 'diy';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${
        isDiy
          ? 'bg-amber-50 text-amber-800 ring-amber-200/80'
          : 'bg-sky-50 text-sky-800 ring-sky-200/80'
      }`}
    >
      {isDiy ? <WrenchIcon /> : <BoxIcon />}
      {support.label}
    </span>
  );
}

function WrenchIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3 w-3" aria-hidden>
      <path d="M10.5 2.5a3 3 0 0 0-4.1 3.4L2.5 9.8l3.7 3.7 3.9-3.9a3 3 0 0 0 3.4-4.1L11.5 7.5 10.5 6.5 8.5 4.5l2-2z" />
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3 w-3" aria-hidden>
      <path d="M2.5 5.5 8 2.5l5.5 3v7L8 13.5l-5.5-3v-5z" />
      <path d="M2.5 5.5 8 8.5l5.5-3M8 8.5v5" />
    </svg>
  );
}
