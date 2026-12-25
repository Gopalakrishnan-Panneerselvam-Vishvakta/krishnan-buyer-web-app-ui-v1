import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DependencyErrorState } from '@/components/common/DependencyErrorState';
import {
  getL1ExperienceTheme,
  isExperienceL1Hub,
  listExperienceL1HubCodes,
  OfferL1HubView,
} from '@/features/offers/experience';
import { FIND_YOUR_OFFERS_LABEL } from '@/features/offers/labels';
import { offerL1Label } from '@/features/offers/experience/offerLabels';
import { offerSubsectionsFromPage } from '@/features/offers/offerPageMappers';
import { offerSubsectionsForL1 } from '@/features/offers/navFromManifest';
import { getOfferPage } from '@/lib/bff/catalogue/client';
import { BffError } from '@/lib/bff/errors';
import { buildPageMetadata } from '@/lib/seo/metadata';

type PageProps = {
  params: Promise<{ l1Code: string }>;
};

export function generateStaticParams() {
  return listExperienceL1HubCodes().map((l1Code) => ({ l1Code }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { l1Code } = await params;
  const theme = getL1ExperienceTheme(l1Code);
  if (!theme) {
    return buildPageMetadata({
      title: FIND_YOUR_OFFERS_LABEL,
      description: 'Curated offer rails on Eythal.',
      path: `/deals/${l1Code}`,
      noIndex: true,
    });
  }

  try {
    const page = await getOfferPage(l1Code);
    return buildPageMetadata({
      title: page.seo.title || `${offerL1Label(l1Code)} · ${FIND_YOUR_OFFERS_LABEL}`,
      description: page.seo.description || theme.hubSubtitle || theme.tagline,
      path: page.seo.canonicalPath || `/deals/${l1Code}`,
      noIndex: !page.seo.indexable,
    });
  } catch {
    const l1Name = offerL1Label(l1Code);
    return buildPageMetadata({
      title: `${l1Name} · ${FIND_YOUR_OFFERS_LABEL}`,
      description: theme.hubSubtitle ?? theme.tagline,
      path: `/deals/${l1Code}`,
    });
  }
}

export default async function OfferL1HubPage({ params }: PageProps) {
  const { l1Code } = await params;

  if (!isExperienceL1Hub(l1Code)) {
    notFound();
  }

  const theme = getL1ExperienceTheme(l1Code);
  const manifestSubsections = offerSubsectionsForL1(l1Code);
  if (!theme || manifestSubsections.length === 0) {
    notFound();
  }

  let page = null;
  try {
    page = await getOfferPage(l1Code);
  } catch (error) {
    if (error instanceof BffError && error.status === 404) {
      notFound();
    }
  }

  const subsections = offerSubsectionsFromPage(page, manifestSubsections);
  if (subsections.length === 0) {
    notFound();
  }

  try {
    return <OfferL1HubView theme={theme} subsections={subsections} />;
  } catch {
    return (
      <div className="mx-auto w-full max-w-[1600px] px-4 py-10">
        <DependencyErrorState
          title="This offer rail isn&apos;t loading right now"
          detail="Please refresh in a moment while we reconnect."
          retryHref={`/deals/${l1Code}`}
        />
      </div>
    );
  }
}
