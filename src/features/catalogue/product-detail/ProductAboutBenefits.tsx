import type { ProductAboutItemView } from '@/lib/bff/catalogue/types';

type ProductAboutBenefitsProps = {
  items: ProductAboutItemView[];
};

const BENEFIT_TONES = [
  { chip: 'bg-teal-50 text-teal-700 ring-teal-100', tile: 'from-teal-50/70 to-white' },
  { chip: 'bg-sky-50 text-sky-700 ring-sky-100', tile: 'from-sky-50/70 to-white' },
  { chip: 'bg-lime-50 text-lime-800 ring-lime-100', tile: 'from-lime-50/60 to-white' },
  { chip: 'bg-cyan-50 text-cyan-800 ring-cyan-100', tile: 'from-cyan-50/60 to-white' },
] as const;

const BENEFIT_ICONS = [ComfortIcon, DurabilityIcon, SetupIcon, CareIcon] as const;

/**
 * About-this-item benefits — soft coastal greens, friendly and light.
 */
export function ProductAboutBenefits({ items }: ProductAboutBenefitsProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="pdp-about-title"
      className="rounded-xl bg-white/90 p-5 shadow-sm ring-1 ring-teal-100/70 backdrop-blur-sm"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 id="pdp-about-title" className="text-base font-bold text-slate-900">
          About this item
        </h2>
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-700/70">
          Live-with-it notes
        </p>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item, index) => {
          const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
          const tone = BENEFIT_TONES[index % BENEFIT_TONES.length];
          return (
            <li
              key={item.id}
              className={`rounded-xl bg-gradient-to-br ${tone.tile} p-3.5 ring-1 ring-teal-100/50 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(15,118,110,0.08)]`}
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.9rem] ring-1 ${tone.chip}`}
                >
                  <Icon />
                </span>
                <div className="min-w-0">
                  {item.title ? (
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  ) : null}
                  <p
                    className={`text-sm leading-relaxed text-slate-600 ${item.title ? 'mt-1' : ''}`}
                  >
                    {item.body}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function ComfortIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
      <path d="M3.5 11.5V9a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2.5" strokeLinecap="round" />
      <path
        d="M2.5 11.5h15v2a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-2z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M6 7V5.5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2V7" strokeLinecap="round" />
    </svg>
  );
}

function DurabilityIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
      <path
        d="M10 2.5l6 2.5v4.2c0 3.6-2.4 5.9-6 7.3-3.6-1.4-6-3.7-6-7.3V5L10 2.5z"
        strokeLinejoin="round"
      />
      <path d="M7.5 10l1.8 1.8 3.4-3.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SetupIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
      <path
        d="M4 14.5l4.5-4.5M8.5 10l1.5-1.5 1.2 1.2L9.7 11.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 7l1.2-1.2a1.4 1.4 0 0 1 2 0l.5.5a1.4 1.4 0 0 1 0 2L13.5 9.5"
        strokeLinecap="round"
      />
      <path d="M3.5 16.5h4" strokeLinecap="round" />
    </svg>
  );
}

function CareIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
      <path
        d="M10 16.5s-5.5-3.2-5.5-7.2A3.3 3.3 0 0 1 10 6.8a3.3 3.3 0 0 1 5.5 2.5c0 4-5.5 7.2-5.5 7.2z"
        strokeLinejoin="round"
      />
    </svg>
  );
}
