import type { OfferThemeTokens } from './tokens';

export type OfferSignatureMood = {
  label: string;
  title: string;
  blurb: string;
  query: string;
  ctaLabel: string;
};

export type OfferL1ExperienceTheme = OfferThemeTokens & {
  signatureMood: OfferSignatureMood;
  hubEyebrow?: string;
  hubSubtitle?: string;
  exploreCtaLabel?: string;
};
