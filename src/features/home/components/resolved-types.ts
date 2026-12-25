import { resolveMediaUrl } from '@/lib/assets';
import type { HomeSectionView } from '@/lib/bff/catalogue/types';

export type ResolvedHomeProductCard = {
  id: string;
  slug: string;
  title: string;
  brand: string;
  href: string;
  priceLabel: string | null;
  imageSrc: string;
};

export type ResolvedHomeSectionItem = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  badge: string;
  imageSrc: string;
  products: ResolvedHomeProductCard[];
};

export type ResolvedHomeSection = {
  id: string;
  kind: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  items: ResolvedHomeSectionItem[];
};

/** Resolves BFF-relative media URLs once, server-side, before handing data to client components. */
export function resolveHomeSection(section: HomeSectionView): ResolvedHomeSection {
  return {
    id: section.id,
    kind: section.kind,
    title: section.title,
    subtitle: section.subtitle,
    ctaLabel: section.ctaLabel,
    ctaHref: section.ctaHref,
    items: section.items.map((item) => ({
      id: item.id,
      title: item.title,
      subtitle: item.subtitle,
      href: item.href,
      badge: item.badge,
      imageSrc: resolveMediaUrl(item.imageUrl),
      products: item.products.map((product) => ({
        id: product.id,
        slug: product.slug,
        title: product.title,
        brand: product.brand,
        href: product.href,
        priceLabel: product.priceLabel,
        imageSrc: resolveMediaUrl(product.imageUrl),
      })),
    })),
  };
}

/** Groups resolved sections by widget kind, keeping only the first occurrence of each kind. */
export function indexHomeSectionsByKind(sections: HomeSectionView[]): Map<string, ResolvedHomeSection> {
  const byKind = new Map<string, ResolvedHomeSection>();
  for (const section of sections) {
    if (!byKind.has(section.kind)) {
      byKind.set(section.kind, resolveHomeSection(section));
    }
  }
  return byKind;
}
