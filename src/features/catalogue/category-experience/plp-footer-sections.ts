import type { CategorySection } from '@/lib/bff/catalogue/types';
import { parseCategorySections } from './parse-section';

export type PlpFooterMeta = {
  usedFallbackIntro: boolean;
  usedFallbackSections: boolean;
};

const PLP_FOOTER_ORDER = ['relatedCategories', 'faq', 'editorial', 'buyingGuide'] as const;

function plpFooterRank(type: CategorySection['type']): number {
  const index = PLP_FOOTER_ORDER.indexOf(type as (typeof PLP_FOOTER_ORDER)[number]);
  return index === -1 ? 99 : index;
}

/** Sections rendered below the PLP product shell (not grids or in-grid rails). */
export function selectPlpBelowShellSections(sections: CategorySection[]): CategorySection[] {
  return sections.filter((s) => s.type !== 'categoryGrid' && s.type !== 'productRail');
}

function normalizePlpFooterSections(sections: CategorySection[]): CategorySection[] {
  return sections
    .filter((s) => s.type !== 'buyingGuide' && s.visibility !== 'landing')
    .sort((a, b) => plpFooterRank(a.type) - plpFooterRank(b.type));
}

/**
 * Prefer resolver-authored `plpFooterSections`; otherwise derive from `sections`.
 */
export function preparePlpFooterSections(
  sections: CategorySection[],
  _meta?: PlpFooterMeta,
  plpFooterSections?: CategorySection[] | unknown,
): CategorySection[] {
  if (Array.isArray(plpFooterSections) && plpFooterSections.length > 0) {
    const parsed = parseCategorySections(plpFooterSections);
    return normalizePlpFooterSections(parsed);
  }

  const filtered = selectPlpBelowShellSections(sections).filter((s) => s.type !== 'buyingGuide');
  return normalizePlpFooterSections(filtered);
}

/** Trim visible fallback copy (full text remains in JSON-LD). */
export function trimCategoryProse(text: string, maxSentences = 2): string {
  const trimmed = text.trim();
  if (!trimmed) return trimmed;
  const sentences = trimmed.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g);
  if (!sentences?.length) return trimmed.slice(0, 240);
  return sentences.slice(0, maxSentences).join('').trim();
}
