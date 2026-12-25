import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BrandPageView } from '@/features/marketplace/BrandPageView';
import { DependencyErrorState } from '@/components/common/DependencyErrorState';
import { getBrandPage } from '@/lib/bff/catalogue/client';
import { BffError } from '@/lib/bff/errors';
import { parseMarketplacePage } from '@/features/marketplace/marketplace-url';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { resolveMediaUrl } from '@/lib/assets';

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
    const data = await getBrandPage({ slug });
    return buildPageMetadata({
      title: `${data.brand.name} — Brand storefront`,
      description: data.brand.tagline || data.brand.description || `Shop ${data.brand.name} on Eythal.`,
      path: data.brand.href || `/brands/${slug}`,
      image: data.brand.heroUrl ? resolveMediaUrl(data.brand.heroUrl) : undefined,
    });
  } catch {
    return buildPageMetadata({ title: 'Brand', description: 'Brand storefront on Eythal.', path: `/brands/${slug}` });
  }
}

export default async function BrandPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const sort = firstString(query.sort) ?? 'relevance';
  const page = parseMarketplacePage(firstString(query.page));

  try {
    const data = await getBrandPage({ slug, page, pageSize: 24, sort });
    return (
      <main className="mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
        <BrandPageView data={data} page={page} sort={sort} />
      </main>
    );
  } catch (error) {
    if (error instanceof BffError && error.status === 404) {
      notFound();
    }
    return (
      <main className="mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
        <DependencyErrorState
          title="This brand storefront isn't loading right now"
          detail="Please refresh in a moment while we reconnect."
          retryHref={`/brands/${slug}`}
        />
      </main>
    );
  }
}
