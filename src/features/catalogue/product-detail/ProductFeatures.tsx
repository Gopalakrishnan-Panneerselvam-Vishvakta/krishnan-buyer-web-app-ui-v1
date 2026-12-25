import type { ProductFeatureView } from '@/lib/bff/catalogue/types';

type ProductFeaturesProps = {
  features: ProductFeatureView[];
};

/** Long-form "Features" band from the reference layout, feel-good framed. */
export function ProductFeatures({ features }: ProductFeaturesProps) {
  if (features.length === 0) return null;

  return (
    <section aria-labelledby="pdp-features-title" className="space-y-4">
      <h2
        id="pdp-features-title"
        className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
      >
        Features
      </h2>
      <ul className="space-y-4 rounded-3xl bg-gradient-to-br from-[var(--brand-blue)]/5 via-white to-white p-5 ring-1 ring-slate-200/70 sm:p-6">
        {features.map((feature) => (
          <li key={feature.id} className="flex gap-3">
            <span
              aria-hidden
              className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)]"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M4 10.5l4 4 8-9" />
              </svg>
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900">{feature.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{feature.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
