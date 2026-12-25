import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import type { ProductBrandSummaryView } from '@/lib/bff/catalogue/types';

type AboutBrandSectionProps = {
  brand: ProductBrandSummaryView;
};

function kindLabel(kind: ProductBrandSummaryView['kind']): string {
  if (kind === 'house') return 'Eythal brand';
  if (kind === 'named') return 'Brand story';
  return 'Marketplace brand';
}

/**
 * Brand story card — soft sand-to-seafoam wash, gentle and readable.
 */
export function AboutBrandSection({ brand }: AboutBrandSectionProps) {
  const logoSrc = brand.logoUrl ? resolveMediaUrl(brand.logoUrl) : '';
  const showStoreLink = brand.storefrontEnabled && Boolean(brand.href);

  return (
    <section
      aria-labelledby="pdp-about-brand-title"
      className="relative flex h-full flex-col overflow-hidden rounded-xl bg-gradient-to-br from-white via-teal-50/40 to-sky-50/50 p-5 shadow-sm ring-1 ring-teal-100/70"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-lime-200/25 blur-2xl"
      />
      <div className="relative flex items-start gap-3">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-teal-100/80">
          {logoSrc ? (
            <MediaImage src={logoSrc} alt="" fill className="object-contain p-1.5" />
          ) : (
            <span className="text-sm font-bold text-teal-700">
              {brand.name.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-700/70">
            {kindLabel(brand.kind)}
          </p>
          <h2 id="pdp-about-brand-title" className="mt-0.5 text-base font-bold text-slate-900">
            About {brand.name}
          </h2>
        </div>
      </div>

      {brand.tagline ? (
        <p className="relative mt-4 text-base font-semibold leading-snug tracking-tight text-slate-900">
          {brand.tagline}
        </p>
      ) : null}

      {brand.description ? (
        <p className="relative mt-2 text-sm leading-relaxed text-slate-600">{brand.description}</p>
      ) : null}

      {showStoreLink ? (
        <Link
          href={brand.href}
          className="relative mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold text-teal-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          Visit the {brand.name} store
          <span aria-hidden>→</span>
        </Link>
      ) : (
        <p className="relative mt-auto pt-4 text-xs leading-5 text-slate-500">
          Sold by Eythal marketplace sellers — this brand does not have a dedicated storefront.
        </p>
      )}
    </section>
  );
}
