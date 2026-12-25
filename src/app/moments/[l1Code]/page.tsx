import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DependencyErrorState } from '@/components/common/DependencyErrorState';
import { MomentPageView } from '@/features/moments/MomentPageView';
import { getMomentPage } from '@/lib/bff/catalogue/client';
import { BffError } from '@/lib/bff/errors';
import { FIND_YOUR_MOMENTS_LABEL } from '@/features/moments/labels';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { isIndexableSite } from '@/lib/seo/indexing';

type PageProps = {
  params: Promise<{ l1Code: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { l1Code } = await params;

  try {
    const page = await getMomentPage(l1Code);
    const indexable = isIndexableSite() && page.seo.indexable;
    return buildPageMetadata({
      title: page.seo.title || page.hero.title,
      description: page.seo.description || page.hero.subtitle,
      path: page.seo.canonicalPath || `/moments/${l1Code}`,
      noIndex: !indexable,
    });
  } catch {
    return buildPageMetadata({
      title: FIND_YOUR_MOMENTS_LABEL,
      description: 'Curated shopping moments on Eythal.',
      path: `/moments/${l1Code}`,
      noIndex: true,
    });
  }
}

export default async function MomentHubPage({ params }: PageProps) {
  const { l1Code } = await params;

  try {
    const page = await getMomentPage(l1Code);
    if (page.context.level !== 1) {
      notFound();
    }
    return <MomentPageView page={page} />;
  } catch (error) {
    if (error instanceof BffError && error.status === 404) {
      notFound();
    }
    return (
      <div className="mx-auto w-full max-w-[1600px]">
        <DependencyErrorState
          title="This moment isn&apos;t loading right now"
          detail="Please refresh in a moment while we reconnect to the catalogue."
          retryHref={`/moments/${l1Code}`}
        />
      </div>
    );
  }
}
