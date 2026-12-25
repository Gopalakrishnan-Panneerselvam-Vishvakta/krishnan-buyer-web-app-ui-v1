import type { OfferSubsectionTileInput } from '@/features/offers/experience/OfferSubsectionMosaic';
import type { OfferKind } from '@/features/offers/experience/mood/types';
import type { OfferPageResponse } from '@/lib/bff/catalogue/types';

export function offerSubsectionsFromPage(
  page: OfferPageResponse | null | undefined,
  fallback: OfferSubsectionTileInput[],
): OfferSubsectionTileInput[] {
  const fromApi = page?.subsections;
  if (!fromApi?.length) {
    return fallback;
  }

  return fromApi.map((row) => ({
    slug: row.slug,
    name: row.name,
    kind: row.kind as OfferKind,
  }));
}
