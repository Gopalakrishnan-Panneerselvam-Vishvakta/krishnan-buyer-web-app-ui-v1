import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import { searchProducts } from '@/lib/bff/search/client';
import type { MomentL1ExperienceTheme } from './themes/l1ThemeTypes';

type MomentSignatureRailProps = {
  theme: MomentL1ExperienceTheme;
};

export async function MomentSignatureRail({ theme }: MomentSignatureRailProps) {
  const mood = theme.signatureMood;
  let items: Awaited<ReturnType<typeof searchProducts>>['items'] = [];

  try {
    const response = await searchProducts({ q: mood.query, page: 1, pageSize: 5 });
    items = response.items.slice(0, 5);
  } catch {
    items = [];
  }

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby={`moment-signature-rail-${theme.l1Code}`}
      className="moment-signature-rail overflow-hidden rounded-2xl border border-slate-200/80 bg-white"
      data-moment-signature-rail={theme.l1Code}
    >
      <div
        className="bg-gradient-to-r from-white via-white to-slate-50/80 px-4 py-8 sm:px-6"
        style={{
          backgroundImage: `linear-gradient(105deg, ${theme.accentSoft} 0%, transparent 42%)`,
        }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="inline-flex items-center rounded-r-full py-1 pl-4 pr-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-sm"
            style={{ backgroundColor: theme.accent }}
          >
            Signature mood
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.12em]" style={{ color: theme.accent }}>
            {mood.label}
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id={`moment-signature-rail-${theme.l1Code}`}
              className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
            >
              {mood.title}
            </h2>
            <p className="mt-1 max-w-xl text-sm text-slate-600">{mood.blurb}</p>
          </div>
          <Link
            href={`/search?q=${encodeURIComponent(mood.query)}`}
            className="text-sm font-semibold text-[var(--brand-link)] hover:underline"
          >
            {mood.ctaLabel}
          </Link>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" aria-label={mood.label}>
          {items.map((product, index) => (
            <li key={product.id} className="min-w-0">
              <Link
                href={product.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white/95 shadow-sm ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative aspect-square overflow-hidden bg-slate-50">
                  <span
                    className="absolute left-2.5 top-2.5 z-10 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold shadow-sm"
                    style={{ color: theme.accent }}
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
      </div>
    </section>
  );
}
