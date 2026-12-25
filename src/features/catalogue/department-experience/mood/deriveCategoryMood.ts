import type { CategoryMoodProfile, CategoryMoodTone } from './types';
import type { DepartmentThemeTokens } from '../themes/tokens';

const CATEGORY_MOOD_TONES: readonly CategoryMoodTone[] = [
  'warm',
  'calm',
  'playful',
  'fresh',
  'rest',
  'glow',
  'curated',
  'active',
  'serene',
  'focus',
  'tech',
];

/**
 * Structural mirror of the BFF moodProfile view (wired in CX15).
 * Shape stays parallel to OfferMoodProfileView so all three programs
 * (categories / offers / moments) integrate identically.
 */
export type CategoryMoodProfileView = {
  moodId: string;
  tone: string;
  primaryQueryType: string;
  primaryQuerySummary: string;
  railsOrigin: 'mood_catalog' | 'page_content';
  design?: {
    accent?: string;
    accentSoft?: string;
    heroGradient?: string;
    tileIcon?: string;
    eyebrow?: string;
  };
  railLabels?: { primary?: string; secondary?: string };
};

const DEPARTMENT_TONES: Record<string, CategoryMoodTone> = {
  'furniture-home-and-office': 'warm',
  'kids-exclusive': 'playful',
  'beds-and-mattresses': 'rest',
  'home-and-living-furnishings': 'calm',
  'kitchen-and-dining': 'fresh',
  lighting: 'glow',
  'home-decor': 'curated',
  'sports-and-fitness': 'active',
  'home-appliances': 'focus',
  'spiritual-divine': 'serene',
  electronics: 'tech',
};

export function moodProfileToMood(
  profile: CategoryMoodProfileView,
  chapterName: string,
): CategoryMoodProfile {
  const tone = CATEGORY_MOOD_TONES.includes(profile.tone as CategoryMoodTone)
    ? (profile.tone as CategoryMoodTone)
    : 'focus';

  return {
    moodId: profile.moodId,
    categoryCode: profile.moodId,
    tone,
    headline: profile.railLabels?.primary ?? chapterName,
  };
}

export function applyMoodDesignToTheme<T extends DepartmentThemeTokens>(
  theme: T,
  profile?: CategoryMoodProfileView,
): T {
  if (!profile?.design) return theme;
  return {
    ...theme,
    accent: profile.design.accent || theme.accent,
    accentSoft: profile.design.accentSoft || theme.accentSoft,
    heroGradient: profile.design.heroGradient || theme.heroGradient,
    iconGlyph: profile.design.tileIcon || theme.iconGlyph,
  };
}

export function categoryMoodToneCaption(tone: CategoryMoodTone): string {
  const labels: Record<CategoryMoodTone, string> = {
    warm: 'Warm home mood',
    calm: 'Calm comfort mood',
    playful: 'Playful mood',
    fresh: 'Fresh start mood',
    rest: 'Rest & recharge mood',
    glow: 'Warm glow mood',
    curated: 'Curated gallery mood',
    active: 'Active mood',
    serene: 'Serene mood',
    focus: 'Everyday utility mood',
    tech: 'Future-ready tech mood',
  };
  return labels[tone];
}

/** Fallback when BFF moodProfile is absent (pre-CX15 or degraded). */
export function deriveCategoryMood(input: {
  l1Code: string;
  categoryCode: string;
  slug: string;
  name: string;
}): CategoryMoodProfile {
  const tone = DEPARTMENT_TONES[input.l1Code] ?? 'focus';
  return {
    moodId: input.categoryCode,
    categoryCode: input.categoryCode,
    tone,
    headline: input.name,
  };
}
