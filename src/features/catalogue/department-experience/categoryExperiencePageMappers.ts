import type { CollectionTileInput } from './SubsectionMosaic';
import type { CatxKind } from './mood/types';

type ExperienceSubsectionSource = {
  subsections?: Array<{ slug: string; name: string; kind: string }>;
};

/**
 * Map BFF experience `subsections` to mosaic tiles, falling back to the
 * committed CX0 manifest when the API is unavailable (CX15).
 */
export function collectionsFromExperiencePage(
  page: ExperienceSubsectionSource | null | undefined,
  fallback: CollectionTileInput[],
): CollectionTileInput[] {
  const fromApi = page?.subsections;
  if (!fromApi?.length) {
    return fallback;
  }

  return fromApi.map((row) => ({
    slug: row.slug,
    name: row.name,
    kind: row.kind as CatxKind,
  }));
}
