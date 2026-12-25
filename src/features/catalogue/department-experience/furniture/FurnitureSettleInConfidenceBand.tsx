import {
  FURNITURE_SETTLE_CONFIDENCE_BAND,
  FURNITURE_SETTLE_PROMISES,
} from './furniturePremiumLock';

const PROMISE_ACCENTS = [
  'bg-amber-100 text-amber-900 ring-amber-200',
  'bg-orange-100 text-orange-900 ring-orange-200',
  'bg-stone-100 text-stone-800 ring-stone-200',
  'bg-yellow-100 text-yellow-900 ring-yellow-200',
] as const;

type FurnitureSettleInConfidenceBandProps = {
  l1Code: string;
};

/**
 * Furniture feel-good trust band — home `SavingsBand` frosted panel with settle-in promises.
 * Replaces generic `DepartmentHubStoryBand` on the furniture feel-good hub only.
 */
export function FurnitureSettleInConfidenceBand({ l1Code }: FurnitureSettleInConfidenceBandProps) {
  return (
    <section
      aria-labelledby={`department-settle-in-confidence-${l1Code}`}
      className="department-furniture-settle-in-confidence relative overflow-hidden"
      data-department-settle-in-confidence={l1Code}
      data-furniture-feel-good-settle-in-confidence
      data-furniture-feel-good-section="settle-in-confidence-band"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-orange-50/80"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 20%, rgba(180,83,9,0.14) 0 12%, transparent 13%), radial-gradient(circle at 88% 18%, rgba(146,64,14,0.1) 0 10%, transparent 11%), radial-gradient(circle at 70% 80%, rgba(254,243,199,0.22) 0 14%, transparent 15%), radial-gradient(circle at 20% 85%, rgba(251,191,36,0.1) 0 11%, transparent 12%)',
        }}
        aria-hidden
      />

      <div className="relative z-10 px-0 py-8 sm:py-10">
        <div className="overflow-hidden rounded-sm bg-white/85 shadow-[0_16px_40px_rgba(180,83,9,0.06)] ring-1 ring-amber-100/80 backdrop-blur-sm">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_1.15fr]">
            <div className="flex flex-col justify-center gap-4 border-b border-amber-100/80 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
                {FURNITURE_SETTLE_CONFIDENCE_BAND.eyebrow}
              </p>
              <h2
                id={`department-settle-in-confidence-${l1Code}`}
                className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                {FURNITURE_SETTLE_CONFIDENCE_BAND.title}
              </h2>
              <p className="max-w-md text-sm leading-6 text-slate-600">
                {FURNITURE_SETTLE_CONFIDENCE_BAND.blurb}
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-3 bg-gradient-to-b from-white/40 to-amber-50/40 p-5 sm:grid-cols-2 sm:p-6">
              {FURNITURE_SETTLE_PROMISES.map((promise, index) => (
                <li
                  key={promise.title}
                  className="department-furniture-settle-in-confidence__promise rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none"
                  data-furniture-settle-promise={promise.title}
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
