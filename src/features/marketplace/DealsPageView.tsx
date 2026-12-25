import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import { DEALS_CAMPAIGNS_PATH, FIND_YOUR_OFFERS_HUB_PATH } from '@/features/offers/labels';
import type { DealsPageResponse } from '@/lib/bff/promotions/types';
import { buildMarketplaceHref } from './marketplace-url';
import { MarketplaceResultsToolbar } from './MarketplaceResultsToolbar';
import { ProductHitGrid } from './ProductHitGrid';

type DealsPageViewProps = {
  data: DealsPageResponse;
  page: number;
  sort: string;
  campaign?: string;
};

export function DealsPageView({ data, page, sort, campaign }: DealsPageViewProps) {
  const { campaigns, selectedCampaign, items, total, pageSize } = data;

  return (
    <div className="categoryExperience mx-auto max-w-[1400px] space-y-8">
      <header className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-50 via-amber-50 to-sky-50 p-6 ring-1 ring-slate-200/70 sm:p-8">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-rose-200/40 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-14 left-1/4 h-36 w-36 rounded-full bg-sky-200/40 blur-3xl"
          aria-hidden
        />
        <div className="relative z-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
            <Link href={FIND_YOUR_OFFERS_HUB_PATH} className="hover:underline">
              Find Your Offers
            </Link>
            <span aria-hidden> · </span>
            Limited-time campaigns
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Today&apos;s deals
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Curated marketplace campaigns, refreshed regularly — pick a campaign below or browse
            everything live right now.
          </p>
        </div>
      </header>

      {campaigns.length > 0 ? (
        <nav aria-label="Deal campaigns" className="flex flex-wrap gap-2">
          <Link
            href={buildMarketplaceHref(DEALS_CAMPAIGNS_PATH, { sort })}
            className={
              !campaign
                ? 'rounded-full bg-[var(--brand-blue)] px-4 py-2 text-sm font-bold text-white shadow-sm'
                : 'rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:ring-[var(--brand-blue)]'
            }
          >
            All deals
          </Link>
          {campaigns.map((item) => (
            <Link
              key={item.id}
              href={buildMarketplaceHref(DEALS_CAMPAIGNS_PATH, { campaign: item.slug, sort })}
              className={
                selectedCampaign?.slug === item.slug
                  ? 'rounded-full bg-[var(--brand-blue)] px-4 py-2 text-sm font-bold text-white shadow-sm'
                  : 'rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:ring-[var(--brand-blue)]'
              }
            >
              {item.badge || item.title}
            </Link>
          ))}
        </nav>
      ) : null}

      {selectedCampaign ? (
        <section className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200/70">
          <div className="grid gap-0 sm:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col justify-center gap-3 p-6 sm:p-8">
              {selectedCampaign.badge ? (
                <span className="inline-flex w-fit rounded-full bg-rose-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  {selectedCampaign.badge}
                </span>
              ) : null}
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                {selectedCampaign.title}
              </h2>
              <p className="text-sm leading-6 text-slate-600">{selectedCampaign.description}</p>
              <p className="text-xs font-semibold text-slate-500">
                {selectedCampaign.productCount} product{selectedCampaign.productCount === 1 ? '' : 's'}{' '}
                · {selectedCampaign.active ? 'Live now' : 'Ending soon'}
              </p>
            </div>
            {selectedCampaign.heroImageUrl ? (
              <div className="relative min-h-[180px] bg-slate-100 sm:min-h-full">
                <MediaImage
                  src={resolveMediaUrl(selectedCampaign.heroImageUrl)}
                  alt={selectedCampaign.title}
                  fill
                  className="object-cover"
                />
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="deals-products-heading" className="space-y-4">
        <h2 id="deals-products-heading" className="sr-only">
          Deal products
        </h2>
        <MarketplaceResultsToolbar
          basePath={DEALS_CAMPAIGNS_PATH}
          state={{ page, sort, campaign }}
          total={total}
          pageSize={pageSize}
        />
        <ProductHitGrid
          items={items}
          emptyTitle="No live deal products right now"
          emptyDetail="Check back soon — new campaigns are added regularly."
        />
      </section>
    </div>
  );
}
