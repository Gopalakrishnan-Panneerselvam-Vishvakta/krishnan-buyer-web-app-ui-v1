import type {
  CategoryExperiencePageResponse,
  CategoryExperienceRailView as BffCategoryExperienceRailView,
} from '@/lib/bff/catalogue/types';

/**
 * Structural helpers for the L2 chapter template.
 * CX16 consumes BFF `CategoryExperiencePageResponse` in `CategoryChapterTemplate`.
 */

/** Prefer `CategoryExperiencePageResponse` from `@/lib/bff/catalogue/types`. */
export type CategoryExperiencePageView = CategoryExperiencePageResponse;

export type CategoryExperienceRailView = BffCategoryExperienceRailView;

export type CollectionLinkView = {
  slug: string;
  name: string;
  kind: string;
};

export type CategoryLeafChipView = {
  code: string;
  name: string;
  path: string;
};
