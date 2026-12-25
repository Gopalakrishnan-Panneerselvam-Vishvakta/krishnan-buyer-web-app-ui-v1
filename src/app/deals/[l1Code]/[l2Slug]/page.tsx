import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DependencyErrorState } from '@/components/common/DependencyErrorState';
import { isExperienceL1Hub, OfferChapterTemplate } from '@/features/offers/experience';
import { offerL1Label } from '@/features/offers/experience/offerLabels';
import { FIND_YOUR_OFFERS_LABEL } from '@/features/offers/labels';
import { listOfferChapterStaticParams } from '@/features/offers/navFromManifest';
import { getOfferPage } from '@/lib/bff/catalogue/client';
import { BffError } from '@/lib/bff/errors';
import { buildPageMetadata } from '@/lib/seo/metadata';

type PageProps = {
  params: Promise<{ l1Code: string; l2Slug: string }>;
};

export function generateStaticParams() {
  return listOfferChapterStaticParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { l1Code, l2Slug } = await params;
  if (!isExperienceL1Hub(l1Code)) {
    return buildPageMetadata({
      title: FIND_YOUR_OFFERS_LABEL,
      path: `/deals/${l1Code}/${l2Slug}`,
      noIndex: true,
    });
  }

  try {
    const page = await getOfferPage(l1Code, l2Slug);
    return buildPageMetadata({
      title: page.seo.title,
      description: page.seo.description,
      path: page.seo.canonicalPath || `/deals/${l1Code}/${l2Slug}`,
      noIndex: !page.seo.indexable,
    });
  } catch {
    return buildPageMetadata({
      title: `${l2Slug} · ${offerL1Label(l1Code)}`,
      path: `/deals/${l1Code}/${l2Slug}`,
    });
  }
}

export default async function OfferChapterPage({ params }: PageProps) {
  const { l1Code, l2Slug } = await params;

  if (!isExperienceL1Hub(l1Code)) {
    notFound();
  }

  try {
    const page = await getOfferPage(l1Code, l2Slug);
    return <OfferChapterTemplate page={page} />;
  } catch (error) {
    if (error instanceof BffError && error.status === 404) {
      notFound();
    }

    return (
      <div className="mx-auto w-full max-w-[1600px] px-4 py-10">
        <DependencyErrorState
          title="This offer collection isn&apos;t loading right now"
          detail="Please refresh in a moment while we reconnect."
          retryHref={`/deals/${l1Code}/${l2Slug}`}
        />
      </div>
    );
  }
}
