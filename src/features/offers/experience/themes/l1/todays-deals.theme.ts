import { getOfferTheme } from '../registry.ts';
import type { OfferL1ExperienceTheme } from '../l1ThemeTypes.ts';

const base = getOfferTheme('todays-deals');

/** OP3 — Today's Deals L1 hub */
export const todaysDealsL1ExperienceTheme: OfferL1ExperienceTheme = {
  ...base,
  hubEyebrow: "Today's Deals",
  hubSubtitle:
    'Flash picks and category deals refreshed through the day — open a path that matches what you are shopping for.',
  exploreCtaLabel: "Explore today's deals",
  signatureMood: {
    label: 'Flash save mood',
    title: 'Worth opening before prices tick back up',
    blurb: 'Limited-time cuts on furniture, home, and everyday essentials.',
    query: 'sofa',
    ctaLabel: 'Shop flash picks',
  },
};
