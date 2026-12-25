import type { Metadata } from 'next';
import { OfferProgramHubView } from '@/features/offers/experience';
import { FIND_YOUR_OFFERS_HUB_PATH, FIND_YOUR_OFFERS_LABEL } from '@/features/offers/labels';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata({
  title: FIND_YOUR_OFFERS_LABEL,
  description:
    'Six curated offer rails and sixty mood-matched paths — shop Find Your Offers on Eythal with home-quality curation.',
  path: FIND_YOUR_OFFERS_HUB_PATH,
});

export default function FindYourOffersProgramHubPage() {
  return <OfferProgramHubView />;
}
