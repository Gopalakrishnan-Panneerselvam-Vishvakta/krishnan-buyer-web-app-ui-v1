import type { CategoryTreeNodeView } from '@/lib/bff/catalogue/types';

/** First N themes in BFF tree order get larger bento spans on lg+. */
export const PROGRAM_BENTO_FEATURED_COUNT = 3;

export function programBentoSpanClass(index: number): string {
  if (index === 0) {
    return 'md:col-span-2 lg:col-span-12';
  }
  if (index === 1 || index === 2) {
    return 'md:col-span-1 lg:col-span-6';
  }
  return 'md:col-span-1 lg:col-span-4';
}

export function isProgramBentoSpotlight(index: number): boolean {
  return index === 0;
}

export function isProgramBentoFeatured(index: number): boolean {
  return index < PROGRAM_BENTO_FEATURED_COUNT;
}

export function inferChapterKind(slug: string): string {
  if (slug === 'explore') return 'explore';
  if (slug.includes('under') || slug.includes('budget') || slug.includes('weekend')) {
    return 'need';
  }
  return 'category';
}

export type ChapterPreview = {
  slug: string;
  name: string;
  kind: string;
};

export function pickChapterPreviews(
  hub: CategoryTreeNodeView,
  maxVisible = 3,
): { previews: ChapterPreview[]; moreCount: number; total: number } {
  const chapters = hub.children ?? [];
  const total = chapters.length;
  const explore = chapters.find((c) => c.slug === 'explore');
  const rest = chapters
    .filter((c) => c.slug !== 'explore')
    .sort((a, b) => a.name.localeCompare(b.name));

  const previews: ChapterPreview[] = [];
  if (explore) {
    previews.push({
      slug: explore.slug,
      name: explore.name,
      kind: inferChapterKind(explore.slug),
    });
  }
  for (const chapter of rest) {
    if (previews.length >= maxVisible) break;
    previews.push({
      slug: chapter.slug,
      name: chapter.name,
      kind: inferChapterKind(chapter.slug),
    });
  }

  const moreCount = Math.max(0, total - previews.length);
  return { previews, moreCount, total };
}

export function hubPath(hub: CategoryTreeNodeView): string {
  return hub.path.startsWith('/') ? hub.path : `/moments/${hub.code}`;
}

export function chapterPath(hub: CategoryTreeNodeView, slug: string): string {
  return `/moments/${hub.code}/${slug}`;
}
