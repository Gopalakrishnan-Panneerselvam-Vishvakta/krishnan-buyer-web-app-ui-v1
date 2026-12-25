import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import { searchProducts } from '@/lib/bff/search/client';
import type { SearchProductHitView } from '@/lib/bff/search/types';

type MoodTheme = {
  id: string;
  /** Thin colored label text, e.g. "TODAY'S MOOD · COZY BEDROOM". */
  label: string;
  title: string;
  blurb: string;
  query: string;
  ctaLabel: string;
  /** Tailwind classes for the thin label bar + section wash. */
  labelBg: string;
  wash: string;
  accentText: string;
  ring: string;
};

/**
 * "One row, one mood" — a curated editorial row that rotates daily.
 * One theme per visit: thin colored label + 5 products from live search.
 */
const MOOD_THEMES: MoodTheme[] = [
  {
    id: 'cozy-bedroom',
    label: 'Cozy bedroom',
    title: 'Soft light, slow mornings',
    blurb: 'Bedside picks that make winding down feel like a ritual.',
    query: 'bedside',
    ctaLabel: 'Shop the bedroom mood',
    labelBg: 'bg-rose-500',
    wash: 'from-rose-50/90 via-white to-amber-50/70',
    accentText: 'text-rose-600',
    ring: 'ring-rose-100',
  },
  {
    id: 'kitchen-refresh',
    label: 'Kitchen refresh',
    title: 'New plates, new excuses to host',
    blurb: 'Small kitchen upgrades that make weeknights feel special.',
    query: 'kitchen',
    ctaLabel: 'Shop the kitchen mood',
    labelBg: 'bg-emerald-600',
    wash: 'from-emerald-50/90 via-white to-teal-50/70',
    accentText: 'text-emerald-700',
    ring: 'ring-emerald-100',
  },
  {
    id: 'golden-hour',
    label: 'Golden hour at home',
    title: 'Light every corner kindly',
    blurb: 'Lamps and pendants that turn 7pm into your favourite hour.',
    query: 'lamp',
    ctaLabel: 'Shop the glow mood',
    labelBg: 'bg-amber-500',
    wash: 'from-amber-50/90 via-white to-orange-50/70',
    accentText: 'text-amber-700',
    ring: 'ring-amber-100',
  },
  {
    id: 'green-corners',
    label: 'Green corners',
    title: 'A little leaf goes a long way',
    blurb: 'Planters and greens for the corner that needs cheering up.',
    query: 'planter',
    ctaLabel: 'Shop the green mood',
    labelBg: 'bg-lime-600',
    wash: 'from-lime-50/90 via-white to-emerald-50/70',
    accentText: 'text-lime-700',
    ring: 'ring-lime-100',
  },
  {
    id: 'wardrobe-edit',
    label: 'The wardrobe edit',
    title: 'Everything in its happy place',
    blurb: 'Storage that makes tidying up oddly satisfying.',
    query: 'wardrobe',
    ctaLabel: 'Shop the tidy mood',
    labelBg: 'bg-indigo-600',
    wash: 'from-indigo-50/90 via-white to-sky-50/70',
    accentText: 'text-indigo-700',
    ring: 'ring-indigo-100',
  },
];

function dayOfYear(date: Date): number {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  return Math.floor((date.getTime() - start) / 86_400_000);
}

async function loadMood(): Promise<{ theme: MoodTheme; items: SearchProductHitView[] } | null> {
  const startIndex = dayOfYear(new Date()) % MOOD_THEMES.length;
  // Walk the rotation until a theme has enough products, so the row never renders sparse.
  for (let offset = 0; offset < MOOD_THEMES.length; offset += 1) {
    const theme = MOOD_THEMES[(startIndex + offset) % MOOD_THEMES.length]!;
    try {
      const response = await searchProducts({ q: theme.query, page: 1, pageSize: 5 });
      if (response.items.length >= 5) {
        return { theme, items: response.items.slice(0, 5) };
      }
    } catch {
      // try the next theme
    }
  }
  return null;
}

export async function OneRowOneMood() {
  const mood = await loadMood();
  if (!mood) return null;

  const { theme, items } = mood;

  return (
    <section aria-labelledby="one-mood-heading" className="bg-white">
      <div className={`bg-gradient-to-r ${theme.wash}`}>
        <div className="px-4 py-8 sm:px-6 lg:px-8">
          {/* Thin colored label — the editorial masthead of the row */}
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-r-full ${theme.labelBg} py-1 pl-4 pr-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-sm`}
            >
              One row, one mood
            </span>
            <span className={`text-xs font-bold uppercase tracking-[0.14em] ${theme.accentText}`}>
              Today · {theme.label}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="one-mood-heading"
                className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
              >
                {theme.title}
              </h2>
              <p className="mt-1 max-w-xl text-sm text-slate-600">{theme.blurb}</p>
            </div>
            <Link
              href={`/search?q=${encodeURIComponent(theme.query)}`}
              className="text-sm font-semibold text-[var(--brand-link)] hover:underline"
            >
              {theme.ctaLabel}
            </Link>
          </div>

          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" aria-label={theme.label}>
            {items.map((product, index) => (
              <li key={product.id} className="min-w-0">
                <Link
                  href={product.href}
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl bg-white/90 shadow-sm ring-1 ${theme.ring} backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_26px_rgba(15,23,42,0.1)]`}
                >
                  <div className="relative aspect-square overflow-hidden bg-slate-50">
                    <span
                      className={`absolute left-2.5 top-2.5 z-10 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold ${theme.accentText} shadow-sm`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <MediaImage
                      src={resolveMediaUrl(product.thumbnailUrl)}
                      alt={product.title}
                      fill
                      className="object-contain p-3 transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-3 pb-3 pt-2">
                    <p className="line-clamp-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      {product.brand}
                    </p>
                    <h3 className="line-clamp-2 text-xs font-semibold leading-snug text-slate-900 group-hover:text-[var(--brand-blue)]">
                      {product.title}
                    </h3>
                    {product.priceLabel ? (
                      <p className="mt-auto pt-1 text-sm font-bold text-slate-900">{product.priceLabel}</p>
                    ) : null}
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-[11px] font-semibold text-slate-400">
            A new mood lands here every day — come back tomorrow.
          </p>
        </div>
      </div>
    </section>
  );
}
