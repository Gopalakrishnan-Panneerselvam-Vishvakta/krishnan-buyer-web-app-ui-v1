/** Design tokens for Find Your Moments (L1 themes + program hub). */

export type MomentThemeTokens = {
  l1Code: string;
  /** Short card tagline on program hub */
  tagline: string;
  /** One emotional line under the theme name on program tiles */
  momentFeeling: string;
  /** Tailwind gradient classes for hero / card header */
  heroGradient: string;
  cardGradient: string;
  /** CSS color for accents and chapter chips */
  accent: string;
  accentSoft: string;
  /** Decorative glyph (emoji) until illustration assets land */
  iconGlyph: string;
  /** Optional 1–3 for static featured bento spans (overridden by tree index in bento) */
  featuredRank?: 1 | 2 | 3;
};

export const momentExperienceBaseClass = 'moment-experience';
