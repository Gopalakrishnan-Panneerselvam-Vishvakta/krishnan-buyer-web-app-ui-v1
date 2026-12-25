import type { MomentThemeTokens } from './tokens';

export type MomentSignatureMood = {
  label: string;
  title: string;
  blurb: string;
  query: string;
  ctaLabel: string;
};

export type MomentL1ExperienceTheme = MomentThemeTokens & {
  signatureMood: MomentSignatureMood;
};
