import {
  SPORTS_MOVE_CONFIDENCE_BAND,
  SPORTS_MOVE_PROMISES,
} from './sports/sportsPremiumLock';

const PROMISE_ACCENTS = [
  'bg-teal-100 text-teal-800 ring-teal-200',
  'bg-lime-100 text-lime-800 ring-lime-200',
  'bg-emerald-100 text-emerald-800 ring-emerald-200',
  'bg-cyan-100 text-cyan-800 ring-cyan-200',
] as const;

type SportsMoveConfidenceBandProps = {
  l1Code: string;
};

/**
 * Sports feel-good trust band — home `SavingsBand` frosted panel with move promises.
 * Replaces generic `DepartmentHubStoryBand` on the sports feel-good hub only.
 */
export function SportsMoveConfidenceBand({ l1Code }: SportsMoveConfidenceBandProps) {
  return (
    <section
      aria-labelledby={`department-move-confidence-${l1Code}`}
      className="department-sports-move-confidence relative overflow-hidden"
      data-department-move-confidence={l1Code}
      data-sports-feel-good-move-confidence
      data-sports-feel-good-section="move-confidence-band"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-teal-50 via-white to-lime-50"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 20%, rgba(45,212,191,0.16) 0 12%, transparent 13%), radial-gradient(circle at 88% 18%, rgba(163,230,53,0.14) 0 10%, transparent 11%), radial-gradient(circle at 70% 80%, rgba(204,251,241,0.18) 0 14%, transparent 15%), radial-gradient(circle at 20% 85%, rgba(217,249,157,0.14) 0 11%, transparent 12%)',
        }}
        aria-hidden
      />

      <div className="relative z-10 px-0 py-8 sm:py-10">
        <div className="overflow-hidden rounded-sm bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.06)] ring-1 ring-teal-100/80 backdrop-blur-sm">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_1.15fr]">
            <div className="flex flex-col justify-center gap-4 border-b border-teal-100/80 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
                {SPORTS_MOVE_CONFIDENCE_BAND.eyebrow}
              </p>
              <h2
                id={`department-move-confidence-${l1Code}`}
                className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                {SPORTS_MOVE_CONFIDENCE_BAND.title}
              </h2>
              <p className="max-w-md text-sm leading-6 text-slate-600">
                {SPORTS_MOVE_CONFIDENCE_BAND.blurb}
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-3 bg-gradient-to-b from-white/40 to-lime-50/40 p-5 sm:grid-cols-2 sm:p-6">
              {SPORTS_MOVE_PROMISES.map((promise, index) => (
                <li
                  key={promise.title}
                  className="department-sports-move-confidence__promise rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none"
                  data-sports-move-promise={promise.title}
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
