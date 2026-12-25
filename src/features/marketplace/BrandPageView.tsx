import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import { departmentFallbackGradient, departmentMonogram } from '@/features/catalogue/category-index/media-fallback';
import type { BrandPageResponse } from '@/lib/bff/catalogue/types';
import { MarketplaceResultsToolbar } from './MarketplaceResultsToolbar';
import { ProductHitGrid } from './ProductHitGrid';

type BrandPageViewProps = {
  data: BrandPageResponse;
  page: number;
  sort: string;
};

export function BrandPageView({ data, page, sort }: BrandPageViewProps) {
  const { brand, items, total, pageSize } = data;
  const heroImage = brand.heroUrl ? resolveMediaUrl(brand.heroUrl) : '';
  const fallbackGradient = departmentFallbackGradient(brand.brandKey || brand.slug);

  return (
    <div className="categoryExperience mx-auto max-w-[1400px] space-y-8">
      <header className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200/70">
        <div className={`relative h-40 bg-gradient-to-br sm:h-56 ${fallbackGradient}`}>
          {heroImage ? (
            <MediaImage src={heroImage} alt="" fill className="object-cover" priority />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
        </div>
        <div className="relative z-10 flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:px-8 sm:pb-8">
          <div className="-mt-10 flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200 sm:-mt-12 sm:h-24 sm:w-24">
            {brand.logoUrl ? (
              <MediaImage
                src={resolveMediaUrl(brand.logoUrl)}
                alt={brand.name}
                fill
                className="object-contain p-3"
              />
            ) : (
              <span className="text-lg font-bold text-slate-500">
                {departmentMonogram(brand.name)}
              </span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
              {brand.kind === 'house'
                ? 'Eythal brand'
                : brand.kind === 'generic'
                  ? 'Marketplace brand'
                  : 'Brand storefront'}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {brand.name}
            </h1>
            {brand.tagline ? (
              <p className="mt-1 text-sm font-semibold text-slate-500">{brand.tagline}</p>
            ) : null}
          </div>
        </div>
        {brand.description ? (
          <p className="border-t border-slate-100 px-6 py-4 text-sm leading-6 text-slate-600 sm:px-8">
            {brand.description}
          </p>
        ) : null}
      </header>

      <section aria-labelledby="brand-products-heading" className="space-y-4">
        <h2 id="brand-products-heading" className="text-xl font-bold tracking-tight text-slate-950">
          Shop {brand.name}
        </h2>
        <MarketplaceResultsToolbar
          basePath={`/brands/${brand.slug}`}
          state={{ page, sort }}
          total={total}
          pageSize={pageSize}
        />
        <ProductHitGrid
          items={items}
          emptyTitle="No products from this brand yet"
          emptyDetail="New arrivals from this brand will show up here as soon as they land."
        />
      </section>
    </div>
  );
}
