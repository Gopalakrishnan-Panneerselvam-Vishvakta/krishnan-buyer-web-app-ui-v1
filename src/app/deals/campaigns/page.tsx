import type { Metadata } from 'next';
import { DealsPageView } from '@/features/marketplace/DealsPageView';
import { DependencyErrorState } from '@/components/common/DependencyErrorState';
import { DEALS_CAMPAIGNS_PATH } from '@/features/offers/labels';
import { getDeals } from '@/lib/bff/promotions/client';
import { parseMarketplacePage } from '@/features/marketplace/marketplace-url';
import { buildPageMetadata } from '@/lib/seo/metadata';

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstString(value: string | string[] | undefined): string | undefined {
  return typeof value === 'string' ? value : Array.isArray(value) ? value[0] : undefined;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const campaign = firstString(params.campaign);
  return buildPageMetadata({
    title: campaign ? `Deal campaigns · ${campaign}` : 'Deal campaigns',
    description: 'Limited-time marketplace deal campaigns, refreshed regularly.',
    path: campaign
      ? `${DEALS_CAMPAIGNS_PATH}?campaign=${encodeURIComponent(campaign)}`
      : DEALS_CAMPAIGNS_PATH,
  });
}

export default async function DealsCampaignsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const campaign = firstString(params.campaign);
  const sort = firstString(params.sort) ?? 'relevance';
  const page = parseMarketplacePage(firstString(params.page));

  try {
    const data = await getDeals({ campaign, page, pageSize: 24, sort });
    return (
      <main className="mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
        <DealsPageView data={data} page={page} sort={sort} campaign={campaign} />
      </main>
    );
  } catch {
    return (
      <main className="mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
        <DependencyErrorState
          title="Deal campaigns aren't loading right now"
          detail="Our promotions service is taking a breather. Please refresh in a moment."
          retryHref={DEALS_CAMPAIGNS_PATH}
        />
      </main>
    );
  }
}
