import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import { departmentFallbackGradient, departmentMonogram } from '@/features/catalogue/category-index/media-fallback';
import type { SellerStorefrontResponse } from '@/lib/bff/sellers/types';
import { MarketplaceResultsToolbar } from './MarketplaceResultsToolbar';
import { ProductHitGrid } from './ProductHitGrid';

type SellerPageViewProps = {
  data: SellerStorefrontResponse;
  page: number;
  sort: string;
};

export function SellerPageView({ data, page, sort }: SellerPageViewProps) {
  const { seller, items, total, pageSize } = data;
  const fallbackGradient = departmentFallbackGradient(seller.sellerId || seller.slug);

  const metrics = [
    { label: 'On-time delivery', value: `${Math.round(seller.metrics.onTimeDeliveryPercent)}%` },
    { label: 'Order fulfillment', value: `${Math.round(seller.metrics.orderFulfillmentPercent)}%` },
    { label: 'Typical response', value: `${seller.metrics.responseTimeHours}h` },
  ];

  return (
    <div className="categoryExperience mx-auto max-w-[1400px] space-y-8">
      <header className="relative overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-slate-200/70 sm:p-8">
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-60 ${fallbackGradient}`}
          aria-hidden
        />
        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              {seller.logoUrl ? (
                <MediaImage
                  src={resolveMediaUrl(seller.logoUrl)}
                  alt={seller.name}
                  fill
                  className="object-contain p-2.5"
                />
              ) : (
                <span className="text-base font-bold text-slate-500">
                  {departmentMonogram(seller.name)}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
                Seller storefront
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                {seller.name}
              </h1>
              {seller.tagline ? (
                <p className="mt-1 text-sm font-semibold text-slate-500">{seller.tagline}</p>
              ) : null}
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
                <span aria-hidden className="text-amber-500">
                  ★
                </span>
                <span className="font-semibold text-slate-900">
                  {seller.ratingAverage.toFixed(1)}
                </span>
                <span>({seller.ratingCount.toLocaleString('en-IN')} reviews)</span>
                {seller.locationLabel ? (
                  <>
                    <span aria-hidden>·</span>
                    <span>{seller.locationLabel}</span>
                  </>
                ) : null}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-3 sm:w-auto">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl bg-white/90 px-3 py-2.5 text-center shadow-sm ring-1 ring-slate-200/70"
              >
                <dd className="text-base font-bold text-slate-950">{metric.value}</dd>
                <dt className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {seller.description ? (
          <p className="relative z-10 mt-4 max-w-3xl text-sm leading-6 text-slate-600">
            {seller.description}
          </p>
        ) : null}

        {seller.policies.returns || seller.policies.shipping || seller.policies.warranty ? (
          <div className="relative z-10 mt-4 flex flex-wrap gap-2">
            {seller.policies.shipping ? (
              <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800 ring-1 ring-sky-100">
                🚚 {seller.policies.shipping}
              </span>
            ) : null}
            {seller.policies.returns ? (
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-100">
                ↩ {seller.policies.returns}
              </span>
            ) : null}
            {seller.policies.warranty ? (
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-100">
                🛡 {seller.policies.warranty}
              </span>
            ) : null}
          </div>
        ) : null}
      </header>

      <section aria-labelledby="seller-products-heading" className="space-y-4">
        <h2 id="seller-products-heading" className="text-xl font-bold tracking-tight text-slate-950">
          Shop {seller.name}
        </h2>
        <MarketplaceResultsToolbar
          basePath={`/sellers/${seller.slug}`}
          state={{ page, sort }}
          total={total}
          pageSize={pageSize}
        />
        <ProductHitGrid
          items={items}
          emptyTitle="No products from this seller yet"
          emptyDetail="This seller's catalogue is still being set up — check back soon."
        />
      </section>
    </div>
  );
}
