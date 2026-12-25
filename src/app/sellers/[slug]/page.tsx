import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SellerPageView } from '@/features/marketplace/SellerPageView';
import { DependencyErrorState } from '@/components/common/DependencyErrorState';
import { getSellerStorefront } from '@/lib/bff/sellers/client';
import { BffError } from '@/lib/bff/errors';
import { parseMarketplacePage } from '@/features/marketplace/marketplace-url';
import { buildPageMetadata } from '@/lib/seo/metadata';

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstString(value: string | string[] | undefined): string | undefined {
  return typeof value === 'string' ? value : Array.isArray(value) ? value[0] : undefined;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const data = await getSellerStorefront({ slug });
    return buildPageMetadata({
      title: `${data.seller.name} — Seller storefront`,
      description: data.seller.tagline || data.seller.description || `Shop ${data.seller.name} on Eythal.`,
      path: data.seller.href || `/sellers/${slug}`,
    });
  } catch {
    return buildPageMetadata({ title: 'Seller', description: 'Seller storefront on Eythal.', path: `/sellers/${slug}` });
  }
}

export default async function SellerPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const sort = firstString(query.sort) ?? 'relevance';
  const page = parseMarketplacePage(firstString(query.page));

  try {
    const data = await getSellerStorefront({ slug, page, pageSize: 24, sort });
    return (
      <main className="mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
        <SellerPageView data={data} page={page} sort={sort} />
      </main>
    );
  } catch (error) {
    if (error instanceof BffError && error.status === 404) {
      notFound();
    }
    return (
      <main className="mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
        <DependencyErrorState
          title="This seller storefront isn't loading right now"
          detail="Please refresh in a moment while we reconnect."
          retryHref={`/sellers/${slug}`}
        />
      </main>
    );
  }
}
