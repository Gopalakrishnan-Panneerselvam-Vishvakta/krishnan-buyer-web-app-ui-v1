import type { CatxKind } from './mood/types';
import type { CollectionTileInput } from './SubsectionMosaic';
import manifest from './categories-experience-v1.manifest.json' with { type: 'json' };

type ManifestNode = (typeof manifest.nodes)[number];

/** L2 collection tiles for a department hub, in taxonomy sort order. */
export function collectionsForDepartment(l1Code: string): CollectionTileInput[] {
  return (manifest.nodes as ManifestNode[])
    .filter((node) => node.level === 2 && node.parentCode === l1Code)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((node) => ({
      slug: node.slug,
      name: node.name,
      kind: node.kind as CatxKind,
    }));
}

export function departmentIndexStats(): { l1Count: number; l2Count: number } {
  return {
    l1Count: manifest.counts.l1,
    l2Count: manifest.counts.l2,
  };
}

export function listDepartmentHubStaticParams(): { l1Code: string }[] {
  return (manifest.nodes as ManifestNode[])
    .filter((node) => node.level === 1)
    .map((node) => ({ l1Code: node.code }));
}

export function listCollectionChapterStaticParams(): { l1Code: string; l2Slug: string }[] {
  return (manifest.nodes as ManifestNode[])
    .filter((node) => node.level === 2 && node.parentCode)
    .map((node) => ({
      l1Code: node.parentCode as string,
      l2Slug: node.slug,
    }));
}

export function isDepartmentHubCode(l1Code: string): boolean {
  return (manifest.nodes as ManifestNode[]).some((node) => node.level === 1 && node.code === l1Code);
}
