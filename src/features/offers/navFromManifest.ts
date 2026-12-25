import type { OfferKind } from '@/features/offers/experience/mood/types';
import type { OfferSubsectionTileInput } from '@/features/offers/experience/OfferSubsectionMosaic';
import manifest from './offers-v1.manifest.json' with { type: 'json' };

type ManifestNode = (typeof manifest.nodes)[number];

export function offerSubsectionsForL1(l1Code: string): OfferSubsectionTileInput[] {
  return (manifest.nodes as ManifestNode[])
    .filter((node) => node.level === 2 && node.parentCode === l1Code)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((node) => ({
      slug: node.slug,
      name: node.name,
      kind: node.kind as OfferKind,
    }));
}

export function offerProgramHubStats(): { l1Count: number; l2Count: number } {
  return {
    l1Count: manifest.counts.l1,
    l2Count: manifest.counts.l2,
  };
}

export function listOfferChapterStaticParams(): { l1Code: string; l2Slug: string }[] {
  return (manifest.nodes as ManifestNode[])
    .filter((node) => node.level === 2 && node.parentCode)
    .map((node) => ({
      l1Code: node.parentCode as string,
      l2Slug: node.slug,
    }));
}
