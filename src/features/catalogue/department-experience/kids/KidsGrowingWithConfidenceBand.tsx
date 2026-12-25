import {
  KIDS_GROWING_CONFIDENCE_BAND,
  KIDS_GROWING_PROMISES,
} from './kidsPremiumLock';

const PROMISE_ACCENTS = [
  'bg-orange-100 text-orange-900 ring-orange-200',
  'bg-sky-100 text-sky-900 ring-sky-200',
  'bg-amber-100 text-amber-900 ring-amber-200',
  'bg-orange-50 text-orange-800 ring-orange-100',
] as const;

type KidsGrowingWithConfidenceBandProps = {
  l1Code: string;
};

/**
 * Kids feel-good trust band — home `SavingsBand` frosted panel with parent-trust promises.
 * Replaces generic `DepartmentHubStoryBand` on the kids feel-good hub only.
 */
export function KidsGrowingWithConfidenceBand({ l1Code }: KidsGrowingWithConfidenceBandProps) {
  return (
    <section
      aria-labelledby={`department-growing-confidence-${l1Code}`}
      className="department-kids-growing-confidence relative overflow-hidden"
      data-department-growing-confidence={l1Code}
      data-kids-feel-good-growing-confidence
      data-kids-feel-good-section="growing-with-confidence-band"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-sky-50/80"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 20%, rgba(232,89,12,0.12) 0 12%, transparent 13%), radial-gradient(circle at 88% 18%, rgba(14,165,233,0.1) 0 10%, transparent 11%), radial-gradient(circle at 70% 80%, rgba(255,237,213,0.22) 0 14%, transparent 15%), radial-gradient(circle at 20% 85%, rgba(186,230,253,0.12) 0 11%, transparent 12%)',
        }}
        aria-hidden
      />

      <div className="relative z-10 px-0 py-8 sm:py-10">
        <div className="overflow-hidden rounded-sm bg-white/85 shadow-[0_16px_40px_rgba(232,89,12,0.06)] ring-1 ring-orange-100/80 backdrop-blur-sm">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_1.15fr]">
            <div className="flex flex-col justify-center gap-4 border-b border-orange-100/80 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
                {KIDS_GROWING_CONFIDENCE_BAND.eyebrow}
              </p>
              <h2
                id={`department-growing-confidence-${l1Code}`}
                className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                {KIDS_GROWING_CONFIDENCE_BAND.title}
              </h2>
              <p className="max-w-md text-sm leading-6 text-slate-600">
                {KIDS_GROWING_CONFIDENCE_BAND.blurb}
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-3 bg-gradient-to-b from-white/40 to-sky-50/40 p-5 sm:grid-cols-2 sm:p-6">
              {KIDS_GROWING_PROMISES.map((promise, index) => (
                <li
                  key={promise.title}
                  className="department-kids-growing-confidence__promise rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none"
                  data-kids-growing-promise={promise.title}
                >
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ring-1 ${PROMISE_ACCENTS[index % PROMISE_ACCENTS.length]}`}
                    aria-hidden
                  >
                    {promise.glyph}
                  </span>
                  <p className="mt-3 text-sm font-bold text-slate-900">{promise.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{promise.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
